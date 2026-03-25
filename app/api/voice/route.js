export const runtime = "nodejs";

const DEFAULT_TEXT =
  "Hi, this is HumanAI. I can handle bookings, answer questions, and route qualified leads to your business in real time.";

export async function POST(request) {
  if (!process.env.ELEVENLABS_API_KEY || !process.env.ELEVENLABS_VOICE_ID) {
    return Response.json(
      {
        error:
          "ELEVENLABS_API_KEY and ELEVENLABS_VOICE_ID are required in .env.local.",
      },
      { status: 500 },
    );
  }

  try {
    const { text } = await request.json();
    const voiceText =
      typeof text === "string" && text.trim() ? text.trim() : DEFAULT_TEXT;

    const elevenLabsResponse = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${process.env.ELEVENLABS_VOICE_ID}?output_format=mp3_44100_128`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "audio/mpeg",
          "xi-api-key": process.env.ELEVENLABS_API_KEY,
        },
        body: JSON.stringify({
          text: voiceText,
          model_id:
            process.env.ELEVENLABS_MODEL_ID || "eleven_multilingual_v2",
          voice_settings: {
            stability: 0.45,
            similarity_boost: 0.75,
            style: 0.35,
            use_speaker_boost: true,
          },
        }),
        cache: "no-store",
      },
    );

    if (!elevenLabsResponse.ok) {
      const detail = await elevenLabsResponse.text();

      return Response.json(
        {
          error: detail || "The ElevenLabs request failed.",
        },
        { status: elevenLabsResponse.status },
      );
    }

    const audioBuffer = await elevenLabsResponse.arrayBuffer();

    return new Response(audioBuffer, {
      headers: {
        "Content-Type": "audio/mpeg",
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    return Response.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "The voice request failed.",
      },
      { status: 500 },
    );
  }
}
