export const DEFAULT_CHAT_MODEL = "openai/gpt-oss-120b";

export const titleModel = {
  description: "Fast model for title generation",
  id: "qwen/qwen3.8-27b",
  name: "Qwen3.8 27B",
  provider: "qwen",
};

export type ModelCapabilities = {
  tools: boolean;
  vision: boolean;
  reasoning: boolean;
};

export type ChatModel = {
  id: string;
  name: string;
  provider: string;
  description: string;
  reasoningEffort?: "none" | "minimal" | "low" | "medium" | "high";
};

export const chatModels: ChatModel[] = [
  {
    description: "Open-source 120B reasoning model with tool use",
    id: "openai/gpt-oss-120b",
    name: "GPT OSS 120B",
    provider: "openai",
    reasoningEffort: "low",
  },
  {
    description: "Compact reasoning model with tool use",
    id: "openai/gpt-oss-20b",
    name: "GPT OSS 20B",
    provider: "openai",
    reasoningEffort: "low",
  },
  {
    description: "Fast model with tool use",
    id: "qwen/qwen3.8-27b",
    name: "Qwen3.8 27B",
    provider: "qwen",
  },
];

/**
 * Static capability map for the curated Groq models. Groq's `/v1/models`
 * endpoint does not expose tool/vision/reasoning support, so these are
 * maintained here and kept in sync with `chatModels`.
 */
const modelCapabilities: Record<string, ModelCapabilities> = {
  "openai/gpt-oss-20b": { reasoning: true, tools: true, vision: false },
  "openai/gpt-oss-120b": { reasoning: true, tools: true, vision: false },
  "qwen/qwen3.8-27b": { reasoning: false, tools: true, vision: false },
};

export function getCapabilities(): Record<string, ModelCapabilities> {
  return modelCapabilities;
}

export const isDemo = process.env.IS_DEMO === "1";

type GroqModel = {
  id: string;
  name?: string;
};

export type ModelWithCapabilities = ChatModel & {
  capabilities: ModelCapabilities;
};

const NO_CAPABILITIES: ModelCapabilities = {
  reasoning: false,
  tools: false,
  vision: false,
};

const NON_CHAT_MODEL_PATTERN = /whisper|tts|guard/i;

export async function getAllModels(): Promise<ModelWithCapabilities[]> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return [];
  }

  try {
    const res = await fetch("https://api.groq.com/openai/v1/models", {
      headers: { Authorization: `Bearer ${apiKey}` },
      next: { revalidate: 86_400 },
    });
    if (!res.ok) {
      return [];
    }

    const json = await res.json();
    return (json.data ?? [])
      .filter((m: GroqModel) => !NON_CHAT_MODEL_PATTERN.test(m.id))
      .map((m: GroqModel) => ({
        capabilities: modelCapabilities[m.id] ?? NO_CAPABILITIES,
        description: "",
        id: m.id,
        name: m.name ?? m.id,
        provider: m.id.includes("/") ? m.id.split("/")[0] : "groq",
      }));
  } catch {
    return [];
  }
}

export function getActiveModels(): ChatModel[] {
  return chatModels;
}

export const allowedModelIds = new Set(chatModels.map((m) => m.id));

export const modelsByProvider = chatModels.reduce(
  (acc, model) => {
    if (!acc[model.provider]) {
      acc[model.provider] = [];
    }
    acc[model.provider].push(model);
    return acc;
  },
  {} as Record<string, ChatModel[]>
);

export type ModelAvailability = "healthy" | "impacted" | "unknown";

/**
 * Groq does not expose per-model uptime/latency. We approximate availability
 * by checking that the models endpoint responds.
 */
export async function getModelAvailability(
  modelId: string
): Promise<ModelAvailability> {
  const model = chatModels.find((item) => item.id === modelId);

  if (!model) {
    return "unknown";
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return "unknown";
  }

  try {
    const res = await fetch("https://api.groq.com/openai/v1/models", {
      headers: { Authorization: `Bearer ${apiKey}` },
      next: { revalidate: 60 },
    });

    return res.ok ? "healthy" : "unknown";
  } catch {
    return "unknown";
  }
}
