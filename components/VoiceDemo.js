"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { AudioLines, LoaderCircle, Mic, Waves } from "lucide-react";

const defaultVoiceLine =
  "Hi, this is HumanAI. I can handle bookings, answer questions, and route qualified leads to your business in real time.";

const waveformHeights = [18, 36, 26, 52, 30, 48, 24, 40, 22];

export default function VoiceDemo() {
  const [status, setStatus] = useState(
    "Tap the mic to generate a real voice response with ElevenLabs.",
  );
  const [isSpeaking, setIsSpeaking] = useState(false);

  async function speak() {
    if (isSpeaking) {
      return;
    }

    setIsSpeaking(true);
    setStatus("Generating voice response from the live ElevenLabs API...");

    try {
      const response = await fetch("/api/voice", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: defaultVoiceLine,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Voice generation failed.");
      }

      const audioBlob = await response.blob();
      const audioUrl = URL.createObjectURL(audioBlob);
      const audio = new Audio(audioUrl);

      audio.onended = () => {
        URL.revokeObjectURL(audioUrl);
        setIsSpeaking(false);
        setStatus("Voice playback complete. Ready for another live demo.");
      };

      audio.onerror = () => {
        URL.revokeObjectURL(audioUrl);
        setIsSpeaking(false);
        setStatus("Audio playback failed in the browser.");
      };

      await audio.play();
      setStatus("Voice playback is live.");
    } catch (voiceError) {
      setIsSpeaking(false);
      setStatus(
        voiceError instanceof Error
          ? voiceError.message
          : "Voice generation failed.",
      );
    }
  }

  return (
    <section className="card glow-orange flex h-full flex-col p-6 sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-orange-300">
            Voice UI
          </p>
          <h3 className="mt-2 text-2xl font-semibold text-white">
            Real voice agent
          </h3>
        </div>
        <div className="rounded-2xl border border-orange-400/25 bg-orange-500/12 p-3 text-orange-300">
          <Mic className="h-5 w-5" />
        </div>
      </div>

      <div className="mt-6 flex flex-1 flex-col justify-between rounded-[32px] border border-white/8 bg-black/28 p-6 text-center">
        <div>
          <p className="mx-auto max-w-[420px] text-base leading-8 text-zinc-300">
            Large-button voice interactions for call flows, quick demos, and
            customer-facing AI experiences.
          </p>
          <div className="mx-auto mt-6 flex max-w-[420px] items-end gap-2 rounded-3xl border border-white/8 bg-white/[0.03] px-4 py-6">
            {waveformHeights.map((height, index) => (
              <motion.div
                key={height}
                animate={isSpeaking ? { height: [12, height, 18] } : { height: 12 }}
                transition={{
                  repeat: isSpeaking ? Infinity : 0,
                  duration: 0.9,
                  delay: index * 0.05,
                }}
                className="flex-1 rounded-full bg-gradient-to-t from-orange-500 to-orange-200"
              />
            ))}
          </div>
        </div>

        <div className="mt-8">
          <motion.button
            type="button"
            onClick={() => void speak()}
            whileHover={{ scale: isSpeaking ? 1 : 1.03 }}
            whileTap={{ scale: isSpeaking ? 1 : 0.98 }}
            animate={isSpeaking ? { scale: [1, 1.05, 1] } : { scale: 1 }}
            transition={
              isSpeaking
                ? { repeat: Infinity, duration: 1.2 }
                : { type: "spring", stiffness: 220, damping: 18 }
            }
            className="glow-orange mx-auto flex w-full max-w-[420px] items-center justify-center gap-3 rounded-full border border-orange-400/35 bg-orange-500 px-6 py-5 text-base font-semibold text-black"
          >
            {isSpeaking ? (
              <LoaderCircle className="h-5 w-5 animate-spin" />
            ) : (
              <AudioLines className="h-5 w-5" />
            )}
            {isSpeaking ? "Generating Voice" : "Talk to AI Voice"}
          </motion.button>

          <div className="mx-auto mt-5 max-w-[420px] rounded-3xl border border-white/8 bg-white/[0.03] p-4 text-left text-sm text-zinc-300">
            <div className="mb-3 flex items-center gap-2 text-orange-300">
              <Waves className="h-4 w-4" />
              Voice activity
            </div>
            <p>{status}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
