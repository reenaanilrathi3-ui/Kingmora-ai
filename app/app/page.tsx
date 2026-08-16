"use client";

import { useState } from "react";

export default function Home() {
  const [duration, setDuration] = useState("30");
  const [prompt, setPrompt] = useState("");

  return (
    <main className="min-h-screen bg-[#050507] text-white">
      <div className="mx-auto max-w-6xl px-5 py-8">

        {/* Header */}
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-wide">
              KINGMORA<span className="text-purple-500"> AI</span>
            </h1>
            <p className="text-xs text-gray-500">
              AI CINEMATIC STUDIO
            </p>
          </div>

          <button className="rounded-full border border-white/10 px-4 py-2 text-sm">
            My Projects
          </button>
        </header>

        {/* Hero */}
        <section className="py-20 text-center">
          <div className="mb-4 inline-block rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-xs text-purple-300">
            ✦ NEXT GENERATION AI VIDEO
          </div>

          <h2 className="text-5xl font-black leading-tight md:text-7xl">
            Turn Your
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              Imagination
            </span>
            <br />
            Into Cinema.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-gray-400">
            Create cinematic AI videos from your story in 30, 60 or 120 seconds.
          </p>
        </section>

        {/* Generator */}
        <section className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-white/[0.03] p-5 shadow-2xl">

          <label className="mb-3 block text-sm font-medium">
            Describe your story
          </label>

          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Example: A mysterious hero discovers a futuristic city hidden beneath the ocean..."
            className="h-40 w-full resize-none rounded-2xl border border-white/10 bg-black/40 p-4 text-sm text-white outline-none placeholder:text-gray-600 focus:border-purple-500"
          />

          {/* Duration */}
          <div className="mt-6">
            <p className="mb-3 text-sm font-medium">Video Duration</p>

            <div className="grid grid-cols-3 gap-3">
              {["30", "60", "120"].map((item) => (
                <button
                  key={item}
                  onClick={() => setDuration(item)}
                  className={`rounded-xl border py-4 text-sm font-bold transition ${
                    duration === item
                      ? "border-purple-500 bg-purple-500/20 text-purple-300"
                      : "border-white/10 bg-white/[0.02] text-gray-400"
                  }`}
                >
                  {item} SEC
                </button>
              ))}
            </div>
          </div>

          {/* Generate */}
          <button
            onClick={() =>
              alert(
                `Kingmora AI will generate a ${duration}-second video.`
              )
            }
            className="mt-6 w-full rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 py-4 font-bold shadow-lg shadow-purple-900/30"
          >
            ✦ GENERATE VIDEO
          </button>

          <p className="mt-3 text-center text-xs text-gray-600">
            AI video generation engine will be connected next.
          </p>
        </section>

        {/* Features */}
        <section className="grid gap-4 py-16 md:grid-cols-3">
          {[
            ["🎬", "Cinematic Generation", "Turn your ideas into cinematic scenes."],
            ["🧠", "Story Intelligence", "Automatically break stories into scenes."],
            ["🎥", "30 / 60 / 120 Sec", "Choose the exact video length you want."]
          ].map(([icon, title, text]) => (
            <div
              key={title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
            >
              <div className="text-3xl">{icon}</div>
              <h3 className="mt-4 font-bold">{title}</h3>
              <p className="mt-2 text-sm text-gray-500">{text}</p>
            </div>
          ))}
        </section>

        <footer className="border-t border-white/10 py-8 text-center text-xs text-gray-600">
          © 2026 Kingmora AI — AI Cinematic Studio
        </footer>

      </div>
    </main>
  );
}
