"use client";

import { useState } from "react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [duration, setDuration] = useState("30");
  const [generating, setGenerating] = useState(false);

  const generateVideo = () => {
    if (!prompt.trim()) {
      alert("Pehle video prompt likho!");
      return;
    }

    setGenerating(true);

    setTimeout(() => {
      setGenerating(false);
      alert("Video generation system ready! API connect karne ke baad actual video generate hogi.");
    }, 1500);
  };

  return (
    <main className="kingmora">
      <nav className="navbar">
        <div className="logo">
          <span className="logo-icon">K</span>
          <span>Kingmora AI</span>
        </div>

        <div className="nav-links">
          <a href="#create">Create</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
        </div>
      </nav>

      <section className="hero" id="create">
        <div className="badge">✦ AI CINEMATIC VIDEO GENERATOR</div>

        <h1>
          Turn Your Ideas Into
          <span> Cinematic Videos</span>
        </h1>

        <p>
          Write your story, choose the duration and let Kingmora AI
          transform your idea into a cinematic video.
        </p>

        <div className="generator">
          <label>Describe your video</label>

          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Example: A futuristic hero walks through a neon city while a massive spaceship appears in the sky..."
          />

          <div className="options">
            <div>
              <label>Duration</label>

              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
              >
                <option value="30">30 Seconds</option>
                <option value="60">60 Seconds</option>
                <option value="120">120 Seconds</option>
              </select>
            </div>

            <button onClick={generateVideo} disabled={generating}>
              {generating ? "Creating..." : "Generate Video ✦"}
            </button>
          </div>
        </div>
      </section>

      <section className="features" id="features">
        <div className="feature">
          <div>🎬</div>
          <h3>Cinematic Generation</h3>
          <p>Create cinematic scenes from simple text prompts.</p>
        </div>

        <div className="feature">
          <div>🧠</div>
          <h3>AI Story Understanding</h3>
          <p>Turn your story into connected scenes and visuals.</p>
        </div>

        <div className="feature">
          <div>⚡</div>
          <h3>30–120 Seconds</h3>
          <p>Choose the video duration that fits your idea.</p>
        </div>
      </section>

      <footer>
        <strong>Kingmora AI</strong>
        <span>AI-powered cinematic filmmaking platform</span>
      </footer>
    </main>
  );
}
