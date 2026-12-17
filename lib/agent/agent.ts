import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

import { listGithubReposTool } from "../tools/listeGithubReposTool";
import { analyzeGithubRepoTool } from "../tools/listeMetadataRepoTool";
import { getRetrieverTool } from "../tools/portfolioRetrieverTool";
import { readGithubFilesTool } from "../tools/readerGithubReposFileTool";
import { getGithubTreeTool } from "../tools/retrieveGithubRepoTreeTool";
import { systemPrompt } from "./systemPrompt";
import { createAgent, createMiddleware } from "langchain";
import { ChatOpenAI } from "@langchain/openai";
import { requireEnv } from "../utils";

async function localCvContext(question: string) {
  const terms = question.toLowerCase().match(/[\p{L}\d]{4,}/gu) ?? [];
  if (!terms.length) return "";
  const { pdfChunking } = await import("../rag/chunking");
  const docs = await pdfChunking("doc/CV_NOUREDDINE_ELFATIMI.pdf");
  const score = (text: string) => terms.filter(term => text.toLowerCase().includes(term)).length;
  return docs
    .map(doc => ({ doc, score: 3 * score(doc.metadata.category) + score(doc.pageContent) }))
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2)
    .map(({ doc }) => doc.pageContent)
    .join("\n");
}

function localOllamaFallback(modelName: string) {
  const localModel = new ChatOpenAI({
    model: modelName,
    apiKey: "ollama",
    configuration: { baseURL: "http://127.0.0.1:11434/v1" },
    maxTokens: 700,
    maxRetries: 0,
    temperature: 0,
  });
  return createMiddleware({
    name: "localOllamaFallback",
    wrapModelCall: async (request, handler) => {
      try {
        return await handler(request);
      } catch (error) {
        if (!(error instanceof Error && "status" in error && error.status === 402)) throw error;
        console.warn(`[chat] Ollama Cloud HTTP 402 — vérifiez les crédits. Essai local avec ${modelName}.`);
        const question = request.messages.findLast(message => message.type === "human")?.text ?? "";
        const context = await localCvContext(question).catch(() => {
          console.warn("[chat] Lecture du CV local impossible.");
          return "";
        });
        return handler({
          ...request,
          model: localModel,
          tools: request.tools.filter(tool => tool.name !== "recherche_cv_portfolio"),
          systemMessage: context ? request.systemMessage.concat(
            "\nEn mode local, la recherche CV est déjà faite. Réponds directement à partir de ces extraits vérifiés du CV, sans inventer de détails.\n" + context
          ) : request.systemMessage,
        });
      }
    },
  });
}

export async function createPortfolioAgent() {
  const retrieveTool = await getRetrieverTool();

  const model = new ChatOpenAI({
    model: requireEnv("LLM_MODEL"),
    apiKey: requireEnv("LLM_API_KEY"),
    configuration: {
      baseURL: requireEnv("LLM_BASE_URL"),
    },
    maxTokens: 700,
  });

  const fallback = process.env.NODE_ENV === "development" && process.env.LLM_PROVIDER === "OLLAMA"
    ? process.env.OLLAMA_LOCAL_FALLBACK_MODEL
    : undefined;

  return createAgent({
    name: "portfolio-Agent",
    systemPrompt,
    tools: [
      listGithubReposTool,
      analyzeGithubRepoTool,
      readGithubFilesTool,
      getGithubTreeTool,
      retrieveTool,
    ],
    model,
    middleware: fallback ? [localOllamaFallback(fallback)] : [],
  });
}
