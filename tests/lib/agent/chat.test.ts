import { AIMessage, HumanMessage, mapChatMessagesToStoredMessages } from "@langchain/core/messages";
import type { ReactAgent } from "langchain";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { handleChatRequest, restoreHistory } from "../../../lib/agent/utils";

const redis = vi.hoisted(() => ({ get: vi.fn(), set: vi.fn() }));
vi.mock("../../../lib/redis", () => ({ redis }));

function agentWithStream(...tokens: (string | Error)[]) {
  return {
    streamEvents: () => new ReadableStream({
      pull(controller) {
        const token = tokens.shift();
        if (token === undefined) return controller.close();
        if (token instanceof Error) return controller.error(token);
        controller.enqueue({
          event: "on_chat_model_stream", run_id: "run",
          data: { chunk: { content: token } },
        });
      },
    }),
  } as unknown as ReactAgent;
}

describe("Flux de l'assistant", () => {
  beforeEach(() => {
    vi.stubEnv("SESSION_TTL", "600");
    vi.stubEnv("LLM_MODEL", "test-model");
    redis.get.mockResolvedValue(null);
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.clearAllMocks();
    vi.unstubAllEnvs();
  });

  it("ne divulgue pas la réponse 402 du fournisseur et ne crée pas de tour vide", async () => {
    const agent = agentWithStream(new Error("402 Add usage credits (ref: private-id)"));
    const response = await handleChatRequest(agent, "hi", "test");
    const body = await response.text();
    expect(body).toContain('"errorText":"Assistant unavailable"');
    expect(body).not.toContain("private-id");
    expect(console.error).toHaveBeenCalledWith("[chat]", "test-model", expect.stringContaining("402"));
    expect(redis.set).not.toHaveBeenCalled();
  });

  it("ignore une réponse interrompue après le premier mot", async () => {
    const agent = agentWithStream("Bonjour", new Error("connection lost"));
    const body = await (await handleChatRequest(agent, "hi", "test")).text();
    expect(body).toContain("Bonjour");
    expect(body).toContain('"type":"error"');
    expect(redis.set).not.toHaveBeenCalled();
  });

  it("sauvegarde uniquement les échanges complets et ignore les anciens tours vides", async () => {
    redis.get.mockResolvedValue({ messages: mapChatMessagesToStoredMessages([
      new HumanMessage("Salut"), new AIMessage("Bonjour"),
      new HumanMessage("Échec"), new AIMessage(""),
    ]) });
    const agent = agentWithStream("Hello", " there");
    const body = await (await handleChatRequest(agent, "hi", "test")).text();
    expect(body).toContain('"type":"finish"');
    expect(redis.set).toHaveBeenCalledOnce();
    const [key, stored] = redis.set.mock.calls[0];
    expect(key).toBe("agent-session-test");
    redis.get.mockResolvedValue(JSON.parse(stored));
    const history = await restoreHistory("test");
    expect(history.map(message => message.parts[0])).toEqual(
      ["Salut", "Bonjour", "hi", "Hello there"].map(text => ({ type: "text", text }))
    );
  });
});
