import { streamText } from "ai";
import { createGoogleGenerativeAI } from "@ai-sdk/google";

export async function POST(req: Request) {
  const body = await req.json();
  const prompt = body.data.prompt;

  const google = createGoogleGenerativeAI({
    apiKey: process.env.GEMINI_API_KEY,
  });

  const result = streamText({
    model: google("gemini-1.5-flash"),
    prompt,
  });

  return result.toDataStreamResponse();
}
