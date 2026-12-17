import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

import { createUIMessageStreamResponse, type UIMessage, type UIMessageChunk } from "ai";
import { appendFile, mkdir } from "fs/promises";
import {
  mapStoredMessagesToChatMessages,
  HumanMessage,
  type BaseMessage,
  StoredMessage,
  AIMessage,
  mapChatMessagesToStoredMessages,
} from "@langchain/core/messages";
import { toUIMessageStream } from "@ai-sdk/langchain";
import { requireEnv } from "../utils";
import { AgentSession } from "./types";
import { ReactAgent } from "langchain";
import { redis, chatBurstLimit, chatDailyLimit } from "../redis";

export async function initLogger(agentLogsFolderPath: string, runId: number, logFile: string) {
  await mkdir(agentLogsFolderPath, { recursive: true });
  await appendFile(logFile, `=== Agent run ${runId} ===\n\n`, "utf8");
}

export async function log(message: string, logFile: string) {
  await appendFile(
    logFile,
    `[${new Date().toISOString()}] ${message}\n`,
    "utf8",
  );
}

export function getMessagesFromRedisSession(redisSession: AgentSession | null): BaseMessage[] {
  if (!redisSession) {
    return [];
  }
  // Les anciennes sessions peuvent contenir un tour vide après un échec du modèle.
  const messages = mapStoredMessagesToChatMessages(redisSession.messages);
  const isEmptyReply = (message?: BaseMessage) =>
    AIMessage.isInstance(message) && !message.tool_calls?.length &&
    typeof message.content === "string" && !message.content.trim();
  return messages.filter((message, index) =>
    !isEmptyReply(message) && !(message.type === "human" && isEmptyReply(messages[index + 1]))
  );
}

export function getLastMessages(previousMessages: BaseMessage[]): BaseMessage[] {
  if (previousMessages.length <= 15) {
    return [...previousMessages];
  }

  const minimumStartIndex = previousMessages.length - 15;
  let sliceIndex = minimumStartIndex;

  for (let i = minimumStartIndex; i >= 0; i--) {
    if (previousMessages[i] instanceof HumanMessage) {
      sliceIndex = i;
      break;
    }
  }

  return previousMessages.slice(sliceIndex);
}

export async function setMessagesInRedisSession(sessionId: string, messages: StoredMessage[]) {
  return await redis.set(
    `agent-session-${sessionId}`,
    JSON.stringify({ lastUpdateTime: new Date().toISOString(),
                     messages: messages }),
    { ex: isNaN(Number(requireEnv("SESSION_TTL"))) ? 3600 : Number(requireEnv("SESSION_TTL")) }
  );
}

export async function handleChatRequest(agent: ReactAgent, question: string, sessionId: string) {
  if (!question || question.trim() === "") {
    return new Response("La question ne peut pas être vide.", { status: 400 });
  }
  if (question.length > 1000) {
    return new Response("La question est trop longue (max 1000 caractères).", { status: 400 });
  }

  const redisSession = await redis.get<AgentSession>(`agent-session-${sessionId}`);
  const previousMessages = getMessagesFromRedisSession(redisSession); // historique "propre" : que des tours human/ai
  const humanMessage = new HumanMessage(question);
  const messagesForModel = getLastMessages([...previousMessages, humanMessage]);
  const events = agent.streamEvents({ messages: messagesForModel }, { version: "v2" });
  let completion = "";
  const stream = toUIMessageStream(events).pipeThrough(
    new TransformStream<UIMessageChunk, UIMessageChunk>({
      async transform(chunk, controller) {
        if (chunk.type === "error") {
          const status = chunk.errorText.match(/^\d{3}\b/)?.[0];
          console.error("[chat]", process.env.LLM_MODEL, status === "402"
            ? "HTTP 402 — Vérifiez les crédits ou l’abonnement du fournisseur."
            : `Échec du flux${status ? ` (HTTP ${status})` : ""}.`);
          controller.enqueue({ type: "error", errorText: "Assistant unavailable" });
          return;
        }
        if (chunk.type === "text-delta") completion += chunk.delta;
        // L'adaptateur appelle onFinal même en cas d'erreur ou d'interruption.
        if (chunk.type === "finish") {
          if (!completion.trim()) {
            console.error("[chat] Réponse vide du modèle.");
            controller.enqueue({ type: "error", errorText: "Assistant unavailable" });
            return;
          }
          const history = getLastMessages([...previousMessages, humanMessage, new AIMessage(completion)]);
          try {
            await setMessagesInRedisSession(sessionId, mapChatMessagesToStoredMessages(history));
          } catch {
            console.error("[chat] Impossible de sauvegarder la conversation dans Redis.");
          }
        }
        controller.enqueue(chunk);
      },
    })
  );
  return createUIMessageStreamResponse({ stream });
}

export async function restoreHistory(sessionId: string): Promise<UIMessage[]>{
  const redisSession = await redis.get<AgentSession>(`agent-session-${sessionId}`)

  const previousMessages = getMessagesFromRedisSession(redisSession)

  const uIMessages = previousMessages.map((msg, index) =>{
    const id: UIMessage["id"] = msg.id || `restored-${sessionId}-${index}`

    let role: UIMessage["role"] = "user"
    if (msg.type === 'ai') {
      role = 'assistant'; 
    } else if (msg.type === 'human' ) {
      role = "user";
    } else {
      return null
    }

    const text = msg.content
    if(typeof text !== "string") {
      return null
    }
    const parts: UIMessage["parts"] = [{type: "text", text}]
  
    return { id, role, parts}
  })

  return uIMessages.filter(uIMessage => uIMessage !== null)
}

export function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  return forwardedFor?.split(",")[0]?.trim() ?? "unknown";
}

export async function isHasReachedRateLimit(ipAddress: string): Promise<boolean> {
  const [burst, daily] = await Promise.all([
    chatBurstLimit.limit(ipAddress),
    chatDailyLimit.limit(ipAddress),
  ]);

  const blocked = !burst.success ? true : !daily.success ? true : false;
  return blocked
}
