"use client";

import { useState } from "react";

export default function Home() {
  const [duration, setDuration] = useState("30");
  const [style, setStyle] = useState("Cinematic");
  const [ratio, setRatio] = useState("16:9");
  const [prompt, setPrompt] = useState("");
  const [generating, setGenerating] = useState(false);

  const generateVideo = () => {
    if (!prompt.trim()) {
      alert("Pehle apna video idea ya script likho.");
      return;
    }

    setGenerating(true);

    setTimeout(() => {
      setGenerating(false);
      alert(
        `Video project ready!\nDuration: ${duration}s\nStyle: ${style}\nRatio: ${ratio}`
      );
    }, 1500);
  };

  return (
    <main className="kingmora-page">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="brand">
          <div className="brand-icon">K</div>
          <span>KINGMORA</span>
          <small>AI</small>
        </div>

        <div className="nav-links">
          <a href="#create">Create</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
        </div>

        <button className="login-btn">Sign In</button>
      </nav>

      {/* HERO */}
      <section className="hero" id="create">

        <div className="hero-glow glow-one"></div>
        <div className="hero-glow glow-two"></div>

        <div className="hero-content">
          <div className="badge">
            <span className="pulse"></span>
            AI CINEMATIC STUDIO
          </div>

          <h1>
            Turn your ideas into
            <span> cinematic videos.</span>
          </h1>

          <p>
            Write a story, describe a scene, or paste your script.
            Kingmora AI transforms your imagination into cinematic
            video experiences.
          </p>
        </div>

        {/* GENERATOR */}
        <div className="generator-card">

          <div className="card-top">
            <div>
              <h2>Create your video</h2>
              <p>Describe what you want to see.</p>
            </div>

            <div className="ai-status">
              <span></span>
              AI READY
            </div>
          </div>

          {/* PROMPT */}
          <div className="prompt-box">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Example: A futuristic city at night, flying cars moving between skyscrapers, cinematic camera movement..."
            />

            <div className="prompt-bottom">
              <span>{prompt.length} characters</span>
              <span>✨ AI optimized</span>
            </div>
          </div>

          {/* OPTIONS */}
          <div className="options-grid">

            <div className="option">
              <label>Duration</label>
              <div className="button-row">
                {["30", "60", "120"].map((item) => (
                  <button
                    key={item}
                    className={duration === item ? "active" : ""}
                    onClick={() => setDuration(item)}
                  >
                    {item}s
                  </button>
                ))}
              </div>
            </div>

            <div className="option">
              <label>Style</label>
              <select
                value={style}
                onChange={(e) => setStyle(e.target.value)}
              >
                <option>Cinematic</option>
                <option>Realistic</option>
                <option>Anime</option>
                <option>Sci-Fi</option>
                <option>Fantasy</option>
                <option>3D Animation</option>
              </select>
            </div>

            <div className="
