import "server-only";

import Anthropic from "@anthropic-ai/sdk";

import { readEnv, requireEnv } from "@/lib/env";

const DEFAULT_MODEL = "claude-opus-5-6";

let client: Anthropic | undefined;

function getClient(): Anthropic {
  client ??= new Anthropic({ apiKey: requireEnv("ANTHROPIC_API_KEY") });
  return client;
}

export interface GenerateTextOptions {
  system: string;
  prompt: string;
}

/**
 * Sends one request to Claude and returns the text of its answer.
 * Every call costs money, so only call this for a signed-in user.
 */
export async function generateText({ system, prompt }: GenerateTextOptions): Promise<string> {
  const response = await getClient().beta.messages.create({
    model: readEnv("ANTHROPIC_MODEL") ?? DEFAULT_MODEL,
    max_tokens: 16_000,
    output_config: { effort: "medium" },
    // If a safety check declines the request, another Claude model tries it once.
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system,
    messages: [{ role: "user", content: prompt }],
  });

  if (response.stop_reason === "refusal") {
    throw new Error("Claude declined this request.");
  }
  if (response.stop_reason === "max_tokens") {
    throw new Error("Claude's answer was cut off because it was too long.");
  }
  return response.content
    .flatMap((block) => (block.type === "text" ? [block.text] : []))
    .join("");
}
