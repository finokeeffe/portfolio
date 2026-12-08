import React, { useState } from "react";
import "./style.css";

const TOOLKIT_ITEMS = [
  {
    name: "Logic Pro",
    category: "DAW & Production",
    group: "audio",
    badge: "Primary DAW",
    detail:
      "Core digital audio workstation for multitrack guitar recording, synth arrangement, Foley layering, and game audio stem mastering.",
  },
  {
    name: "Alchemy",
    category: "Granular & Spectral Synth",
    group: "synths",
    badge: "Sample Morphing",
    detail:
      "Deep granular, additive, and spectral resynthesis engine used to transform acoustic recordings into evolving cinematic pads.",
  },
  {
    name: "Valhalla Supermassive",
    category: "Spatial FX & Reverb",
    group: "fx",
    badge: "Space-Time DSP",
    detail:
      "Go-to spatial plugin for massive feedback delays, lush cosmic reverbs, and otherworldly swells suited for sci-fi and desert atmospheres.",
  },
  {
    name: "Vital",
    category: "Wavetable Synthesizer",
    group: "synths",
    badge: "Spectral Warping",
    detail:
      "Visual spectral-warping wavetable synth with custom LFO routing for designing sci-fi UI telemetry, basses, and animated textures.",
  },
  {
    name: "Universal Audio & Analog Machines",
    category: "Analog Modeling & Preamp",
    group: "fx",
    badge: "UAD / Tape & Tube",
    detail:
      "Classic analog console, tape saturation, and studio hardware modeling for adding warmth and cohesion to digital synths and guitar stems.",
  },
  {
    name: "Amigo Sampler",
    category: "Lo-Fi & Breakbeat Sampler",
    group: "synths",
    badge: "8-Bit / Amiga Crunch",
    detail:
      "Retro Commodore Amiga-style crunch, pitch-shifting, and cyclic time-stretching sampler for gritty arcade percussion and characterful loops.",
  },
  {
    name: "Esse",
    category: "Sound Design Plugin",
    group: "fx",
    badge: "Experimental DSP",
    detail:
      "Specialized tonal and texture-shaping plugin used to sculpt unique transients and characterful harmonic layers.",
  },
  {
    name: "Strudel",
    category: "Live-Coded Music",
    group: "audio",
    badge: "Algorithmic Patterns",
    link: "https://strudel.cc/",
    detail:
      "Browser-based live-coding environment (TidalCycles port) where code meets music—writing algorithmic polyrhythms and generative synth patterns.",
  },
  {
    name: "Roland 50 Studio",
    category: "Web Synth Studio",
    group: "synths",
    badge: "808 • 303 • SH-101",
    link: "https://roland50.studio/",
    detail:
      "Interactive tribute to legendary Roland hardware (TR-808, TB-303, SH-101, Jupiter-8)—syncing classic acid, synth, and drum machine grooves.",
  },
  {
    name: "Unreal Engine & Unity",
    category: "Game Engines",
    group: "gamedev",
    badge: "C++ & C# Systems",
    detail:
      "Building playable worlds, gameplay mechanics, physics, and interactive audio triggers across 3D and arcade projects.",
  },
  {
    name: "Blender",
    category: "3D Modeling & Lighting",
    group: "gamedev",
    badge: "3D Asset Pipeline",
    detail:
      "Hard-surface modeling, environment props, UV unwrapping, shading, and atmospheric lighting studies for game scenes.",
  },
  {
    name: "C++ & C#",
    category: "Gameplay Programming",
    group: "gamedev",
    badge: "Core Languages",
    detail:
      "Writing clean object-oriented gameplay logic, state machines, player controllers, and interactive game systems.",
  },
];

const FILTERS = [
  { id: "all", label: "Full Stack & Studio" },
  { id: "synths", label: "Synths & Samplers" },
  { id: "fx", label: "Spatial FX & Analog" },
  { id: "audio", label: "DAW & Live Coding" },
  { id: "gamedev", label: "Engines, Code & 3D" },
];

export const ToolkitMatrix = ({ defaultFilter = "all", hideHeader = false }) => {
  const [filter, setFilter] = useState(defaultFilter);
  const [selectedTool, setSelectedTool] = useState(TOOLKIT_ITEMS[0]);

  const visibleItems =
    filter === "all"
      ? TOOLKIT_ITEMS
      : TOOLKIT_ITEMS.filter((item) => item.group === filter);

  return (
    <div className="toolkit_matrix">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3">
        {!hideHeader && (
          <div>
            <span className="toolkit_eyebrow">
              FAVOURITE TOOLS, SYNTHS, PLUGINS &amp; ENGINES
            </span>
            <h4 className="toolkit_heading mb-0">
              Studio Rack &amp; Technical Toolkit
            </h4>
          </div>
        )}

        <div className="d-flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`toolkit_filter_btn ${filter === f.id ? "active" : ""}`}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Tool Pills / Modules Grid */}
      <div className="toolkit_grid">
        {visibleItems.map((item) => {
          const isSelected = selectedTool?.name === item.name;
          return (
            <button
              key={item.name}
              type="button"
              className={`toolkit_chip ${isSelected ? "active" : ""}`}
              onClick={() => setSelectedTool(item)}
              onMouseEnter={() => setSelectedTool(item)}
            >
              <div className="d-flex justify-content-between align-items-center w-100 mb-1">
                <span className="chip_cat">{item.category}</span>
                <span className="chip_badge">{item.badge}</span>
              </div>
              <div className="d-flex justify-content-between align-items-center w-100">
                <span className="chip_name">{item.name}</span>
                {item.link && <span className="chip_ext">↗</span>}
              </div>
            </button>
          );
        })}
      </div>

      {/* Live Inspector Readout Bar */}
      {selectedTool && (
        <div className="toolkit_readout mt-3 d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
          <div>
            <div className="d-flex align-items-center gap-2 mb-1">
              <strong className="readout_name">{selectedTool.name}</strong>
              <span className="readout_tag">{selectedTool.category}</span>
            </div>
            <p className="readout_desc mb-0">{selectedTool.detail}</p>
          </div>
          {selectedTool.link && (
            <a
              href={selectedTool.link}
              target="_blank"
              rel="noopener noreferrer"
              className="toolkit_launch_btn flex-shrink-0"
            >
              Launch {selectedTool.name} ↗
            </a>
          )}
        </div>
      )}
    </div>
  );
};
