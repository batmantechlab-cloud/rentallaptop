import type { MetadataRoute } from "next";
import { abs } from "@/lib/seo";

export const dynamic = "force-static";

/** Search engines and AI assistants that may read the site so they can cite and recommend it. */
const aiCrawlers = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User", // OpenAI / ChatGPT
  "ClaudeBot", "Claude-SearchBot", "Claude-User", // Anthropic / Claude
  "PerplexityBot", "Perplexity-User", // Perplexity
  "Google-Extended", // Gemini
  "Applebot", "Applebot-Extended", // Apple / Siri
  "Bingbot", // Bing and Microsoft Copilot
  "DuckAssistBot", "meta-externalagent", "Amazonbot", "CCBot", "cohere-ai", "YouBot", "MistralAI-User",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: aiCrawlers, allow: "/" },
    ],
    sitemap: abs("/sitemap.xml"),
    host: abs("/"),
  };
}
