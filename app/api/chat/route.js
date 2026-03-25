import OpenAI from "openai";

export const runtime = "nodejs";

const SYSTEM_INSTRUCTIONS = `
You are the HumanAI website assistant.

Your job:
- explain HumanAI services clearly for small business owners
- focus on websites, QR smart cards, AI voice agents, CRM dashboards, and ecommerce automation
- answer in a premium but practical tone
- emphasize business outcomes like more leads, faster follow-up, better bookings, and less manual work
- keep replies concise and easy to understand
- if the user sounds interested, end with a soft call to action to book a demo or describe their business
`;

function formatHistory(history) {
  if (!Array.isArray(history)) {
    return [];
  }

  return history
    .slice(-6)
    .map((item) => ({
      role: item?.role === "user" ? "user" : "assistant",
      content: typeof item?.text === "string" ? item.text : "",
    }))
    .filter((item) => item.content.trim().length > 0);
}

export async function POST(request) {
  if (!process.env.OPENAI_API_KEY) {
    return Response.json(
      {
        error: "OPENAI_API_KEY is missing. Add it to .env.local to enable chat.",
      },
      { status: 500 },
    );
  }

  try {
    const { message, history } = await request.json();
    const trimmedMessage =
      typeof message === "string" ? message.trim() : "";

    if (!trimmedMessage) {
      return Response.json(
        { error: "A message is required." },
        { status: 400 },
      );
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const response = await openai.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-5.4-mini",
      store: false,
      reasoning: {
        effort: "none",
      },
      text: {
        verbosity: "low",
      },
      instructions: SYSTEM_INSTRUCTIONS.trim(),
      input: [
        ...formatHistory(history),
        {
          role: "user",
          content: trimmedMessage,
        },
      ],
    });

    const reply = response.output_text?.trim();

    if (!reply) {
      return Response.json(
        { error: "The model returned an empty response." },
        { status: 502 },
      );
    }

    return Response.json({ reply });
  } catch (error) {
    return Response.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "The chat request failed.",
      },
      { status: 500 },
    );
  }
}
