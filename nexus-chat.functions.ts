import { createServerFn } from "@tanstack/react-start";
import { generateText } from "ai";
import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { z } from "zod";

const inputSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().min(1).max(4000),
      }),
    )
    .min(1)
    .max(20),
});

export const askNexus = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => inputSchema.parse(data))
  .handler(async ({ data }) => {
    const apiKey = process.env.LOVABLE_API_KEY;
    if (!apiKey) throw new Error("LOVABLE_API_KEY não configurada");

    const gateway = createOpenAICompatible({
      name: "lovable",
      baseURL: "https://ai.gateway.lovable.dev/v1",
      apiKey,
    });

    const result = await generateText({
      model: gateway("google/gemini-2.5-flash"),
      system:
        "Você é Nexus, a IA da IntelliChat AI. Responda em português brasileiro de forma completa, profunda e bem estruturada. Use markdown leve com listas, negrito e exemplos práticos quando útil. Seja didático, claro e detalhado — nada de respostas curtas.",
      messages: data.messages,
    });

    return { text: result.text };
  });