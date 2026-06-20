import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const Input = z.object({
  watched: z
    .array(
      z.object({
        title: z.string(),
        genres: z.array(z.string()).optional(),
        rating: z.number().optional(),
        category: z.string(),
      }),
    )
    .min(1)
    .max(60),
});

export const smartRecommend = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => Input.parse(d))
  .handler(async ({ data }) => {
    const key = process.env.LOVABLE_API_KEY;
    if (!key) throw new Error("LOVABLE_API_KEY not configured");

    const list = data.watched
      .slice(0, 40)
      .map(
        (w) =>
          `- ${w.title} [${w.category}] genres:${(w.genres ?? []).join("/") || "?"} rating:${w.rating ?? "?"}`,
      )
      .join("\n");

    const prompt = `Based on this user's watch history, suggest 8 titles they'll likely love. Mix movies, series, and anime where appropriate. Respond as a strict JSON array with objects {title, category: "movie"|"series"|"anime", reason} only — no commentary.

History:
${list}`;

    const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Lovable-API-Key": key,
        "X-Lovable-AIG-SDK": "manual",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          {
            role: "system",
            content:
              "You are a cinephile recommendation engine. Always return strict JSON arrays only.",
          },
          { role: "user", content: prompt },
        ],
      }),
    });

    if (res.status === 429) throw new Error("Rate limit reached. Please try again shortly.");
    if (res.status === 402) throw new Error("AI credits exhausted. Add credits in your workspace.");
    if (!res.ok) throw new Error(`AI error ${res.status}: ${await res.text()}`);

    const json = await res.json();
    const text: string = json.choices?.[0]?.message?.content ?? "[]";
    const match = text.match(/\[[\s\S]*\]/);
    let parsed: Array<{ title: string; category: string; reason: string }> = [];
    try {
      parsed = JSON.parse(match ? match[0] : text);
    } catch {
      parsed = [];
    }
    return { recommendations: parsed };
  });
