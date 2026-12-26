import { openai } from "@ai-sdk/openai";
import { generateObject } from "ai";
import { z } from "zod";
import { NextResponse } from "next/server";

const insightSchema = z.object({
  summary: z.string(),
  observations: z.array(z.string()),
  implications: z.array(z.string()),
  cautions: z.array(z.string()),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const result = await generateObject({
      model: openai("gpt-4o-mini"),

      schema: insightSchema,

      prompt: `
        Analyse the following economic data for Nigeria.

        Explain the figures in simple language.
        Identify important patterns.
        Do not invent causes or claim that one indicator caused another.
        Mention the year associated with each indicator.

        Economic data:
        ${JSON.stringify(body)}
      `,
    });

    return NextResponse.json(result.object);
  } catch (error) {
    console.error("AI insights error:", error);

    return NextResponse.json(
      { error: "Unable to generate insights right now." },
      { status: 500 }
    );
  }
}