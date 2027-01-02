import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";
import "./style.css";
import {
  useStandaloneHiltonDubEngine,
  HiltonDubChamberLauncher,
  HiltonDubChamberRack,
} from "../hiltonDubChamber";

/**
 * Custom Wireframe Event Horizon FO-2 Emblem SVG (Roland Jupiter-X Inspired)
 */
export function EventHorizonEmblem({ size = 58 }) {
  return (
    <svg
      viewBox="0 0 56 56"
      width={size}
      height={size}
      className="flux_osc_emblem jx_emblem"
      aria-hidden="true"
    >
      {/* Brushed aluminum & dark chassis frame */}
      <rect x="2" y="2" width="52" height="52" rx="8" className="emblem_frame" />
      {/* Jupiter Orange top header bar accent */}
      <path
        d="M 7 8.5 H 49"
        stroke="#ff5a1f"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Event Horizon Dual Orbit Rings */}
      <ellipse
        cx="28"
        cy="30"
        rx="18.5"
        ry="11"
        className="jx_emblem_orbit"
      />
      <circle cx="28" cy="30" r="12" className="jx_emblem_ring" />
      {/* Horizon Pad Wave */}
      <path
        d="M 10 30 C 16 19, 22.5 19, 28 30 C 33.5 41, 40 41, 46 30"
        className="jx_emblem_wave"
      />
      {/* Core Singularity Node */}
      <circle cx="28" cy="30" r="3.2" className="jx_emblem_core" />
    </svg>
  );
}

/**
 * Reusable ATLANTIS + EVENT HORIZON FO-2 Aligned Wordmark
 * Stretches "A T L A N T I S" in glowing cyan caps flush across the exact width of "EVENT HORIZON".
 */
export function EventHorizonBrandTitle({ className = "" }) {
  return (
    <span
      className={`d-inline-flex align-items-end gap-2 ${className}`.trim()}
    >
      <span className="jx_eh_aligned_group">
        <span className="jx_atlantis_justified" aria-label="ATLANTIS">
          {"ATLANTIS".split("").map((ch, idx) => (
            <span key={idx}>{ch}</span>
          ))}
        </span>
        <span className="jx_eh_wordmark">EVENT HORIZON</span>
      </span>
      <span className="jx_fo2_badge">FO-2</span>
    </span>
  );
}

/**
 * 24-Note Piano Roll Pitch Register (C3 = MIDI 48 up to B4 = MIDI 71)
 * Ordered top-to-bottom (B4 down to C3) for standard DAW piano roll layout.
 */
const NOTE_NAMES = [
  "C",
  "Db",
  "D",
  "Eb",
  "E",
  "F",
  "Gb",
  "G",
  "Ab",
  "A",
  "Bb",
  "B",
];

const BLACK_KEY_INDICES = new Set([1, 3, 6, 8, 10]);

export const PIANO_ROLL_NOTES = Array.from({ length: 24 }, (_, idx) => {
  const midi = 71 - idx; // 71 (B4) down to 48 (C3)
  const semitone = midi % 12;
  const octave = Math.floor(midi / 12) - 1;
  const name = `${NOTE_NAMES[semitone]}${octave}`;
  const isBlack = BLACK_KEY_INDICES.has(semitone);
  return { midi, name, noteClass: NOTE_NAMES[semitone], octave, isBlack };
});

// 4 Sections x 8 Bars = 32 Bars Total. Each bar has 2 half-bar steps = 16 steps per section (64 steps total).
export const TOTAL_BARS = 32;
export const STEPS_PER_BAR = 2;
export const STEPS_PER_SECTION = 16; // 8 bars * 2 steps/bar
export const TOTAL_STEPS = TOTAL_BARS * STEPS_PER_BAR; // 64 steps

export const SECTIONS = [
  { id: 0, code: "SEC A", label: "Bars 1–8", startBar: 1, endBar: 8 },
  { id: 1, code: "SEC B", label: "Bars 9–16", startBar: 9, endBar: 16 },
  { id: 2, code: "SEC C", label: "Bars 17–24", startBar: 17, endBar: 24 },
  { id: 3, code: "SEC D", label: "Bars 25–32", startBar: 25, endBar: 32 },
];

// One-click Chord Stamp Voicings (intervals in semitones above clicked root note)
export const CHORD_STAMPS = [
  { id: "single", label: "1-Note", intervals: [0] },
  { id: "min9", label: "m9", intervals: [0, 3, 7, 10, 14] },
  { id: "maj9", label: "maj9", intervals: [0, 4, 7, 11, 14] },
  { id: "min11", label: "m11", intervals: [0, 3, 7, 10, 17] },
  { id: "maj7s11", label: "maj7#11", intervals: [0, 4, 7, 11, 18] },
  { id: "9sus4", label: "9sus4", intervals: [0, 5, 7, 10, 14] },
];

/**
 * DRIFT 1 — 32-Bar Spacious Call & Response (Dm9 on Bar 1 -> Open Space -> Cm9 on Bar 5)
 * Leaves 2 bars of open space after each 2-bar chord so delay, reverb & Cosmic Flux breathe.
 */
const DRIFT_1_BLOCKS = [
  // SECTION A: BARS 1–8 (Question: Dm9 on Bar 1 • Answer: Cm9 on Bar 5)
  { startBar: 1, endBar: 2, chordName: "Dm9", notes: [50, 53, 57, 60, 64] },
  { startBar: 5, endBar: 6, chordName: "Cm9", notes: [48, 51, 55, 58, 62] },

  // SECTION B: BARS 9–16 (Question repeats: Dm9 on Bar 9 • Warm Evolved Answer: Bbmaj9 on Bar 13)
  { startBar: 9, endBar: 10, chordName: "Dm9", notes: [50, 53, 57, 60, 64] },
  { startBar: 13, endBar: 14, chordName: "Bbmaj9", notes: [58, 60, 62, 65, 69] },

  // SECTION C: BARS 17–24 (Deep Subdominant Call: Gm11 on Bar 17 • Lydian Answer: Ebmaj9 on Bar 21)
  { startBar: 17, endBar: 18, chordName: "Gm11", notes: [55, 58, 60, 62, 65] },
  { startBar: 21, endBar: 22, chordName: "Ebmaj9", notes: [51, 55, 58, 62, 65] },

  // SECTION D: BARS 25–32 (Return Call: Dm9 on Bar 25 • Turnaround Resolution: Am11 -> Cm9)
  { startBar: 25, endBar: 26, chordName: "Dm9", notes: [50, 53, 57, 60, 64] },
  { startBar: 29, endBar: 30, chordName: "Am11", notes: [57, 60, 62, 64, 67] },
  { startBar: 31, endBar: 31, chordName: "Cm9", notes: [48, 51, 55, 58, 62] },
];

/**
 * DRIFT 2 — 32-Bar Deep Ocean Call & Response (Fm9 on Bar 1 -> Open Space -> Ebm9 / Dbmaj9 on Bar 5)
 */
const DRIFT_2_BLOCKS = [
  // SECTION A: BARS 1–8
  { startBar: 1, endBar: 2, chordName: "Fm9", notes: [53, 56, 60, 63, 67] },
  { startBar: 5, endBar: 6, chordName: "Ebm9", notes: [51, 54, 58, 61, 65] },

  // SECTION B: BARS 9–16
  { startBar: 9, endBar: 10, chordName: "Fm9", notes: [53, 56, 60, 63, 67] },
  { startBar: 13, endBar: 14, chordName: "Dbmaj9", notes: [49, 53, 56, 60, 63] },

  // SECTION C: BARS 17–24
  { startBar: 17, endBar: 18, chordName: "Bbm11", notes: [58, 61, 65, 68, 63] },
  { startBar: 21, endBar: 22, chordName: "Abmaj9", notes: [56, 60, 63, 67, 70] },

  // SECTION D: BARS 25–32
  { startBar: 25, endBar: 26, chordName: "Dbmaj7#11", notes: [49, 56, 60, 65, 67] },
  { startBar: 29, endBar: 30, chordName: "Cm11", notes: [48, 55, 58, 63, 65] },
];

/**
 * DRIFT 3 — 32-Bar Midnight Horizon Call & Response (Cm9 on Bar 1 -> Open Space -> Bbm9 / Abmaj7#11)
 */
const DRIFT_3_BLOCKS = [
  // SECTION A: BARS 1–8
  { startBar: 1, endBar: 2, chordName: "Cm9", notes: [48, 51, 55, 58, 62] },
  { startBar: 5, endBar: 6, chordName: "Bbm9", notes: [58, 61, 65, 68, 70] },

  // SECTION B: BARS 9–16
  { startBar: 9, endBar: 10, chordName: "Cm9", notes: [48, 51, 55, 58, 62] },
  { startBar: 13, endBar: 14, chordName: "Abmaj7#11", notes: [56, 60, 62, 63, 67] },

  // SECTION C: BARS 17–24
  { startBar: 17, endBar: 18, chordName: "Fm11", notes: [53, 56, 60, 63, 70] },
  { startBar: 21, endBar: 22, chordName: "Ebmaj9", notes: [51, 55, 58, 62, 65] },

  // SECTION D: BARS 25–32
  { startBar: 25, endBar: 26, chordName: "Abmaj9", notes: [56, 60, 63, 67, 70] },
  { startBar: 29, endBar: 30, chordName: "Gm11", notes: [55, 58, 60, 62, 65] },
];

/**
 * DRIFT 4 — 32-Bar Celestial Echo Call & Response (Am9 on Bar 1 -> Open Space -> Gm9 / Fmaj7#11)
 */
const DRIFT_4_BLOCKS = [
  // SECTION A: BARS 1–8
  { startBar: 1, endBar: 2, chordName: "Am9", notes: [57, 60, 64, 67, 71] },
  { startBar: 5, endBar: 6, chordName: "Gm9", notes: [55, 58, 62, 65, 69] },

  // SECTION B: BARS 9–16
  { startBar: 9, endBar: 10, chordName: "Am9", notes: [57, 60, 64, 67, 71] },
  { startBar: 13, endBar: 14, chordName: "Fmaj7#11", notes: [53, 57, 60, 64, 69] },

  // SECTION C: BARS 17–24
  { startBar: 17, endBar: 18, chordName: "Dm11", notes: [50, 55, 57, 60, 65] },
  { startBar: 21, endBar: 22, chordName: "Cmaj9", notes: [48, 52, 55, 59, 62] },

  // SECTION D: BARS 25–32
  { startBar: 25, endBar: 26, chordName: "Fmaj9", notes: [53, 57, 60, 64, 67] },
  { startBar: 29, endBar: 30, chordName: "Em11", notes: [52, 55, 59, 62, 66] },
];

/**
 * LUSH 1 — 32-Bar Continuous Pad Progression (Fm9 / Dbmaj9 / Abmaj9)
 */
const LUSH_1_BLOCKS = [
  // SECTION A: BARS 1–8
  { startBar: 1, endBar: 2, chordName: "Fm9", notes: [53, 56, 60, 63, 67] },
  { startBar: 3, endBar: 4, chordName: "Dbmaj9", notes: [49, 53, 56, 60, 63] },
  { startBar: 5, endBar: 6, chordName: "Bbm9", notes: [58, 61, 65, 68, 70] },
  { startBar: 7, endBar: 8, chordName: "Cm11", notes: [48, 55, 58, 63, 65] },

  // SECTION B: BARS 9–16
  { startBar: 9, endBar: 10, chordName: "Fm11", notes: [53, 58, 60, 63, 68] },
  { startBar: 11, endBar: 12, chordName: "Eb6/9", notes: [51, 55, 58, 60, 65] },
  { startBar: 13, endBar: 14, chordName: "Abmaj9", notes: [56, 60, 63, 67, 70] },
  { startBar: 15, endBar: 16, chordName: "G7sus4", notes: [55, 60, 62, 65, 69] },

  // SECTION C: BARS 17–24
  { startBar: 17, endBar: 18, chordName: "Dbmaj9", notes: [49, 53, 56, 60, 63] },
  { startBar: 19, endBar: 20, chordName: "Cm9", notes: [48, 51, 55, 58, 62] },
  { startBar: 21, endBar: 22, chordName: "Bbm11", notes: [58, 61, 65, 68, 63] },
  { startBar: 23, endBar: 24, chordName: "Eb9sus4", notes: [51, 56, 58, 61, 65] },

  // SECTION D: BARS 25–32
  { startBar: 25, endBar: 26, chordName: "Fm9", notes: [53, 56, 60, 63, 67] },
  { startBar: 27, endBar: 28, chordName: "Abmaj9/Eb", notes: [51, 56, 60, 67, 70] },
  { startBar: 29, endBar: 30, chordName: "Dbmaj7#11", notes: [49, 56, 60, 65, 67] },
  { startBar: 31, endBar: 32, chordName: "Cm9", notes: [48, 51, 55, 58, 62] },
];

/**
 * LUSH 2 — 32-Bar Nocturnal Drift Progression (Dm9 / Bbmaj9 / Ebmaj9)
 */
const LUSH_2_BLOCKS = [
  // SECTION A: BARS 1–8
  { startBar: 1, endBar: 2, chordName: "Dm9", notes: [50, 53, 57, 60, 64] },
  { startBar: 3, endBar: 4, chordName: "Bbmaj9", notes: [58, 60, 62, 65, 69] },
  { startBar: 5, endBar: 6, chordName: "Gm11", notes: [55, 58, 60, 62, 65] },
  { startBar: 7, endBar: 8, chordName: "Am11", notes: [57, 60, 62, 64, 67] },

  // SECTION B: BARS 9–16
  { startBar: 9, endBar: 10, chordName: "Ebmaj9", notes: [51, 55, 58, 62, 65] },
  { startBar: 11, endBar: 12, chordName: "Dm11", notes: [50, 55, 57, 60, 65] },
  { startBar: 13, endBar: 14, chordName: "Cm9", notes: [48, 51, 55, 58, 62] },
  { startBar: 15, endBar: 16, chordName: "A7sus4", notes: [57, 62, 64, 67, 71] },

  // SECTION C: BARS 17–24
  { startBar: 17, endBar: 18, chordName: "Bbmaj7#11", notes: [58, 62, 64, 65, 69] },
  { startBar: 19, endBar: 20, chordName: "Am9", notes: [57, 60, 64, 67, 71] },
  { startBar: 21, endBar: 22, chordName: "Gm9", notes: [55, 58, 62, 65, 69] },
  { startBar: 23, endBar: 24, chordName: "C9sus4", notes: [48, 53, 55, 58, 62] },

  // SECTION D: BARS 25–32
  { startBar: 25, endBar: 26, chordName: "Dm9", notes: [50, 53, 57, 60, 64] },
  { startBar: 27, endBar: 28, chordName: "Fmaj9/C", notes: [48, 53, 57, 64, 67] },
  { startBar: 29, endBar: 30, chordName: "Bbmaj9", notes: [58, 60, 62, 65, 69] },
  { startBar: 31, endBar: 32, chordName: "Am9", notes: [57, 60, 64, 67, 71] },
];

/**
 * LUSH 3 — 32-Bar Deep Horizon Progression (Cm9 / Abmaj9 / Dbmaj7#11)
 */
const LUSH_3_BLOCKS = [
  // SECTION A: BARS 1–8
  { startBar: 1, endBar: 2, chordName: "Cm9", notes: [48, 51, 55, 58, 62] },
  { startBar: 3, endBar: 4, chordName: "Abmaj9", notes: [56, 60, 63, 67, 70] },
  { startBar: 5, endBar: 6, chordName: "Fm11", notes: [53, 56, 60, 63, 70] },
  { startBar: 7, endBar: 8, chordName: "G7sus4", notes: [55, 60, 62, 65, 70] },

  // SECTION B: BARS 9–16
  { startBar: 9, endBar: 10, chordName: "Dbmaj7#11", notes: [49, 53, 56, 60, 67] },
  { startBar: 11, endBar: 12, chordName: "Cm11", notes: [48, 53, 55, 58, 63] },
  { startBar: 13, endBar: 14, chordName: "Bbm9", notes: [58, 60, 61, 65, 68] },
  { startBar: 15, endBar: 16, chordName: "Eb9sus4", notes: [51, 56, 58, 61, 65] },

  // SECTION C: BARS 17–24
  { startBar: 17, endBar: 18, chordName: "Abmaj9", notes: [56, 60, 63, 67, 70] },
  { startBar: 19, endBar: 20, chordName: "Gm9", notes: [55, 58, 62, 65, 69] },
  { startBar: 21, endBar: 22, chordName: "Fm9", notes: [53, 56, 60, 63, 67] },
  { startBar: 23, endBar: 24, chordName: "Bb9sus4", notes: [58, 60, 63, 65, 68] },

  // SECTION D: BARS 25–32
  { startBar: 25, endBar: 26, chordName: "Cm9", notes: [48, 51, 55, 58, 62] },
  { startBar: 27, endBar: 28, chordName: "Ebmaj9", notes: [51, 55, 58, 62, 65] },
  { startBar: 29, endBar: 30, chordName: "Abmaj7#11", notes: [56, 60, 62, 63, 67] },
  { startBar: 31, endBar: 32, chordName: "Gm11", notes: [55, 58, 60, 62, 65] },
];

export const PROGRESSION_CATEGORIES = [
  {
    id: "horizon",
    label: "HORIZON Q&A",
    description:
      "Spacious Call & Response (Bar 1 Question → Open Space → Bar 5 Answer)",
  },
  {
    id: "lush",
    label: "LUSH FLOW",
    description: "Continuous 2-Bar Evolving Pad Progressions",
  },
];

export const CHORD_PROGRESSION_PRESETS = [
  {
    id: "drift-1",
    category: "horizon",
    familyId: "dm-cm",
    name: "Drift 1",
    code: "D1",
    subtitle: "Dm9 (Bar 1) • Space • Cm9 (Bar 5) • Bbmaj9",
    bpm: 162,
    blocks: DRIFT_1_BLOCKS,
  },
  {
    id: "drift-2",
    category: "horizon",
    familyId: "fm-ebm",
    name: "Drift 2",
    code: "D2",
    subtitle: "Fm9 (Bar 1) • Space • Ebm9 (Bar 5) • Dbmaj9",
    bpm: 164,
    blocks: DRIFT_2_BLOCKS,
  },
  {
    id: "drift-3",
    category: "horizon",
    familyId: "cm-bbm",
    name: "Drift 3",
    code: "D3",
    subtitle: "Cm9 (Bar 1) • Space • Bbm9 (Bar 5) • Abmaj7#11",
    bpm: 164,
    blocks: DRIFT_3_BLOCKS,
  },
  {
    id: "drift-4",
    category: "horizon",
    familyId: "am-gm",
    name: "Drift 4",
    code: "D4",
    subtitle: "Am9 (Bar 1) • Space • Gm9 (Bar 5) • Fmaj7#11",
    bpm: 160,
    blocks: DRIFT_4_BLOCKS,
  },
  {
    id: "lush-1",
    category: "lush",
    familyId: "fm-ebm",
    name: "Lush 1",
    code: "L1",
    subtitle: "Fm9 • Dbmaj9 • Abmaj9 (Continuous)",
    bpm: 164,
    blocks: LUSH_1_BLOCKS,
  },
  {
    id: "lush-2",
    category: "lush",
    familyId: "dm-cm",
    name: "Lush 2",
    code: "L2",
    subtitle: "Dm9 • Bbmaj9 • Ebmaj9 (Continuous)",
    bpm: 162,
    blocks: LUSH_2_BLOCKS,
  },
  {
    id: "lush-3",
    category: "lush",
    familyId: "cm-bbm",
    name: "Lush 3",
    code: "L3",
    subtitle: "Cm9 • Abmaj9 • Dbmaj7#11 (Continuous)",
    bpm: 166,
    blocks: LUSH_3_BLOCKS,
  },
];

// Color-Coded Harmonic Chord Families for the Live Chord Pads Palette
// Grouped into 3 intuitive harmonic roles:
// - "call" (Cyan): Primary Bar 1 Question / Home Minor 9th & 11th Chords
// - "answer" (Mint): Natural Bar 5 / Bar 13 Parallel Minor & Relative Major Answer Chords
// - "resolve" (Amber): Turnaround, Lydian #11 & Sus4 Tension/Resolution Chords
export const HARMONIC_FAMILIES = [
  {
    id: "dm-cm",
    label: "Dm9 ↔ Cm9",
    title: "D Minor / C Minor Parallel Call & Response",
    chords: [
      {
        id: "dm-call-1",
        role: "call",
        tag: "CALL • BAR 1",
        chordName: "Dm9",
        notes: [50, 53, 57, 60, 64],
        pairsWith: ["Cm9", "Bbmaj9", "Gm11", "Am11"],
      },
      {
        id: "dm-call-2",
        role: "call",
        tag: "CALL • DEEP",
        chordName: "Gm11",
        notes: [55, 58, 60, 62, 65],
        pairsWith: ["Ebmaj9", "Cm9", "Am11", "Dm9"],
      },
      {
        id: "dm-ans-1",
        role: "answer",
        tag: "ANSWER • BAR 5",
        chordName: "Cm9",
        notes: [48, 51, 55, 58, 62],
        pairsWith: ["Dm9", "Bbmaj9", "Ebmaj9", "Gm11"],
      },
      {
        id: "dm-ans-2",
        role: "answer",
        tag: "ANSWER • BAR 13",
        chordName: "Bbmaj9",
        notes: [58, 60, 62, 65, 69],
        pairsWith: ["Dm9", "Cm9", "Am11", "Gm11"],
      },
      {
        id: "dm-ans-3",
        role: "answer",
        tag: "ANSWER • LYDIAN",
        chordName: "Ebmaj9",
        notes: [51, 55, 58, 62, 65],
        pairsWith: ["Gm11", "Dm9", "Cm9", "Am11"],
      },
      {
        id: "dm-res-1",
        role: "resolve",
        tag: "RESOLVE • TURN",
        chordName: "Am11",
        notes: [57, 60, 62, 64, 67],
        pairsWith: ["Dm9", "Cm9", "Bbmaj9"],
      },
      {
        id: "dm-res-2",
        role: "resolve",
        tag: "RESOLVE • LIFT",
        chordName: "Fmaj9/C",
        notes: [48, 53, 57, 64, 67],
        pairsWith: ["Bbmaj9", "Dm9", "Cm9"],
      },
      {
        id: "dm-res-3",
        role: "resolve",
        tag: "RESOLVE • SUS4",
        chordName: "C9sus4",
        notes: [48, 53, 55, 58, 62],
        pairsWith: ["Dm9", "Bbmaj9", "Gm11"],
      },
    ],
  },
  {
    id: "fm-ebm",
    label: "Fm9 ↔ Ebm9",
    title: "F Minor / Eb Minor / Db Major Deep Ocean Drift",
    chords: [
      {
        id: "fm-call-1",
        role: "call",
        tag: "CALL • BAR 1",
        chordName: "Fm9",
        notes: [53, 56, 60, 63, 67],
        pairsWith: ["Ebm9", "Dbmaj9", "Bbm11", "Cm11"],
      },
      {
        id: "fm-call-2",
        role: "call",
        tag: "CALL • DEEP",
        chordName: "Bbm11",
        notes: [58, 61, 65, 68, 63],
        pairsWith: ["Abmaj9", "Dbmaj9", "Fm9", "Cm11"],
      },
      {
        id: "fm-ans-1",
        role: "answer",
        tag: "ANSWER • BAR 5",
        chordName: "Ebm9",
        notes: [51, 54, 58, 61, 65],
        pairsWith: ["Fm9", "Dbmaj9", "Abmaj9"],
      },
      {
        id: "fm-ans-2",
        role: "answer",
        tag: "ANSWER • BAR 13",
        chordName: "Dbmaj9",
        notes: [49, 53, 56, 60, 63],
        pairsWith: ["Fm9", "Cm11", "Bbm11", "Abmaj9"],
      },
      {
        id: "fm-ans-3",
        role: "answer",
        tag: "ANSWER • WARM",
        chordName: "Abmaj9",
        notes: [56, 60, 63, 67, 70],
        pairsWith: ["Fm9", "Dbmaj7#11", "Cm11"],
      },
      {
        id: "fm-res-1",
        role: "resolve",
        tag: "RESOLVE • LIFT",
        chordName: "Dbmaj7#11",
        notes: [49, 56, 60, 65, 67],
        pairsWith: ["Cm11", "Fm9", "Abmaj9"],
      },
      {
        id: "fm-res-2",
        role: "resolve",
        tag: "RESOLVE • TURN",
        chordName: "Cm11",
        notes: [48, 55, 58, 63, 65],
        pairsWith: ["Fm9", "Dbmaj9", "Ebm9"],
      },
      {
        id: "fm-res-3",
        role: "resolve",
        tag: "RESOLVE • SUS4",
        chordName: "Eb9sus4",
        notes: [51, 56, 58, 61, 65],
        pairsWith: ["Fm9", "Dbmaj9", "Abmaj9"],
      },
    ],
  },
  {
    id: "cm-bbm",
    label: "Cm9 ↔ Bbm9",
    title: "C Minor / Bb Minor / Ab Lydian Midnight Horizon",
    chords: [
      {
        id: "cm-call-1",
        role: "call",
        tag: "CALL • BAR 1",
        chordName: "Cm9",
        notes: [48, 51, 55, 58, 62],
        pairsWith: ["Bbm9", "Abmaj7#11", "Fm11", "Gm11"],
      },
      {
        id: "cm-call-2",
        role: "call",
        tag: "CALL • DEEP",
        chordName: "Fm11",
        notes: [53, 56, 60, 63, 70],
        pairsWith: ["Ebmaj9", "Abmaj9", "Gm11", "Cm9"],
      },
      {
        id: "cm-ans-1",
        role: "answer",
        tag: "ANSWER • BAR 5",
        chordName: "Bbm9",
        notes: [58, 61, 65, 68, 70],
        pairsWith: ["Cm9", "Abmaj7#11", "Ebmaj9"],
      },
      {
        id: "cm-ans-2",
        role: "answer",
        tag: "ANSWER • BAR 13",
        chordName: "Abmaj7#11",
        notes: [56, 60, 62, 63, 67],
        pairsWith: ["Cm9", "Gm11", "Fm11"],
      },
      {
        id: "cm-ans-3",
        role: "answer",
        tag: "ANSWER • WARM",
        chordName: "Ebmaj9",
        notes: [51, 55, 58, 62, 65],
        pairsWith: ["Cm9", "Abmaj9", "Gm11"],
      },
      {
        id: "cm-res-1",
        role: "resolve",
        tag: "RESOLVE • LIFT",
        chordName: "Abmaj9",
        notes: [56, 60, 63, 67, 70],
        pairsWith: ["Gm11", "Cm9", "Fm11"],
      },
      {
        id: "cm-res-2",
        role: "resolve",
        tag: "RESOLVE • TURN",
        chordName: "Gm11",
        notes: [55, 58, 60, 62, 65],
        pairsWith: ["Cm9", "Abmaj7#11", "Fm11"],
      },
      {
        id: "cm-res-3",
        role: "resolve",
        tag: "RESOLVE • SUS4",
        chordName: "G7sus4",
        notes: [55, 60, 62, 65, 70],
        pairsWith: ["Cm9", "Abmaj9", "Ebmaj9"],
      },
    ],
  },
  {
    id: "am-gm",
    label: "Am9 ↔ Gm9",
    title: "A Minor / G Minor / F Lydian Celestial Echo",
    chords: [
      {
        id: "am-call-1",
        role: "call",
        tag: "CALL • BAR 1",
        chordName: "Am9",
        notes: [57, 60, 64, 67, 71],
        pairsWith: ["Gm9", "Fmaj7#11", "Dm11", "Em11"],
      },
      {
        id: "am-call-2",
        role: "call",
        tag: "CALL • DEEP",
        chordName: "Dm11",
        notes: [50, 55, 57, 60, 65],
        pairsWith: ["Cmaj9", "Fmaj9", "Em11", "Am9"],
      },
      {
        id: "am-ans-1",
        role: "answer",
        tag: "ANSWER • BAR 5",
        chordName: "Gm9",
        notes: [55, 58, 62, 65, 69],
        pairsWith: ["Am9", "Fmaj7#11", "Cmaj9"],
      },
      {
        id: "am-ans-2",
        role: "answer",
        tag: "ANSWER • BAR 13",
        chordName: "Fmaj7#11",
        notes: [53, 57, 60, 64, 69],
        pairsWith: ["Am9", "Em11", "Dm11"],
      },
      {
        id: "am-ans-3",
        role: "answer",
        tag: "ANSWER • WARM",
        chordName: "Cmaj9",
        notes: [48, 52, 55, 59, 62],
        pairsWith: ["Am9", "Fmaj9", "Em11"],
      },
      {
        id: "am-res-1",
        role: "resolve",
        tag: "RESOLVE • LIFT",
        chordName: "Fmaj9",
        notes: [53, 57, 60, 64, 67],
        pairsWith: ["Em11", "Am9", "Dm11"],
      },
      {
        id: "am-res-2",
        role: "resolve",
        tag: "RESOLVE • TURN",
        chordName: "Em11",
        notes: [52, 55, 59, 62, 66],
        pairsWith: ["Am9", "Fmaj7#11", "Dm11"],
      },
      {
        id: "am-res-3",
        role: "resolve",
        tag: "RESOLVE • SUS4",
        chordName: "A7sus4",
        notes: [57, 62, 64, 67, 71],
        pairsWith: ["Dm11", "Fmaj9", "Am9"],
      },
    ],
  },
];

function buildLiveChordPalette(familyId) {
  const family =
    HARMONIC_FAMILIES.find((f) => f.id === familyId) || HARMONIC_FAMILIES[0];
  return family.chords;
}

function buildGridFromBlocks(blocks) {
  const steps = Array.from({ length: TOTAL_STEPS }, () => []);
  const barLabels = Array.from({ length: TOTAL_BARS }, () => "");

  blocks.forEach((b) => {
    for (let bar = b.startBar; bar <= b.endBar; bar++) {
      barLabels[bar - 1] = b.chordName;
      const step0 = (bar - 1) * STEPS_PER_BAR;
      const step1 = step0 + 1;
      steps[step0] = [...b.notes];
      steps[step1] = [...b.notes];
    }
  });

  return { steps, barLabels };
}

function midiToFreq(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// Detect a readable chord label for any painted column of MIDI notes
function inferChordName(midiNotes) {
  if (!midiNotes || midiNotes.length === 0) return "—";
  const sorted = [...midiNotes].sort((a, b) => a - b);
  const rootMidi = sorted[0];
  const rootName = NOTE_NAMES[rootMidi % 12];
  if (sorted.length === 1) return `${rootName}${Math.floor(rootMidi / 12) - 1}`;

  const intervals = new Set(sorted.map((n) => (n - rootMidi) % 12));
  const hasMinor3 = intervals.has(3);
  const hasMajor3 = intervals.has(4);
  const hasSus4 = intervals.has(5);
  const hasMin7 = intervals.has(10);
  const hasMaj7 = intervals.has(11);
  const has9 = intervals.has(2);

  if (hasMinor3 && hasMin7 && has9) return `${rootName}m9`;
  if (hasMajor3 && hasMaj7 && has9) return `${rootName}maj9`;
  if (hasMinor3 && hasMin7) return `${rootName}m7`;
  if (hasMajor3 && hasMaj7) return `${rootName}maj7`;
  if (hasSus4 && hasMin7) return `${rootName}7sus4`;
  if (hasMinor3) return `${rootName}m`;
  if (hasMajor3) return `${rootName}`;
  return `${rootName} (${sorted.length}n)`;
}

// Generate 4-second looping White, Pink, or Brown noise AudioBuffer
function createNoiseBuffer(ctx, type = "pink") {
  const bufferSize = ctx.sampleRate * 4;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const output = buffer.getChannelData(0);

  if (type === "white") {
    for (let i = 0; i < bufferSize; i++) {
      output[i] = (Math.random() * 2 - 1) * 0.38;
    }
  } else if (type === "pink") {
    let b0 = 0,
      b1 = 0,
      b2 = 0,
      b3 = 0,
      b4 = 0,
      b5 = 0,
      b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.969 * b2 + white * 0.153852;
      b3 = 0.8665 * b3 + white * 0.3104856;
      b4 = 0.55 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.016898;
      output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.08;
      b6 = white * 0.115926;
    }
  } else {
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = output[i];
      output[i] *= 1.6;
    }
  }
  return buffer;
}

// Create a lush 3.6-second true-stereo cloud reverb impulse response (Unity-gain normalized, zero clipping)
function createLushReverbImpulse(ctx) {
  const duration = 3.6;
  const length = Math.floor(ctx.sampleRate * duration);
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    let lp1 = 0;
    let lp2 = 0;
    for (let i = 0; i < length; i++) {
      const t = i / length;
      // Smooth bloom fade-in + velvety exponential decay tail
      const env =
        Math.sin(Math.min(1, t * 14) * (Math.PI / 2)) * Math.pow(1 - t, 2.2);
      const raw = (Math.random() * 2 - 1) * env;
      lp1 = lp1 * 0.78 + raw * 0.22;
      lp2 = lp2 * 0.78 + lp1 * 0.22;
      // Normalized to ~0.048 peak so ConvolverNode never clips or distorts
      data[i] = lp2 * 0.048;
    }
  }
  return impulse;
}

// Create a whisper-soft EMT-140 style Studio Gold-Foil Plate Reverb impulse response (Unity-gain normalized)
function createPlateReverbImpulse(ctx) {
  const duration = 2.4;
  const length = Math.floor(ctx.sampleRate * duration);
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    let lp1 = 0;
    let lp2 = 0;
    let lp3 = 0;
    for (let i = 0; i < length; i++) {
      const t = i / length;
      // Soft plate bloom + 3-pole velvet low-pass damping (zero static grain or distortion)
      const env =
        Math.sin(Math.min(1, t * 24) * (Math.PI / 2)) * Math.pow(1 - t, 2.0);
      const raw = (Math.random() * 2 - 1) * env;
      lp1 = lp1 * 0.82 + raw * 0.18;
      lp2 = lp2 * 0.82 + lp1 * 0.18;
      lp3 = lp3 * 0.76 + lp2 * 0.24;
      data[i] = lp3 * 0.044;
    }
  }
  return impulse;
}

// Create a soft, warm vintage Dual-Spring Tank impulse response (Unity-gain normalized)
function createSpringReverbImpulse(ctx) {
  const duration = 1.9;
  const length = Math.floor(ctx.sampleRate * duration);
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
  const tapTimesSec = [0.036, 0.074, 0.115, 0.158, 0.204, 0.252];

  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    let lp1 = 0;
    let lp2 = 0;
    let lp3 = 0;
    for (let i = 0; i < length; i++) {
      const t = i / length;
      const timeSec = i / ctx.sampleRate;
      const env = Math.sin(Math.min(1, t * 28) * (Math.PI / 2)) * Math.pow(1 - t, 2.3);

      // Soft, rounded multi-tap spring coil reflections (no metallic ringing)
      let springEcho = 1.0;
      for (let k = 0; k < tapTimesSec.length; k++) {
        const tapCenter = tapTimesSec[k] + (ch === 1 ? 0.005 : 0);
        const dist = Math.abs(timeSec - tapCenter);
        if (dist < 0.012) {
          springEcho +=
            Math.cos(((timeSec - tapCenter) / 0.012) * (Math.PI / 2)) *
            0.65 *
            Math.pow(0.78, k);
        }
      }

      const raw = (Math.random() * 2 - 1) * env * springEcho;
      // 3-pole warm spring tank low-pass smoothing
      lp1 = lp1 * 0.86 + raw * 0.14;
      lp2 = lp2 * 0.84 + lp1 * 0.16;
      lp3 = lp3 * 0.80 + lp2 * 0.20;
      data[i] = lp3 * 0.046;
    }
  }
  return impulse;
}

// Encode recorded Float32 PCM chunks into a standard 16-bit RIFF WAVE Blob
function encodeFloat32ChunksToWavBlob(chunks, sampleRate = 44100) {
  const totalSamples = chunks.reduce((acc, chunk) => acc + chunk.length, 0);
  const buffer = new ArrayBuffer(44 + totalSamples * 2);
  const view = new DataView(buffer);

  const writeString = (offset, str) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeString(0, "RIFF");
  view.setUint32(4, 36 + totalSamples * 2, true);
  writeString(8, "WAVE");
  writeString(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeString(36, "data");
  view.setUint32(40, totalSamples * 2, true);

  let offset = 44;
  for (const chunk of chunks) {
    for (let i = 0; i < chunk.length; i++) {
      const s = Math.max(-1, Math.min(1, chunk[i]));
      view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
      offset += 2;
    }
  }

  return new Blob([buffer], { type: "audio/wav" });
}

/**
 * Tactile Jupiter-X Style Rotary Potentiometer
 */
function JupiterKnob({
  label,
  subLabel,
  value,
  modulatedValue,
  modulatedDisplay,
  min,
  max,
  step = 1,
  defaultValue,
  displayValue,
  onChange,
  large = false,
  rainbow = false,
  blackWhite = false,
}) {
  const dragRef = useRef({ active: false, startY: 0, startVal: value });
  const [isDragging, setIsDragging] = useState(false);

  const effectiveVal =
    !isDragging && typeof modulatedValue === "number" ? modulatedValue : value;
  const effectiveDisplay =
    !isDragging && modulatedDisplay ? modulatedDisplay : displayValue;

  const normalized = Math.min(
    1,
    Math.max(0, (effectiveVal - min) / (max - min))
  );
  const angleDeg = -135 + normalized * 270;

  const clampAndStep = useCallback(
    (raw) => {
      const clamped = Math.min(max, Math.max(min, raw));
      const stepped = Math.round(clamped / step) * step;
      return Number(stepped.toFixed(4));
    },
    [max, min, step]
  );

  const handlePointerDown = (e) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { active: true, startY: e.clientY, startVal: value };
    setIsDragging(true);
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const deltaY = dragRef.current.startY - e.clientY;
    const deltaVal = (deltaY / 140) * (max - min);
    onChange(clampAndStep(dragRef.current.startVal + deltaVal));
  };

  const handlePointerUp = (e) => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const handleWheel = (e) => {
    e.preventDefault();
    const dir = e.deltaY < 0 ? 1 : -1;
    onChange(clampAndStep(value + ((max - min) / 40) * dir));
  };

  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const arcLength = circumference * 0.75;
  const activeArc = arcLength * normalized;

  return (
    <div
      className={`roland_knob_unit jx_knob_unit ${
        large ? "jx_knob_large" : ""
      } ${rainbow ? "jx_knob_rainbow" : ""} ${
        blackWhite ? "jx_knob_bw" : ""
      } ${isDragging ? "is_dragging_pot" : "is_motorized_pot"}`}
    >
      <div
        className="roland_knob_dial_wrap"
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={Math.round(effectiveVal * 100) / 100}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onWheel={handleWheel}
        onDoubleClick={() => defaultValue !== undefined && onChange(defaultValue)}
        title="Drag up/down or scroll • Double-click to reset"
      >
        <svg className="roland_knob_svg" viewBox="0 0 88 88">
          {rainbow && (
            <defs>
              <linearGradient id="cosmicRainbowArc" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ff3b30" />
                <stop offset="25%" stopColor="#ff9500" />
                <stop offset="50%" stopColor="#00ffa3" />
                <stop offset="75%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#d946ef" />
              </linearGradient>
            </defs>
          )}
          {Array.from({ length: 11 }).map((_, idx) => {
            const tickAngle = (-135 + idx * 27 - 90) * (Math.PI / 180);
            const x1 = 44 + Math.cos(tickAngle) * 39;
            const y1 = 44 + Math.sin(tickAngle) * 39;
            const x2 = 44 + Math.cos(tickAngle) * 42.5;
            const y2 = 44 + Math.sin(tickAngle) * 42.5;
            const isLit = idx / 10 <= normalized + 0.01;
            return (
              <line
                key={idx}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                className={`knob_tick ${isLit ? "lit" : ""}`}
              />
            );
          })}
          <circle
            cx="44"
            cy="44"
            r={radius}
            className="knob_arc_bg"
            strokeDasharray={`${arcLength} ${circumference}`}
            transform="rotate(135 44 44)"
          />
          <circle
            cx="44"
            cy="44"
            r={radius}
            className="knob_arc_active"
            stroke={rainbow ? "url(#cosmicRainbowArc)" : undefined}
            strokeDasharray={`${activeArc} ${circumference}`}
            transform="rotate(135 44 44)"
          />
        </svg>

        <div
          className={`roland_knob_cap ${large ? "jx_silver_cap" : ""} ${
            rainbow ? "jx_rainbow_cap" : ""
          } ${blackWhite ? "jx_bw_cap" : ""}`}
          style={{ transform: `rotate(${angleDeg.toFixed(1)}deg)` }}
        >
          <div className="roland_knob_inner_cap">
            <span className="roland_knob_pointer" />
          </div>
        </div>
      </div>

      <span className="roland_knob_val">{effectiveDisplay}</span>
      <span className="roland_knob_label">{label}</span>
      {subLabel && <span className="roland_knob_sub">{subLabel}</span>}
    </div>
  );
}

/**
 * Tactile Jupiter-X Vertical Envelope Fader Slider (A / D / S / R)
 */
function JupiterVerticalSlider({ label, value, min, max, step = 0.01, displayValue, onChange }) {
  const normalized = Math.min(1, Math.max(0, (value - min) / (max - min)));

  return (
    <div className="jx_fader_col">
      <div className="jx_fader_track_wrap">
        <div className="jx_fader_ticks" aria-hidden="true">
          {Array.from({ length: 9 }).map((_, i) => (
            <span key={i} className="jx_fader_tick" />
          ))}
        </div>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange( parseFloat(e.target.value) )}
          className="jx_vertical_range"
          aria-label={label}
        />
        <div
          className="jx_fader_fill"
          style={{ height: `${(normalized * 100).toFixed(1)}%` }}
        />
      </div>
      <span className="jx_fader_val">{displayValue}</span>
      <span className="jx_fader_label">{label}</span>
    </div>
  );
}

export const EventHorizonSynth = ({ initialPresetId }) => {
  const initialPreset =
    CHORD_PROGRESSION_PRESETS.find((p) => p.id === initialPresetId) ||
    CHORD_PROGRESSION_PRESETS[0];

  // Piano Roll Grid State (64 half-bar steps across 32 bars)
  const [gridData, setGridData] = useState(() =>
    buildGridFromBlocks(initialPreset.blocks)
  );
  const [activePresetId, setActivePresetId] = useState(initialPreset.id);
  const [presetCategory, setPresetCategory] = useState(
    initialPreset.category || "horizon"
  );
  const [activeFamilyId, setActiveFamilyId] = useState(
    initialPreset.familyId || "dm-cm"
  );
  const [justPainted, setJustPainted] = useState(false);
  const [chordWorkflowMode, setChordWorkflowMode] = useState("live-pads"); // "live-pads" | "preset"
  const [livePaintBarsSpan, setLivePaintBarsSpan] = useState(4); // 4 = Q&A (2B chord + 2B open space), 2 = 2B, 1 = 1B
  const [paintWhileStopped, setPaintWhileStopped] = useState(true); // Write to target bar/step when stopped by default!
  const [stepWriteBar, setStepWriteBar] = useState(1); // 1..32 cursor when Step-Rec is active
  const [armedChord, setArmedChord] = useState(() => ({
    chordName: initialPreset.blocks[0].chordName,
    notes: initialPreset.blocks[0].notes,
  }));
  const isStepDraggingRef = useRef(false);
  const rulerTrackRef = useRef(null);
  const loopDragRef = useRef({ active: false, type: null, anchorBar: 1 });
  const [activeSection, setActiveSection] = useState(0); // 0: Bars 1-8, 1: 9-16, 2: 17-24, 3: 25-32
  const [loopEnabled, setLoopEnabled] = useState(true);
  const [loopStartBar, setLoopStartBar] = useState(1); // 1..32
  const [loopEndBar, setLoopEndBar] = useState(32); // 1..32
  const followPlayhead = true;
  const [chordStampId, setChordStampId] = useState("single");

  // Transport, Master Volume & Recorder State
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [bpm, setBpm] = useState(initialPreset.bpm);
  const [masterVol, setMasterVol] = useState(0.82);
  const [isRecording, setIsRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [lastExportUrl, setLastExportUrl] = useState(null);
  const [lastExportName, setLastExportName] = useState("");

  // 4-Waveform Oscillator Bank & Analog Noise Generator
  const [oscWaves, setOscWaves] = useState({
    saw: true, // 1: Super-Saw Detuned Pair
    pulse: true, // 2: Vintage PWM Pulse/Square
    sub: true, // 3: Sub-Octave Triangle
    air: true, // 4: +12st Harmonic Sine/Bell Air
  });
  const [detuneSpread, setDetuneSpread] = useState(18); // Super-Saw cents detune
  const [subWarmth, setSubWarmth] = useState(0.6); // Pulse & Sub body blend
  const [noiseLevel, setNoiseLevel] = useState(0.08);
  const [noiseType, setNoiseType] = useState("pink");

  // 24dB Low-Pass Filter & LFO Evolution Sweep Engine
  const [cutoff, setCutoff] = useState(2100);
  const [resonance, setResonance] = useState(2.2);
  const [filterSlope, setFilterSlope] = useState("24dB"); // "24dB" | "12dB" | "dual-peak" | "notch"
  const [filterAutoMode, setFilterAutoMode] = useState("manual"); // "manual" | "breathe" | "swell"
  const [lfoRate, setLfoRate] = useState(0.17);
  const [lfoDepth, setLfoDepth] = useState(780);
  const [sweepMode, setSweepMode] = useState("tidal"); // "tidal" | "bloom" | "liquid" | "pulse"
  const [lfoSyncBars, setLfoSyncBars] = useState(4); // 8 | 4 | 2 | "free"
  const [lastPlayedRole, setLastPlayedRole] = useState("call"); // "call" | "answer" | "resolve"
  const [liveModCutoff, setLiveModCutoff] = useState(null);
  const [liveModResonance, setLiveModResonance] = useState(null);

  // Dual Envelopes: ENV 1 (Main Amp ADSR) & ENV 2 (Filter Cutoff & Layer 2/4 Swell ADSR)
  const [activeEnvTab, setActiveEnvTab] = useState("env1");
  const [envAttack, setEnvAttack] = useState(0.38);
  const [envDecay, setEnvDecay] = useState(0.85);
  const [envSustain, setEnvSustain] = useState(0.82);
  const [envRelease, setEnvRelease] = useState(1.45);

  const [env2Attack, setEnv2Attack] = useState(0.78);
  const [env2Decay, setEnv2Decay] = useState(1.25);
  const [env2Sustain, setEnv2Sustain] = useState(0.68);
  const [env2Release, setEnv2Release] = useState(1.85);

  // Effects: Chorus, Tape Delay, Lush Reverb, Plate/Spring Tank & Cosmic Flux (Velvet Space Cloud)
  const [chorusMix, setChorusMix] = useState(0.65);
  const [delayMix, setDelayMix] = useState(0.42);
  const [reverbMix, setReverbMix] = useState(0.74);
  const [shimmerMix, setShimmerMix] = useState(0.54); // Plate / Spring Tank Reverb Mix
  const [tankReverbType, setTankReverbType] = useState("plate"); // "plate" | "spring"
  const [cosmicFluxActive, setCosmicFluxActive] = useState(false); // Special Rainbow Button toggle (Off by default)
  const [microcosmMix, setMicrocosmMix] = useState(0.0); // Cosmic Flux Velvet Space Cloud intensity (0% when off, 68% when engaged)
  const [microcosmMode, setMicrocosmMode] = useState("stardust"); // "stardust" | "nebula" | "aurora"

  // Performance Modes (Off by default)
  const [unisonMode, setUnisonMode] = useState(false);
  const [analogDrift, setAnalogDrift] = useState(false);

  // USB MIDI Keyboard (Web MIDI API) State & Refs
  const [midiSupported] = useState(
    () =>
      typeof navigator !== "undefined" &&
      typeof navigator.requestMIDIAccess === "function"
  );
  const [midiInputs, setMidiInputs] = useState([]);
  const [activeMidiNotes, setActiveMidiNotes] = useState([]);
  const [midiActivity, setMidiActivity] = useState(false);
  const [sustainActive, setSustainActive] = useState(false);
  const [lastMidiMsg, setLastMidiMsg] = useState("");
  const [audioSuspended, setAudioSuspended] = useState(false);

  const handleMidiMessageRef = useRef(null);
  const heldMidiNotesRef = useRef(new Set());
  const sustainedNotesRef = useRef(new Set());
  const sustainPedalRef = useRef(false);
  const pitchBendSemisRef = useRef(0);
  const midiLedTimerRef = useRef(null);
  const midiStepRecNotesRef = useRef(new Set());
  const paintWhileStoppedRef = useRef(paintWhileStopped);
  const stepWriteBarRef = useRef(stepWriteBar);
  const livePaintBarsSpanRef = useRef(livePaintBarsSpan);
  const isPlayingStateRef = useRef(isPlaying);
  const currentStepStateRef = useRef(currentStep);

  useEffect(() => {
    paintWhileStoppedRef.current = paintWhileStopped;
  }, [paintWhileStopped]);

  useEffect(() => {
    stepWriteBarRef.current = stepWriteBar;
  }, [stepWriteBar]);

  useEffect(() => {
    livePaintBarsSpanRef.current = livePaintBarsSpan;
  }, [livePaintBarsSpan]);

  useEffect(() => {
    isPlayingStateRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    currentStepStateRef.current = currentStep;
  }, [currentStep]);

  // Refs for Web Audio & Sequencer Engine
  const audioCtxRef = useRef(null);
  const masterGainRef = useRef(null);
  const filterNodeRef = useRef(null);
  const filter2NodeRef = useRef(null);
  const formantFilterRef = useRef(null);
  const formantWetRef = useRef(null);
  const stereoDriftPanRef = useRef(null);
  const lfoOscRef = useRef(null);
  const lfoGainRef = useRef(null);
  const lfo2OscRef = useRef(null);
  const lfo2FormantGainRef = useRef(null);
  const lfo2PanGainRef = useRef(null);
  const noiseGainRef = useRef(null);
  const noiseSourceRef = useRef(null);
  const noiseBuffersRef = useRef({});
  const chorusWetRef = useRef(null);
  const delayFeedbackRef = useRef(null);
  const reverbWetRef = useRef(null);
  const shimmerBusRef = useRef(null);
  const shimmerWetRef = useRef(null);
  const tankBuffersRef = useRef({});
  const tankConvolverRef = useRef(null);
  const tankFilterRef = useRef(null);
  const tankPreDelayRef = useRef(null);
  const cosmicDryRef = useRef(null);
  const cosmicHarmonicBusRef = useRef(null);
  const microcosmWetRef = useRef(null);
  const microTapsRef = useRef(null);
  const analyserRef = useRef(null);
  const activeVoicesRef = useRef(new Map());
  const stepTimerRef = useRef(null);
  const gridRef = useRef(gridData);
  const paramsRef = useRef({});
  const isPaintingRef = useRef({ active: false, mode: "add" });
  const oledCanvasRef = useRef(null);
  const animFrameRef = useRef(null);

  // WAV Recorder Refs
  const isRecordingRef = useRef(false);
  const recordedChunksRef = useRef([]);
  const recordTimerRef = useRef(null);

  useEffect(() => {
    gridRef.current = gridData;
  }, [gridData]);

  useEffect(() => {
    paramsRef.current = {
      oscWaves,
      detuneSpread,
      subWarmth,
      noiseLevel,
      noiseType,
      cutoff,
      resonance,
      filterSlope,
      filterAutoMode,
      lfoRate,
      lfoDepth,
      sweepMode,
      lfoSyncBars,
      envAttack,
      envDecay,
      envSustain,
      envRelease,
      env2Attack,
      env2Decay,
      env2Sustain,
      env2Release,
      chorusMix,
      delayMix,
      reverbMix,
      shimmerMix,
      tankReverbType,
      cosmicFluxActive,
      microcosmMix,
      microcosmMode,
      unisonMode,
      analogDrift,
      bpm,
      loopEnabled,
      loopStartBar,
      loopEndBar,
      activeSection,
      followPlayhead,
    };
  }, [
    oscWaves,
    detuneSpread,
    subWarmth,
    noiseLevel,
    noiseType,
    cutoff,
    resonance,
    filterSlope,
    filterAutoMode,
    lfoRate,
    lfoDepth,
    sweepMode,
    lfoSyncBars,
    envAttack,
    envDecay,
    envSustain,
    envRelease,
    env2Attack,
    env2Decay,
    env2Sustain,
    env2Release,
    chorusMix,
    delayMix,
    reverbMix,
    shimmerMix,
    tankReverbType,
    cosmicFluxActive,
    microcosmMix,
    microcosmMode,
    unisonMode,
    analogDrift,
    bpm,
    loopEnabled,
    loopStartBar,
    loopEndBar,
    activeSection,
    followPlayhead,
  ]);

  const ensureAudioGraph = useCallback(() => {
    if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
      if (audioCtxRef.current.state === "suspended") {
        audioCtxRef.current
          .resume()
          .then(() => {
            setAudioSuspended(audioCtxRef.current?.state !== "running");
          })
          .catch(() => {
            setAudioSuspended(true);
          });
      } else {
        setAudioSuspended(false);
      }
      return audioCtxRef.current;
    }

    const AudioContext = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioContext();
    audioCtxRef.current = ctx;

    ctx.onstatechange = () => {
      setAudioSuspended(ctx.state !== "running");
    };
    if (ctx.state === "suspended") {
      setAudioSuspended(true);
      ctx.resume().catch(() => {});
    } else {
      setAudioSuspended(false);
    }

    const masterGain = ctx.createGain();
    masterGain.gain.value = masterVol;
    masterGainRef.current = masterGain;

    const analyser = ctx.createAnalyser();
    analyser.fftSize = 1024;
    analyserRef.current = analyser;

    // Dual cascaded low-pass filters for 24dB/oct resonant VCF
    const filter1 = ctx.createBiquadFilter();
    filter1.type = "lowpass";
    filter1.frequency.value = cutoff;
    filter1.Q.value = resonance;
    filterNodeRef.current = filter1;

    const filter2 = ctx.createBiquadFilter();
    filter2.type = "lowpass";
    filter2.frequency.value = cutoff;
    filter2.Q.value = Math.max(0.7, resonance * 0.45);
    filter2NodeRef.current = filter2;

    filter1.connect(filter2);

    // Parallel Resonant Band-Pass Formant Filter (for 90s Liquid / Tidal / Bloom pad movement)
    const formantFilter = ctx.createBiquadFilter();
    formantFilter.type = "bandpass";
    formantFilter.frequency.value = Math.min(6400, cutoff * 1.35);
    formantFilter.Q.value = sweepMode === "liquid" ? 4.2 : 2.8;
    formantFilterRef.current = formantFilter;

    const formantWet = ctx.createGain();
    formantWet.gain.value =
      sweepMode === "liquid"
        ? 0.52
        : sweepMode === "tidal"
        ? 0.24
        : sweepMode === "bloom"
        ? 0.34
        : 0.16;
    formantWetRef.current = formantWet;

    filter1.connect(formantFilter);
    formantFilter.connect(formantWet);

    // 3D Stereo Drift & Rhodes Auto-Pan Stage
    const stereoDriftPan = ctx.createStereoPanner();
    stereoDriftPan.pan.value = 0;
    stereoDriftPanRef.current = stereoDriftPan;

    filter2.connect(stereoDriftPan);
    formantWet.connect(stereoDriftPan);

    // Calculate Bar-Synced or Free LFO Rate
    const effectiveLfoRate =
      lfoSyncBars === "free"
        ? lfoRate
        : 1 / ((60 / Math.max(60, bpm)) * 4 * Number(lfoSyncBars));

    // Primary LFO sweeping both low-pass filter stages
    const lfo = ctx.createOscillator();
    lfo.type = "sine";
    lfo.frequency.value = effectiveLfoRate;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value =
      sweepMode === "bloom"
        ? lfoDepth * 0.45
        : sweepMode === "pulse"
        ? lfoDepth * 0.55
        : lfoDepth;
    lfo.connect(lfoGain);
    lfoGain.connect(filter1.frequency);
    lfoGain.connect(filter2.frequency);
    lfo.start();
    lfoOscRef.current = lfo;
    lfoGainRef.current = lfoGain;

    // Secondary Golden-Ratio / Stereo Pulse LFO driving Formant Peak & Stereo Auto-Pan
    const lfo2 = ctx.createOscillator();
    lfo2.type = "sine";
    lfo2.frequency.value =
      sweepMode === "pulse"
        ? effectiveLfoRate * 4.0
        : sweepMode === "liquid"
        ? effectiveLfoRate * 1.382
        : effectiveLfoRate * 0.618;

    const lfo2FormantGain = ctx.createGain();
    lfo2FormantGain.gain.value =
      sweepMode === "liquid"
        ? lfoDepth * 1.35
        : sweepMode === "tidal"
        ? lfoDepth * 0.85
        : lfoDepth * 0.5;

    const lfo2PanGain = ctx.createGain();
    const depthNorm = Math.min(1, lfoDepth / 1800);
    lfo2PanGain.gain.value =
      sweepMode === "pulse"
        ? 0.68 * Math.max(0.35, depthNorm)
        : sweepMode === "liquid"
        ? 0.46 * Math.max(0.25, depthNorm)
        : 0.32 * Math.max(0.25, depthNorm);

    lfo2.connect(lfo2FormantGain);
    lfo2FormantGain.connect(formantFilter.frequency);
    lfo2.connect(lfo2PanGain);
    lfo2PanGain.connect(stereoDriftPan.pan);
    lfo2.start();

    lfo2OscRef.current = lfo2;
    lfo2FormantGainRef.current = lfo2FormantGain;
    lfo2PanGainRef.current = lfo2PanGain;

    // Analog Noise Generator (White / Pink / Brown) feeding into VCF
    noiseBuffersRef.current = {
      white: createNoiseBuffer(ctx, "white"),
      pink: createNoiseBuffer(ctx, "pink"),
      brown: createNoiseBuffer(ctx, "brown"),
    };
    const noiseGain = ctx.createGain();
    noiseGain.gain.value = 0; // Active when voices play
    noiseGainRef.current = noiseGain;
    noiseGain.connect(filter1);

    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer =
      noiseBuffersRef.current[noiseType] || noiseBuffersRef.current.pink;
    noiseSrc.loop = true;
    noiseSrc.connect(noiseGain);
    noiseSrc.start();
    noiseSourceRef.current = noiseSrc;

    // =========================================================================
    // STAGE 1: STUDIO PLATE & VINTAGE SPRING REVERB TANK (Selectable PLATE | SPRING)
    // Zero series comb-filtering on the dry path; adds warm EMT-140 Plate or
    // bouncy RE-201 Dual-Spring Tank spatial depth in parallel!
    // =========================================================================
    const postPhaserBus = ctx.createGain();
    postPhaserBus.gain.value = 1.0;
    stereoDriftPan.connect(postPhaserBus);

    const shimmerBus = ctx.createGain();
    shimmerBus.gain.value = 1.0;
    shimmerBusRef.current = shimmerBus;

    tankBuffersRef.current = {
      plate: createPlateReverbImpulse(ctx),
      spring: createSpringReverbImpulse(ctx),
    };

    const tankPreDelay = ctx.createDelay(0.2);
    tankPreDelay.delayTime.value = tankReverbType === "spring" ? 0.034 : 0.016;
    tankPreDelayRef.current = tankPreDelay;

    const tankConvolver = ctx.createConvolver();
    tankConvolver.buffer =
      tankBuffersRef.current[tankReverbType] || tankBuffersRef.current.plate;
    tankConvolverRef.current = tankConvolver;

    const tankFilter = ctx.createBiquadFilter();
    tankFilter.type = "lowpass";
    tankFilter.frequency.value = tankReverbType === "spring" ? 1150 : 1650;
    tankFilter.Q.value = 0.5;
    tankFilterRef.current = tankFilter;

    const phaserWet = ctx.createGain();
    phaserWet.gain.value = shimmerMix * 0.42;
    shimmerWetRef.current = phaserWet;

    filter2.connect(tankPreDelay);
    shimmerBus.connect(tankPreDelay);
    tankPreDelay.connect(tankConvolver);
    tankConvolver.connect(tankFilter);
    tankFilter.connect(phaserWet);
    // Clean parallel studio send directly to Master (never double-convolved)
    phaserWet.connect(masterGain);

    // =========================================================================
    // STAGE 2: COSMIC FLUX — VELVET SUB-SPACE DIMENSION & BINAURAL SILK CLOUD
    // Ultra-soft, non-harsh ambient ear candy: gently tames upper-mid edge on
    // the dry pad while blooming a warm 1.1kHz-filtered 3D binaural sine cloud!
    // =========================================================================
    const postCosmicBus = ctx.createGain();
    postCosmicBus.gain.value = 1.0;

    const effectiveCosmicMix = cosmicFluxActive ? microcosmMix : 0;

    // Gentle high-shelf softener on the dry path so engaging Cosmic Flux immediately softens harsh highs
    const cosmicDrySoftener = ctx.createBiquadFilter();
    cosmicDrySoftener.type = "highshelf";
    cosmicDrySoftener.frequency.value = 1550;
    cosmicDrySoftener.gain.value = -8.0 * effectiveCosmicMix;

    const cosmicDry = ctx.createGain();
    cosmicDry.gain.value = 1.0 - effectiveCosmicMix * 0.38;
    cosmicDryRef.current = cosmicDry;

    const cosmicWet = ctx.createGain();
    cosmicWet.gain.value = effectiveCosmicMix * 0.58;
    microcosmWetRef.current = cosmicWet;

    // Pure Fundamental Sine Silk Bus (fed by a pure sine wave per voice — zero sawtooth buzz)
    const cosmicHarmonicBus = ctx.createGain();
    cosmicHarmonicBus.gain.value = 0.75;
    cosmicHarmonicBusRef.current = cosmicHarmonicBus;

    // Warm Sub-Nebula Bass Pillow (+3dB warm low shelf at 100 Hz)
    const cosmicSubPillow = ctx.createBiquadFilter();
    cosmicSubPillow.type = "lowshelf";
    cosmicSubPillow.frequency.value = 100;
    cosmicSubPillow.gain.value = 2.8;

    // Dual-Cascaded Butterworth Velvet Low-Pass Filter (Q = 0.5, zero resonant peak, rolls off all harshness > 1.2kHz)
    const cosmicSilkFilter = ctx.createBiquadFilter();
    cosmicSilkFilter.type = "lowpass";
    cosmicSilkFilter.frequency.value = 1220;
    cosmicSilkFilter.Q.value = 0.5;

    const cosmicSilkFilter2 = ctx.createBiquadFilter();
    cosmicSilkFilter2.type = "lowpass";
    cosmicSilkFilter2.frequency.value = 1450;
    cosmicSilkFilter2.Q.value = 0.5;

    // Slow Breathing Velvet Cutoff Tide LFO
    const cosmicEqLfo = ctx.createOscillator();
    cosmicEqLfo.type = "sine";
    cosmicEqLfo.frequency.value = 0.15;
    const cosmicEqMod = ctx.createGain();
    cosmicEqMod.gain.value = 260;
    cosmicEqLfo.connect(cosmicEqMod);
    cosmicEqMod.connect(cosmicSilkFilter.frequency);
    cosmicEqLfo.start();

    // 4-Tap Golden-Ratio Binaural Stereo Diffusion Cloud (attenuated per tap so sum never clips)
    const microTap1 = ctx.createDelay(2.0);
    const microTap2 = ctx.createDelay(2.0);
    const microTap3 = ctx.createDelay(2.0);
    const microTap4 = ctx.createDelay(2.0);
    microTap1.delayTime.value = 0.165; // Left Near
    microTap2.delayTime.value = 0.268; // Right Near
    microTap3.delayTime.value = 0.433; // Left Wide
    microTap4.delayTime.value = 0.585; // Right Wide

    const createPanner = (panVal) => {
      if (ctx.createStereoPanner) {
        const p = ctx.createStereoPanner();
        p.pan.value = panVal;
        return p;
      }
      return ctx.createGain();
    };
    const panLeftNear = createPanner(-0.86);
    const panRightNear = createPanner(0.86);
    const panLeftWide = createPanner(-0.58);
    const panRightWide = createPanner(0.58);

    const tapAtten = ctx.createGain();
    tapAtten.gain.value = 0.32;

    // Ultra-Smooth Quadrature Sine Dimension LFOs (Roland Dimension D / Lexicon style)
    const microLfo1 = ctx.createOscillator();
    microLfo1.type = "sine";
    microLfo1.frequency.value = 0.22;
    const microMod1 = ctx.createGain();
    microMod1.gain.value = 0.0024;
    microLfo1.connect(microMod1);
    microMod1.connect(microTap1.delayTime);
    microMod1.connect(microTap4.delayTime);
    microLfo1.start();

    const microLfo2 = ctx.createOscillator();
    microLfo2.type = "sine";
    microLfo2.frequency.value = 0.16;
    const microMod2 = ctx.createGain();
    microMod2.gain.value = 0.0031;
    microLfo2.connect(microMod2);
    microMod2.connect(microTap2.delayTime);
    microMod2.connect(microTap3.delayTime);
    microLfo2.start();

    // Gentle Velvet Cross-Feedback Loop
    const microFb = ctx.createGain();
    microFb.gain.value = 0.42;

    postPhaserBus.connect(cosmicDrySoftener);
    cosmicDrySoftener.connect(cosmicDry);
    cosmicDry.connect(postCosmicBus);

    // Feed pad + pure fundamental sine silk layer through the dual Butterworth velvet low-pass filters
    postPhaserBus.connect(cosmicSubPillow);
    cosmicHarmonicBus.connect(cosmicSilkFilter);
    cosmicSubPillow.connect(cosmicSilkFilter);
    cosmicSilkFilter.connect(cosmicSilkFilter2);

    // Warm direct velvet bed + 4 binaural stereo cloud taps
    cosmicSilkFilter2.connect(tapAtten);
    cosmicSilkFilter2.connect(microTap1);
    cosmicSilkFilter2.connect(microTap2);
    cosmicSilkFilter2.connect(microTap3);
    cosmicSilkFilter2.connect(microTap4);

    microTap1.connect(panLeftNear);
    microTap2.connect(panRightNear);
    microTap3.connect(panLeftWide);
    microTap4.connect(panRightWide);

    panLeftNear.connect(tapAtten);
    panRightNear.connect(tapAtten);
    panLeftWide.connect(tapAtten);
    panRightWide.connect(tapAtten);

    tapAtten.connect(cosmicWet);

    // Smooth regenerating feedback through the dual velvet filter
    microTap3.connect(microFb);
    microFb.connect(cosmicSilkFilter);

    cosmicWet.connect(postCosmicBus);

    microTapsRef.current = {
      cosmicDrySoftener,
      cosmicHarmonicBus,
      cosmicSubPillow,
      cosmicSilkFilter,
      cosmicSilkFilter2,
      cosmicEqLfo,
      cosmicEqMod,
      microTap1,
      microTap2,
      microTap3,
      microTap4,
      microLfo1,
      microLfo2,
      microMod1,
      microMod2,
      microFb,
    };

    // =========================================================================
    // STAGE 3: STEREO ENSEMBLE CHORUS, TAPE DELAY & LUSH 3.6s HORIZON REVERB
    // =========================================================================
    const chorusDelay = ctx.createDelay(0.1);
    chorusDelay.delayTime.value = 0.018;
    const chorusLfo = ctx.createOscillator();
    chorusLfo.type = "triangle";
    chorusLfo.frequency.value = 0.65;
    const chorusDepth = ctx.createGain();
    chorusDepth.gain.value = 0.0035;
    chorusLfo.connect(chorusDepth);
    chorusDepth.connect(chorusDelay.delayTime);
    chorusLfo.start();

    const chorusWet = ctx.createGain();
    chorusWet.gain.value = chorusMix * 0.55;
    chorusWetRef.current = chorusWet;

    postCosmicBus.connect(masterGain);
    postCosmicBus.connect(chorusDelay);
    chorusDelay.connect(chorusWet);
    chorusWet.connect(masterGain);

    // Stereo Atmospheric Tape Delay
    const delayNode = ctx.createDelay(2.0);
    delayNode.delayTime.value = 0.42;
    const delayFb = ctx.createGain();
    delayFb.gain.value = delayMix * 0.65;
    delayFeedbackRef.current = delayFb;
    const delayFilter = ctx.createBiquadFilter();
    delayFilter.type = "lowpass";
    delayFilter.frequency.value = 2600;

    postCosmicBus.connect(delayNode);
    delayNode.connect(delayFilter);
    delayFilter.connect(delayFb);
    delayFb.connect(delayNode);
    delayFilter.connect(masterGain);

    // Lush 3.6s Cloud Convolver Reverb
    const convolver = ctx.createConvolver();
    convolver.buffer = createLushReverbImpulse(ctx);
    const reverbWet = ctx.createGain();
    reverbWet.gain.value = reverbMix * 0.85;
    reverbWetRef.current = reverbWet;

    postCosmicBus.connect(convolver);
    delayFilter.connect(convolver);
    cosmicWet.connect(convolver);
    convolver.connect(reverbWet);
    reverbWet.connect(masterGain);

    masterGain.connect(analyser);
    analyser.connect(ctx.destination);

    // Live 16-bit PCM WAV Recorder node
    const recorder = ctx.createScriptProcessor(4096, 1, 1);
    recorder.onaudioprocess = (e) => {
      if (!isRecordingRef.current) return;
      const inputData = e.inputBuffer.getChannelData(0);
      recordedChunksRef.current.push(new Float32Array(inputData));
    };
    const silentGain = ctx.createGain();
    silentGain.gain.value = 0;
    masterGain.connect(recorder);
    recorder.connect(silentGain);
    silentGain.connect(ctx.destination);

    return ctx;
  }, [
    bpm,
    chorusMix,
    cosmicFluxActive,
    cutoff,
    delayMix,
    lfoDepth,
    lfoRate,
    lfoSyncBars,
    masterVol,
    microcosmMix,
    noiseType,
    resonance,
    reverbMix,
    shimmerMix,
    sweepMode,
    tankReverbType,
  ]);

  const dubEngine = useStandaloneHiltonDubEngine({
    getAudioContext: ensureAudioGraph,
    getDestinationNode: () => masterGainRef.current,
    getInputTapNode: () => filter2NodeRef.current,
  });

  // Release a polyphonic voice smoothly using ENV 1 & ENV 2 Release sliders
  const releaseVoice = useCallback((midiNote, immediate = false) => {
    const voice = activeVoicesRef.current.get(midiNote);
    if (!voice) return;
    activeVoicesRef.current.delete(midiNote);

    const ctx = audioCtxRef.current;
    if (!ctx || ctx.state === "closed") return;

    const now = ctx.currentTime;
    const rel = immediate
      ? 0.04
      : Math.max(
          0.12,
          paramsRef.current.envRelease,
          paramsRef.current.env2Release * 0.75
        );

    if (activeVoicesRef.current.size === 0 && noiseGainRef.current) {
      noiseGainRef.current.gain.setTargetAtTime(0, now, rel * 0.35);
    }

    try {
      // Read/calculate current envelope gain BEFORE cancelling scheduled values
      // so releasing a key during the attack ramp never snaps gain back to 0.0001!
      const rawParamVal = voice.voiceGain.gain.value || 0.0001;
      const elapsed = Math.max(0, now - (voice.startTime || now));
      const atk = Math.max(0.02, voice.attackSec || 0.12);
      const peak = voice.peakGain || 0.12;
      const sus = voice.sustainGain || 0.08;
      const initG = voice.initialGain || 0.025;
      const estimatedGain =
        elapsed < atk
          ? initG + (peak - initG) * (elapsed / atk)
          : sus + (peak - sus) * Math.exp(-(elapsed - atk) / 0.25);
      const holdGain = Math.max(0.02, rawParamVal, estimatedGain);

      if (typeof voice.voiceGain.gain.cancelAndHoldAtTime === "function") {
        voice.voiceGain.gain.cancelAndHoldAtTime(now);
      } else {
        voice.voiceGain.gain.cancelScheduledValues(now);
        voice.voiceGain.gain.setValueAtTime(holdGain, now);
      }
      voice.voiceGain.gain.setValueAtTime(
        Math.max(holdGain, voice.voiceGain.gain.value || holdGain),
        now
      );
      voice.voiceGain.gain.exponentialRampToValueAtTime(0.0001, now + rel);

      if (voice.cosmicChoirGain) {
        const choirHold = Math.max(
          0.02,
          voice.cosmicChoirGain.gain.value || 0.04
        );
        if (
          typeof voice.cosmicChoirGain.gain.cancelAndHoldAtTime === "function"
        ) {
          voice.cosmicChoirGain.gain.cancelAndHoldAtTime(now);
        } else {
          voice.cosmicChoirGain.gain.cancelScheduledValues(now);
          voice.cosmicChoirGain.gain.setValueAtTime(choirHold, now);
        }
        voice.cosmicChoirGain.gain.exponentialRampToValueAtTime(
          0.0001,
          now + rel * 1.15
        );
      }

      const stopTime = now + rel * 1.15 + 0.08;
      voice.oscSaw1.stop(stopTime);
      voice.oscSaw2.stop(stopTime);
      voice.oscPulse.stop(stopTime);
      voice.oscSub.stop(stopTime);
      voice.oscAir.stop(stopTime);
      if (voice.oscCosmicFifth) voice.oscCosmicFifth.stop(stopTime);
      if (voice.oscCosmicOct) voice.oscCosmicOct.stop(stopTime);
    } catch {
      // ignore cleanup error
    }
  }, []);

  // Spawn a multi-waveform polyphonic pad voice with Dual Envelopes + Celestial Harmonic Choir + MIDI Velocity & Pitch Bend
  const triggerVoiceOn = useCallback(
    (midiNote, velocity = 100, forceRetrigger = false) => {
      const ctx = ensureAudioGraph();
      if (ctx.state === "suspended") {
        setAudioSuspended(true);
        ctx.resume().catch(() => {});
      }
      if (activeVoicesRef.current.has(midiNote)) {
        if (!forceRetrigger) return;
        releaseVoice(midiNote, true);
      }

      const p = paramsRef.current;
      const now = ctx.currentTime;
      const velNorm = Math.min(1, Math.max(0.25, velocity / 127));
      const freq = midiToFreq(midiNote + pitchBendSemisRef.current);
      const driftCents = p.analogDrift ? (Math.random() - 0.5) * 6 : 0;

      // Turn on analog noise bed when voices are active
      if (noiseGainRef.current) {
        noiseGainRef.current.gain.setTargetAtTime(
          p.noiseLevel * 0.26,
          now,
          0.08
        );
      }

      // ENV 2, SWEEP MODE & AUTOMATED PHRASE FILTERING: Filter Cutoff & Formant Bloom Envelope on chord/key attack
      if (filterNodeRef.current && filter2NodeRef.current) {
        const activeBar = isPlayingStateRef.current
          ? Math.floor(currentStepStateRef.current / STEPS_PER_BAR) + 1
          : stepWriteBarRef.current;
        const barInSec = ((activeBar - 1) % 8) + 1;
        const phraseMult =
          p.filterAutoMode === "breathe"
            ? barInSec >= 7 || activeBar >= 29
              ? 1.38
              : barInSec >= 5
              ? 1.18
              : 0.86
            : 1.0;
        const baseCutoff = Math.min(6800, Math.max(220, p.cutoff * phraseMult));

        if (p.filterAutoMode === "manual") {
          filterNodeRef.current.frequency.cancelScheduledValues(now);
          filterNodeRef.current.frequency.setTargetAtTime(p.cutoff, now, 0.03);
        } else if (p.sweepMode === "bloom") {
          // Classic Late-Bar Horizon Swell: starts submerged & warm on Beat 1, then blooms open across 2 bars into the delay/reverb tail!
          const twoBarsSec = (60 / Math.max(60, p.bpm || 162)) * 8;
          const startFreq = Math.max(240, baseCutoff * 0.44);
          const peakFreq = Math.min(
            7200,
            baseCutoff + p.lfoDepth * 1.45 * (0.5 + 0.5 * velNorm)
          );
          const settleFreq = Math.min(
            7200,
            baseCutoff + p.lfoDepth * 0.65 * p.env2Sustain
          );

          filterNodeRef.current.frequency.cancelScheduledValues(now);
          filterNodeRef.current.frequency.setValueAtTime(startFreq, now);
          filterNodeRef.current.frequency.linearRampToValueAtTime(
            peakFreq,
            now + twoBarsSec * 0.72
          );
          filterNodeRef.current.frequency.setTargetAtTime(
            settleFreq,
            now + twoBarsSec * 0.72,
            Math.max(0.25, p.env2Release * 0.5)
          );

          if (formantFilterRef.current) {
            formantFilterRef.current.frequency.cancelScheduledValues(now);
            formantFilterRef.current.frequency.setValueAtTime(
              startFreq * 1.2,
              now
            );
            formantFilterRef.current.frequency.linearRampToValueAtTime(
              Math.min(6800, peakFreq * 1.25),
              now + twoBarsSec * 0.72
            );
          }
        } else {
          const bloomSpan = 900 * (0.45 + 0.55 * velNorm) * phraseMult;
          const envPeakFreq = Math.min(7200, baseCutoff + bloomSpan);
          const envSusFreq = Math.min(
            7200,
            baseCutoff + bloomSpan * p.env2Sustain * 0.5
          );
          filterNodeRef.current.frequency.cancelScheduledValues(now);
          filterNodeRef.current.frequency.setValueAtTime(baseCutoff, now);
          filterNodeRef.current.frequency.linearRampToValueAtTime(
            envPeakFreq,
            now + Math.max(0.03, p.env2Attack)
          );
          filterNodeRef.current.frequency.setTargetAtTime(
            envSusFreq,
            now + Math.max(0.03, p.env2Attack),
            Math.max(0.08, p.env2Decay / 3)
          );
        }
      }

      // ENV 1: Main Voice Amp ADSR (with immediate warm key onset for live USB MIDI playing)
      const voiceGain = ctx.createGain();
      const peakGain = 0.14 * (0.5 + 0.5 * velNorm);
      const sustainGain = Math.max(0.03, peakGain * p.envSustain);
      const initialGain = forceRetrigger ? Math.max(0.028, peakGain * 0.32) : 0.002;
      const attackSec = forceRetrigger
        ? Math.max(0.015, Math.min(p.envAttack, 0.14))
        : Math.max(0.02, p.envAttack);

      voiceGain.gain.value = initialGain;
      voiceGain.gain.setValueAtTime(initialGain, now);
      voiceGain.gain.linearRampToValueAtTime(peakGain, now + attackSec);
      voiceGain.gain.setTargetAtTime(
        sustainGain,
        now + attackSec,
        Math.max(0.05, p.envDecay / 3)
      );

      // ENV 2: Secondary Layer Swell Envelope (shapes Pulse, Air & Celestial Harmonics)
      const swellEnvGain = ctx.createGain();
      const swellInit = forceRetrigger ? 0.25 : 0.001;
      swellEnvGain.gain.value = swellInit;
      swellEnvGain.gain.setValueAtTime(swellInit, now);
      swellEnvGain.gain.linearRampToValueAtTime(
        1.0,
        now + Math.max(0.04, p.env2Attack)
      );
      swellEnvGain.gain.setTargetAtTime(
        Math.max(0.15, p.env2Sustain),
        now + Math.max(0.04, p.env2Attack),
        Math.max(0.08, p.env2Decay / 3)
      );

      // WAVE 1: Detuned Super-Saw Pair
      const sawGain = ctx.createGain();
      sawGain.gain.value = p.oscWaves.saw ? 1.0 : 0.0;
      const oscSaw1 = ctx.createOscillator();
      oscSaw1.type = "sawtooth";
      oscSaw1.frequency.value = freq;
      oscSaw1.detune.value = -p.detuneSpread + driftCents;

      const oscSaw2 = ctx.createOscillator();
      oscSaw2.type = "sawtooth";
      oscSaw2.frequency.value = freq;
      oscSaw2.detune.value = p.detuneSpread + driftCents;

      oscSaw1.connect(sawGain);
      oscSaw2.connect(sawGain);
      sawGain.connect(voiceGain);

      // WAVE 2: Vintage Square / Pulse Layer (routed through ENV 2 swell)
      const pulseGain = ctx.createGain();
      pulseGain.gain.value = p.oscWaves.pulse ? p.subWarmth * 0.65 : 0.0;
      const oscPulse = ctx.createOscillator();
      oscPulse.type = "square";
      oscPulse.frequency.value = freq;
      oscPulse.detune.value = -p.detuneSpread * 0.45 - driftCents;
      oscPulse.connect(pulseGain);
      pulseGain.connect(swellEnvGain);

      // WAVE 3: Sub-Octave Triangle Body
      const subGain = ctx.createGain();
      subGain.gain.value = p.oscWaves.sub ? p.subWarmth * 0.85 : 0.0;
      const oscSub = ctx.createOscillator();
      oscSub.type = "triangle";
      oscSub.frequency.value = p.unisonMode ? freq * 0.5 : freq;
      oscSub.detune.value = driftCents * 0.5;
      oscSub.connect(subGain);
      subGain.connect(voiceGain);

      // WAVE 4: +12st Harmonic Air Source
      const airGain = ctx.createGain();
      airGain.gain.value = p.oscWaves.air ? 0.36 : 0.0;
      const oscAir = ctx.createOscillator();
      oscAir.type = "sine";
      oscAir.frequency.value = freq * 2; // +12 semitones octave overtone
      oscAir.detune.value = p.detuneSpread * 0.6 + driftCents;
      oscAir.connect(airGain);
      airGain.connect(swellEnvGain);

      if (shimmerBusRef.current) {
        airGain.connect(shimmerBusRef.current);
      }

      // VELVET FUNDAMENTAL & SUB-OCTAVE SINE PILLOW FOR COSMIC FLUX (Zero harshness, pure warm sine waves)
      const cosmicChoirGain = ctx.createGain();
      const choirInit = forceRetrigger ? 0.025 : 0.0001;
      cosmicChoirGain.gain.value = choirInit;
      cosmicChoirGain.gain.setValueAtTime(choirInit, now);
      cosmicChoirGain.gain.linearRampToValueAtTime(
        0.085,
        now + Math.max(0.16, p.env2Attack * 0.8)
      );
      cosmicChoirGain.gain.setTargetAtTime(
        0.06,
        now + Math.max(0.16, p.env2Attack * 0.8),
        Math.max(0.18, p.env2Decay / 2)
      );

      const oscCosmicFifth = ctx.createOscillator();
      oscCosmicFifth.type = "sine";
      oscCosmicFifth.frequency.value = freq; // Fundamental pure sine silk
      oscCosmicFifth.detune.value = 9 - driftCents;

      const oscCosmicOct = ctx.createOscillator();
      oscCosmicOct.type = "sine";
      oscCosmicOct.frequency.value = freq * 0.5; // Warm -12st sub-octave pure sine pillow
      oscCosmicOct.detune.value = -9 + driftCents;

      oscCosmicFifth.connect(cosmicChoirGain);
      oscCosmicOct.connect(cosmicChoirGain);
      if (cosmicHarmonicBusRef.current) {
        cosmicChoirGain.connect(cosmicHarmonicBusRef.current);
      }

      swellEnvGain.connect(voiceGain);
      voiceGain.connect(filterNodeRef.current);

      oscSaw1.start(now);
      oscSaw2.start(now);
      oscPulse.start(now);
      oscSub.start(now);
      oscAir.start(now);
      oscCosmicFifth.start(now);
      oscCosmicOct.start(now);

      activeVoicesRef.current.set(midiNote, {
        baseMidi: midiNote,
        startTime: now,
        initialGain,
        peakGain,
        sustainGain,
        attackSec,
        oscSaw1,
        oscSaw2,
        oscPulse,
        oscSub,
        oscAir,
        oscCosmicFifth,
        oscCosmicOct,
        sawGain,
        pulseGain,
        subGain,
        airGain,
        cosmicChoirGain,
        voiceGain,
        swellEnvGain,
      });
    },
    [ensureAudioGraph, releaseVoice]
  );

  const releaseAllVoices = useCallback(
    (immediate = false) => {
      Array.from(activeVoicesRef.current.keys()).forEach((midi) =>
        releaseVoice(midi, immediate)
      );
    },
    [releaseVoice]
  );

  // Play a step and sustain tied notes seamlessly across bars (while preserving any notes held on a USB MIDI keyboard)
  const playStepNotes = useCallback(
    (stepIdx) => {
      const notesAtStep = new Set(gridRef.current.steps[stepIdx] || []);
      const currentlyPlaying = Array.from(activeVoicesRef.current.keys());

      currentlyPlaying.forEach((midi) => {
        if (
          !notesAtStep.has(midi) &&
          !heldMidiNotesRef.current.has(midi) &&
          !sustainedNotesRef.current.has(midi)
        ) {
          releaseVoice(midi, false);
        }
      });

      notesAtStep.forEach((midi) => {
        if (!activeVoicesRef.current.has(midi)) {
          triggerVoiceOn(midi);
        }
      });
    },
    [releaseVoice, triggerVoiceOn]
  );

  // Audition a single note or chord when clicking keys or steps while stopped
  const auditionNotes = useCallback(
    (midiArray, durationMs = 700) => {
      ensureAudioGraph();
      midiArray.forEach((m) => triggerVoiceOn(m));
      setTimeout(() => {
        if (!isPlaying) {
          midiArray.forEach((m) => releaseVoice(m, false));
        }
      }, durationMs);
    },
    [ensureAudioGraph, isPlaying, releaseVoice, triggerVoiceOn]
  );

  // Live updates for Master Volume, Waveforms, Noise, Filter, LFO, Shimmer & Microcosm
  useEffect(() => {
    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(
        masterVol,
        audioCtxRef.current.currentTime,
        0.02
      );
    }
  }, [masterVol]);

  useEffect(() => {
    const now = audioCtxRef.current?.currentTime || 0;
    activeVoicesRef.current.forEach((v) => {
      if (v.sawGain)
        v.sawGain.gain.setTargetAtTime(oscWaves.saw ? 1.0 : 0.0, now, 0.03);
      if (v.pulseGain)
        v.pulseGain.gain.setTargetAtTime(
          oscWaves.pulse ? subWarmth * 0.65 : 0.0,
          now,
          0.03
        );
      if (v.subGain)
        v.subGain.gain.setTargetAtTime(
          oscWaves.sub ? subWarmth * 0.85 : 0.0,
          now,
          0.03
        );
      if (v.airGain)
        v.airGain.gain.setTargetAtTime(oscWaves.air ? 0.36 : 0.0, now, 0.03);
    });
  }, [oscWaves, subWarmth]);

  useEffect(() => {
    if (
      noiseGainRef.current &&
      audioCtxRef.current &&
      activeVoicesRef.current.size > 0
    ) {
      noiseGainRef.current.gain.setTargetAtTime(
        noiseLevel * 0.26,
        audioCtxRef.current.currentTime,
        0.03
      );
    }
  }, [noiseLevel]);

  useEffect(() => {
    if (
      noiseSourceRef.current &&
      noiseGainRef.current &&
      noiseBuffersRef.current[noiseType] &&
      audioCtxRef.current &&
      audioCtxRef.current.state !== "closed"
    ) {
      try {
        noiseSourceRef.current.stop();
        noiseSourceRef.current.disconnect();
      } catch {
        // ignore
      }
      const nextNoise = audioCtxRef.current.createBufferSource();
      nextNoise.buffer = noiseBuffersRef.current[noiseType];
      nextNoise.loop = true;
      nextNoise.connect(noiseGainRef.current);
      nextNoise.start();
      noiseSourceRef.current = nextNoise;
    }
  }, [noiseType]);

  useEffect(() => {
    if (filterNodeRef.current && filter2NodeRef.current && audioCtxRef.current) {
      const now = audioCtxRef.current.currentTime;
      filterNodeRef.current.frequency.setTargetAtTime(cutoff, now, 0.03);
      filterNodeRef.current.Q.setTargetAtTime(resonance, now, 0.03);

      if (filterSlope === "24dB") {
        filter2NodeRef.current.type = "lowpass";
        filter2NodeRef.current.frequency.setTargetAtTime(cutoff, now, 0.03);
        filter2NodeRef.current.Q.setTargetAtTime(
          Math.max(0.7, resonance * 0.45),
          now,
          0.03
        );
      } else if (filterSlope === "12dB") {
        filter2NodeRef.current.type = "lowpass";
        filter2NodeRef.current.frequency.setTargetAtTime(16000, now, 0.03);
        filter2NodeRef.current.Q.setTargetAtTime(0.7, now, 0.03);
      } else if (filterSlope === "dual-peak") {
        // Twin-Peak Liquid Formant: Low-Pass + Resonant Harmonic Peak at 1.65x cutoff
        filter2NodeRef.current.type = "peaking";
        filter2NodeRef.current.frequency.setTargetAtTime(
          Math.min(6800, cutoff * 1.65),
          now,
          0.03
        );
        filter2NodeRef.current.Q.setTargetAtTime(
          Math.max(2.6, resonance * 1.25),
          now,
          0.03
        );
        filter2NodeRef.current.gain.setTargetAtTime(9.5, now, 0.03);
      } else if (filterSlope === "notch") {
        // Hollow Liquid Notch-Phase: Low-Pass + Moving Midrange Notch
        filter2NodeRef.current.type = "notch";
        filter2NodeRef.current.frequency.setTargetAtTime(
          Math.min(5400, cutoff * 0.92),
          now,
          0.03
        );
        filter2NodeRef.current.Q.setTargetAtTime(
          Math.max(2.2, resonance * 1.15),
          now,
          0.03
        );
      }

      if (formantFilterRef.current) {
        formantFilterRef.current.frequency.setTargetAtTime(
          Math.min(6400, cutoff * 1.35),
          now,
          0.04
        );
      }
    }
  }, [cutoff, resonance, filterSlope]);

  useEffect(() => {
    if (lfoOscRef.current && lfoGainRef.current && audioCtxRef.current) {
      const now = audioCtxRef.current.currentTime;
      const effectiveRate =
        lfoSyncBars === "free"
          ? lfoRate
          : 1 / ((60 / Math.max(60, bpm)) * 4 * Number(lfoSyncBars));

      lfoOscRef.current.frequency.setTargetAtTime(effectiveRate, now, 0.03);
      const primaryDepth =
        sweepMode === "bloom"
          ? lfoDepth * 0.45
          : sweepMode === "pulse"
          ? lfoDepth * 0.55
          : lfoDepth;
      lfoGainRef.current.gain.setTargetAtTime(primaryDepth, now, 0.03);

      if (lfo2OscRef.current) {
        const lfo2Freq =
          sweepMode === "pulse"
            ? effectiveRate * 4.0
            : sweepMode === "liquid"
            ? effectiveRate * 1.382
            : effectiveRate * 0.618;
        lfo2OscRef.current.frequency.setTargetAtTime(lfo2Freq, now, 0.03);
      }

      if (lfo2FormantGainRef.current) {
        const fDepth =
          sweepMode === "liquid"
            ? lfoDepth * 1.35
            : sweepMode === "tidal"
            ? lfoDepth * 0.85
            : lfoDepth * 0.5;
        lfo2FormantGainRef.current.gain.setTargetAtTime(fDepth, now, 0.03);
      }

      if (lfo2PanGainRef.current) {
        const depthNorm = Math.min(1, lfoDepth / 1800);
        const panAmt =
          sweepMode === "pulse"
            ? 0.68 * Math.max(0.35, depthNorm)
            : sweepMode === "liquid"
            ? 0.46 * Math.max(0.25, depthNorm)
            : 0.32 * Math.max(0.25, depthNorm);
        lfo2PanGainRef.current.gain.setTargetAtTime(panAmt, now, 0.03);
      }

      if (formantFilterRef.current && formantWetRef.current) {
        formantFilterRef.current.Q.setTargetAtTime(
          sweepMode === "liquid" ? 4.2 : 2.8,
          now,
          0.03
        );
        const wetAmt =
          sweepMode === "liquid"
            ? 0.52
            : sweepMode === "tidal"
            ? 0.24
            : sweepMode === "bloom"
            ? 0.34
            : 0.16;
        formantWetRef.current.gain.setTargetAtTime(wetAmt, now, 0.04);
      }
    }
  }, [bpm, lfoDepth, lfoRate, lfoSyncBars, sweepMode]);

  useEffect(() => {
    if (chorusWetRef.current && audioCtxRef.current) {
      chorusWetRef.current.gain.setTargetAtTime(
        chorusMix * 0.55,
        audioCtxRef.current.currentTime,
        0.03
      );
    }
  }, [chorusMix]);

  useEffect(() => {
    if (delayFeedbackRef.current && audioCtxRef.current) {
      delayFeedbackRef.current.gain.setTargetAtTime(
        delayMix * 0.65,
        audioCtxRef.current.currentTime,
        0.03
      );
    }
  }, [delayMix]);

  useEffect(() => {
    if (reverbWetRef.current && audioCtxRef.current) {
      reverbWetRef.current.gain.setTargetAtTime(
        reverbMix * 0.85,
        audioCtxRef.current.currentTime,
        0.03
      );
    }
  }, [reverbMix]);

  useEffect(() => {
    if (shimmerWetRef.current && audioCtxRef.current) {
      const now = audioCtxRef.current.currentTime;
      shimmerWetRef.current.gain.setTargetAtTime(
        shimmerMix * 0.42,
        now,
        0.03
      );
    }
  }, [shimmerMix]);

  useEffect(() => {
    if (
      tankConvolverRef.current &&
      tankFilterRef.current &&
      tankPreDelayRef.current &&
      tankBuffersRef.current[tankReverbType] &&
      audioCtxRef.current
    ) {
      const now = audioCtxRef.current.currentTime;
      tankConvolverRef.current.buffer = tankBuffersRef.current[tankReverbType];
      tankFilterRef.current.frequency.setTargetAtTime(
        tankReverbType === "spring" ? 1150 : 1650,
        now,
        0.04
      );
      tankPreDelayRef.current.delayTime.setTargetAtTime(
        tankReverbType === "spring" ? 0.034 : 0.016,
        now,
        0.04
      );
    }
  }, [tankReverbType]);

  useEffect(() => {
    if (
      microcosmWetRef.current &&
      cosmicDryRef.current &&
      microTapsRef.current &&
      audioCtxRef.current
    ) {
      const now = audioCtxRef.current.currentTime;
      const effectiveMix = cosmicFluxActive ? microcosmMix : 0;
      cosmicDryRef.current.gain.setTargetAtTime(
        1.0 - effectiveMix * 0.38,
        now,
        0.04
      );
      microcosmWetRef.current.gain.setTargetAtTime(
        effectiveMix * 0.58,
        now,
        0.04
      );
      if (microTapsRef.current.cosmicDrySoftener) {
        microTapsRef.current.cosmicDrySoftener.gain.setTargetAtTime(
          -8.0 * effectiveMix,
          now,
          0.04
        );
      }
    }
  }, [cosmicFluxActive, microcosmMix]);

  useEffect(() => {
    if (microTapsRef.current && audioCtxRef.current) {
      const now = audioCtxRef.current.currentTime;
      const t = microTapsRef.current;

      if (microcosmMode === "stardust") {
        // STARDUST: Soft Silk Sine Cloud & Gentle Stereo Ping-Pong Horizon Drift
        t.cosmicHarmonicBus.gain.setTargetAtTime(0.85, now, 0.05);
        t.cosmicSubPillow.gain.setTargetAtTime(2.6, now, 0.05);
        t.cosmicSilkFilter.frequency.setTargetAtTime(1320, now, 0.05);
        t.cosmicSilkFilter.Q.setTargetAtTime(0.5, now, 0.05);
        t.cosmicSilkFilter2.frequency.setTargetAtTime(1550, now, 0.05);
        t.cosmicEqLfo.frequency.setTargetAtTime(0.16, now, 0.05);
        t.cosmicEqMod.gain.setTargetAtTime(240, now, 0.05);
        t.microTap1.delayTime.setTargetAtTime(0.155, now, 0.05);
        t.microTap2.delayTime.setTargetAtTime(0.250, now, 0.05);
        t.microTap3.delayTime.setTargetAtTime(0.405, now, 0.05);
        t.microTap4.delayTime.setTargetAtTime(0.545, now, 0.05);
        t.microMod1.gain.setTargetAtTime(0.0022, now, 0.05);
        t.microMod2.gain.setTargetAtTime(0.0028, now, 0.05);
        t.microFb.gain.setTargetAtTime(0.42, now, 0.05);
      } else if (microcosmMode === "nebula") {
        // NEBULA: Deep Dark-Velvet 920Hz Underwater/Space Cushion & Sub-Octave Pillow
        t.cosmicHarmonicBus.gain.setTargetAtTime(0.95, now, 0.05);
        t.cosmicSubPillow.gain.setTargetAtTime(3.8, now, 0.05);
        t.cosmicSilkFilter.frequency.setTargetAtTime(920, now, 0.05);
        t.cosmicSilkFilter.Q.setTargetAtTime(0.5, now, 0.05);
        t.cosmicSilkFilter2.frequency.setTargetAtTime(1120, now, 0.05);
        t.cosmicEqLfo.frequency.setTargetAtTime(0.11, now, 0.05);
        t.cosmicEqMod.gain.setTargetAtTime(180, now, 0.05);
        t.microTap1.delayTime.setTargetAtTime(0.195, now, 0.05);
        t.microTap2.delayTime.setTargetAtTime(0.315, now, 0.05);
        t.microTap3.delayTime.setTargetAtTime(0.510, now, 0.05);
        t.microTap4.delayTime.setTargetAtTime(0.660, now, 0.05);
        t.microMod1.gain.setTargetAtTime(0.0032, now, 0.05);
        t.microMod2.gain.setTargetAtTime(0.0038, now, 0.05);
        t.microFb.gain.setTargetAtTime(0.48, now, 0.05);
      } else {
        // AURORA: Zero-Gravity Breathing Velvet Tide & Liquid Binaural Chorus
        t.cosmicHarmonicBus.gain.setTargetAtTime(0.88, now, 0.05);
        t.cosmicSubPillow.gain.setTargetAtTime(3.2, now, 0.05);
        t.cosmicSilkFilter.frequency.setTargetAtTime(1080, now, 0.05);
        t.cosmicSilkFilter.Q.setTargetAtTime(0.6, now, 0.05);
        t.cosmicSilkFilter2.frequency.setTargetAtTime(1280, now, 0.05);
        t.cosmicEqLfo.frequency.setTargetAtTime(0.22, now, 0.05);
        t.cosmicEqMod.gain.setTargetAtTime(320, now, 0.05);
        t.microTap1.delayTime.setTargetAtTime(0.175, now, 0.05);
        t.microTap2.delayTime.setTargetAtTime(0.285, now, 0.05);
        t.microTap3.delayTime.setTargetAtTime(0.460, now, 0.05);
        t.microTap4.delayTime.setTargetAtTime(0.600, now, 0.05);
        t.microMod1.gain.setTargetAtTime(0.0044, now, 0.05);
        t.microMod2.gain.setTargetAtTime(0.0052, now, 0.05);
        t.microFb.gain.setTargetAtTime(0.45, now, 0.05);
      }
    }
  }, [microcosmMode]);

  useEffect(() => {
    activeVoicesRef.current.forEach((voice) => {
      if (voice.oscSaw1 && voice.oscSaw2) {
        voice.oscSaw1.detune.value = -detuneSpread;
        voice.oscSaw2.detune.value = detuneSpread;
      }
    });
  }, [detuneSpread]);

  // Sequencer Clock Loop (2 steps per 4/4 bar = 2 beats per step)
  const stopSequencer = useCallback(() => {
    if (stepTimerRef.current) {
      clearInterval(stepTimerRef.current);
      stepTimerRef.current = null;
    }
    releaseAllVoices(false);
    setIsPlaying(false);
  }, [releaseAllVoices]);

  const startSequencer = useCallback(
    (startFromStep) => {
      ensureAudioGraph();
      if (stepTimerRef.current) clearInterval(stepTimerRef.current);

      const minLoopStep = (loopStartBar - 1) * STEPS_PER_BAR;
      const maxLoopStep = loopEndBar * STEPS_PER_BAR - 1;
      const secStep = activeSection * STEPS_PER_SECTION;

      const defaultStart =
        loopEnabled && (secStep < minLoopStep || secStep > maxLoopStep)
          ? minLoopStep
          : secStep;

      const initialStep =
        startFromStep !== undefined ? startFromStep : defaultStart;

      setCurrentStep(initialStep);
      setActiveSection(Math.floor(initialStep / STEPS_PER_SECTION));
      playStepNotes(initialStep);
      setIsPlaying(true);

      const stepRef = { current: initialStep };
      const stepDurationMs = (60 / bpm) * 2 * 1000; // Half-bar (2 beats) per step

      stepTimerRef.current = setInterval(() => {
        const p = paramsRef.current;
        let next = stepRef.current + 1;

        if (p.loopEnabled) {
          const minStep = (p.loopStartBar - 1) * STEPS_PER_BAR;
          const maxStep = p.loopEndBar * STEPS_PER_BAR - 1;
          if (next > maxStep || next < minStep) {
            next = minStep;
            releaseAllVoices(false);
          }
        } else if (next >= TOTAL_STEPS) {
          next = 0;
          releaseAllVoices(false);
        }

        if (p.followPlayhead) {
          const nextSec = Math.floor(next / STEPS_PER_SECTION);
          setActiveSection(nextSec);
        }

        stepRef.current = next;
        setCurrentStep(next);
        playStepNotes(next);
      }, stepDurationMs);
    },
    [
      activeSection,
      bpm,
      ensureAudioGraph,
      loopEnabled,
      loopEndBar,
      loopStartBar,
      playStepNotes,
      releaseAllVoices,
    ]
  );

  // Dynamically update clock interval if BPM changes while playing
  useEffect(() => {
    if (isPlaying) {
      startSequencer(currentStep);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bpm]);

  useEffect(() => {
    return () => {
      if (stepTimerRef.current) clearInterval(stepTimerRef.current);
      if (recordTimerRef.current) clearInterval(recordTimerRef.current);
      releaseAllVoices(true);
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        audioCtxRef.current.close();
      }
    };
  }, [releaseAllVoices]);

  // Live 16-bit PCM WAV Recording & Download (matching FLUX-OSC FO-1)
  const startRecording = () => {
    if (!isPlaying) {
      startSequencer(activeSection * STEPS_PER_SECTION);
    }
    recordedChunksRef.current = [];
    isRecordingRef.current = true;
    setIsRecording(true);
    setRecordSeconds(0);
    if (recordTimerRef.current) clearInterval(recordTimerRef.current);
    recordTimerRef.current = setInterval(() => {
      setRecordSeconds((s) => s + 1);
    }, 1000);
  };

  const stopAndExportWav = useCallback(() => {
    isRecordingRef.current = false;
    setIsRecording(false);
    if (recordTimerRef.current) {
      clearInterval(recordTimerRef.current);
      recordTimerRef.current = null;
    }

    const chunks = recordedChunksRef.current;
    if (!chunks || chunks.length === 0) return;

    const sampleRate = audioCtxRef.current?.sampleRate || 44100;
    const wavBlob = encodeFloat32ChunksToWavBlob(chunks, sampleRate);
    const url = URL.createObjectURL(wavBlob);
    const exportFileName = `event-horizon-fo2-${activePresetId || "custom"}.wav`;

    setLastExportUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return url;
    });
    setLastExportName(exportFileName);

    const a = document.createElement("a");
    a.href = url;
    a.download = exportFileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }, [activePresetId]);

  // Paint a single chord into one specific half-bar step (0..63) when clicking/dragging the 16 Step Buttons
  const paintChordAtSingleStep = useCallback(
    (globalStepIdx, chordName, midiNotes) => {
      setGridData((prev) => {
        const nextSteps = prev.steps.map((col) => [...col]);
        const nextBarLabels = [...prev.barLabels];
        nextSteps[globalStepIdx] = [...midiNotes];
        const barIdx = Math.floor(globalStepIdx / STEPS_PER_BAR);
        nextBarLabels[barIdx] =
          midiNotes.length > 0
            ? chordName
            : inferChordName(
                nextSteps[barIdx * STEPS_PER_BAR]?.length
                  ? nextSteps[barIdx * STEPS_PER_BAR]
                  : nextSteps[barIdx * STEPS_PER_BAR + 1]
              );
        const updated = { steps: nextSteps, barLabels: nextBarLabels };
        gridRef.current = updated;
        return updated;
      });
    },
    []
  );

  // Paint a single chord (1-Bar, 2-Bar, or 4-Bar Q&A: 2 Bars Chord + 2 Bars Open Space) into the grid at a specific bar (0-indexed)
  const paintChordAtBar = useCallback(
    (startBarZeroIdx, chordName, midiNotes, spanBars = livePaintBarsSpan) => {
      setGridData((prev) => {
        const nextSteps = prev.steps.map((col) => [...col]);
        const nextBarLabels = [...prev.barLabels];

        // When spanBars === 4 ("Q&A" mode), paint 2 bars of the chord and leave 2 bars of open space for reverb/delay tail
        const chordBars = spanBars === 4 ? 2 : spanBars;
        const totalBarsToTouch = spanBars;

        for (let b = 0; b < totalBarsToTouch; b++) {
          const barIdx = (startBarZeroIdx + b) % TOTAL_BARS;
          const step0 = barIdx * STEPS_PER_BAR;
          const step1 = step0 + 1;

          if (b < chordBars && midiNotes.length > 0) {
            nextBarLabels[barIdx] = chordName;
            nextSteps[step0] = [...midiNotes];
            nextSteps[step1] = [...midiNotes];
          } else {
            nextBarLabels[barIdx] = "—";
            nextSteps[step0] = [];
            nextSteps[step1] = [];
          }
        }

        const updated = { steps: nextSteps, barLabels: nextBarLabels };
        gridRef.current = updated;
        return updated;
      });
      setJustPainted(true);
      setTimeout(() => setJustPainted(false), 600);
    },
    [livePaintBarsSpan]
  );

  // =========================================================================
  // USB MIDI KEYBOARD ENGINE (Web MIDI API: Note On/Off, Velocity, Sustain, Pitch Bend & Step-Write)
  // =========================================================================
  const pulseMidiLed = useCallback(() => {
    setMidiActivity(true);
    if (midiLedTimerRef.current) clearTimeout(midiLedTimerRef.current);
    midiLedTimerRef.current = setTimeout(() => {
      setMidiActivity(false);
    }, 140);
  }, []);

  const applyPitchBendToActiveVoices = useCallback((bendSemis) => {
    const ctx = audioCtxRef.current;
    if (!ctx || ctx.state === "closed") return;
    const now = ctx.currentTime;
    const unison = paramsRef.current.unisonMode;

    activeVoicesRef.current.forEach((voice) => {
      const f = midiToFreq(voice.baseMidi + bendSemis);
      voice.oscSaw1.frequency.setTargetAtTime(f, now, 0.015);
      voice.oscSaw2.frequency.setTargetAtTime(f, now, 0.015);
      voice.oscPulse.frequency.setTargetAtTime(f, now, 0.015);
      voice.oscSub.frequency.setTargetAtTime(unison ? f * 0.5 : f, now, 0.015);
      voice.oscAir.frequency.setTargetAtTime(f * 2, now, 0.015);
      if (voice.oscCosmicFifth) {
        voice.oscCosmicFifth.frequency.setTargetAtTime(f, now, 0.015);
      }
      if (voice.oscCosmicOct) {
        voice.oscCosmicOct.frequency.setTargetAtTime(f * 0.5, now, 0.015);
      }
    });
  }, []);

  const handleMidiMessage = useCallback(
    (event) => {
      const data = event.data;
      if (!data || data.length < 1) return;

      // Parse one or more MIDI messages packed into a single USB MIDI packet
      let idx = 0;
      let runningStatus = 0;

      while (idx < data.length) {
        const byte = data[idx];

        // Skip MIDI Real-Time System bytes (0xF8..0xFF: Clock, Active Sensing, etc.)
        if (byte >= 0xf8) {
          idx += 1;
          continue;
        }

        // Skip SysEx or System Common messages (0xF0..0xF7)
        if (byte >= 0xf0) {
          break;
        }

        let statusByte = byte;
        if (byte >= 0x80) {
          runningStatus = byte;
          idx += 1;
        } else if (runningStatus >= 0x80) {
          statusByte = runningStatus;
        } else {
          idx += 1;
          continue;
        }

        const status = statusByte & 0xf0;
        const channel = (statusByte & 0x0f) + 1;
        // Program Change (0xC0) and Channel Pressure (0xD0) are 2-byte messages; others are 3-byte
        const dataLen = status === 0xc0 || status === 0xd0 ? 1 : 2;
        if (idx + dataLen > data.length) break;

        const data1 = data[idx];
        const data2 = dataLen === 2 ? data[idx + 1] : 0;
        idx += dataLen;

        pulseMidiLed();

        // NOTE ON (0x90 with velocity > 0)
        if (status === 0x90 && data2 > 0) {
          const midiNote = data1;
          const velocity = data2;
          const noteLabel = `${NOTE_NAMES[midiNote % 12]}${
            Math.floor(midiNote / 12) - 1
          }`;
          setLastMidiMsg(`CH${channel} ${noteLabel} (#${midiNote}) V${velocity}`);

          heldMidiNotesRef.current.add(midiNote);
          sustainedNotesRef.current.delete(midiNote);

          const heldSorted = Array.from(heldMidiNotesRef.current).sort(
            (a, b) => a - b
          );
          setActiveMidiNotes(heldSorted);
          triggerVoiceOn(midiNote, velocity, true);

          const detectedName = inferChordName(heldSorted);
          setArmedChord({
            chordName: detectedName,
            notes: heldSorted,
          });

          // Live Step-Write from USB MIDI Keyboard when stopped and STEP-WRITE ON is active
          if (!isPlayingStateRef.current && paintWhileStoppedRef.current) {
            midiStepRecNotesRef.current.add(midiNote);
            const chordNotes = Array.from(midiStepRecNotesRef.current).sort(
              (a, b) => a - b
            );
            const chordLabel = inferChordName(chordNotes);
            const targetBarZero = Math.max(
              0,
              Math.min(TOTAL_BARS - 1, stepWriteBarRef.current - 1)
            );
            paintChordAtBar(
              targetBarZero,
              chordLabel,
              chordNotes,
              livePaintBarsSpanRef.current
            );
          }
          continue;
        }

        // NOTE OFF (0x80 or 0x90 with velocity === 0)
        if (status === 0x80 || (status === 0x90 && data2 === 0)) {
          const midiNote = data1;
          heldMidiNotesRef.current.delete(midiNote);
          const heldSorted = Array.from(heldMidiNotesRef.current).sort(
            (a, b) => a - b
          );
          setActiveMidiNotes(heldSorted);

          if (sustainPedalRef.current) {
            sustainedNotesRef.current.add(midiNote);
          } else {
            // Only release if the sequencer isn't currently holding this note
            const seqNotes = isPlayingStateRef.current
              ? gridRef.current.steps[currentStepStateRef.current] || []
              : [];
            if (!seqNotes.includes(midiNote)) {
              releaseVoice(midiNote, false);
            }
          }

          // If all keys are lifted after a USB MIDI Step-Write chord, advance stepWriteBar
          if (
            heldMidiNotesRef.current.size === 0 &&
            midiStepRecNotesRef.current.size > 0
          ) {
            midiStepRecNotesRef.current.clear();
            if (!isPlayingStateRef.current && paintWhileStoppedRef.current) {
              const span = livePaintBarsSpanRef.current;
              const targetBarZero = Math.max(
                0,
                Math.min(TOTAL_BARS - 1, stepWriteBarRef.current - 1)
              );
              const nextBar = ((targetBarZero + span) % TOTAL_BARS) + 1;
              setStepWriteBar(nextBar);
              setActiveSection(Math.floor((nextBar - 1) / 8));
            }
          }
          continue;
        }

        // CONTROL CHANGE (0xB0): Sustain Pedal (CC 64), Mod Wheel (CC 1), Filter Brightness (CC 74)
        if (status === 0xb0) {
          const ccNum = data1;
          const ccVal = data2;
          setLastMidiMsg(`CH${channel} CC${ccNum} VAL ${ccVal}`);

          if (ccNum === 64) {
            const isDown = ccVal >= 64;
            sustainPedalRef.current = isDown;
            setSustainActive(isDown);
            if (!isDown) {
              const toRelease = Array.from(sustainedNotesRef.current);
              sustainedNotesRef.current.clear();
              toRelease.forEach((note) => {
                if (!heldMidiNotesRef.current.has(note)) {
                  releaseVoice(note, false);
                }
              });
            }
          } else if (ccNum === 1) {
            // Mod Wheel -> LFO Filter Modulation Depth
            setLfoDepth(Math.round((ccVal / 127) * 1800));
          } else if (ccNum === 74) {
            // CC 74 Filter Cutoff Sweep (220Hz - 6800Hz)
            const nextCutoff = Math.round(
              220 + Math.pow(ccVal / 127, 1.6) * (6800 - 220)
            );
            setCutoff(nextCutoff);
          }
          continue;
        }

        // PITCH BEND (0xE0): +/- 2 semitones smooth analog bend
        if (status === 0xe0) {
          const bend14 = (data2 << 7) | data1;
          const normalized = (bend14 - 8192) / 8192; // -1.0 .. +1.0
          const bendSemis = normalized * 2.0;
          pitchBendSemisRef.current = bendSemis;
          applyPitchBendToActiveVoices(bendSemis);
          setLastMidiMsg(
            `PITCH BEND ${bendSemis >= 0 ? "+" : ""}${bendSemis.toFixed(1)}st`
          );
        }
      }
    },
    [
      applyPitchBendToActiveVoices,
      paintChordAtBar,
      pulseMidiLed,
      releaseVoice,
      triggerVoiceOn,
    ]
  );

  useEffect(() => {
    handleMidiMessageRef.current = handleMidiMessage;
  }, [handleMidiMessage]);

  // Unlock browser Web Audio engine on the very first click/tap/keypress anywhere on the page
  const unlockAudioEngine = useCallback(() => {
    const ctx = ensureAudioGraph();
    if (ctx && ctx.state === "suspended") {
      ctx
        .resume()
        .then(() => {
          setAudioSuspended(ctx.state !== "running");
        })
        .catch(() => {});
    } else {
      setAudioSuspended(false);
    }
  }, [ensureAudioGraph]);

  useEffect(() => {
    const handleFirstGesture = () => {
      unlockAudioEngine();
    };
    window.addEventListener("pointerdown", handleFirstGesture, { passive: true });
    window.addEventListener("keydown", handleFirstGesture, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", handleFirstGesture);
      window.removeEventListener("keydown", handleFirstGesture);
    };
  }, [unlockAudioEngine]);

  // Connect to Web MIDI API and auto-bind hot-plugged USB MIDI keyboards
  const connectUsbMidi = useCallback(
    async (withAudioTest = false) => {
      if (withAudioTest) {
        const ctx = ensureAudioGraph();
        if (ctx.state === "suspended") {
          await ctx.resume().catch(() => {});
        }
        setAudioSuspended(ctx.state !== "running");
        // Play a brief confirmation fifth (C4 + G4) so user hears audio is unlocked
        triggerVoiceOn(60, 95, true);
        triggerVoiceOn(67, 90, true);
        setTimeout(() => {
          if (!heldMidiNotesRef.current.has(60)) releaseVoice(60, false);
          if (!heldMidiNotesRef.current.has(67)) releaseVoice(67, false);
        }, 380);
      }

      if (!midiSupported) {
        setLastMidiMsg("USE CHROME/EDGE FOR USB MIDI");
        return;
      }

      try {
        const access = await navigator.requestMIDIAccess({ sysex: false });
        const syncInputs = () => {
          const inputsList = [];
          access.inputs.forEach((input) => {
            inputsList.push({
              id: input.id,
              name: input.name || "USB MIDI Keyboard",
              manufacturer: input.manufacturer || "",
            });
            if (typeof input.open === "function") {
              input.open().catch(() => {});
            }
            input.onmidimessage = (evt) => {
              handleMidiMessageRef.current?.(evt);
            };
          });
          setMidiInputs(inputsList);
          if (withAudioTest) {
            setLastMidiMsg(
              inputsList.length > 0
                ? `ARMED (${inputsList.length} PORT${
                    inputsList.length > 1 ? "S" : ""
                  }) • PLAY KEYS`
                : "NO USB MIDI FOUND • CHECK USB"
            );
          }
        };

        syncInputs();
        access.onstatechange = () => {
          syncInputs();
        };
      } catch {
        setLastMidiMsg("ALLOW MIDI IN BROWSER URL BAR");
      }
    },
    [ensureAudioGraph, midiSupported, releaseVoice, triggerVoiceOn]
  );

  useEffect(() => {
    connectUsbMidi();
    return () => {
      if (midiLedTimerRef.current) clearTimeout(midiLedTimerRef.current);
    };
  }, [connectUsbMidi]);

  // Select/Arm a Chord Pad: arms it for 1-click Step/Bar assignment, plays it, and paints in real time if PLAY or STEP-REC is active
  const handleTriggerLiveChordPad = useCallback(
    (chordObj) => {
      setArmedChord({
        chordName: chordObj.chordName,
        notes: chordObj.notes,
      });
      if (chordObj.role) {
        setLastPlayedRole(chordObj.role);
      }

      if (isPlaying) {
        const currentBarZeroIdx = Math.floor(currentStep / STEPS_PER_BAR);
        paintChordAtBar(
          currentBarZeroIdx,
          chordObj.chordName,
          chordObj.notes,
          livePaintBarsSpan
        );
        releaseAllVoices(false);
        if (chordObj.notes.length > 0) {
          chordObj.notes.forEach((m) => triggerVoiceOn(m));
        }
      } else {
        releaseAllVoices(false);
        if (chordObj.notes.length > 0) {
          auditionNotes(chordObj.notes, 900);
        }

        // If Auto-Advance Step-Rec is enabled while stopped, stamp into stepWriteBar and advance cursor
        if (paintWhileStopped) {
          const targetBarZero = Math.max(
            0,
            Math.min(TOTAL_BARS - 1, stepWriteBar - 1)
          );
          paintChordAtBar(
            targetBarZero,
            chordObj.chordName,
            chordObj.notes,
            livePaintBarsSpan
          );
          const nextBar = ((targetBarZero + livePaintBarsSpan) % TOTAL_BARS) + 1;
          setStepWriteBar(nextBar);
          setActiveSection(Math.floor((nextBar - 1) / 8));
        }
      }
    },
    [
      auditionNotes,
      currentStep,
      isPlaying,
      livePaintBarsSpan,
      paintChordAtBar,
      paintWhileStopped,
      releaseAllVoices,
      stepWriteBar,
      triggerVoiceOn,
    ]
  );

  // Assign currently Armed Chord to a single step (1..16)
  const handleStepPadAssign = useCallback(
    (globalStep) => {
      setCurrentStep(globalStep);
      setStepWriteBar(Math.floor(globalStep / STEPS_PER_BAR) + 1);
      paintChordAtSingleStep(globalStep, armedChord.chordName, armedChord.notes);
      if (!isPlaying && armedChord.notes.length > 0) {
        releaseAllVoices(false);
        auditionNotes(armedChord.notes, 600);
      }
    },
    [
      armedChord,
      auditionNotes,
      isPlaying,
      paintChordAtSingleStep,
      releaseAllVoices,
    ]
  );

  // Assign currently Armed Chord to an entire Bar Header (Bar 1..32)
  const handleBarHeaderAssign = useCallback(
    (barNumber) => {
      const barZeroIdx = barNumber - 1;
      setStepWriteBar(barNumber);
      paintChordAtBar(barZeroIdx, armedChord.chordName, armedChord.notes, 1);
      if (!isPlaying && armedChord.notes.length > 0) {
        releaseAllVoices(false);
        auditionNotes(armedChord.notes, 750);
      }
    },
    [armedChord, auditionNotes, isPlaying, paintChordAtBar, releaseAllVoices]
  );

  // Load & Paint Progression Preset (Drift 1–4 or Lush 1–3)
  const handleLoadProgressionPreset = (preset, forceFullPaint = false) => {
    const targetPreset =
      preset ||
      CHORD_PROGRESSION_PRESETS.find((p) => p.id === activePresetId) ||
      CHORD_PROGRESSION_PRESETS[0];

    setActivePresetId(targetPreset.id);
    if (targetPreset.category) {
      setPresetCategory(targetPreset.category);
    }
    if (targetPreset.familyId) {
      setActiveFamilyId(targetPreset.familyId);
    }

    // In LIVE CHORD PADS mode (unless clicking the explicit full-paint button),
    // clicking a preset switches the chord palette and plays/paints its lead chord!
    if (chordWorkflowMode === "live-pads" && !forceFullPaint) {
      const leadBlock = targetPreset.blocks[0];
      if (leadBlock) {
        handleTriggerLiveChordPad({
          chordName: leadBlock.chordName,
          notes: leadBlock.notes,
        });
      }
      return;
    }

    const built = buildGridFromBlocks(targetPreset.blocks);
    setGridData(built);
    gridRef.current = built;
    setBpm(targetPreset.bpm);
    setJustPainted(true);
    setTimeout(() => setJustPainted(false), 850);

    if (isPlaying) {
      releaseAllVoices(false);
      setTimeout(() => playStepNotes(currentStep), 25);
    } else {
      const firstStep = activeSection * STEPS_PER_SECTION;
      if (built.steps[firstStep]?.length) {
        releaseAllVoices(false);
        auditionNotes(built.steps[firstStep], 900);
      }
    }
  };

  const handleResetSynthParams = () => {
    setMasterVol(0.82);
    setOscWaves({ saw: true, pulse: true, sub: true, air: true });
    setDetuneSpread(18);
    setSubWarmth(0.6);
    setNoiseLevel(0.08);
    setNoiseType("pink");
    setCutoff(2100);
    setResonance(2.2);
    setFilterSlope("24dB");
    setFilterAutoMode("manual");
    setLiveModCutoff(null);
    setLiveModResonance(null);
    setLfoRate(0.17);
    setLfoDepth(780);
    setSweepMode("tidal");
    setLfoSyncBars(4);
    setEnvAttack(0.38);
    setEnvDecay(0.85);
    setEnvSustain(0.82);
    setEnvRelease(1.45);
    setEnv2Attack(0.78);
    setEnv2Decay(1.25);
    setEnv2Sustain(0.68);
    setEnv2Release(1.85);
    setChorusMix(0.65);
    setDelayMix(0.42);
    setReverbMix(0.74);
    setShimmerMix(0.54);
    setTankReverbType("plate");
    setCosmicFluxActive(false);
    setMicrocosmMix(0.0);
    setMicrocosmMode("stardust");
    setUnisonMode(false);
    setAnalogDrift(false);
  };

  const toggleOscWave = (waveKey) => {
    setOscWaves((prev) => {
      const next = { ...prev, [waveKey]: !prev[waveKey] };
      // Ensure at least one oscillator waveform remains active
      if (!next.saw && !next.pulse && !next.sub && !next.air) {
        return prev;
      }
      return next;
    });
  };

  // Piano Roll Cell Painting & Chord Stamping
  const applyPaintAtCell = useCallback(
    (globalStepIndex, midiNote, forceMode) => {
      const stamp =
        CHORD_STAMPS.find((s) => s.id === chordStampId) || CHORD_STAMPS[0];
      const targetNotes = stamp.intervals
        .map((interval) => midiNote + interval)
        .filter((m) => m >= 48 && m <= 71);

      setGridData((prev) => {
        const nextSteps = prev.steps.map((col) => [...col]);
        const nextBarLabels = [...prev.barLabels];
        const currentCol = new Set(nextSteps[globalStepIndex]);
        const hasRoot = currentCol.has(midiNote);
        const mode = forceMode || (hasRoot ? "remove" : "add");

        if (mode === "add") {
          targetNotes.forEach((n) => currentCol.add(n));
        } else {
          if (stamp.id === "single") {
            currentCol.delete(midiNote);
          } else {
            targetNotes.forEach((n) => currentCol.delete(n));
          }
        }

        const updatedArr = Array.from(currentCol).sort((a, b) => a - b);
        nextSteps[globalStepIndex] = updatedArr;

        const barIdx = Math.floor(globalStepIndex / STEPS_PER_BAR);
        nextBarLabels[barIdx] = inferChordName(updatedArr);

        return { steps: nextSteps, barLabels: nextBarLabels };
      });
    },
    [chordStampId]
  );

  const handleCellPointerDown = (e, globalStepIndex, midiNote) => {
    e.preventDefault();
    const currentCol = gridData.steps[globalStepIndex] || [];
    const exists = currentCol.includes(midiNote);
    const mode = exists ? "remove" : "add";
    isPaintingRef.current = { active: true, mode };

    applyPaintAtCell(globalStepIndex, midiNote, mode);

    if (mode === "add" && !isPlaying) {
      const stamp =
        CHORD_STAMPS.find((s) => s.id === chordStampId) || CHORD_STAMPS[0];
      const auditionArr = stamp.intervals
        .map((i) => midiNote + i)
        .filter((m) => m >= 48 && m <= 71);
      auditionNotes(auditionArr, 550);
    }
  };

  const handleCellPointerEnter = (globalStepIndex, midiNote) => {
    if (!isPaintingRef.current.active) return;
    applyPaintAtCell(globalStepIndex, midiNote, isPaintingRef.current.mode);
  };

  const getBarFromClientX = useCallback((clientX) => {
    const el = rulerTrackRef.current;
    if (!el) return 1;
    const rect = el.getBoundingClientRect();
    const ratio = Math.min(0.9999, Math.max(0, (clientX - rect.left) / rect.width));
    return Math.floor(ratio * TOTAL_BARS) + 1;
  }, []);

  const handleRulerPointerDown = (e, handleType = "range") => {
    e.preventDefault();
    e.stopPropagation();
    const clickedBar = getBarFromClientX(e.clientX);
    loopDragRef.current = {
      active: true,
      type: handleType,
      anchorBar: clickedBar,
    };

    if (handleType === "start") {
      const nextStart = Math.min(clickedBar, loopEndBar);
      setLoopStartBar(nextStart);
      setLoopEnabled(true);
    } else if (handleType === "end") {
      const nextEnd = Math.max(clickedBar, loopStartBar);
      setLoopEndBar(nextEnd);
      setLoopEnabled(true);
    } else {
      // Clicking on the 32-bar ruler switches the 8-bar section view to that bar;
      // dragging across bars sweeps out a custom [start..end] loop range!
      const targetSec = Math.floor((clickedBar - 1) / 8);
      setActiveSection(targetSec);
      if (!isPlaying) {
        setStepWriteBar(clickedBar);
        setCurrentStep((clickedBar - 1) * STEPS_PER_BAR);
      }
    }
  };

  useEffect(() => {
    const handleGlobalMove = (e) => {
      if (!loopDragRef.current.active) return;
      const bar = getBarFromClientX(e.clientX);
      const { type, anchorBar } = loopDragRef.current;

      if (type === "start") {
        setLoopStartBar(() => {
          const maxAllowed = paramsRef.current.loopEndBar || 32;
          return Math.min(bar, maxAllowed);
        });
      } else if (type === "end") {
        setLoopEndBar(() => {
          const minAllowed = paramsRef.current.loopStartBar || 1;
          return Math.max(bar, minAllowed);
        });
      } else if (type === "range" && bar !== anchorBar) {
        const s = Math.min(anchorBar, bar);
        const end = Math.max(anchorBar, bar);
        setLoopStartBar(s);
        setLoopEndBar(end);
        setLoopEnabled(true);
        setActiveSection(Math.floor((bar - 1) / 8));
      }
    };

    const handleGlobalUp = () => {
      isPaintingRef.current.active = false;
      isStepDraggingRef.current = false;
      loopDragRef.current.active = false;
    };

    window.addEventListener("pointermove", handleGlobalMove);
    window.addEventListener("pointerup", handleGlobalUp);
    return () => {
      window.removeEventListener("pointermove", handleGlobalMove);
      window.removeEventListener("pointerup", handleGlobalUp);
    };
  }, [getBarFromClientX]);

  const clearCurrentSection = () => {
    const startStep = activeSection * STEPS_PER_SECTION;
    const endStep = startStep + STEPS_PER_SECTION;
    setGridData((prev) => {
      const nextSteps = prev.steps.map((col, idx) =>
        idx >= startStep && idx < endStep ? [] : [...col]
      );
      const nextLabels = prev.barLabels.map((lbl, barIdx) => {
        const sec = Math.floor(barIdx / 8);
        return sec === activeSection ? "—" : lbl;
      });
      const updated = { steps: nextSteps, barLabels: nextLabels };
      gridRef.current = updated;
      return updated;
    });
    setCurrentStep(startStep);
    setStepWriteBar(SECTIONS[activeSection].startBar);
    if (isPlaying) releaseAllVoices(false);
  };

  // Jupiter-X Blue Graphic OLED Oscilloscope Visualizer & Live Motorized Pot Animation
  useEffect(() => {
    const canvas = oledCanvasRef.current;
    if (!canvas) return;
    const c = canvas.getContext("2d");
    let phase = 0;
    let frameTick = 0;

    const render = () => {
      const width = canvas.width;
      const height = canvas.height;
      c.clearRect(0, 0, width, height);

      // Subtle OLED pixel grid
      c.strokeStyle = "rgba(56, 189, 248, 0.08)";
      c.lineWidth = 1;
      for (let x = 0; x < width; x += 24) {
        c.beginPath();
        c.moveTo(x, 0);
        c.lineTo(x, height);
        c.stroke();
      }
      for (let y = 0; y < height; y += 20) {
        c.beginPath();
        c.moveTo(0, y);
        c.lineTo(width, y);
        c.stroke();
      }

      const grad = c.createLinearGradient(0, 0, width, 0);
      grad.addColorStop(0, "#38bdf8");
      grad.addColorStop(0.5, "#00ffa3");
      grad.addColorStop(1, "#ff5a1f");

      const isVoiceActive =
        isPlaying ||
        activeMidiNotes.length > 0 ||
        activeVoicesRef.current.size > 0;
      c.beginPath();
      c.lineWidth = isVoiceActive ? 2.2 : 1.5;
      c.strokeStyle = isVoiceActive ? grad : "rgba(56, 189, 248, 0.5)";
      c.shadowBlur = isVoiceActive ? 10 : 4;
      c.shadowColor = "rgba(56, 189, 248, 0.65)";

      if (isVoiceActive && analyserRef.current) {
        const bufferLength = analyserRef.current.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        analyserRef.current.getByteTimeDomainData(dataArray);
        const sliceWidth = width / bufferLength;
        let x = 0;
        for (let i = 0; i < bufferLength; i++) {
          const v = dataArray[i] / 128.0;
          const y = (v * height) / 2;
          if (i === 0) c.moveTo(x, y);
          else c.lineTo(x, y);
          x += sliceWidth;
        }
      } else {
        phase += 0.035;
        for (let x = 0; x < width; x++) {
          const y =
            height / 2 +
            Math.sin(x * 0.04 + phase) * 9 * Math.cos(x * 0.015 - phase * 0.6);
          if (x === 0) c.moveTo(x, y);
          else c.lineTo(x, y);
        }
      }
      c.stroke();
      c.shadowBlur = 0;

      // Update live motorized Cutoff & Resonance pot positions (~20fps throttle)
      frameTick = (frameTick + 1) % 3;
      if (frameTick === 0) {
        const p = paramsRef.current;
        const baseCut = p.cutoff || 2100;
        const baseRes = p.resonance || 2.2;
        const depth = p.lfoDepth ?? 780;

        if (p.filterAutoMode === "manual" || depth <= 0) {
          setLiveModCutoff(null);
          setLiveModResonance(null);
        } else {
          const nowSec = performance.now() / 1000;
          const effRate =
            p.lfoSyncBars === "free"
              ? p.lfoRate || 0.17
              : 1 /
                ((60 / Math.max(60, p.bpm || 162)) *
                  4 *
                  Number(p.lfoSyncBars || 4));
          const activeBar = isPlayingStateRef.current
            ? Math.floor(currentStepStateRef.current / STEPS_PER_BAR) + 1
            : stepWriteBarRef.current || 1;
          const barInSec = ((activeBar - 1) % 8) + 1;
          const phraseMult =
            p.filterAutoMode === "breathe"
              ? barInSec >= 7 || activeBar >= 29
                ? 1.32
                : barInSec >= 5
                ? 1.15
                : 0.88
              : 1.0;

          const lfoWave = Math.sin(nowSec * Math.PI * 2 * effRate);
          const lfo2Wave = Math.sin(nowSec * Math.PI * 2 * effRate * 0.618);
          const motionScale = isVoiceActive ? 1.0 : 0.78;

          let sweepOffset;
          let resOffset;

          if (p.sweepMode === "bloom") {
            // Rising Horizon Ramp: climbs steadily from deep warm (-0.45x) to bright open (+1.15x)
            const cyclePhase = (nowSec * effRate * 1.35) % 1;
            const rampShape = Math.pow(cyclePhase, 0.85) * 1.6 - 0.45;
            sweepOffset = rampShape * depth * motionScale;
            resOffset = (cyclePhase - 0.35) * 1.4 * motionScale;
          } else if (p.sweepMode === "liquid") {
            // Dual-Peak Vocal Formant Warble: counter-phase dual LFO peaks
            const fastLiquid = Math.sin(nowSec * Math.PI * 2 * effRate * 2.2);
            sweepOffset =
              (lfoWave * 0.65 + fastLiquid * 0.55) * depth * 1.05 * motionScale;
            resOffset =
              Math.cos(nowSec * Math.PI * 2 * effRate * 1.8) * 1.65 * motionScale;
          } else if (p.sweepMode === "pulse") {
            // Rhythmic Stereo Rhodes Tremolo & Filter Pulse
            const pulseWave = Math.sin(nowSec * Math.PI * 2 * effRate * 3.5);
            sweepOffset = pulseWave * Math.max(480, depth * 0.85) * motionScale;
            resOffset = -pulseWave * 1.25 * motionScale;
          } else {
            // TIDAL: Smooth Golden-Ratio Dual Sine Tide
            sweepOffset =
              (lfoWave * 0.78 + lfo2Wave * 0.32) * depth * 0.92 * motionScale;
            resOffset = lfo2Wave * 0.75 * motionScale;
          }

          const modCut = Math.min(
            6800,
            Math.max(220, Math.round(baseCut * phraseMult + sweepOffset))
          );
          const modRes = Math.min(
            10,
            Math.max(0.5, Number((baseRes + resOffset).toFixed(1)))
          );

          setLiveModCutoff(modCut);
          setLiveModResonance(modRes);
        }
      }

      animFrameRef.current = requestAnimationFrame(render);
    };

    render();
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [activeMidiNotes.length, isPlaying]);

  const sectionStartStep = activeSection * STEPS_PER_SECTION;
  const activeBarNumber = Math.floor(currentStep / STEPS_PER_BAR) + 1;
  const currentChordName =
    activeMidiNotes.length > 0
      ? inferChordName(activeMidiNotes)
      : gridData.barLabels[activeBarNumber - 1] ||
        inferChordName(gridData.steps[currentStep]);

  return (
    <div className="soundlab_panel jx_chassis_panel mb-4" id="event-horizon-fo2">
      {/* Top Roland Jupiter-X Recessed Ventilation Grille */}
      <div className="jx_vent_grille" aria-hidden="true">
        {Array.from({ length: 38 }).map((_, i) => (
          <span key={i} className="jx_vent_slot" />
        ))}
      </div>

      {/* Hardware Synth Title Bar + Black & White Master Vol / Tempo Pots */}
      <div className="soundlab_header jx_header_bar d-flex flex-wrap justify-content-between align-items-center gap-3">
        <div>
          <h3 className="soundlab_title jx_model_title mb-0">
            <EventHorizonBrandTitle />
          </h3>
          <span className="flux_sub_title">
            Polyphonic Synthesizer &amp; Sequencer
          </span>
        </div>

        {/* Right Header Master Pots: Mounted Flush on Chassis with Crisp White Markings */}
        <div
          className="jx_header_pots_cluster"
          role="group"
          aria-label="Master Volume and Tempo Controls"
        >
          <JupiterKnob
            label="Volume"
            subLabel=""
            value={masterVol}
            min={0}
            max={1}
            step={0.01}
            defaultValue={0.82}
            displayValue={`${Math.round(masterVol * 100)}%`}
            onChange={setMasterVol}
            blackWhite
          />
          <JupiterKnob
            label="Tempo"
            subLabel=""
            value={bpm}
            min={80}
            max={185}
            step={1}
            defaultValue={initialPreset.bpm}
            displayValue={`${bpm} BPM`}
            onChange={setBpm}
            blackWhite
          />
        </div>
      </div>

      {lastExportUrl && !isRecording && (
        <div className="soundlab_export_banner mt-3 d-flex flex-wrap justify-content-between align-items-center gap-2">
          <span>
            ✓ Saved Event Horizon FO-2 audition:{" "}
            <strong>{lastExportName}</strong>
          </span>
          <a
            href={lastExportUrl}
            download={lastExportName}
            className="export_dl_link"
          >
            Download {lastExportName} Again ↓
          </a>
        </div>
      )}

      {/* =====================================================================
          ROLAND JUPITER-X SYNTHESIZER CONTROL SURFACE (ALIGNED 3-COLUMN GRID)
         ===================================================================== */}
      <div className="jx_synth_surface mt-3">
        {/* TOP ROW COLS 1–2 (SPAN 4): WIDE OLED WAVEFORM DISPLAY (Spans across LFO MOD + OSC & MIXER) */}
        <div className="jx_top_deck_col jx_top_deck_wide">
          <div className="jx_oled_screen jx_oled_header_screen">
            <div className="jx_oled_meta_col">
              <div className="d-flex justify-content-between align-items-center gap-2">
                <span className="oled_patch_code">
                  {(
                    CHORD_PROGRESSION_PRESETS.find(
                      (p) => p.id === activePresetId
                    )?.name || "LUSH 1"
                  ).toUpperCase()}
                </span>
                <span className="oled_bar_counter">
                  BAR {String(activeBarNumber).padStart(2, "0")}/32
                </span>
              </div>
              <div className="d-flex align-items-center justify-content-between gap-2 mt-1">
                <strong className="oled_chord_name">{currentChordName}</strong>
                <button
                  type="button"
                  className={`oled_midi_badge ${
                    midiInputs.length > 0 ? "is_connected" : ""
                  } ${midiActivity ? "is_receiving" : ""} ${
                    sustainActive ? "is_sustain" : ""
                  }`}
                  onClick={() => connectUsbMidi(true)}
                  title={
                    midiInputs.length > 0
                      ? `USB MIDI Connected (${midiInputs
                          .map((i) => i.name)
                          .join(", ")}) • ${
                          lastMidiMsg ||
                          "Play keys, Sustain (CC64), Mod (CC1), or Pitch Bend"
                        }`
                      : midiSupported
                      ? "Click to rescan USB MIDI keyboard & test audio"
                      : "Web MIDI requires Chrome, Edge, Brave, or Opera"
                  }
                >
                  <span className="oled_midi_dot" />
                  <span>
                    {audioSuspended
                      ? "AUDIO"
                      : sustainActive
                      ? "SUS"
                      : "MIDI"}
                  </span>
                </button>
              </div>
            </div>
            <canvas
              ref={oledCanvasRef}
              width={520}
              height={46}
              className="jx_oled_canvas"
            />
          </div>
        </div>

        {/* TOP ROW COL 3 (SPAN 2): VOICE CHARACTER & FLUX KEYS (Matches FILTER width below) */}
        <div className="jx_top_deck_col">
          <div
            className="te_transport_well jx_transport_col"
            role="group"
            aria-label="Event Horizon FO-2 Voice & Character Controls"
          >
            <button
              type="button"
              className={`te_key te_key_purple ${unisonMode ? "is_active" : ""}`}
              onClick={() => {
                setUnisonMode((prev) => {
                  const next = !prev;
                  setSubWarmth(next ? 0.84 : 0.6);
                  return next;
                });
              }}
              title="Sub-Octave Unison: Drops Triangle Sub-Oscillator -12st for deep atmospheric pad weight"
            >
              <span className="te_key_top">
                <span className="te_symbol">≡</span>
                <span className="te_led led_purple" />
              </span>
              <span className="te_label">UNISON</span>
              <span className="te_key_tooltip" role="tooltip">
                <strong>SUB-OCTAVE UNISON</strong>
                <span>Drops Triangle Sub -12st &amp; boosts Sub Warmth pot to 84%</span>
              </span>
            </button>

            <button
              type="button"
              className={`te_key te_key_purple ${analogDrift ? "is_active" : ""}`}
              onClick={() => {
                setAnalogDrift((prev) => {
                  const next = !prev;
                  setDetuneSpread(next ? 26 : 16);
                  return next;
                });
              }}
              title="Vintage VCO Drift: Adds organic ±7ct per-voice analog pitch & phase movement"
            >
              <span className="te_key_top">
                <span className="te_symbol">≈</span>
                <span className="te_led led_purple" />
              </span>
              <span className="te_label">DRIFT</span>
              <span className="te_key_tooltip" role="tooltip">
                <strong>ANALOG VCO DRIFT</strong>
                <span>Organic ±7ct VCO drift &amp; widens Super-Saw pot to 26 ct</span>
              </span>
            </button>

            <button
              type="button"
              className={`te_key te_key_rainbow ${
                cosmicFluxActive ? "is_active" : ""
              }`}
              onClick={() => {
                setCosmicFluxActive((prev) => {
                  const next = !prev;
                  setMicrocosmMix(next ? 0.68 : 0.0);
                  if (next) {
                    setReverbMix((r) => Math.max(r, 0.82));
                  }
                  return next;
                });
              }}
              title="Cosmic Flux: Engages Velvet Sub-Space Binaural Silk Cloud & 8-Stage All-Pass Halo"
            >
              <span className="te_key_top">
                <span className="te_symbol">✦</span>
                <span className="te_led led_rainbow" />
              </span>
              <span className="te_label">FLUX</span>
              <span className="te_key_tooltip" role="tooltip">
                <strong>COSMIC FLUX CLOUD</strong>
                <span>Engages Velvet Silk Cloud &amp; turns Cosmic Flux pot to 68%</span>
              </span>
            </button>

            <button
              type="button"
              className="te_key"
              onClick={handleResetSynthParams}
              title="Reset Synth: Restores all knobs, filter, envelopes & FX to clean defaults"
            >
              <span className="te_key_top">
                <span className="te_symbol">↺</span>
                <span className="te_led" />
              </span>
              <span className="te_label">RESET</span>
              <span className="te_key_tooltip" role="tooltip">
                <strong>PATCH RESET</strong>
                <span>Restores knobs, filter &amp; FX to clean studio defaults</span>
              </span>
            </button>
          </div>
        </div>
        {/* MODULE 1 (LEFT): OSC, NOISE GEN & 4-WAVEFORM MIXER (Signal Source) */}
        <div className="jx_module jx_module_osc">
          <div className="jx_orange_bar">
            <span>OSC &amp; NOISE</span>
          </div>
          <div className="jx_module_body d-flex flex-column justify-content-between">
            <div className="jx_osc_pots_grid">
              <JupiterKnob
                label="Super-Saw"
                subLabel="Detune"
                value={detuneSpread}
                min={2}
                max={45}
                step={1}
                defaultValue={18}
                displayValue={`${detuneSpread} ct`}
                onChange={setDetuneSpread}
              />
              <JupiterKnob
                label="Pulse & Sub"
                subLabel="Warm Body"
                value={subWarmth}
                min={0}
                max={1}
                step={0.01}
                defaultValue={0.6}
                displayValue={`${Math.round(subWarmth * 100)}%`}
                onChange={setSubWarmth}
              />
              <div className="jx_noise_pot_col">
                <JupiterKnob
                  label="Noise Gen"
                  subLabel=""
                  value={noiseLevel}
                  min={0}
                  max={1}
                  step={0.01}
                  defaultValue={0.08}
                  displayValue={`${Math.round(noiseLevel * 100)}%`}
                  onChange={setNoiseLevel}
                />
                <div
                  className="jx_mini_mode_switch"
                  role="group"
                  aria-label="Noise Color"
                >
                  {[
                    { id: "white", label: "WHT" },
                    { id: "pink", label: "PNK" },
                    { id: "brown", label: "BRN" },
                  ].map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      className={`jx_mini_mode_btn ${
                        noiseType === n.id ? "active" : ""
                      }`}
                      onClick={() => setNoiseType(n.id)}
                    >
                      {n.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div
              className="jx_osc_select_row mt-2"
              role="group"
              aria-label="Oscillator Waveform Layers"
            >
              {[
                {
                  key: "saw",
                  label: "1 SAW",
                  heading: "OSC 1: SUPER-SAW PAIR",
                  desc: "Detuned stereo sawtooth pair for lush pad width",
                },
                {
                  key: "pulse",
                  label: "2 PLS",
                  heading: "OSC 2: VINTAGE PULSE",
                  desc: "Warm square/pulse harmonic body routed via ENV 2 swell",
                },
                {
                  key: "sub",
                  label: "3 SUB",
                  heading: "OSC 3: TRIANGLE SUB",
                  desc: "Deep fundamental & sub-octave triangle foundation",
                },
                {
                  key: "air",
                  label: "4 AIR",
                  heading: "OSC 4: +12st HARMONIC AIR",
                  desc: "Upper-octave sine overtone feeding the Plate/Spring tank",
                },
              ].map((w) => (
                <button
                  key={w.key}
                  type="button"
                  className={`jx_wave_toggle_btn jx_osc_wave_btn ${
                    oscWaves[w.key] ? "active" : ""
                  }`}
                  onClick={() => toggleOscWave(w.key)}
                  title={`${w.heading}: ${w.desc}`}
                >
                  <span className="jx_red_dot" />
                  <span>{w.label}</span>
                  <span className="te_key_tooltip" role="tooltip">
                    <strong>{w.heading}</strong>
                    <span>{w.desc}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* MODULE 2 (CENTER): LFO & ATMOSPHERIC EVOLUTION SWEEP (Directly beside FILTER) */}
        <div className="jx_module jx_module_lfo">
          <div className="jx_orange_bar d-flex justify-content-between align-items-center px-2">
            <span>LFO &amp; SWEEP</span>
            <div
              className="jx_env_switch"
              role="group"
              aria-label="Sweep Bar Sync Speed"
            >
              {[
                {
                  id: 8,
                  label: "8B",
                  knobHz: 0.24,
                  title: "Ultra-Slow 8-Bar Section Evolution Cycle",
                },
                {
                  id: 4,
                  label: "4B",
                  knobHz: 0.52,
                  title: "4-Bar Call & Response Sweep Cycle (Default)",
                },
                {
                  id: 2,
                  label: "2B",
                  knobHz: 0.88,
                  title: "2-Bar Chord Hold Sweep Cycle",
                },
                {
                  id: "free",
                  label: "FREE",
                  knobHz: null,
                  title: "Manual Free-Running LFO Rate (Hz)",
                },
              ].map((syncOpt) => (
                <button
                  key={syncOpt.id}
                  type="button"
                  className={`jx_env_tab_btn ${
                    lfoSyncBars === syncOpt.id ? "active" : ""
                  }`}
                  onClick={() => {
                    setLfoSyncBars(syncOpt.id);
                    if (syncOpt.knobHz !== null) {
                      setLfoRate(syncOpt.knobHz);
                    }
                  }}
                  title={syncOpt.title}
                >
                  {syncOpt.label}
                </button>
              ))}
            </div>
          </div>
          <div className="jx_module_body d-flex flex-column justify-content-between">
            <div className="pot_module_pair">
              <JupiterKnob
                label="Sweep Rate"
                subLabel={
                  lfoSyncBars === "free" ? "Free Hz" : `${lfoSyncBars}-Bar Sync`
                }
                value={
                  lfoSyncBars === 8
                    ? 0.24
                    : lfoSyncBars === 4
                    ? 0.52
                    : lfoSyncBars === 2
                    ? 0.88
                    : lfoRate
                }
                min={0.05}
                max={1.2}
                step={0.01}
                defaultValue={0.52}
                displayValue={
                  lfoSyncBars === "free"
                    ? `${lfoRate.toFixed(2)} Hz`
                    : `${lfoSyncBars} BARS`
                }
                onChange={(val) => {
                  setLfoSyncBars("free");
                  setLfoRate(val);
                }}
              />
              <JupiterKnob
                label="Sweep Depth"
                subLabel="Horizon Motion"
                value={lfoDepth}
                min={0}
                max={1800}
                step={10}
                defaultValue={780}
                displayValue={`${Math.round((lfoDepth / 1800) * 100)}%`}
                onChange={setLfoDepth}
              />
            </div>

            <div
              className="jx_osc_select_row jx_sweep_mode_row mt-2"
              role="group"
              aria-label="Atmospheric Evolution Sweep Mode"
            >
              {[
                {
                  id: "tidal",
                  label: "TIDAL",
                  colorCls: "sweep_btn_tidal",
                  heading: "TIDAL HORIZON DRIFT",
                  desc: "4-Bar dual sine wave • Turns Cutoff to 2100 Hz & Depth to 43%",
                  applyPots: () => {
                    setLfoSyncBars(4);
                    setLfoRate(0.52);
                    setLfoDepth(780);
                    setCutoff(2100);
                    setResonance(2.2);
                    setFilterSlope("24dB");
                  },
                },
                {
                  id: "bloom",
                  label: "BLOOM",
                  colorCls: "sweep_btn_bloom",
                  heading: "LATE-BAR CHORD BLOOM",
                  desc: "Rising 8-Bar swell • Turns Depth to 75%, Cutoff to 1450 Hz & ENV 2 Attack to 1.45s",
                  applyPots: () => {
                    setLfoSyncBars(8);
                    setLfoRate(0.24);
                    setLfoDepth(1350);
                    setCutoff(1450);
                    setResonance(2.8);
                    setActiveEnvTab("env2");
                    setEnv2Attack(1.45);
                    setEnv2Decay(1.85);
                    setEnv2Sustain(0.78);
                  },
                },
                {
                  id: "liquid",
                  label: "LIQUID",
                  colorCls: "sweep_btn_liquid",
                  heading: "LIQUID FORMANT SWEEP",
                  desc: "Counter-phase vocal warble • Engages DUAL-PEAK filter, Resonance 4.8 Q & Depth 64%",
                  applyPots: () => {
                    setLfoSyncBars(4);
                    setLfoRate(0.52);
                    setLfoDepth(1150);
                    setFilterSlope("dual-peak");
                    setCutoff(2480);
                    setResonance(4.8);
                  },
                },
                {
                  id: "pulse",
                  label: "PULSE",
                  colorCls: "sweep_btn_pulse",
                  heading: "STEREO RHODES PULSE",
                  desc: "Fast 2-Bar stereo tremolo • Turns Rate to 2B, Cutoff to 3100 Hz & Chorus to 82%",
                  applyPots: () => {
                    setLfoSyncBars(2);
                    setLfoRate(0.88);
                    setLfoDepth(640);
                    setFilterSlope("12dB");
                    setCutoff(3100);
                    setResonance(1.9);
                    setChorusMix(0.82);
                    setDelayMix(0.56);
                  },
                },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className={`jx_wave_toggle_btn jx_sweep_mode_btn ${
                    m.colorCls
                  } ${sweepMode === m.id ? "active" : ""}`}
                  onClick={() => {
                    setSweepMode(m.id);
                    if (filterAutoMode === "manual") {
                      setFilterAutoMode("breathe");
                    }
                    m.applyPots();
                  }}
                  title={`${m.heading}: ${m.desc}`}
                >
                  <span className="jx_red_dot" />
                  <span>{m.label}</span>
                  <span className="te_key_tooltip" role="tooltip">
                    <strong>{m.heading}</strong>
                    <span>{m.desc}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* MODULE 3: LIQUID MULTI-MODE & PHRASE-AUTOMATED FILTER */}
        <div className="jx_module jx_module_filter">
          <div className="jx_orange_bar d-flex justify-content-between align-items-center px-2">
            <span>FILTER</span>
            <div
              className="jx_env_switch"
              role="group"
              aria-label="Filter Automation Mode"
            >
              {[
                {
                  id: "manual",
                  label: "MANUAL",
                  title:
                    "Manual Cutoff (Default): Locks filter cutoff & resonance pots to your exact manual settings",
                  applyPots: () => {
                    setLiveModCutoff(null);
                    setLiveModResonance(null);
                  },
                },
                {
                  id: "breathe",
                  label: "BREATHE",
                  title:
                    "Phrase-Aware Auto-Filter: Warm on Call bars (1–4), opens on Answer bars (5–6), and lifts on Resolve turnarounds (7–8)",
                  applyPots: () => {
                    setLfoDepth((d) => Math.max(d, 780));
                    setEnv2Attack(0.84);
                    setEnv2Sustain(0.72);
                  },
                },
                {
                  id: "swell",
                  label: "SWELL",
                  title:
                    "Envelope Swell: ENV 2 & Velocity automatically bloom the filter on every chord trigger",
                  applyPots: () => {
                    setLfoDepth((d) => Math.max(d, 960));
                    setActiveEnvTab("env2");
                    setEnv2Attack(1.24);
                    setEnv2Decay(1.6);
                    setEnv2Sustain(0.64);
                  },
                },
              ].map((autoOpt) => (
                <button
                  key={autoOpt.id}
                  type="button"
                  className={`jx_env_tab_btn ${
                    filterAutoMode === autoOpt.id ? "active" : ""
                  }`}
                  onClick={() => {
                    setFilterAutoMode(autoOpt.id);
                    autoOpt.applyPots();
                  }}
                  title={autoOpt.title}
                >
                  {autoOpt.label}
                </button>
              ))}
            </div>
          </div>
          <div className="jx_module_body d-flex flex-column justify-content-between">
            <div className="pot_module_pair">
              <JupiterKnob
                label="Cutoff"
                subLabel={
                  filterSlope === "dual-peak"
                    ? "Twin Formant"
                    : filterSlope === "notch"
                    ? "Notch + LP"
                    : `${filterSlope} Low-Pass`
                }
                value={cutoff}
                modulatedValue={liveModCutoff}
                modulatedDisplay={
                  typeof liveModCutoff === "number"
                    ? `${Math.round(liveModCutoff)} Hz`
                    : undefined
                }
                min={220}
                max={6800}
                step={20}
                defaultValue={2100}
                displayValue={`${Math.round(cutoff)} Hz`}
                onChange={setCutoff}
                large
              />
              <JupiterKnob
                label="Resonance"
                subLabel={
                  filterSlope === "dual-peak" ? "Vocal Peak Q" : "Emphasis Q"
                }
                value={resonance}
                modulatedValue={liveModResonance}
                modulatedDisplay={
                  typeof liveModResonance === "number"
                    ? `${liveModResonance.toFixed(1)} Q`
                    : undefined
                }
                min={0.5}
                max={10}
                step={0.1}
                defaultValue={2.2}
                displayValue={`${resonance.toFixed(1)} Q`}
                onChange={setResonance}
              />
            </div>

            <div
              className="jx_filter_slope_row mt-2"
              role="group"
              aria-label="Liquid Genre Filter Modes"
            >
              {[
                {
                  id: "24dB",
                  label: "24dB",
                  heading: "24dB 4-POLE DEEP LOW-PASS",
                  desc: "Deep sub weight • Turns Cutoff to 1850 Hz & Resonance to 2.4 Q",
                  cutoffPreset: 1850,
                  resPreset: 2.4,
                },
                {
                  id: "12dB",
                  label: "12dB",
                  heading: "12dB 2-POLE SILK LOW-PASS",
                  desc: "Open airy harmonics • Turns Cutoff to 3200 Hz & Resonance to 1.6 Q",
                  cutoffPreset: 3200,
                  resPreset: 1.6,
                },
                {
                  id: "dual-peak",
                  label: "PEAK",
                  heading: "TWIN-PEAK VOCAL FORMANT",
                  desc: "90s S3000/Z-Plane sheen • Turns Cutoff to 2450 Hz & Peak Q to 4.6 Q",
                  cutoffPreset: 2450,
                  resPreset: 4.6,
                },
                {
                  id: "notch",
                  label: "NOTCH",
                  heading: "HOLLOW LIQUID NOTCH + LP",
                  desc: "Weightless phase notch • Turns Cutoff to 2750 Hz & Notch Q to 3.8 Q",
                  cutoffPreset: 2750,
                  resPreset: 3.8,
                },
              ].map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  className={`jx_slope_btn jx_filter_mode_btn ${
                    filterSlope === mode.id ? "active" : ""
                  }`}
                  onClick={() => {
                    setFilterSlope(mode.id);
                    setCutoff(mode.cutoffPreset);
                    setResonance(mode.resPreset);
                  }}
                  title={`${mode.heading}: ${mode.desc}`}
                >
                  <span className="jx_red_dot" />
                  <span>{mode.label}</span>
                  <span className="te_key_tooltip" role="tooltip">
                    <strong>{mode.heading}</strong>
                    <span>{mode.desc}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* MODULE 4: DUAL ENVELOPES (ENV 1 AMP ADSR & ENV 2 FILTER/LAYER SWELL ADSR) */}
        <div className="jx_module jx_module_env">
          <div className="jx_orange_bar d-flex justify-content-between align-items-center px-2">
            <span>DUAL ENVELOPE ADSR</span>
            <div className="jx_env_switch" role="group" aria-label="Envelope Selector">
              <button
                type="button"
                className={`jx_env_tab_btn ${
                  activeEnvTab === "env1" ? "active" : ""
                }`}
                onClick={() => setActiveEnvTab("env1")}
                title="ENV 1: Main Amplifier ADSR"
              >
                ENV 1 AMP
              </button>
              <button
                type="button"
                className={`jx_env_tab_btn ${
                  activeEnvTab === "env2" ? "active" : ""
                }`}
                onClick={() => setActiveEnvTab("env2")}
                title="ENV 2: Filter Cutoff & Pulse/Air Swell ADSR"
              >
                ENV 2 SWELL
              </button>
            </div>
          </div>
          <div className="jx_module_body">
            {activeEnvTab === "env1" ? (
              <div className="jx_fader_bank">
                <JupiterVerticalSlider
                  label="A"
                  value={envAttack}
                  min={0.02}
                  max={1.5}
                  step={0.02}
                  displayValue={`${envAttack.toFixed(2)}s`}
                  onChange={setEnvAttack}
                />
                <JupiterVerticalSlider
                  label="D"
                  value={envDecay}
                  min={0.1}
                  max={2.0}
                  step={0.05}
                  displayValue={`${envDecay.toFixed(2)}s`}
                  onChange={setEnvDecay}
                />
                <JupiterVerticalSlider
                  label="S"
                  value={envSustain}
                  min={0.1}
                  max={1.0}
                  step={0.02}
                  displayValue={`${Math.round(envSustain * 100)}%`}
                  onChange={setEnvSustain}
                />
                <JupiterVerticalSlider
                  label="R"
                  value={envRelease}
                  min={0.15}
                  max={3.2}
                  step={0.05}
                  displayValue={`${envRelease.toFixed(2)}s`}
                  onChange={setEnvRelease}
                />
              </div>
            ) : (
              <div className="jx_fader_bank">
                <JupiterVerticalSlider
                  label="A"
                  value={env2Attack}
                  min={0.05}
                  max={2.2}
                  step={0.02}
                  displayValue={`${env2Attack.toFixed(2)}s`}
                  onChange={setEnv2Attack}
                />
                <JupiterVerticalSlider
                  label="D"
                  value={env2Decay}
                  min={0.1}
                  max={2.5}
                  step={0.05}
                  displayValue={`${env2Decay.toFixed(2)}s`}
                  onChange={setEnv2Decay}
                />
                <JupiterVerticalSlider
                  label="S"
                  value={env2Sustain}
                  min={0.1}
                  max={1.0}
                  step={0.02}
                  displayValue={`${Math.round(env2Sustain * 100)}%`}
                  onChange={setEnv2Sustain}
                />
                <JupiterVerticalSlider
                  label="R"
                  value={env2Release}
                  min={0.2}
                  max={3.5}
                  step={0.05}
                  displayValue={`${env2Release.toFixed(2)}s`}
                  onChange={setEnv2Release}
                />
              </div>
            )}
          </div>
        </div>

        {/* MODULE 5: EFFECTS, PLATE / SPRING TANK & COSMIC FLUX */}
        <div className="jx_module jx_module_fx">
          <div className="jx_orange_bar d-flex justify-content-between align-items-center px-2">
            <span>EFFECTS • PLATE / SPRING &amp; COSMIC FLUX</span>
            <button
              type="button"
              className={`jx_rainbow_fx_btn ${
                cosmicFluxActive ? "active" : ""
              }`}
              onClick={() => {
                setCosmicFluxActive((prev) => {
                  const next = !prev;
                  setMicrocosmMix(next ? 0.68 : 0.0);
                  if (next) {
                    setReverbMix((r) => Math.max(r, 0.82));
                  }
                  return next;
                });
              }}
              title="Toggle Cosmic Flux: Velvet Sub-Space Dimension & Binaural Silk Cloud"
            >
              <span className="rainbow_fx_dot" />
              <span>
                ✦ COSMIC FLUX {cosmicFluxActive ? "ON" : "BYPASS"}
              </span>
            </button>
          </div>
          <div className="jx_module_body">
            <div className="jx_fx_grid_5">
              <JupiterKnob
                label="Chorus"
                subLabel="Ensemble"
                value={chorusMix}
                min={0}
                max={1}
                step={0.01}
                defaultValue={0.65}
                displayValue={`${Math.round(chorusMix * 100)}%`}
                onChange={setChorusMix}
              />
              <JupiterKnob
                label="Tape Delay"
                subLabel="Stereo Echo"
                value={delayMix}
                min={0}
                max={0.9}
                step={0.01}
                defaultValue={0.42}
                displayValue={`${Math.round(delayMix * 100)}%`}
                onChange={setDelayMix}
              />
              <JupiterKnob
                label="Lush Reverb"
                subLabel="Horizon Hall"
                value={reverbMix}
                min={0}
                max={1}
                step={0.01}
                defaultValue={0.74}
                displayValue={`${Math.round(reverbMix * 100)}%`}
                onChange={setReverbMix}
              />
              <div className="jx_noise_pot_col">
                <JupiterKnob
                  label="Plate / Spring"
                  subLabel=""
                  value={shimmerMix}
                  min={0}
                  max={1}
                  step={0.01}
                  defaultValue={0.54}
                  displayValue={`${Math.round(shimmerMix * 100)}%`}
                  onChange={setShimmerMix}
                />
                <div
                  className="jx_mini_mode_switch"
                  role="group"
                  aria-label="Reverb Tank Type"
                >
                  {[
                    {
                      id: "plate",
                      label: "PLATE",
                      title: "Vintage Studio Gold-Foil Plate Reverb (EMT-140 Style)",
                      mixPreset: 0.56,
                    },
                    {
                      id: "spring",
                      label: "SPRING",
                      title: "Warm Vintage Dual-Spring Tank Reverb (RE-201 Style)",
                      mixPreset: 0.68,
                    },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      className={`jx_mini_mode_btn ${
                        tankReverbType === t.id ? "active" : ""
                      }`}
                      onClick={() => {
                        setTankReverbType(t.id);
                        setShimmerMix(t.mixPreset);
                      }}
                      title={t.title}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="jx_noise_pot_col">
                <JupiterKnob
                  label="Cosmic Flux"
                  subLabel=""
                  value={microcosmMix}
                  min={0}
                  max={1}
                  step={0.01}
                  defaultValue={0.68}
                  displayValue={
                    cosmicFluxActive
                      ? `${Math.round(microcosmMix * 100)}%`
                      : "BYP"
                  }
                  onChange={(val) => {
                    setMicrocosmMix(val);
                    if (val > 0.05 && !cosmicFluxActive) {
                      setCosmicFluxActive(true);
                    } else if (val <= 0.02 && cosmicFluxActive) {
                      setCosmicFluxActive(false);
                    }
                  }}
                  rainbow
                />
                <div
                  className="jx_mini_mode_switch jx_rainbow_mode_switch"
                  role="group"
                  aria-label="Cosmic Flux Celestial Space Mode"
                >
                  {[
                    {
                      id: "stardust",
                      label: "STARDUST",
                      title:
                        "Angelic +12st/+19st Fifths Shimmer Choir & Sparkling Stereo Ping-Pong Cascade",
                      mixPreset: 0.68,
                    },
                    {
                      id: "nebula",
                      label: "NEBULA",
                      title:
                        "Deep 3D Binaural Super-Dimension, Warm Sub-Pillow & Endless Velvet Cloud",
                      mixPreset: 0.84,
                    },
                    {
                      id: "aurora",
                      label: "AURORA",
                      title:
                        "Zero-Gravity Pitch-Gliding Ribbon & Silky Formant Vowel Morph",
                      mixPreset: 0.76,
                    },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      className={`jx_mini_mode_btn ${
                        microcosmMode === m.id ? "active" : ""
                      }`}
                      onClick={() => {
                        setMicrocosmMode(m.id);
                        setCosmicFluxActive(true);
                        setMicrocosmMix(m.mixPreset);
                      }}
                      title={m.title}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Modular FX Insert Signal Chain Slot & Hilton Sound Dub Chamber Console */}
          <div className="mt-3">
            <HiltonDubChamberLauncher
              hostVariant="fullwidth"
              hostName="EVENT HORIZON FO-2"
              isPatched={dubEngine.isChamberEnabled}
              onPatch={dubEngine.patchSignalChain}
              onUnpatch={dubEngine.unpatchSignalChain}
              isExpanded={dubEngine.isExpanded}
              onToggleExpand={() => dubEngine.setIsExpanded((v) => !v)}
              isDubThrowing={dubEngine.isDubThrowing}
              isTubbyFilterActive={dubEngine.isTubbyFilterActive}
              biPhaseOn={dubEngine.biPhaseOn}
              flangeOn={dubEngine.flangeOn}
              ringModOn={dubEngine.ringModOn}
              isDubSirenActive={dubEngine.isDubSirenActive}
              activePulseFx={dubEngine.activePulseFx}
            />

            <HiltonDubChamberRack
              isOpen={dubEngine.isChamberEnabled && dubEngine.isExpanded}
              onClose={() => dubEngine.setIsExpanded(false)}
              onUnpatch={dubEngine.unpatchSignalChain}
              hostName="EVENT HORIZON FO-2"
              isPlaying={isPlaying}
              isDubThrowing={dubEngine.isDubThrowing}
              onToggleThrow={dubEngine.toggleDubThrow}
              isTubbyFilterActive={dubEngine.isTubbyFilterActive}
              onToggleTubby={dubEngine.toggleTubbyFilter}
              tubbyStepFreq={dubEngine.tubbyStepFreq}
              biPhaseOn={dubEngine.biPhaseOn}
              onToggleBiPhase={dubEngine.toggleBiPhase}
              flangeOn={dubEngine.flangeOn}
              onToggleFlange={dubEngine.toggleDubFlange}
              ringModOn={dubEngine.ringModOn}
              onToggleRingMod={dubEngine.toggleRingMod}
              isDubSirenActive={dubEngine.isDubSirenActive}
              onStartSiren={dubEngine.startDubSiren}
              onStopSiren={dubEngine.stopDubSiren}
              activePulseFx={dubEngine.activePulseFx}
              onTriggerSpring={dubEngine.triggerDubSpringSplash}
              onTriggerSyndrum={dubEngine.triggerDubSyndrum}
              dubHornStep={dubEngine.dubHornStep}
              onTriggerHorn={dubEngine.triggerDubHorn}
              dubThunderStep={dubEngine.dubThunderStep}
              onTriggerThunder={dubEngine.triggerDubThunder}
              onTriggerCustomSample={dubEngine.triggerCustomDubSample}
              echoTimeLabel="RE-201 ECHO TIME"
              echoValDisplay={`${Math.round(dubEngine.echoTimeMs)}ms`}
              echoVal={dubEngine.echoTimeMs}
              echoMin={90}
              echoMax={750}
              echoStep={10}
              onChangeEcho={dubEngine.setEchoTimeMs}
              springLabel="DUB FEEDBACK"
              springValDisplay={`${Math.round(dubEngine.echoFeedback * 100)}%`}
              springVal={dubEngine.echoFeedback}
              springMin={0}
              springMax={0.92}
              springStep={0.01}
              onChangeSpring={dubEngine.setEchoFeedback}
              ageLabel="SPRING TANK MIX"
              ageValDisplay={`${Math.round(dubEngine.springMix * 100)}%`}
              ageVal={dubEngine.springMix}
              ageMin={0}
              ageMax={1}
              ageStep={0.01}
              onChangeAge={dubEngine.setSpringMix}
              subLabel="SUB WEIGHT (65Hz)"
              subValDisplay={`${
                dubEngine.subWeightDb >= 0 ? "+" : ""
              }${dubEngine.subWeightDb.toFixed(1)}dB`}
              subVal={dubEngine.subWeightDb}
              subMin={-6}
              subMax={9}
              subStep={0.5}
              onChangeSub={dubEngine.setSubWeightDb}
            />
          </div>
        </div>
      </div>

      {/* =====================================================================
          UNIFIED SEQUENCER CONSOLE: STEPS + LIVE CHORD PADS + 32-BAR LOOP RULER + PIANO ROLL
         ===================================================================== */}
      <div
        className={`jx_pianoroll_container jx_unified_seq_console mt-3 ${
          justPainted ? "grid_painted_flash" : ""
        }`}
      >
        {/* ROW 1: SEQUENCER TRANSPORT, RED 7-SEGMENT LED & PRESET HEADER BAR */}
        <div className="jx_perf_top_bar">
          {/* Left Sequencer Transport & WAV Recorder Controls */}
          <div
            className="jx_seq_transport_cluster"
            role="group"
            aria-label="Sequencer Transport and WAV Recorder"
          >
            <button
              type="button"
              className={`jx_seq_transport_btn btn_play ${
                isPlaying ? "is_active" : ""
              }`}
              onClick={() => {
                if (isPlaying) {
                  if (isRecording) stopAndExportWav();
                  stopSequencer();
                } else {
                  startSequencer(activeSection * STEPS_PER_SECTION);
                }
              }}
              title={isPlaying ? "Stop sequencer" : "Play 32-bar chord sequence"}
            >
              <span className="seq_btn_led led_mint" />
              <span className="seq_btn_icon">{isPlaying ? "■" : "▶"}</span>
              <span>{isPlaying ? "STOP" : "PLAY"}</span>
            </button>

            <button
              type="button"
              className={`jx_seq_transport_btn btn_rec ${
                isRecording ? "is_recording" : ""
              }`}
              onClick={() =>
                isRecording ? stopAndExportWav() : startRecording()
              }
              title={
                isRecording
                  ? "Stop recording and download .WAV file"
                  : "Record live synth output to a 16-bit .WAV file"
              }
            >
              <span className="seq_btn_led led_pink" />
              <span className="seq_rec_dot" />
              <span>
                {isRecording
                  ? `00:${String(recordSeconds).padStart(2, "0")}`
                  : "REC .WAV"}
              </span>
            </button>

            <button
              type="button"
              className={`jx_seq_transport_btn btn_loop ${
                loopEnabled ? "is_active" : ""
              }`}
              onClick={() => setLoopEnabled((v) => !v)}
              title="Toggle Loop Mode (drag handles on the 32-bar ruler below to set loop start/end)"
            >
              <span className="seq_btn_led led_mint" />
              <span className="seq_btn_icon">∞</span>
              <span>
                {loopEnabled
                  ? `LOOP ${loopStartBar}–${loopEndBar}`
                  : "1-SHOT"}
              </span>
            </button>

            {/* Anchored Atlantis Blue & Amber Digital Step/Bar Readout (Never shifts when right buttons toggle) */}
            <div className="jx_red_led_bezel" aria-live="polite">
              <span className="jx_led_digits">
                {String(activeSection + 1).padStart(2, "0")}--
                {String(
                  isPlaying ? activeBarNumber : stepWriteBar
                ).padStart(2, "0")}
              </span>
              <span className="jx_led_caption">{currentChordName}</span>
            </div>
          </div>

          {/* Right Workflow Mode (LIVE PADS first, then 32B SEQ which reveals LUSH 1–3 & PAINT 32B) */}
          <div className="jx_preset_cluster">
            <div
              className="jx_mode_toggle_well"
              role="group"
              aria-label="Chord Workflow Mode"
            >
              <button
                type="button"
                className={`jx_mode_switch_btn mode_live ${
                  chordWorkflowMode === "live-pads" ? "active" : ""
                }`}
                onClick={() => setChordWorkflowMode("live-pads")}
                title="Live Chord Pads Mode: Build custom progressions using the Live Chord Pads below"
              >
                <span className="live_dot" />
                LIVE PADS
              </button>
              <button
                type="button"
                className={`jx_mode_switch_btn ${
                  chordWorkflowMode === "preset" ? "active" : ""
                }`}
                onClick={() => setChordWorkflowMode("preset")}
                title="32-Bar Sequence Mode: Reveal Lush 1–3 progression presets and Paint 32B"
              >
                32B SEQ
              </button>
            </div>

            {chordWorkflowMode === "preset" && (
              <>
                {/* Progression Style Category Switcher: HORIZON Q&A (Spacious Bar 1 / Bar 5) vs LUSH FLOW (Continuous) */}
                <div
                  className="jx_mode_toggle_well"
                  role="group"
                  aria-label="Progression Style Category"
                >
                  {PROGRESSION_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      className={`jx_mode_switch_btn ${
                        presetCategory === cat.id ? "active" : ""
                      }`}
                      onClick={() => {
                        setPresetCategory(cat.id);
                        const firstInCat = CHORD_PROGRESSION_PRESETS.find(
                          (p) => p.category === cat.id
                        );
                        if (firstInCat) {
                          handleLoadProgressionPreset(firstInCat, true);
                        }
                      }}
                      title={cat.description}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                <div
                  className="jx_preset_toggle_well"
                  role="group"
                  aria-label="Chord Progression Presets"
                >
                  {CHORD_PROGRESSION_PRESETS.filter(
                    (p) => p.category === presetCategory
                  ).map((preset) => {
                    const isActive = activePresetId === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        className={`jx_preset_toggle_btn ${
                          isActive ? "active" : ""
                        }`}
                        onClick={() => handleLoadProgressionPreset(preset, true)}
                        title={`${preset.name}: ${preset.subtitle}`}
                      >
                        <span className="preset_led" />
                        <span>{preset.name.toUpperCase()}</span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  className={`jx_paint_action_btn ${
                    justPainted ? "is_painted" : ""
                  }`}
                  onClick={() => handleLoadProgressionPreset(null, true)}
                  title="Paint the selected progression across all 32 bars"
                >
                  <span>{justPainted ? "✓ PAINTED" : "✦ PAINT 32B"}</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* ROW 2: FULL-WIDTH 16 RGB STEP PADS */}
        <div
          className="jx_rgb_step_row"
          role="group"
          aria-label="16 Half-Bar Step Chord Assignment Pads"
        >
          {Array.from({ length: 16 }).map((_, idx) => {
            const globalStep = sectionStartStep + idx;
            const stepBarNum =
              SECTIONS[activeSection].startBar + Math.floor(idx / 2);
            const stepNotes = gridData.steps[globalStep] || [];
            const hasNotes = stepNotes.length > 0;
            const stepChordLabel = hasNotes ? inferChordName(stepNotes) : "—";
            const isCurrent = isPlaying && currentStep === globalStep;
            const isTargetWhenStopped =
              !isPlaying &&
              (currentStep === globalStep || stepWriteBar === stepBarNum);
            const colorClass =
              idx < 2
                ? "pad_red"
                : idx < 4
                ? "pad_blue"
                : idx < 8
                ? "pad_yellow"
                : idx < 10
                ? "pad_orange"
                : "pad_red";

            return (
              <button
                key={idx}
                type="button"
                className={`jx_step_pad ${colorClass} ${
                  hasNotes ? "has_notes" : ""
                } ${isCurrent ? "is_playing_step" : ""} ${
                  isTargetWhenStopped ? "is_target_step" : ""
                }`}
                onPointerDown={(e) => {
                  e.preventDefault();
                  isStepDraggingRef.current = true;
                  handleStepPadAssign(globalStep);
                }}
                onPointerEnter={() => {
                  if (isStepDraggingRef.current) {
                    handleStepPadAssign(globalStep);
                  }
                }}
                title={`Step ${idx + 1} (Bar ${stepBarNum}) • Click or drag to assign ${armedChord.chordName}`}
              >
                <div className="pad_top_row">
                  <span className="pad_num">{idx + 1}</span>
                  <span className="pad_lamp" />
                </div>
                <span className="pad_chord_lbl">{stepChordLabel}</span>
              </button>
            );
          })}
        </div>

        {/* ROW 3: TIGHT LIVE CHORD PADS STRIP (Only shown when LIVE PADS mode is active!) */}
        {chordWorkflowMode === "live-pads" && (
          <div className="jx_compact_chord_strip">
            {(() => {
              const familyChords = buildLiveChordPalette(activeFamilyId);
              const armedObj = familyChords.find(
                (c) => c.chordName === armedChord.chordName
              );
              const relatedSet = new Set(armedObj?.pairsWith || []);
              const targetBar = isPlaying ? activeBarNumber : stepWriteBar;
              const barInSec = ((targetBar - 1) % 8) + 1;
              const expectedNextRole =
                barInSec >= 7 || targetBar >= 29 || lastPlayedRole === "answer"
                  ? "resolve"
                  : barInSec >= 5 || lastPlayedRole === "call"
                  ? "answer"
                  : "call";

              return (
                <>
                  <div className="jx_armed_meta_box">
                    <div className="d-flex align-items-center justify-content-between gap-2">
                      <span className="jx_armed_chord_pill">
                        ARMED: <strong>{armedChord.chordName}</strong>
                      </span>
                      <div
                        className="jx_mini_mode_switch"
                        role="group"
                        aria-label="Chord Paint Phrasing & Spacing"
                      >
                        {[
                          {
                            bars: 4,
                            label: "Q&A",
                            title:
                              "Call & Response Phrasing: Paints 2 bars of chord + 2 bars of open space (advances Bar 1 → Bar 5 → Bar 9)",
                          },
                          {
                            bars: 2,
                            label: "2B",
                            title: "Continuous 2-Bar Chord Paint",
                          },
                          {
                            bars: 1,
                            label: "1B",
                            title: "1-Bar Chord Paint",
                          },
                        ].map((opt) => (
                          <button
                            key={opt.bars}
                            type="button"
                            className={`jx_mini_mode_btn ${
                              livePaintBarsSpan === opt.bars ? "active" : ""
                            }`}
                            onClick={() => setLivePaintBarsSpan(opt.bars)}
                            title={opt.title}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Interactive Call → Answer → Resolve Phrasing Guide */}
                    <div
                      className="jx_phrase_flow_guide"
                      title="Harmonic Phrasing Flow: Call (Bar 1 Question) → Answer (Bar 5 Response) → Resolve (Bar 7–8 / 29–32 Turnaround)"
                    >
                      <span
                        className={`phrase_step_badge role_call ${
                          expectedNextRole === "call" ? "is_expected" : ""
                        }`}
                      >
                        1. CALL
                      </span>
                      <span className="phrase_flow_arrow">→</span>
                      <span
                        className={`phrase_step_badge role_answer ${
                          expectedNextRole === "answer" ? "is_expected" : ""
                        }`}
                      >
                        2. ANSWER
                      </span>
                      <span className="phrase_flow_arrow">→</span>
                      <span
                        className={`phrase_step_badge role_resolve ${
                          expectedNextRole === "resolve" ? "is_expected" : ""
                        }`}
                      >
                        {expectedNextRole === "resolve"
                          ? "★ 3. RESOLVE DUE"
                          : "3. RESOLVE"}
                      </span>
                    </div>

                    {/* Harmonic Key Family Switcher + Step-Write Toggle */}
                    <div className="d-flex align-items-center gap-1 flex-wrap">
                      <button
                        type="button"
                        className={`jx_mini_step_rec_btn ${
                          paintWhileStopped ? "active" : ""
                        }`}
                        onClick={() => setPaintWhileStopped((v) => !v)}
                        title="When active, clicking any chord pad writes it to the target bar and advances"
                      >
                        {paintWhileStopped ? "STEP-WRITE" : "AUDITION"}
                      </button>
                      <div
                        className="jx_mini_mode_switch"
                        role="group"
                        aria-label="Harmonic Chord Family Bank"
                      >
                        {HARMONIC_FAMILIES.map((fam) => (
                          <button
                            key={fam.id}
                            type="button"
                            className={`jx_mini_mode_btn ${
                              activeFamilyId === fam.id ? "active" : ""
                            }`}
                            onClick={() => setActiveFamilyId(fam.id)}
                            title={`Harmonic Key Family: ${fam.title}`}
                          >
                            {fam.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div
                    className="jx_live_pads_grid"
                    role="group"
                    aria-label="Color-Coded Harmonic Call, Answer & Resolve Chord Pads"
                  >
                    {familyChords.map((chordObj) => {
                      const isArmed =
                        armedChord.chordName === chordObj.chordName;
                      const isRelated =
                        !isArmed && relatedSet.has(chordObj.chordName);
                      const isExpectedRole =
                        !isArmed && chordObj.role === expectedNextRole;
                      const isExpectedResolve =
                        isExpectedRole && chordObj.role === "resolve";
                      const roleClass = `pad_role_${chordObj.role || "call"}`;

                      return (
                        <button
                          key={chordObj.id}
                          type="button"
                          className={`jx_chord_name_pad ${roleClass} ${
                            isArmed ? "is_active_chord" : ""
                          } ${isRelated ? "is_related_chord" : ""} ${
                            isExpectedRole ? "is_expected_role" : ""
                          } ${isExpectedResolve ? "is_expected_resolve" : ""}`}
                          onClick={() => handleTriggerLiveChordPad(chordObj)}
                          title={`${chordObj.chordName} (${chordObj.tag})${
                            isExpectedResolve
                              ? " • ★ RESOLVE EXPECTED NEXT (Turnaround / Lift back to Bar 1 Call)"
                              : isRelated
                              ? ` • Natural harmonic pair with ${armedChord.chordName}`
                              : ""
                          }`}
                        >
                          <span className="chord_pad_tag">
                            {isArmed
                              ? "● ARMED"
                              : isExpectedResolve
                              ? `★ ${chordObj.tag}`
                              : isRelated
                              ? `✦ ${chordObj.tag}`
                              : chordObj.tag}
                          </span>
                          <strong className="chord_pad_title">
                            {chordObj.chordName}
                          </strong>
                        </button>
                      );
                    })}

                    <button
                      type="button"
                      className={`jx_chord_name_pad pad_erase ${
                        armedChord.notes.length === 0 ? "is_active_chord" : ""
                      }`}
                      onClick={() =>
                        setArmedChord({ chordName: "ERASE", notes: [] })
                      }
                      title="Arm Erase Brush to clear individual Steps or Bars"
                    >
                      <span className="chord_pad_tag">BRUSH</span>
                      <strong className="chord_pad_title">✕ ERASE</strong>
                    </button>
                  </div>
                </>
              );
            })()}
          </div>
        )}

        {/* ROW 4: INTERACTIVE 32-BAR LOOP RULER + MINIMAL SECTION PILLS (Directly Above Piano Roll) */}
        <div className="jx_loop_ruler_bar">
          {/* Minimal 8-Bar Section Selector Pills + Loop Range Readout */}
          <div className="jx_minimal_sec_group">
            <button
              type="button"
              className={`jx_loop_badge_btn ${loopEnabled ? "active" : ""}`}
              onClick={() => {
                // Quick toggle between looping current 8-bar section vs full 32 bars
                const sec = SECTIONS[activeSection];
                if (
                  loopStartBar === sec.startBar &&
                  loopEndBar === sec.endBar
                ) {
                  setLoopStartBar(1);
                  setLoopEndBar(32);
                } else {
                  setLoopStartBar(sec.startBar);
                  setLoopEndBar(sec.endBar);
                  setLoopEnabled(true);
                }
              }}
              title="Click to toggle loop between current 8-bar section and all 32 bars (or drag handles on ruler)"
            >
              <span>∞ LOOP {loopStartBar}–{loopEndBar}</span>
            </button>

            <div
              className="jx_mini_sec_pills"
              role="tablist"
              aria-label="8-Bar Viewport Sections"
            >
              {SECTIONS.map((sec) => {
                const isSelected = activeSection === sec.id;
                const isPlayingInSec =
                  isPlaying &&
                  Math.floor(currentStep / STEPS_PER_SECTION) === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`jx_mini_sec_pill ${
                      isSelected ? "active" : ""
                    } ${isPlayingInSec ? "playing_here" : ""}`}
                    onClick={() => {
                      setActiveSection(sec.id);
                      if (!isPlaying) {
                        setCurrentStep(sec.id * STEPS_PER_SECTION);
                        setStepWriteBar(sec.startBar);
                      }
                    }}
                    onDoubleClick={() => {
                      setLoopStartBar(sec.startBar);
                      setLoopEndBar(sec.endBar);
                      setLoopEnabled(true);
                    }}
                    title={`View Bars ${sec.startBar}–${sec.endBar} • Double-click to loop Bars ${sec.startBar}–${sec.endBar}`}
                  >
                    {sec.startBar}–{sec.endBar}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive 32-Bar Ruler Track with Draggable Loop Start (L) & End (R) Handles */}
          <div
            ref={rulerTrackRef}
            className={`jx_ruler_track ${loopEnabled ? "loop_on" : "loop_off"}`}
            onPointerDown={(e) => handleRulerPointerDown(e, "range")}
            title="Drag across ruler or drag L/R handles to set custom loop range (1–32 bars) • Click any bar to jump view"
          >
            {/* 32 Individual Bar Ticks */}
            <div className="jx_ruler_bars_grid" aria-hidden="true">
              {Array.from({ length: TOTAL_BARS }).map((_, idx) => {
                const barNum = idx + 1;
                const inActiveView =
                  barNum >= SECTIONS[activeSection].startBar &&
                  barNum <= SECTIONS[activeSection].endBar;
                const hasNotes =
                  (gridData.steps[idx * STEPS_PER_BAR]?.length || 0) > 0;
                return (
                  <div
                    key={barNum}
                    className={`jx_ruler_bar_cell ${
                      barNum % 8 === 1 ? "sec_divider" : ""
                    } ${inActiveView ? "in_active_view" : ""} ${
                      hasNotes ? "has_notes" : ""
                    }`}
                  >
                    {(barNum === 1 ||
                      barNum === 8 ||
                      barNum === 9 ||
                      barNum === 16 ||
                      barNum === 17 ||
                      barNum === 24 ||
                      barNum === 25 ||
                      barNum === 32) && (
                      <span className="ruler_bar_num">{barNum}</span>
                    )}
                    <span className="ruler_note_dot" />
                  </div>
                );
              })}
            </div>

            {/* Highlighted Loop Bracket Overlay with Draggable Start (L) & End (R) Handles */}
            <div
              className="jx_loop_bracket"
              style={{
                left: `${((loopStartBar - 1) / TOTAL_BARS) * 100}%`,
                width: `${
                  ((loopEndBar - loopStartBar + 1) / TOTAL_BARS) * 100
                }%`,
              }}
            >
              <div
                className="jx_loop_handle handle_start"
                onPointerDown={(e) => handleRulerPointerDown(e, "start")}
                title={`Drag Loop Start (Bar ${loopStartBar})`}
              >
                <span>L</span>
              </div>
              <span className="jx_loop_bracket_label">
                BARS {loopStartBar}–{loopEndBar}
              </span>
              <div
                className="jx_loop_handle handle_end"
                onPointerDown={(e) => handleRulerPointerDown(e, "end")}
                title={`Drag Loop End (Bar ${loopEndBar})`}
              >
                <span>R</span>
              </div>
            </div>

            {/* Live Playhead Marker on the 32-Bar Ruler */}
            <div
              className="jx_ruler_playhead"
              style={{
                left: `${((currentStep + 0.5) / TOTAL_STEPS) * 100}%`,
              }}
            />
          </div>

          {/* Compact Right-Side Note Stamp & Clear Controls */}
          <div className="jx_compact_stamp_group">
            {CHORD_STAMPS.map((stamp) => (
              <button
                key={stamp.id}
                type="button"
                className={`jx_mini_stamp_btn ${
                  chordStampId === stamp.id ? "active" : ""
                }`}
                onClick={() => setChordStampId(stamp.id)}
                title={`Piano Roll Note Stamp: ${stamp.label}`}
              >
                {stamp.label === "1-Note" ? "1n" : stamp.label}
              </button>
            ))}
            <button
              type="button"
              className="jx_clear_btn"
              onClick={clearCurrentSection}
              title={`Clear Bars ${SECTIONS[activeSection].startBar}–${SECTIONS[activeSection].endBar}`}
            >
              CLEAR
            </button>
          </div>
        </div>

        {/* ROW 5: THE PIANO ROLL MATRIX (Flush Below the 32-Bar Loop Ruler) */}
        <div className="jx_pianoroll_scroll_wrap mt-1">
          <div className="jx_pianoroll_grid">
            {/* HEADER ROW: Piano Key Legend Corner + 8 Interactive Bar Buttons */}
            <div className="pr_header_row">
              <div className="pr_key_header_cell">
                <span>PITCH</span>
                <span>BARS {SECTIONS[activeSection].startBar}–{SECTIONS[activeSection].endBar}</span>
              </div>

              {Array.from({ length: 8 }).map((_, barOffset) => {
                const barNum = SECTIONS[activeSection].startBar + barOffset;
                const barInSec = barOffset + 1;
                const roleHint =
                  barInSec === 1
                    ? { label: "CALL", cls: "hint_call" }
                    : barInSec === 5
                    ? { label: "ANS", cls: "hint_answer" }
                    : barInSec >= 7 || barNum >= 29
                    ? { label: "RESOLVE", cls: "hint_resolve" }
                    : null;
                const stepA = sectionStartStep + barOffset * 2;
                const stepB = stepA + 1;
                const isBarActive =
                  isPlaying &&
                  (currentStep === stepA || currentStep === stepB);
                const isTargetStepBar =
                  !isPlaying && paintWhileStopped && stepWriteBar === barNum;
                const isInsideLoop =
                  !loopEnabled ||
                  (barNum >= loopStartBar && barNum <= loopEndBar);
                const chordLabel =
                  gridData.barLabels[barNum - 1] ||
                  inferChordName(gridData.steps[stepA]);

                return (
                  <button
                    key={barNum}
                    type="button"
                    className={`pr_bar_header_cell pr_bar_assign_btn ${
                      isBarActive ? "active_bar" : ""
                    } ${isTargetStepBar ? "target_step_bar" : ""} ${
                      !isInsideLoop ? "outside_loop_bar" : ""
                    }`}
                    onClick={() => handleBarHeaderAssign(barNum)}
                    title={`Click to assign ${armedChord.chordName} to Bar ${barNum}${
                      roleHint ? ` (${roleHint.label} Bar)` : ""
                    }`}
                  >
                    <span className="pr_bar_num">
                      BAR {barNum}
                      {roleHint && (
                        <span className={`pr_bar_role_hint ${roleHint.cls}`}>
                          {roleHint.label}
                        </span>
                      )}
                    </span>
                    <span className="pr_bar_chord">{chordLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* 24 PIANO ROLL NOTE ROWS (B4 down to C3) */}
            {PIANO_ROLL_NOTES.map((noteObj) => (
              <div
                key={noteObj.midi}
                className={`pr_note_row ${
                  noteObj.isBlack ? "row_black_key" : "row_white_key"
                } ${noteObj.noteClass === "C" ? "row_octave_c" : ""}`}
              >
                {/* Left Piano Key Audition Button */}
                <button
                  type="button"
                  className={`pr_piano_key ${
                    noteObj.isBlack ? "key_black" : "key_white"
                  } ${
                    activeMidiNotes.includes(noteObj.midi) ? "midi_held" : ""
                  }`}
                  onClick={() => auditionNotes([noteObj.midi], 500)}
                  title={`Audition ${noteObj.name}`}
                >
                  <span className="pr_key_name">{noteObj.name}</span>
                </button>

                {/* 16 Half-Bar Step Cells across the 8 Bars */}
                {Array.from({ length: STEPS_PER_SECTION }).map((_, stepIdx) => {
                  const globalStep = sectionStartStep + stepIdx;
                  const colNotes = gridData.steps[globalStep] || [];
                  const isActive = colNotes.includes(noteObj.midi);
                  const prevActive =
                    stepIdx > 0 &&
                    (gridData.steps[globalStep - 1] || []).includes(
                      noteObj.midi
                    );
                  const nextActive =
                    stepIdx < STEPS_PER_SECTION - 1 &&
                    (gridData.steps[globalStep + 1] || []).includes(
                      noteObj.midi
                    );
                  const isPlayhead = isPlaying && currentStep === globalStep;

                  return (
                    <div
                      key={stepIdx}
                      role="gridcell"
                      aria-label={`${noteObj.name} Step ${stepIdx + 1}`}
                      aria-selected={isActive}
                      className={`pr_cell ${
                        stepIdx % 2 === 0 ? "cell_bar_start" : "cell_bar_half"
                      } ${isActive ? "cell_painted" : ""} ${
                        isActive && prevActive ? "cell_tie_left" : ""
                      } ${isActive && nextActive ? "cell_tie_right" : ""} ${
                        isPlayhead ? "cell_playhead" : ""
                      }`}
                      onPointerDown={(e) =>
                        handleCellPointerDown(e, globalStep, noteObj.midi)
                      }
                      onPointerEnter={() =>
                        handleCellPointerEnter(globalStep, noteObj.midi)
                      }
                    >
                      {isActive && !prevActive && (
                        <span className="pr_note_pill_label">
                          {noteObj.name}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Hardware Silkscreen Signature Bar */}
      <div className="chassis_signature_bar mt-3 d-flex flex-wrap justify-content-between align-items-center gap-2">
        <span>
          EVENT HORIZON FO-2 — POLYPHONIC PAD SYNTHESIZER &amp; 32-BAR CHORD
          SEQUENCER • BUILT BY FIN O&apos;KEEFFE
        </span>
        <span>
          SUPER-SAW + SUB OSC • 24dB RESONANT VCF • ADSR ENVELOPE • 4×8-BAR
          PIANO ROLL • 16-BIT PCM WAV EXPORT
        </span>
      </div>
    </div>
  );
};
