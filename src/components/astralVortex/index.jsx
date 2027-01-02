import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";
import "../eventHorizon/style.css";
import "./style.css";
import {
  HiltonDubChamberLauncher,
  HiltonDubChamberRack,
  startCustomTapeVoice,
} from "../hiltonDubChamber";
import jv1080Wav from "../../assets/sounds/JV1080 Marrie Anne Wox D Minor.wav";
import spaceShipWav from "../../assets/sounds/Space Ship.wav";
import droidWav from "../../assets/sounds/Droid.wav";
import forestMp3 from "../../assets/sounds/EuropeanPrimevalForest.mp3";
import birdsWav from "../../assets/sounds/birds-chirping-ambience.wav";
import bukem808Wav from "../../assets/sounds/LTJ_Bukem_808_Sub_Boom_C.wav";
import glrSubWav from "../../assets/sounds/Good_Looking_S1000_Sustained_808_C.wav";
import bukemReeseWav from "../../assets/sounds/Bukem_Warm_Reese_Sub_Swell_C.wav";
import dcjvBrkWav from "../../assets/sounds/DCJVBrk_175.wav";
import octoberBrkWav from "../../assets/sounds/OctoberBreak168.wav";
import egyptBrkWav from "../../assets/sounds/egypt-172.wav";
import wellKnownBrkWav from "../../assets/sounds/well known break.wav";
import photekBrkWav from "../../assets/sounds/photek break.wav";
import whatsThisBrkWav from "../../assets/sounds/whats this break.WAV";
import crackerBrkWav from "../../assets/sounds/cracker.wav";
import drums01BrkWav from "../../assets/sounds/drums01.wav";

/**
 * Custom Wireframe Astral Vortex FO-3 Emblem SVG (Dual Tape Reels + Cosmic Vortex)
 */
export function AstralVortexEmblem({ size = 58 }) {
  return (
    <svg
      viewBox="0 0 56 56"
      width={size}
      height={size}
      className="flux_osc_emblem av_emblem"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="52" height="52" rx="8" className="emblem_frame" />
      <path
        d="M 7 8.5 H 49"
        stroke="#a855f7"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <ellipse cx="28" cy="30" rx="20" ry="12" className="av_emblem_orbit" />
      <circle cx="19" cy="29" r="7.5" className="av_emblem_reel" />
      <circle cx="37" cy="29" r="7.5" className="av_emblem_reel" />
      <circle cx="19" cy="29" r="2.2" className="av_emblem_ring" />
      <circle cx="37" cy="29" r="2.2" className="av_emblem_ring" />
      <path
        d="M 10 38 C 17 20, 24 40, 28 29 C 32 18, 39 38, 46 22"
        className="av_emblem_wave"
      />
      <circle cx="28" cy="29" r="2.8" className="av_emblem_core" />
    </svg>
  );
}

/**
 * High-Detail 3/4 Front-Facing Unmasked Roaring Predator (Yautja) Portrait SVG
 * Inspired directly by the classic unmasked Predator portrait:
 * - High swept-back mottled cranial dome with spotted ridge stippling & sharp temple quills
 * - Dual-sided cascading braided dreadlocks with metallic rings
 * - Deeply furrowed scowling V-brow ridge & sunken eye sockets
 * - Iconic 4-tusk roaring mandibles (flared upper cheek tusks + upward-jutting lower jaw tusks)
 *   framing the inner serrated upper/lower teeth arch & armored shoulder gorget.
 */
export function PredatorUnmaskedCrestSvg({ size = 34 }) {
  return (
    <svg
      viewBox="0 0 64 68"
      width={size}
      height={Math.round(size * 1.06)}
      className="av_predator_unmasked_svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="predSkullGrad" x1="0.8" y1="0.05" x2="0.15" y2="0.9">
          <stop offset="0%" stopColor="#64748b" />
          <stop offset="38%" stopColor="#334155" />
          <stop offset="75%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#040811" />
        </linearGradient>
        <linearGradient id="predTuskGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="60%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
      </defs>

      {/* 1. Left & Right Cascading Dreadlock Bundles Framing the Head */}
      <g fill="none" strokeLinecap="round">
        {/* Left Dreadlock Cascade */}
        <path
          d="M 18 10 C 8 15, 4 30, 3 56 M 16 15 C 8 22, 6 36, 5 60 M 16 21 C 10 28, 9 42, 8 63 M 18 27 C 13 35, 12 46, 12 64"
          stroke="#040810"
          strokeWidth="4.4"
        />
        <path
          d="M 18 10 C 8 15, 4 30, 3 56 M 16 15 C 8 22, 6 36, 5 60 M 16 21 C 10 28, 9 42, 8 63"
          stroke="rgba(56, 189, 248, 0.35)"
          strokeWidth="0.9"
        />
        {/* Right Dreadlock Cascade */}
        <path
          d="M 48 12 C 56 19, 59 34, 61 58 M 49 18 C 55 26, 57 40, 58 62 M 48 25 C 52 34, 54 46, 55 64"
          stroke="#040810"
          strokeWidth="4.0"
        />
        <path
          d="M 48 12 C 56 19, 59 34, 61 58 M 49 18 C 55 26, 57 40, 58 62"
          stroke="rgba(56, 189, 248, 0.38)"
          strokeWidth="0.85"
        />
      </g>

      {/* Metallic Dreadlock Rings */}
      <g fill="#475569" stroke="#38bdf8" strokeWidth="0.5">
        <rect x="4.2" y="29" width="3.6" height="2.2" rx="0.5" transform="rotate(-12 6 30)" />
        <rect x="7.5" y="37" width="3.4" height="2.0" rx="0.5" transform="rotate(-8 9 38)" />
        <rect x="54.2" y="32" width="3.4" height="2.0" rx="0.5" transform="rotate(12 56 33)" />
        <rect x="52.0" y="42" width="3.2" height="2.0" rx="0.5" transform="rotate(10 53 43)" />
      </g>

      {/* 2. Armored Shoulder Pauldrons & Curved Collar Gorget */}
      <path
        d="M 8 66 L 12 54 L 24 51 L 44 52 L 54 56 L 57 66 Z"
        fill="#060c17"
        stroke="rgba(56, 189, 248, 0.42)"
        strokeWidth="1.0"
        strokeLinejoin="round"
      />
      {/* Curved Neck Cable / Collar Ring */}
      <path
        d="M 24 56 Q 34 61 43 52"
        fill="none"
        stroke="#64748b"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* 3. High Swept-Back Mottled Cranial Dome & Forehead Ridge */}
      <path
        d="M 16 28 C 14 12, 23 3.5, 36 3.5 C 48 3.5, 52 12, 49 26 L 46 31 L 35 33 L 21 31 Z"
        fill="url(#predSkullGrad)"
        stroke="rgba(148, 163, 184, 0.55)"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />

      {/* Sharp Brow & Temple Quills Along Left & Right Cranial Ridges */}
      <path
        d="M 16 16 L 12 13 M 15 20 L 10.5 18 M 15.5 24 L 11 22.5 M 17 27.5 L 12.5 26.5 M 49 16 L 53 14 M 49.5 20 L 53.5 18.5 M 48.5 24 L 52.5 23"
        stroke="#cbd5e1"
        strokeWidth="0.85"
        strokeLinecap="round"
      />

      {/* Spotted Cranial Scale Stippling Along Upper Crown */}
      <g fill="#040811" opacity="0.82">
        <circle cx="34" cy="7.5" r="1.0" />
        <circle cx="37" cy="8.2" r="1.1" />
        <circle cx="31" cy="9.2" r="0.9" />
        <circle cx="35" cy="10.5" r="1.2" />
        <circle cx="38.5" cy="11.2" r="1.0" />
        <circle cx="32.5" cy="12.4" r="1.1" />
        <circle cx="36" cy="13.6" r="1.2" />
        <circle cx="39.5" cy="14.5" r="0.95" />
        <circle cx="29" cy="14.0" r="1.0" />
        <circle cx="33.5" cy="15.8" r="1.1" />
        <circle cx="37.2" cy="16.8" r="1.0" />
        <circle cx="26" cy="17.2" r="1.1" />
        <circle cx="42" cy="17.5" r="0.95" />
      </g>

      {/* 4. Deeply Furrowed V-Shaped Scowling Brow & Sunken Eye Sockets */}
      <path
        d="M 19 25 Q 28 31.5 35.5 31.5 Q 43 31 48 24.5"
        fill="none"
        stroke="#04070e"
        strokeWidth="2.0"
        strokeLinecap="round"
      />
      {/* Sunken Shadowed Eye Sockets + Fierce Predator Eye Glints */}
      <ellipse cx="26.5" cy="28.8" rx="4.2" ry="2.2" fill="#03050a" />
      <ellipse cx="42.2" cy="28.2" rx="3.6" ry="2.0" fill="#03050a" />
      <circle cx="27.2" cy="28.8" r="0.95" fill="#fbbf24" opacity="0.85" />
      <circle cx="41.8" cy="28.2" r="0.9" fill="#fbbf24" opacity="0.85" />

      {/* 5. Open Roaring Inner Maw & Serrated Fangs */}
      <path
        d="M 23 35 Q 35 32 45 34.5 L 43.5 49 Q 34.5 53.5 24.5 48.5 Z"
        fill="#05070d"
        stroke="#1e293b"
        strokeWidth="0.7"
      />
      {/* Inner Upper & Lower Serrated Tooth Arch */}
      <path
        d="M 28 35.5 L 29.5 39.2 L 31.2 35.5 L 32.8 39.5 L 34.5 35.5 L 36.2 39.5 L 37.8 35.5 L 39.5 39.2 L 41 35.5"
        fill="#e2e8f0"
        stroke="#0f172a"
        strokeWidth="0.45"
        strokeLinejoin="round"
      />
      <path
        d="M 28.5 47.5 L 30.2 44.5 L 32.0 47.5 L 34.0 44.2 L 36.0 47.5 L 38.0 44.5 L 39.8 47.5"
        fill="#cbd5e1"
        stroke="#0f172a"
        strokeWidth="0.45"
        strokeLinejoin="round"
      />

      {/* 6. Four Flared Outer Mandibles & Sharp Ivory/Cyan Tusks */}
      {/* Upper Left & Right Cheek Mandible Folds */}
      <path
        d="M 18 31 Q 22 30 27 34.5 L 24 39 Q 18 36 18 31 Z"
        fill="#1e293b"
        stroke="#475569"
        strokeWidth="0.7"
      />
      <path
        d="M 48 30.5 Q 45 30 41.5 34 L 45 38.5 Q 50 36 48 30.5 Z"
        fill="#334155"
        stroke="#64748b"
        strokeWidth="0.7"
      />

      {/* Upper Left & Right Inward/Outward Mandible Tusks */}
      <path
        d="M 25.5 34.2 L 31.2 39.8 L 27.2 38.4 Z"
        fill="url(#predTuskGrad)"
      />
      <path
        d="M 44.5 34.5 L 52.8 36.2 L 46.2 38.6 Z"
        fill="url(#predTuskGrad)"
      />

      {/* Lower Left & Right Massive Jaw Mandible Branches */}
      <path
        d="M 17.5 39.5 Q 20 49 26.5 54 L 30.5 52 L 28.5 43.5 Z"
        fill="#1e293b"
        stroke="#475569"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
      <path
        d="M 46.5 40.5 Q 46 49 41.5 54 L 38.2 52 L 39.8 43.5 Z"
        fill="#334155"
        stroke="#64748b"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />

      {/* Lower Left & Right Long Upward-Curving Mandible Tusks */}
      <path
        d="M 26.2 45.5 Q 25.5 39.5 24.2 35.8 L 28.8 44.2 Z"
        fill="url(#predTuskGrad)"
      />
      <path
        d="M 40.2 45.5 Q 40.8 39.5 41.2 36.0 L 38.2 44.5 Z"
        fill="url(#predTuskGrad)"
      />
    </svg>
  );
}

/**
 * Wide-Splayed X-Mandible Roaring Predator (Yautja) Portrait SVG
 * Inspired by the wide-open roaring jungle Predator reference:
 * - Four mandibles flared wide open into an X-shape with taut concave cheek webbing
 * - Four hooked bone-ivory outer tusks + long upper/lower inner canine fangs & roaring tongue
 * - Glistening vertical saliva strands across the pitch-black open maw
 * - Deeply corrugated V-brow knots, fierce glowing eyes, mottled cranial crown,
 *   heavy curved shoulder pauldron, and thick sweeping dreadlock curtain.
 * (Preserves `PredatorUnmaskedCrestSvg` above so both icons are kept.)
 */
export function PredatorWideRoarCrestSvg({ size = 40 }) {
  return (
    <svg
      viewBox="0 0 64 68"
      width={size}
      height={Math.round(size * 1.06)}
      className="av_predator_unmasked_svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="roarCrownGrad" x1="0.65" y1="0.0" x2="0.2" y2="0.95">
          <stop offset="0%" stopColor="#d97706" />
          <stop offset="32%" stopColor="#78350f" />
          <stop offset="70%" stopColor="#292524" />
          <stop offset="100%" stopColor="#090a0f" />
        </linearGradient>
        <linearGradient id="roarWebGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#b45309" />
          <stop offset="55%" stopColor="#7c2d12" />
          <stop offset="100%" stopColor="#1c1917" />
        </linearGradient>
        <linearGradient id="roarFangGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="55%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
      </defs>

      {/* 1. Thick Sweeping Dreadlock Curtain (Left & Right Cascades) */}
      <g fill="none" strokeLinecap="round">
        {/* Left Heavy Dreadlock Bundle */}
        <path
          d="M 19 7 C 9 12, 4 25, 3 44 M 17 11 C 9 18, 6 31, 6 52 M 17 16 C 11 24, 9 37, 10 58 M 19 21 C 14 30, 13 43, 14 63"
          stroke="#05070c"
          strokeWidth="4.6"
        />
        <path
          d="M 19 7 C 9 12, 4 25, 3 44 M 17 11 C 9 18, 6 31, 6 52 M 17 16 C 11 24, 9 37, 10 58"
          stroke="rgba(217, 119, 6, 0.38)"
          strokeWidth="0.85"
        />
        {/* Right Dreadlock Cascade */}
        <path
          d="M 48 13 C 54 24, 57 42, 58 65 M 46 20 C 51 32, 53 48, 54 66"
          stroke="#05070c"
          strokeWidth="4.2"
        />
        <path
          d="M 48 13 C 54 24, 57 42, 58 65"
          stroke="rgba(56, 189, 248, 0.32)"
          strokeWidth="0.8"
        />
      </g>

      {/* Metallic Bronze Dreadlock Bands */}
      <g fill="#78350f" stroke="#fbbf24" strokeWidth="0.45">
        <rect x="5.2" y="23" width="3.6" height="2.0" rx="0.4" transform="rotate(-14 7 24)" />
        <rect x="7.8" y="31" width="3.5" height="2.0" rx="0.4" transform="rotate(-10 9 32)" />
        <rect x="11.2" y="42" width="3.2" height="1.8" rx="0.4" transform="rotate(-5 12 43)" />
      </g>

      {/* 2. Heavy Curved Left Shoulder Pauldron & Textured Chest */}
      <path
        d="M 2 67 L 2 45 C 3 36, 13 35, 19 42 L 22 54 L 54 56 L 58 67 Z"
        fill="#080c14"
        stroke="rgba(148, 163, 184, 0.38)"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      {/* Shoulder Pauldron Rim Highlight */}
      <path
        d="M 3 44 C 5 37, 13 36.5, 18 42.5 L 15 52 C 9 53, 4 50, 3 44 Z"
        fill="#1e293b"
        stroke="rgba(56, 189, 248, 0.45)"
        strokeWidth="0.75"
      />

      {/* 3. High Mottled Cranial Dome & Corrugated V-Brow Ridge */}
      <path
        d="M 18 24 C 16 9, 26 2.5, 37.5 3 C 48.5 3.5, 52 11.5, 49.5 24 L 46 28.5 L 22 28.5 Z"
        fill="url(#roarCrownGrad)"
        stroke="rgba(251, 191, 36, 0.45)"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
      {/* Cranial Scale Stippling & Temple Quills */}
      <path
        d="M 18 11 L 14 9 M 17 15 L 13 13.5 M 17.5 19 L 13.5 18"
        stroke="#d97706"
        strokeWidth="0.8"
        strokeLinecap="round"
      />
      <g fill="#090a0f" opacity="0.78">
        <circle cx="33" cy="6.8" r="1.0" />
        <circle cx="36.5" cy="7.2" r="1.1" />
        <circle cx="39.8" cy="8.2" r="0.95" />
        <circle cx="31" cy="9.5" r="1.1" />
        <circle cx="35" cy="10.2" r="1.2" />
        <circle cx="38.5" cy="11.0" r="1.0" />
        <circle cx="42" cy="12.2" r="1.0" />
        <circle cx="28.5" cy="12.8" r="1.0" />
        <circle cx="33.5" cy="13.5" r="1.1" />
        <circle cx="37.5" cy="14.2" r="1.1" />
      </g>

      {/* Deeply Knotted Corrugated V-Brow & Fierce Glowing Eyes */}
      <path
        d="M 23 17.5 Q 31 22.5 36.5 22.5 Q 42 22.5 47 18 M 20.5 21.5 Q 29.5 27.5 36.5 27.5 Q 43.5 27.5 49 21.5"
        fill="none"
        stroke="#090a0f"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      <ellipse cx="29.0" cy="24.5" rx="3.4" ry="1.8" fill="#030407" />
      <ellipse cx="43.2" cy="24.2" rx="3.0" ry="1.7" fill="#030407" />
      <circle cx="29.6" cy="24.5" r="0.95" fill="#f59e0b" />
      <circle cx="42.8" cy="24.2" r="0.9" fill="#f59e0b" />

      {/* 4. Wide-Open Pitch-Black Roaring Maw Cavity */}
      <path
        d="M 23 27.5 L 51 26.8 Q 46.5 38.5 51.5 50.5 L 36.8 54.5 L 22.5 50.2 Q 26.5 38.5 23 27.5 Z"
        fill="#020306"
      />

      {/* Roaring Inner Tongue */}
      <path
        d="M 33.2 35.5 Q 37 33.5 39.8 36.5 L 38.8 45.2 Q 36 47.5 33.5 44.2 Z"
        fill="#7c2d12"
        stroke="#431407"
        strokeWidth="0.6"
      />

      {/* 5. Wide-Splayed X-Shaped Mandible Arms & Taut Concave Cheek Webbing */}
      {/* Left Splayed Mandible Webbing Arm (Upper-Left Socket -> Concave Arch -> Lower-Left Jaw) */}
      <path
        d="M 20.5 26.5 Q 24.5 25.5 27.5 28.2 L 26.8 48.5 L 22.2 51.8 Q 19.5 49.5 20.5 46.2 Q 24.2 38.2 20.5 26.5 Z"
        fill="url(#roarWebGrad)"
        stroke="#d97706"
        strokeWidth="0.7"
        strokeLinejoin="round"
      />
      {/* Right Wide-Splayed Mandible Webbing Arm (Flared Far Right in 3/4 Perspective!) */}
      <path
        d="M 45.5 27.5 Q 51.5 24.5 55.8 26.5 Q 50.2 38.5 53.5 48.5 Q 52.5 52.5 49.2 52.2 L 44.8 44.5 L 45.5 27.5 Z"
        fill="url(#roarWebGrad)"
        stroke="#f59e0b"
        strokeWidth="0.75"
        strokeLinejoin="round"
      />

      {/* Upper & Lower Central Gum Ridges */}
      <path
        d="M 28.5 28.0 Q 36.5 25.8 44.5 28.0 L 43.2 30.8 Q 36.5 29.2 29.8 30.8 Z"
        fill="#9a3412"
        stroke="#431407"
        strokeWidth="0.5"
      />
      <path
        d="M 30.2 47.8 Q 36.5 50.2 42.8 47.8 L 41.8 53.5 Q 36.5 55.2 31.2 53.5 Z"
        fill="#78350f"
        stroke="#292524"
        strokeWidth="0.6"
      />

      {/* 6. Long Dagger-Like Inner Canine Fangs & Teeth + 4 Hooked Outer Mandible Tusks */}
      {/* Upper Inner Long Canine Fangs + 4 Central Incisors */}
      <polygon points="31.0,29.8 32.2,36.8 33.4,30.0" fill="url(#roarFangGrad)" />
      <polygon points="40.2,30.0 41.4,36.8 42.6,29.8" fill="url(#roarFangGrad)" />
      <path
        d="M 33.8 30.2 L 34.6 33.2 L 35.5 30.2 L 36.5 33.4 L 37.5 30.2 L 38.5 33.2 L 39.6 30.2"
        fill="#fef3c7"
      />

      {/* Lower Inner Upward Canine Fangs + Lower Teeth */}
      <polygon points="31.2,48.5 32.2,43.2 33.4,48.5" fill="url(#roarFangGrad)" />
      <polygon points="40.0,48.5 41.2,43.2 42.2,48.5" fill="url(#roarFangGrad)" />
      <path
        d="M 33.8 48.5 L 34.8 45.8 L 35.8 48.5 L 36.8 45.6 L 37.8 48.5 L 38.8 45.8 L 39.6 48.5"
        fill="#e2e8f0"
      />

      {/* FOUR HOOKED OUTER MANDIBLE TUSKS (\ / Top and / \ Bottom) */}
      {/* Upper-Left Inward-Hooked Tusk */}
      <path
        d="M 24.2 26.8 Q 28.8 29.5 31.4 33.8 L 26.2 30.8 Z"
        fill="url(#roarFangGrad)"
      />
      {/* Upper-Right Inward-Hooked Tusk */}
      <path
        d="M 54.8 26.5 Q 52.8 30.8 50.2 34.2 L 51.8 28.8 Z"
        fill="url(#roarFangGrad)"
      />
      {/* Lower-Left Upward-Hooked Tusk */}
      <path
        d="M 23.8 50.2 Q 28.2 46.8 31.2 41.8 L 27.2 49.5 Z"
        fill="url(#roarFangGrad)"
      />
      {/* Lower-Right Upward-Hooked Tusk */}
      <path
        d="M 51.2 51.2 Q 53.8 46.8 52.8 41.5 L 49.2 48.8 Z"
        fill="url(#roarFangGrad)"
      />

      {/* 7. Glistening Vertical Saliva Strands & Droplets Across the Roaring Maw */}
      <g stroke="rgba(226, 232, 240, 0.62)" strokeWidth="0.48" strokeLinecap="round">
        <line x1="32.2" y1="36.8" x2="32.2" y2="43.2" />
        <line x1="41.4" y1="36.8" x2="41.2" y2="57.5" />
        <line x1="38.2" y1="48.5" x2="38.2" y2="62.0" />
        <line x1="25.2" y1="51.2" x2="25.2" y2="57.0" />
        <line x1="50.5" y1="52.0" x2="50.5" y2="58.5" />
      </g>
    </svg>
  );
}

/**
 * High-Contrast Front-Facing Symmetrical Predator Silhouette / Stencil Crest SVG
 * Inspired by the straight-on symmetrical Predator bust reference:
 * - Deep obsidian-black symmetrical dreadlock curtain framing a high-contrast bone/ice-slate stencil
 * - Domed cranium with central suture line, furrowed V-brow creases & 4 upward-flaring temple quills per side
 * - Scowling black eye sockets with piercing pinpoint white eyes
 * - Downward-hanging 4-pronged mandible & fang silhouette (2 long outer downward tusk hooks +
 *   2 inner split-chin prongs with deep U-shaped negative-space arches + long upper canine fangs)
 * - 5 radiating bone/claw trophy necklace teeth & central spine pendant below the chin.
 * (Preserves both `PredatorUnmaskedCrestSvg` and `PredatorWideRoarCrestSvg` above.)
 */
export function PredatorFrontSilhouetteCrestSvg({ size = 40 }) {
  return (
    <svg
      viewBox="0 0 64 68"
      width={size}
      height={Math.round(size * 1.06)}
      className="av_predator_unmasked_svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="predStencilBone" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#f1f5f9" />
          <stop offset="48%" stopColor="#cbd5e1" />
          <stop offset="85%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
      </defs>

      {/* 1. Deep Obsidian-Black Symmetrical Dreadlock Curtain Silhouette */}
      <path
        d="M 20 8 C 10 13, 3 28, 1 56 L 14 62 L 18 42 Z M 44 8 C 54 13, 61 28, 63 56 L 50 62 L 46 42 Z"
        fill="#03050a"
      />
      <g fill="none" stroke="#050811" strokeWidth="3.6" strokeLinecap="round">
        {/* Left Dreadlock Strands */}
        <path d="M 18 10 C 9 18, 4 34, 2 58" />
        <path d="M 17 15 C 10 24, 6 40, 5 62" />
        <path d="M 17 20 C 12 30, 10 45, 9 65" />
        <path d="M 18 26 C 15 36, 14 50, 14 66" />
        {/* Right Dreadlock Strands */}
        <path d="M 46 10 C 55 18, 60 34, 62 58" />
        <path d="M 47 15 C 54 24, 58 40, 59 62" />
        <path d="M 47 20 C 52 30, 54 45, 55 65" />
        <path d="M 46 26 C 49 36, 50 50, 50 66" />
      </g>
      {/* Subtle Silhouette Separation Rim on Dreadlock Strands */}
      <g
        fill="none"
        stroke="rgba(148, 163, 184, 0.28)"
        strokeWidth="0.65"
        strokeLinecap="round"
      >
        <path d="M 18 10 C 9 18, 4 34, 2 58 M 17 15 C 10 24, 6 40, 5 62 M 17 20 C 12 30, 10 45, 9 65" />
        <path d="M 46 10 C 55 18, 60 34, 62 58 M 47 15 C 54 24, 58 40, 59 62 M 47 20 C 52 30, 54 45, 55 65" />
      </g>

      {/* 2. High Domed Cranium Silhouette with Upward-Flaring Temple Quills */}
      <path
        d="M 17 21 C 16 8, 23 2.5, 32 2.5 C 41 2.5, 48 8, 47 21 L 44 25 L 32 27.5 L 20 25 Z"
        fill="url(#predStencilBone)"
        stroke="#03050a"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      {/* Symmetrical Upward-Flaring Temple Spines / Quills (Left & Right Brow Horns) */}
      <path
        d="M 18 12 L 13.5 8.5 M 17.2 15 L 12.2 12.0 M 17.2 18 L 12.5 15.5 M 18.2 20.8 L 14.0 19.0 M 46 12 L 50.5 8.5 M 46.8 15 L 51.8 12.0 M 46.8 18 L 51.5 15.5 M 45.8 20.8 L 50.0 19.0"
        stroke="#f1f5f9"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      {/* Central Cranial Suture & V-Brow Furrow Lines (Negative-Space Stencil Cuts) */}
      <path
        d="M 32 3.5 L 32 24.5 M 24 14 Q 28 19 32 21 Q 36 19 40 14 M 21 18.5 Q 27 23.5 32 25 Q 37 23.5 43 18.5"
        fill="none"
        stroke="#03050a"
        strokeWidth="1.15"
        strokeLinecap="round"
      />

      {/* 3. Scowling Black Eye Sockets & Piercing Pinpoint White Eyes */}
      <path
        d="M 19.5 22.5 L 29.5 25.5 L 27.5 28.5 L 20.0 26.2 Z M 44.5 22.5 L 34.5 25.5 L 36.5 28.5 L 44.0 26.2 Z"
        fill="#020307"
      />
      <circle cx="25.2" cy="25.8" r="1.1" fill="#ffffff" />
      <circle cx="38.8" cy="25.8" r="1.1" fill="#ffffff" />

      {/* 4. Deep Black Inner Maw Cavity */}
      <path
        d="M 19 28 L 45 28 L 46 47 L 32 51 L 18 47 Z"
        fill="#020307"
      />

      {/* 5. Symmetrical Downward-Hanging 4-Pronged Mandible & Fang Stencil Silhouette */}
      {/* Upper Cheekbone & Nose Bridge Arch */}
      <path
        d="M 17.5 25.5 Q 23 24.5 28 27.2 Q 32 24.5 36 27.2 Q 41 24.5 46.5 25.5 L 45.8 31.2 L 42.2 29.5 L 32 28.8 L 21.8 29.5 L 18.2 31.2 Z"
        fill="url(#predStencilBone)"
        stroke="#03050a"
        strokeWidth="0.75"
        strokeLinejoin="round"
      />

      {/* Outer Upper Left & Right Downward Mandible Fangs */}
      <polygon points="18.2,30.2 20.5,36.8 22.2,30.8" fill="#f8fafc" />
      <polygon points="45.8,30.2 43.5,36.8 41.8,30.8" fill="#f8fafc" />

      {/* Central Upper Tooth Row: Two Long Canine Fangs + 6 Sharp Vertical Incisors */}
      <polygon points="26.0,28.8 27.2,37.2 28.5,29.0" fill="#ffffff" />
      <polygon points="35.5,29.0 36.8,37.2 38.0,28.8" fill="#ffffff" />
      <path
        d="M 28.6 29.0 L 29.2 33.4 L 29.9 29.0 L 30.6 33.6 L 31.3 29.0 L 32.0 33.8 L 32.7 29.0 L 33.4 33.6 L 34.1 29.0 L 34.8 33.4 L 35.4 29.0"
        fill="#f1f5f9"
      />

      {/* Lower 4-Pronged Mandible Jaw Silhouette (2 Long Outer Tusk Hooks + 2 Inner Split-Chin Prongs) */}
      <path
        d="M 19.5 34.5 L 22.8 41.5 Q 25.5 43.5 27.2 42.0 L 36.8 42.0 Q 38.5 43.5 41.2 41.5 L 44.5 34.5 L 46.8 42.8 L 45.2 55.8 L 42.2 46.5 Q 39.2 44.5 37.5 47.5 L 36.2 53.5 L 33.8 48.2 Q 32.0 47.2 30.2 48.2 L 27.8 53.5 L 26.5 47.5 Q 24.8 44.5 21.8 46.5 L 18.8 55.8 L 17.2 42.8 Z"
        fill="url(#predStencilBone)"
        stroke="#03050a"
        strokeWidth="0.75"
        strokeLinejoin="round"
      />

      {/* Lower Inner Upward Teeth */}
      <path
        d="M 27.5 42.5 L 28.4 38.2 L 29.4 42.5 L 30.4 38.8 L 31.4 42.5 L 32.5 38.8 L 33.5 42.5 L 34.5 38.8 L 35.6 42.5 L 36.5 38.2"
        fill="#e2e8f0"
      />

      {/* 6. Radiating Bone/Claw Trophy Necklace & Central Spine Pendant Below Chin */}
      <g fill="#cbd5e1" stroke="#03050a" strokeWidth="0.45">
        {/* Left & Right Radiating Claw Teeth */}
        <polygon points="22.5,52.5 19.2,59.5 24.2,54.2" />
        <polygon points="25.8,54.2 23.5,62.2 27.8,55.5" />
        <polygon points="35.2,54.8 37.5,62.2 33.4,55.8" />
        <polygon points="38.5,53.2 41.8,59.2 36.8,54.5" />
        {/* Central Vertical Vertebrae / Spine Trophy Pendant */}
        <polygon points="30.8,53.5 33.2,53.5 32.0,66.2" />
        <ellipse cx="32.0" cy="56.5" rx="2.2" ry="1.1" />
        <ellipse cx="32.0" cy="59.8" rx="1.9" ry="1.0" />
        <ellipse cx="32.0" cy="62.8" rx="1.5" ry="0.8" />
      </g>
    </svg>
  );
}

export const TrojanDubEmblem = PredatorFrontSilhouetteCrestSvg;

/**
 * Compact "Astral Vortex × Predator (Yautja)" Cyber-Sigil Vector Icons (8.5px razor-fine geometry)
 */
export function DubPadVectorIcon({ type }) {
  switch (type) {
    case "throw":
      // Predator Tri-Laser Target Reticle (∴) + Vortex Echo Arc
      return (
        <svg viewBox="0 0 14 14" className="av_dub_pad_svg" aria-hidden="true">
          <polygon
            points="4.6,3.2 2.2,7.8 7.0,7.8"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.9"
             opacity="0.65"
          />
          <circle cx="4.6" cy="3.2" r="1.15" fill="currentColor" />
          <circle cx="2.2" cy="7.8" r="1.15" fill="currentColor" />
          <circle cx="7.0" cy="7.8" r="1.15" fill="currentColor" />
          <path
            d="M 9.2 3.2 A 4.8 4.8 0 0 1 9.2 10.8 M 11.4 2.0 A 6.6 6.6 0 0 1 11.4 12.0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </svg>
      );
    case "tubby":
      // Yautja Wrist-Gauntlet Stepped High-Pass Blade
      return (
        <svg viewBox="0 0 14 14" className="av_dub_pad_svg" aria-hidden="true">
          <path
            d="M 1.5 11.2 H 4.8 V 7.8 H 8.2 V 3.8 H 12.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <polygon points="8.2,2.2 10.0,3.8 8.2,5.4 6.4,3.8" fill="currentColor" />
        </svg>
      );
    case "biphase":
      // Dual Interlocking Cloaking Phase Diamonds
      return (
        <svg viewBox="0 0 14 14" className="av_dub_pad_svg" aria-hidden="true">
          <polygon
            points="5.2,2.2 9.2,7 5.2,11.8 1.2,7"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <polygon
            points="8.8,2.2 12.8,7 8.8,11.8 4.8,7"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeDasharray="1.8 1.2"
          />
          <circle cx="7" cy="7" r="1.1" fill="currentColor" />
        </svg>
      );
    case "flange":
      // Twin Cyber-Turbine Comb Slashes
      return (
        <svg viewBox="0 0 14 14" className="av_dub_pad_svg" aria-hidden="true">
          <path
            d="M 2.2 11.4 L 5.6 2.6 M 6.2 11.4 L 9.6 2.6 M 10.2 11.4 L 12.2 6.2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M 1.5 7 H 12.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeDasharray="1.5 1.5"
          />
        </svg>
      );
    case "spring":
      // Bio-Conduit Coiled Shockwave
      return (
        <svg viewBox="0 0 14 14" className="av_dub_pad_svg" aria-hidden="true">
          <path
            d="M 1.2 7 L 3.0 3.0 L 5.0 11.0 L 7.0 2.6 L 9.0 11.0 L 11.0 3.0 L 12.8 7"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </svg>
      );
    case "siren":
      // Angular Bio-Mask Sonic Emitter + LFO Ticks
      return (
        <svg viewBox="0 0 14 14" className="av_dub_pad_svg" aria-hidden="true">
          <polygon
            points="1.8,5.4 4.8,5.4 8.6,2.4 8.6,11.6 4.8,8.6 1.8,8.6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
          <path
            d="M 10.4 4.2 H 12.4 V 7 H 10.4 V 9.8 H 12.4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "syndrum":
      // Plasma Caster Hex-Core + Target Dot
      return (
        <svg viewBox="0 0 14 14" className="av_dub_pad_svg" aria-hidden="true">
          <polygon
            points="7,1.4 11.8,4.2 11.8,9.8 7,12.6 2.2,9.8 2.2,4.2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
          <circle cx="7" cy="7" r="1.4" fill="currentColor" />
          <path
            d="M 7 1.4 V 3.6 M 7 10.4 V 12.6"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
      );
    case "ringmod":
      // Scientist / Jah Shaka Interlocking Ring-Modulator Carrier Circles
      return (
        <svg viewBox="0 0 14 14" className="av_dub_pad_svg" aria-hidden="true">
          <circle
            cx="5.0"
            cy="7"
            r="3.4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.15"
          />
          <circle
            cx="9.0"
            cy="7"
            r="3.4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.15"
          />
          <circle cx="7.0" cy="7" r="1.1" fill="currentColor" />
        </svg>
      );
    case "thunder":
      // King Tubby / Shaka Zulu Forked Lightning Bolt + Thunder Arc
      return (
        <svg viewBox="0 0 14 14" className="av_dub_pad_svg" aria-hidden="true">
          <polygon
            points="8.2,1.2 3.2,7.2 6.8,7.2 5.4,12.8 10.8,6.4 7.2,6.4"
            fill="currentColor"
          />
        </svg>
      );
    case "horn":
    default:
      // Yautja Spear-Tip Sonic Wave
      return (
        <svg viewBox="0 0 14 14" className="av_dub_pad_svg" aria-hidden="true">
          <polygon
            points="1.6,3.2 8.2,7 1.6,10.8 3.6,7"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
          <path
            d="M 9.8 4.2 A 4.2 4.2 0 0 1 9.8 9.8 M 11.8 2.8 A 6.2 6.2 0 0 1 11.8 11.2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

/**
 * OP-1 "CWO"-Inspired Predator Man Silhouette + Infinite-Zoom Psychedelic Fractal Geometry Scope
 * - Left: OP-1 style Predator Hunter silhouette with flowing dreadlocks, wrist-gauntlet hologram,
 *   pivoting shoulder Plasma Caster firing a Tri-Laser (∴), and an OP-1 "CWO"-style visible internal
 *   neon signal-organ/reactor inside his torso that digests and morphs with active Dub FX.
 * - Right: Constantly zooming psychedelic sacred-geometry fractal tunnel that morphs symmetry,
 *   vertex waveforms, and neon color palettes in real time.
 * (Existing Trojan & Predator Bio-Mask core functions are preserved in comments below.)
 */
export function HiltonDubScopeCanvas({
  isDubThrowing = false,
  isTubbyFilterActive = false,
  tubbyStepFreq = 42,
  biPhaseOn = false,
  flangeOn = false,
  ringModOn = false,
  isDubSirenActive = false,
  activePulseFx = null,
  dubHornMode = 0,
  dubThunderMode = 0,
  isPlaying = false,
  isWidescreen = false,
}) {
  const hiDpiScale = isWidescreen ? 3 : 2;
  const canvasRef = useRef(null);
  const creditOverlayRef = useRef(null);
  const creditIconWrapRef = useRef(null);
  const creditTextRef = useRef(null);
  const fireShotRef = useRef(null);
  const stateRef = useRef({
    isDubThrowing,
    isTubbyFilterActive,
    tubbyStepFreq,
    biPhaseOn,
    flangeOn,
    ringModOn,
    isDubSirenActive,
    activePulseFx,
    dubHornMode,
    dubThunderMode,
    isPlaying,
  });

  useEffect(() => {
    stateRef.current = {
      isDubThrowing,
      isTubbyFilterActive,
      tubbyStepFreq,
      biPhaseOn,
      flangeOn,
      ringModOn,
      isDubSirenActive,
      activePulseFx,
      dubHornMode,
      dubThunderMode,
      isPlaying,
    };
  }, [
    isDubThrowing,
    isTubbyFilterActive,
    tubbyStepFreq,
    biPhaseOn,
    flangeOn,
    ringModOn,
    isDubSirenActive,
    activePulseFx,
    dubHornMode,
    dubThunderMode,
    isPlaying,
  ]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    // 1. Native 1:1 Physical Hi-DPI Canvas Sizing via ResizeObserver (Zero CSS Stretching)
    const updateCanvasDpiSize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.max(2.75, (window.devicePixelRatio || 2) * 1.25);
      const nextW = Math.max(790, Math.round((rect.width || 316) * dpr));
      const nextH = Math.max(205, Math.round((rect.height || 82) * dpr));
      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW;
        canvas.height = nextH;
      }
    };
    updateCanvasDpiSize();
    let resizeObserver = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(updateCanvasDpiSize);
      resizeObserver.observe(canvas);
    }

    // 2. OP-1 Sub-Pixel Hairline Vector Stroke Scaler ("Smaller DPI" / Ultra-Crisp Lines)
    const protoLineWidth = Object.getOwnPropertyDescriptor(
      Object.getPrototypeOf(ctx),
      "lineWidth"
    );
    const hairlineScale = 0.56;
    if (protoLineWidth && protoLineWidth.set && protoLineWidth.get) {
      Object.defineProperty(ctx, "lineWidth", {
        configurable: true,
        get() {
          return protoLineWidth.get.call(this) / hairlineScale;
        },
        set(val) {
          protoLineWidth.set.call(this, Math.max(0.32, val * hairlineScale));
        },
      });
    }

    let rafId = null;
    let phase = 0;
    let introProg = 0.0; // 0.0 -> 1.0 over 8.8 real wall-clock seconds
    let introStartTime = performance.now();
    const INTRO_DURATION_MS = 8800;
    let fractalTime = 0;
    let hueySoundCleanup = null;

    // Subtle, Atmospheric 8.8-Second Vietnam Bell UH-1 "Huey" Rotor Chop & Distant Turbine Hum
    // Fades in softly (0.0s -> 1.5s), pans across the stereo field, and fades out in sync with the 8.8s transition!
    const playHueyTransitionSound = () => {
      if (hueySoundCleanup) {
        hueySoundCleanup();
        hueySoundCleanup = null;
      }
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const hCtx = new AudioCtx();
        if (hCtx.state === "suspended") {
          hCtx.resume().catch(() => {});
        }
        const now = hCtx.currentTime;
        const durSec = INTRO_DURATION_MS / 1000;

        // 1. 3-Second Looping Brown/Pink Air-Displacement Noise Buffer
        const bufLen = Math.floor(hCtx.sampleRate * 3);
        const airBuf = hCtx.createBuffer(1, bufLen, hCtx.sampleRate);
        const chData = airBuf.getChannelData(0);
        let lastVal = 0;
        for (let i = 0; i < bufLen; i++) {
          const w = Math.random() * 2 - 1;
          lastVal = (lastVal + 0.035 * w) / 1.035;
          chData[i] = lastVal * 1.4;
        }
        const airSrc = hCtx.createBufferSource();
        airSrc.buffer = airBuf;
        airSrc.loop = true;

        // 2. Low-Frequency Two-Blade Rotor Compression Pulse (54 Hz -> 50 Hz Doppler)
        const subRotor = hCtx.createOscillator();
        subRotor.type = "triangle";
        subRotor.frequency.setValueAtTime(55, now);
        subRotor.frequency.linearRampToValueAtTime(49, now + durSec);
        const subRotorGain = hCtx.createGain();
        subRotorGain.gain.value = 0.22;
        subRotor.connect(subRotorGain);

        // 3. Resonant Rotor Blade-Pass Lowpass Filter & Chopper VCA
        const rotorFilter = hCtx.createBiquadFilter();
        rotorFilter.type = "lowpass";
        rotorFilter.frequency.setValueAtTime(215, now);
        rotorFilter.Q.value = 2.8;

        const chopVca = hCtx.createGain();
        chopVca.gain.setValueAtTime(0.42, now);

        // Lead Huey Two-Blade Rotor LFO (10.6 Hz = ~318 RPM 2-blade "wop-wop")
        const lfoLead = hCtx.createOscillator();
        lfoLead.type = "sawtooth";
        lfoLead.frequency.setValueAtTime(10.6, now);
        lfoLead.frequency.linearRampToValueAtTime(9.8, now + durSec);
        const lfoFilterDepth = hCtx.createGain();
        lfoFilterDepth.gain.value = 145;
        const lfoAmpDepth = hCtx.createGain();
        lfoAmpDepth.gain.value = 0.32;
        lfoLead.connect(lfoFilterDepth);
        lfoFilterDepth.connect(rotorFilter.frequency);
        lfoLead.connect(lfoAmpDepth);
        lfoAmpDepth.connect(chopVca.gain);

        // Trailing Squadron Phasing LFO (9.9 Hz)
        const lfoTrail = hCtx.createOscillator();
        lfoTrail.type = "sine";
        lfoTrail.frequency.setValueAtTime(9.9, now);
        const trailAmpDepth = hCtx.createGain();
        trailAmpDepth.gain.value = 0.14;
        lfoTrail.connect(trailAmpDepth);
        trailAmpDepth.connect(chopVca.gain);

        // 4. Subtle Distant Lycoming T53 Turbine Harmonic Whine
        const turbineOsc = hCtx.createOscillator();
        turbineOsc.type = "sawtooth";
        turbineOsc.frequency.setValueAtTime(395, now);
        turbineOsc.frequency.linearRampToValueAtTime(358, now + durSec);
        const turbineBp = hCtx.createBiquadFilter();
        turbineBp.type = "bandpass";
        turbineBp.frequency.value = 380;
        turbineBp.Q.value = 5.5;
        const turbineGain = hCtx.createGain();
        turbineGain.gain.value = 0.016;
        turbineOsc.connect(turbineBp);
        turbineBp.connect(turbineGain);

        // 5. Stereo Panner (Cruising Left-to-Right) & Master 8.8s Synchronized Envelope
        const masterEnv = hCtx.createGain();
        // Gentle, non-overpowering level (peak 0.11):
        // Fade in (0.0s -> 1.5s), hold (1.5s -> 6.1s), fade out in sync with visual dissolve (6.1s -> 8.75s)
        masterEnv.gain.setValueAtTime(0.0001, now);
        masterEnv.gain.linearRampToValueAtTime(0.11, now + 1.5);
        masterEnv.gain.setValueAtTime(0.105, now + 6.1);
        masterEnv.gain.exponentialRampToValueAtTime(0.0001, now + durSec - 0.05);

        airSrc.connect(rotorFilter);
        subRotorGain.connect(rotorFilter);
        rotorFilter.connect(chopVca);
        chopVca.connect(masterEnv);
        turbineGain.connect(masterEnv);

        if (typeof hCtx.createStereoPanner === "function") {
          const panner = hCtx.createStereoPanner();
          panner.pan.setValueAtTime(-0.38, now);
          panner.pan.linearRampToValueAtTime(0.42, now + durSec);
          masterEnv.connect(panner);
          panner.connect(hCtx.destination);
        } else {
          masterEnv.connect(hCtx.destination);
        }

        airSrc.start(now);
        subRotor.start(now);
        lfoLead.start(now);
        lfoTrail.start(now);
        turbineOsc.start(now);

        airSrc.stop(now + durSec);
        subRotor.stop(now + durSec);
        lfoLead.stop(now + durSec);
        lfoTrail.stop(now + durSec);
        turbineOsc.stop(now + durSec);

        let closed = false;
        const closeTimer = window.setTimeout(() => {
          if (!closed) {
            closed = true;
            hCtx.close().catch(() => {});
          }
        }, INTRO_DURATION_MS + 250);

        hueySoundCleanup = () => {
          window.clearTimeout(closeTimer);
          if (!closed) {
            closed = true;
            try {
              masterEnv.gain.cancelScheduledValues(hCtx.currentTime);
              masterEnv.gain.setTargetAtTime(0.0001, hCtx.currentTime, 0.06);
            } catch {
              // ignore
            }
            window.setTimeout(() => {
              hCtx.close().catch(() => {});
            }, 180);
          }
        };
      } catch {
        // Ignore if browser blocks AudioContext
      }
    };

    playHueyTransitionSound();
    let colorCyclePhase = 0;
    let juliaMixSmooth = 0;
    let foldMixSmooth = 0;
    let tubbyMixSmooth = 0;
    let throwMixSmooth = 0;
    let fractalWeaveSmooth = 0;
    let pyramidWeaveSmooth = 0;
    let springEnergy = 0;
    let thunderEnergy = 0;
    let subWaveEnergy = 0;
    let autoShotCooldown = 22;
    let targetStructIdx = 1;
    const laserShots = [];
    const impactWaves = [];
    const hutDamage = [0, 0, 0, 0]; // [0] River House, [1] Command Bunker, [2] Watchtower, [3] UH-1 Huey
    const debrisParticles = [];
    const smokePlumes = [];
    let prevFxSignature = "";

    // Slow, weighted high-altitude UH-1 Huey reconnaissance arc (no fast toy ping-ponging!)
    const getHueyPos = (ph) => {
      const hx = 204 + Math.sin(ph * 0.22) * 54;
      const hy = 19.5 + Math.sin(ph * 0.55) * 1.4;
      const facing = Math.cos(ph * 0.22) >= 0 ? 1 : -1;
      return { x: hx, y: hy, facing };
    };

    const getVillageTarget = (idx, ph) => {
      if (idx === 0) return { x: 138, y: 53 };
      if (idx === 1) return { x: 204, y: 52 };
      if (idx === 2) return { x: 272, y: 38 };
      const hPos = getHueyPos(ph);
      return { x: hPos.x, y: hPos.y };
    };

    // Offscreen high-detail pixel-shader canvas (176 x 64) for dynamic Mandelbrot Fractal & Pyramid Weave
    const mandelW = 176;
    const mandelH = 64;
    const offCanvas = document.createElement("canvas");
    offCanvas.width = mandelW;
    offCanvas.height = mandelH;
    const offCtx = offCanvas.getContext("2d");
    const imgData = offCtx ? offCtx.createImageData(mandelW, mandelH) : null;

    const spawnRedLaserShot = (strength = 1.0) => {
      if (laserShots.length < 5) {
        targetStructIdx = (targetStructIdx + 1) % 4;
        const tgt = getVillageTarget(targetStructIdx, phase);
        laserShots.push({
          prog: 0,
          speed: 0.055 + Math.random() * 0.012,
          targetIdx: targetStructIdx,
          destX: tgt.x + (Math.random() - 0.5) * 5,
          destY: tgt.y + (Math.random() - 0.5) * 3.5,
          yOffset: (Math.random() - 0.5) * 5,
          strength,
          fxType: stateRef.current.activePulseFx || "laser",
        });
      }
    };
    fireShotRef.current = () => spawnRedLaserShot(1.35);

    // =========================================================================
    // 1. PRECISION OP-1 VECTOR PREDATOR SILHOUETTE (LEFT CHAMBER)
    //    Razor-sharp 1px/1.4px vector geometry, calm weighted stance when idle,
    //    reactive internal CWO signal-organ & plasma caster when FX are active.
    // =========================================================================
    const drawOp1PredatorSilhouette = (
      st,
      anyFx,
      hpNorm,
      aimX,
      aimY,
      hasMuzzleFlash
    ) => {
      const breathe = Math.sin(phase * 0.9) * 0.45;
      const recoil = hasMuzzleFlash
        ? -2.2
        : st.activePulseFx === "syndrum" || st.activePulseFx === "horn"
        ? Math.sin(phase * 9) * 1.4
        : 0;
      const armLift = anyFx ? Math.sin(phase * 1.6) * 1.2 : breathe;

      ctx.save();
      ctx.translate(recoil, 0);

      const outlineColor =
        thunderEnergy > 0.35
          ? "#ffffff"
          : st.isDubSirenActive
          ? "#fb7185"
          : st.biPhaseOn
          ? "#e879f9"
          : st.isDubThrowing
          ? "#fbbf24"
          : st.isTubbyFilterActive
          ? "#00ffa3"
          : "#38bdf8";

      // A. 7 Precision Vector Yautja Dreadlocks with Minimalist Gold/Mint Nodes
      for (let d = 0; d < 7; d++) {
        const swayAmp = anyFx ? 1.4 + d * 0.25 : 0.25 + d * 0.05;
        const sway =
          Math.sin(phase * 1.5 + d * 0.55) * swayAmp +
          subWaveEnergy * Math.sin(phase * 14 + d) * 2.2;
        const startX = 36 - d * 1.7;
        const startY = 12.5 + d * 2.6;
        const ctrlX = 16 - d * 2.1;
        const ctrlY = 19 + d * 3.8 + sway * 0.5;
        const endX = 5.5 + (d % 2) * 3.2;
        const endY = 31 + d * 4.5 + sway;

        ctx.strokeStyle = "#040812";
        ctx.lineWidth = 2.8 - d * 0.14;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.quadraticCurveTo(ctrlX, ctrlY, endX, endY);
        ctx.stroke();

        ctx.strokeStyle =
          d % 2 === 0 ? outlineColor : "rgba(56, 189, 248, 0.58)";
        ctx.lineWidth = 1.2 - d * 0.05;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.quadraticCurveTo(ctrlX, ctrlY, endX, endY);
        ctx.stroke();

        const ring1X = startX * 0.55 + ctrlX * 0.45;
        const ring1Y = startY * 0.55 + ctrlY * 0.45;
        const ring2X = ctrlX * 0.52 + endX * 0.48;
        const ring2Y = ctrlY * 0.52 + endY * 0.48;
        ctx.fillStyle = "#fbbf24";
        ctx.fillRect(ring1X - 0.9, ring1Y - 0.9, 1.8, 1.8);
        ctx.fillStyle = st.isDubThrowing ? "#fde047" : "#00ffa3";
        ctx.fillRect(ring2X - 0.8, ring2Y - 0.8, 1.6, 1.6);
      }

      // B. Sculpted Upper Torso, Layered Pauldrons & Forearm Gauntlet
      ctx.fillStyle = "#03060d";
      ctx.strokeStyle = outlineColor;
      ctx.lineWidth = 1.45;
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(19, 78);
      ctx.lineTo(21, 53);
      ctx.lineTo(16, 42);
      ctx.lineTo(21, 34);
      ctx.lineTo(31, 31);
      ctx.lineTo(52, 32);
      ctx.lineTo(62, 37);
      ctx.lineTo(69, 47 - armLift);
      ctx.lineTo(82, 42 - armLift);
      ctx.lineTo(85, 48 - armLift);
      ctx.lineTo(69, 56 - armLift);
      ctx.lineTo(58, 52);
      ctx.lineTo(56, 78);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Precision Pauldron Seams & Yautja Thermal Body Netting
      ctx.strokeStyle = "rgba(56, 189, 248, 0.45)";
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(18, 41);
      ctx.lineTo(29, 36);
      ctx.moveTo(20, 45);
      ctx.lineTo(30, 40);
      ctx.moveTo(51, 35);
      ctx.lineTo(61, 41);
      ctx.stroke();

      ctx.strokeStyle = st.biPhaseOn
        ? "rgba(232, 121, 249, 0.3)"
        : "rgba(56, 189, 248, 0.18)";
      ctx.lineWidth = 0.65;
      for (let m = 0; m < 4; m++) {
        ctx.beginPath();
        ctx.moveTo(23, 44 + m * 8);
        ctx.lineTo(33, 52 + m * 7);
        ctx.moveTo(33, 44 + m * 8);
        ctx.lineTo(23, 52 + m * 7);
        ctx.stroke();
      }

      // C. Sculpted Yautja Cranium, Brow Ridge, Bio-Mask & Mandible Tusks
      const mandibleFlare =
        (anyFx || hasMuzzleFlash ? 1.5 : 0) + hpNorm * 2.0;
      ctx.fillStyle = "#060c18";
      ctx.strokeStyle = outlineColor;
      ctx.lineWidth = 1.45;
      ctx.beginPath();
      ctx.moveTo(30, 29);
      ctx.lineTo(29, 17);
      ctx.quadraticCurveTo(34, 8.5, 48, 10.5);
      ctx.lineTo(56, 14.5);
      ctx.lineTo(59, 19);
      ctx.lineTo(55, 20.5);
      ctx.lineTo(58.5, 24.5);
      ctx.lineTo(55.5, 30.5 + mandibleFlare * 0.35);
      ctx.lineTo(46, 32 + mandibleFlare * 0.35);
      ctx.lineTo(37, 30);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Bio-Mask Cheekbone Vector Lines & Respirator Slots
      ctx.strokeStyle = "rgba(56, 189, 248, 0.52)";
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(34, 14.5);
      ctx.lineTo(48, 13.5);
      ctx.lineTo(55, 17.5);
      ctx.moveTo(40, 24.5);
      ctx.lineTo(49, 26.5);
      ctx.lineTo(55, 30);
      ctx.stroke();

      // External Mandible Tusks
      ctx.fillStyle = "#fde047";
      ctx.strokeStyle = "#fbbf24";
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(55, 24);
      ctx.lineTo(61.2 + mandibleFlare * 0.5, 22.3 - mandibleFlare * 0.35);
      ctx.lineTo(57.2, 26.2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(53.5, 28.5);
      ctx.lineTo(60.5 + mandibleFlare * 0.6, 30.6 + mandibleFlare * 0.4);
      ctx.lineTo(54.8, 31.2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Recessed Slanted Visor Lens
      ctx.fillStyle =
        hasMuzzleFlash || st.isDubSirenActive || st.activePulseFx
          ? "#ff1e42"
          : st.isDubThrowing
          ? "#fbbf24"
          : "#00ffa3";
      ctx.beginPath();
      ctx.moveTo(44.5, 19.2);
      ctx.lineTo(54.5, 20.6);
      ctx.lineTo(52.0, 23.4);
      ctx.lineTo(43.8, 21.8);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(48.5, 20.3, 2.2, 0.9);

      // D. Optical Camo Stealth Shimmer Lines when BI-PHASE or FLANGE is ON
      if (st.biPhaseOn || st.flangeOn) {
        ctx.strokeStyle = st.biPhaseOn
          ? "rgba(232, 121, 249, 0.36)"
          : "rgba(45, 212, 191, 0.36)";
        ctx.lineWidth = 0.9;
        for (let sy = 18; sy < 74; sy += 8) {
          const offset = Math.sin(phase * 3.0 + sy * 0.2) * 2.8;
          ctx.beginPath();
          ctx.moveTo(24 + offset, sy);
          ctx.lineTo(55 + offset, sy - 2.5);
          ctx.stroke();
        }
      }

      // E. OP-1 "CWO"-STYLE INTERNAL SIGNAL ORGAN / FREQUENCY REACTOR IN TORSO
      const orgX = 40;
      const orgY = 56;
      ctx.strokeStyle = anyFx
        ? "rgba(0, 255, 163, 0.65)"
        : "rgba(56, 189, 248, 0.38)";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.roundRect(orgX - 11, orgY - 15, 22, 29, 6);
      ctx.stroke();

      ctx.strokeStyle = outlineColor;
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.moveTo(47, 31);
      ctx.lineTo(43, 36);
      ctx.lineTo(orgX, orgY - 15);
      ctx.stroke();

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(orgX - 10, orgY - 14, 20, 27, 5);
      ctx.clip();

      if (st.isTubbyFilterActive) {
        const fillH = Math.max(4, hpNorm * 26);
        ctx.fillStyle = "rgba(0, 255, 163, 0.24)";
        ctx.fillRect(orgX - 10, orgY + 13 - fillH, 20, fillH);
      }

      ctx.strokeStyle = st.isDubSirenActive
        ? "#ff1e42"
        : st.isDubThrowing
        ? "#fbbf24"
        : st.biPhaseOn
        ? "#e879f9"
        : st.ringModOn
        ? "#f472b6"
        : "#00ffa3";
      ctx.lineWidth = 1.35;
      ctx.beginPath();
      for (let wy = -12; wy <= 12; wy += 1.2) {
        const normY = (wy + 12) / 24;
        const freq = st.isTubbyFilterActive
          ? 4 + hpNorm * 6
          : st.ringModOn
          ? 9
          : 5;
        const amp = anyFx ? 7.4 : st.isPlaying ? 2.8 : 1.1;
        const wx =
          orgX +
          Math.sin(normY * Math.PI * freq - phase * (anyFx ? 4.5 : 1.8)) *
            amp *
            Math.sin(normY * Math.PI);
        if (wy === -12) ctx.moveTo(wx, orgY + wy);
        else ctx.lineTo(wx, orgY + wy);
      }
      ctx.stroke();

      if (st.biPhaseOn || st.isDubThrowing || st.ringModOn) {
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        for (let wy = -12; wy <= 12; wy += 1.5) {
          const normY = (wy + 12) / 24;
          const wx =
            orgX -
            Math.sin(normY * Math.PI * 5 - phase * 4.2) *
              6.4 *
              Math.sin(normY * Math.PI);
          if (wy === -12) ctx.moveTo(wx, orgY + wy);
          else ctx.lineTo(wx, orgY + wy);
        }
        ctx.stroke();
      }
      ctx.restore();

      // F. Gauntlet Self-Destruct LEDs, Dual Razor Wrist-Blades & Target Diamond
      ctx.fillStyle = anyFx ? "#ff1e42" : "rgba(255, 30, 66, 0.55)";
      ctx.fillRect(72, 46.5 - armLift, 1.6, 1.6);
      ctx.fillRect(75, 45.2 - armLift, 1.6, 1.6);
      ctx.fillRect(78, 44.0 - armLift, 1.6, 1.6);

      const bladeExt = anyFx ? 3.5 : 0.8;
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 1.15;
      ctx.beginPath();
      ctx.moveTo(81, 41.5 - armLift);
      ctx.lineTo(91.0 + bladeExt, 36.8 - armLift);
      ctx.lineTo(84, 43.2 - armLift);
      ctx.moveTo(82, 44.8 - armLift);
      ctx.lineTo(92.0 + bladeExt, 40.2 - armLift);
      ctx.stroke();

      const holoX = 81;
      const holoY = 31 - armLift;
      ctx.save();
      ctx.translate(holoX, holoY);
      ctx.rotate(phase * (anyFx ? 1.8 : 0.5));
      ctx.strokeStyle = anyFx ? "#00ffa3" : "rgba(0, 255, 163, 0.42)";
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.moveTo(0, -4.2);
      ctx.lineTo(4.2, 0);
      ctx.lineTo(0, 4.2);
      ctx.lineTo(-4.2, 0);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();

      // G. Articulated Shoulder Tri-Barrel Plasma Caster Cannon
      const muzzleX = 65;
      const muzzleY = 26.5;
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(46, 32);
      ctx.lineTo(49, 25.5);
      ctx.lineTo(53, 25.5);
      ctx.stroke();

      ctx.fillStyle = "#0b1324";
      ctx.strokeStyle = hasMuzzleFlash ? "#ff1e42" : "#38bdf8";
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(52, 23.5);
      ctx.lineTo(63, 23.5);
      ctx.lineTo(66, 25.2);
      ctx.lineTo(66, 28.0);
      ctx.lineTo(63, 29.5);
      ctx.lineTo(52, 29.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = hasMuzzleFlash ? "#ff1e42" : "#00ffa3";
      ctx.fillRect(55, 25.7, 5.2, 1.6);

      if (anyFx || hasMuzzleFlash) {
        ctx.strokeStyle = hasMuzzleFlash
          ? "rgba(255, 30, 66, 0.88)"
          : "rgba(255, 30, 66, 0.45)";
        ctx.lineWidth = hasMuzzleFlash ? 1.2 : 0.8;
        ctx.setLineDash([2.5, 2.5]);
        ctx.beginPath();
        ctx.moveTo(muzzleX, muzzleY);
        ctx.lineTo(aimX, aimY);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      if (hasMuzzleFlash) {
        ctx.fillStyle = "#ff1e42";
        ctx.beginPath();
        ctx.arc(muzzleX + 2, muzzleY, 4.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(muzzleX + 2, muzzleY, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    // =========================================================================
    // 2. DYNAMIC MANDELBROT FRACTAL SHADER (WEAVES INTO PREDATOR SKY & PYRAMID
    //    WHENEVER BI-PHASE, FLANGE, RING MOD, OR DUB THROW IS ENGAGED!)
    // =========================================================================
    const evalMandelPixel = (
      pRe,
      pIm,
      juliaRe,
      juliaIm,
      jMix,
      fMix,
      tMix,
      maxIter
    ) => {
      let zRe = pRe;
      let zIm = pIm;
      const cRe = pRe * (1 - jMix) + juliaRe * jMix;
      const cIm = pIm * (1 - jMix) + juliaIm * jMix;
      let iter = 0;
      let zRe2 = zRe * zRe;
      let zIm2 = zIm * zIm;
      let minTrap = 10.0;

      while (zRe2 + zIm2 <= 16.0 && iter < maxIter) {
        const effIm =
          fMix > 0.01 ? zIm * (1 - fMix) + Math.abs(zIm) * fMix : zIm;
        zIm = 2 * zRe * effIm + cIm;
        zRe = zRe2 - zIm2 + cRe;
        zRe2 = zRe * zRe;
        zIm2 = zIm * zIm;
        if (tMix > 0.02) {
          const tr = Math.min(Math.abs(zRe), Math.abs(zIm));
          if (tr < minTrap) minTrap = tr;
        }
        iter++;
      }
      if (iter === maxIter) return { escaped: false, smooth: 0, minTrap };
      const logZn = Math.log(zRe2 + zIm2) * 0.5;
      const nu = Math.log(logZn / Math.LN2) / Math.LN2;
      return { escaped: true, smooth: iter + 1 - nu, minTrap };
    };

    const shadeMandelSample = (
      res,
      laserHeat,
      colorPhase,
      jMix,
      tMix,
      thMix,
      rMod
    ) => {
      if (!res.escaped) {
        const redHit = Math.min(255, laserHeat * 240);
        return [
          Math.min(255, 4 + redHit),
          Math.min(255, 7 + redHit * 0.25),
          14,
        ];
      }
      const t =
        res.smooth * (0.2 + thMix * 0.08 + rMod * 0.14) - colorPhase;
      let r =
        (0.5 + 0.5 * Math.cos(t + jMix * 1.4 + thMix * 0.8 + rMod * 1.2)) *
        210;
      let g = (0.5 + 0.5 * Math.cos(t + 2.094 - tMix * 1.1)) * 238;
      let b = (0.5 + 0.5 * Math.cos(t + 4.188)) * 255;

      if (tMix > 0.02) {
        const stalk = Math.max(0, 1 - res.minTrap * 6) * tMix;
        g = Math.min(255, g + stalk * 175);
        b = Math.min(255, b + stalk * 105);
      }
      if (laserHeat > 0.01) {
        r = Math.min(255, r + laserHeat * 255);
        g = Math.min(255, g + laserHeat * 95);
        b = Math.max(0, b - laserHeat * 80);
      }
      return [r, g, b];
    };

    const updateMandelbrotBuffer = (st, hpNorm) => {
      if (!offCtx || !imgData) return;
      const data = imgData.data;

      const targetJulia = st.biPhaseOn ? 0.65 : 0.0;
      const targetFold = st.flangeOn ? 0.7 : 0.0;
      const targetTubby = st.isTubbyFilterActive ? Math.max(0.25, hpNorm) : 0.0;
      const targetThrow = st.isDubThrowing ? 1.0 : 0.0;
      const ringModAmt = st.ringModOn ? 0.75 : 0.0;

      juliaMixSmooth += (targetJulia - juliaMixSmooth) * 0.05;
      foldMixSmooth += (targetFold - foldMixSmooth) * 0.05;
      tubbyMixSmooth += (targetTubby - tubbyMixSmooth) * 0.05;
      throwMixSmooth += (targetThrow - throwMixSmooth) * 0.05;

      fractalTime += 0.0045;
      colorCyclePhase += 0.022 + throwMixSmooth * 0.06;

      const maxOctaves = 14.0;
      const zoomOctaves = fractalTime % maxOctaves;
      const scaleCur = 1.55 * Math.pow(0.5, zoomOctaves);
      const maxIter = Math.round(24 + (zoomOctaves / maxOctaves) * 36);

      const xfadeAlpha =
        zoomOctaves > maxOctaves - 1.2
          ? 0.5 -
            0.5 *
              Math.cos(
                ((zoomOctaves - (maxOctaves - 1.2)) / 1.2) * Math.PI
              )
          : 0.0;
      const scaleNextWrap =
        1.55 * Math.pow(0.5, Math.max(0, zoomOctaves - maxOctaves));

      const targetRe = -0.743643887037159;
      const targetIm = 0.131825904205312;
      const panLock = Math.min(1.0, zoomOctaves / 2.2);
      const centerRe = -0.55 + (targetRe - -0.55) * panLock;
      const centerIm = targetIm * panLock;

      const juliaRe = -0.745 + Math.cos(fractalTime * 0.25) * 0.024;
      const juliaIm = 0.128 + Math.sin(fractalTime * 0.22) * 0.024;
      const aspect = mandelW / mandelH;

      for (let py = 0; py < mandelH; py++) {
        const ny = (py / mandelH - 0.5) * 2;
        for (let px = 0; px < mandelW; px++) {
          const nx = (px / mandelW - 0.5) * 2 * aspect;

          let dispX = 0;
          let dispY = 0;
          let laserHeat = 0;
          for (let w = 0; w < impactWaves.length; w++) {
            const imp = impactWaves[w];
            const dx = nx - imp.cx;
            const dy = ny - imp.cy;
            const dist = Math.sqrt(dx * dx + dy * dy) + 0.0001;
            const ringDist = dist - imp.age * 2.2;
            const env =
              Math.exp(-ringDist * ringDist * 14) *
              (1 - imp.age) *
              imp.strength;
            if (env > 0.01) {
              const ripple = Math.sin(ringDist * 20) * env * 0.24;
              dispX += (dx / dist) * ripple;
              dispY += (dy / dist) * ripple;
              laserHeat += env;
            }
          }

          const ux = nx + dispX;
          const uy = ny + dispY;

          const resMain = evalMandelPixel(
            centerRe + ux * scaleCur,
            centerIm + uy * scaleCur,
            juliaRe,
            juliaIm,
            juliaMixSmooth,
            foldMixSmooth,
            tubbyMixSmooth,
            maxIter
          );
          let [r, g, b] = shadeMandelSample(
            resMain,
            laserHeat,
            colorCyclePhase,
            juliaMixSmooth,
            tubbyMixSmooth,
            throwMixSmooth,
            ringModAmt
          );

          if (xfadeAlpha > 0.005) {
            const resWrap = evalMandelPixel(
              -0.55 + ux * scaleNextWrap,
              uy * scaleNextWrap,
              juliaRe,
              juliaIm,
              juliaMixSmooth,
              foldMixSmooth,
              tubbyMixSmooth,
              24
            );
            const [rw, gw, bw] = shadeMandelSample(
              resWrap,
              laserHeat,
              colorCyclePhase,
              juliaMixSmooth,
              tubbyMixSmooth,
              throwMixSmooth,
              ringModAmt
            );
            r = r * (1 - xfadeAlpha) + rw * xfadeAlpha;
            g = g * (1 - xfadeAlpha) + gw * xfadeAlpha;
            b = b * (1 - xfadeAlpha) + bw * xfadeAlpha;
          }

          const idx = (py * mandelW + px) * 4;
          data[idx] = r;
          data[idx + 1] = g;
          data[idx + 2] = b;
          data[idx + 3] = 255;
        }
      }

      offCtx.putImageData(imgData, 0, 0);
    };

    // =========================================================================
    // 3. UNIFIED OP-1 VECTOR PREDATOR JUNGLE + FRACTAL & PYRAMID WEAVE SCOPE
    // =========================================================================
    const drawJungleVillageScope = (
      scopeX,
      scopeW,
      H,
      st,
      anyFx,
      hpNorm
    ) => {
      ctx.save();
      ctx.beginPath();
      ctx.rect(scopeX, 2, scopeW, H - 4);
      ctx.clip();

      const isThermal = st.biPhaseOn;
      const huey = getHueyPos(phase);
      const hueyDmg = hutDamage[3] || 0;

      // A. Deep OLED Backdrop + Lightning Phosphor Flash + Dynamic Mandelbrot Sky Weave
      if (isThermal) {
        const skyGrad = ctx.createLinearGradient(0, 0, 0, H);
        skyGrad.addColorStop(0, "#100426");
        skyGrad.addColorStop(0.65, "#230842");
        skyGrad.addColorStop(1, "#3f0617");
        ctx.fillStyle = skyGrad;
        ctx.fillRect(scopeX, 2, scopeW, H - 4);
      }

      if (thunderEnergy > 0.05) {
        ctx.fillStyle = `rgba(224, 242, 254, ${thunderEnergy * 0.24})`;
        ctx.fillRect(scopeX, 2, scopeW, H - 4);
      }

      // Weave the 14-Octave Deep-Zoom Mandelbrot Fractal into the Sky & Sacred Pyramid when FX are active!
      if (fractalWeaveSmooth > 0.015) {
        updateMandelbrotBuffer(st, hpNorm);
        ctx.save();
        ctx.globalAlpha = fractalWeaveSmooth * 0.42;
        ctx.imageSmoothingEnabled = true;
        ctx.drawImage(offCanvas, scopeX, 2, scopeW, H - 16);
        ctx.restore();
      }

      // B. Sacred 3D Giza Pyramid Wireframe & Concentric Echo Delay Rings (Emerges with THROW / BI-PHASE / RING MOD / FLANGE!)
      if (pyramidWeaveSmooth > 0.015) {
        ctx.save();
        ctx.globalAlpha = pyramidWeaveSmooth;

        // Clip bright Mandelbrot fractal inside the Sacred Pyramid core when fractalWeave is active
        if (fractalWeaveSmooth > 0.02) {
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(154, 65);
          ctx.lineTo(204, 10);
          ctx.lineTo(254, 65);
          ctx.closePath();
          ctx.clip();
          ctx.globalAlpha = fractalWeaveSmooth * 0.85;
          ctx.drawImage(offCanvas, scopeX, 2, scopeW, H - 4);
          ctx.restore();
        }

        // Expanding Concentric RE-201 Space Echo Delay-Tap Rings from Pyramid Apex (204, 20)
        if (st.isDubThrowing || st.ringModOn) {
          for (let rIdx = 0; rIdx < 3; rIdx++) {
            const rProg = ((phase * 0.85 + rIdx * 0.333) % 1.0);
            const rRad = 8 + rProg * 64;
            const rAlpha = (1 - rProg) * 0.55 * pyramidWeaveSmooth;
            ctx.strokeStyle = st.ringModOn
              ? `rgba(244, 114, 182, ${rAlpha})`
              : `rgba(251, 191, 36, ${rAlpha})`;
            ctx.lineWidth = 1.0;
            ctx.beginPath();
            ctx.arc(204, 20, rRad, Math.PI * 1.08, Math.PI * 1.92);
            ctx.stroke();
          }
        }

        // Precision OP-1 3D Sacred Pyramid Wireframe + Floating Eye of Horus Capstone
        ctx.strokeStyle = st.biPhaseOn
          ? "rgba(232, 121, 249, 0.72)"
          : st.ringModOn
          ? "rgba(244, 114, 182, 0.72)"
          : "rgba(251, 191, 36, 0.72)";
        ctx.lineWidth = 1.15;
        ctx.beginPath();
        ctx.moveTo(154, 65);
        ctx.lineTo(204, 10);
        ctx.lineTo(254, 65);
        ctx.moveTo(204, 10);
        ctx.lineTo(214, 65);
        ctx.stroke();

        // Illuminated Pyramidion Capstone Triangle
        ctx.fillStyle = "rgba(253, 224, 71, 0.16)";
        ctx.strokeStyle = "#00ffa3";
        ctx.lineWidth = 1.05;
        ctx.beginPath();
        ctx.moveTo(204, 10);
        ctx.lineTo(192, 23);
        ctx.lineTo(216, 23);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#fde047";
        ctx.beginPath();
        ctx.arc(204, 18.5, 1.8, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      // Crescent Moon / Thermal Orb in Upper Right Sky
      ctx.strokeStyle = isThermal ? "#fbbf24" : "rgba(56, 189, 248, 0.45)";
      ctx.fillStyle = isThermal
        ? "rgba(251, 191, 36, 0.28)"
        : "rgba(56, 189, 248, 0.08)";
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.arc(298, 14, 5.0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // C. Steep Southeast Asian Karst Limestone Mountain Peaks
      ctx.fillStyle = isThermal
        ? "rgba(46, 16, 101, 0.58)"
        : "rgba(6, 13, 24, 0.78)";
      ctx.strokeStyle =
        thunderEnergy > 0.3
          ? "#e0f2fe"
          : isThermal
          ? "#c084fc"
          : st.flangeOn
          ? "#2dd4bf"
          : "rgba(56, 189, 248, 0.3)";
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.moveTo(scopeX, 65);
      ctx.lineTo(scopeX, 48);
      ctx.lineTo(112, 34);
      ctx.lineTo(124, 34);
      ctx.lineTo(135, 49);
      ctx.lineTo(162, 27);
      ctx.lineTo(173, 29);
      ctx.lineTo(188, 48);
      ctx.lineTo(226, 26);
      ctx.lineTo(238, 30);
      ctx.lineTo(254, 47);
      ctx.lineTo(286, 31);
      ctx.lineTo(314, 45);
      ctx.lineTo(314, 65);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // D. UH-1 "HUEY" HELICOPTER SWEEPING SEARCHLIGHT CONE
      {
        const beamSwing = Math.sin(phase * 0.75) * 14;
        const noseX = huey.x + huey.facing * 10;
        const noseY = huey.y + 3;
        const groundX = huey.x + huey.facing * 24 + beamSwing;
        const beamGrad = ctx.createLinearGradient(noseX, noseY, groundX, 65);
        beamGrad.addColorStop(
          0,
          anyFx
            ? "rgba(255, 30, 66, 0.32)"
            : isThermal
            ? "rgba(254, 240, 138, 0.28)"
            : "rgba(56, 189, 248, 0.2)"
        );
        beamGrad.addColorStop(1, "rgba(56, 189, 248, 0.0)");
        ctx.fillStyle = beamGrad;
        ctx.beginPath();
        ctx.moveTo(noseX, noseY);
        ctx.lineTo(groundX - 16, 65);
        ctx.lineTo(groundX + 16, 65);
        ctx.closePath();
        ctx.fill();
      }

      // E. Tropical Jungle Palm Trees (Calm when idle; whip with Sub-Bass / Blast / Rotor Wash!)
      const blastWind =
        (hutDamage[0] +
          hutDamage[1] +
          hutDamage[2] +
          hueyDmg +
          subWaveEnergy * 1.4 +
          thunderEnergy * 1.2) *
        Math.sin(phase * 14) *
        3.6;
      [
        { tx: 112, ty: 65, h: 31 },
        { tx: 170, ty: 65, h: 34 },
        { tx: 242, ty: 65, h: 32 },
        { tx: 298, ty: 65, h: 29 },
      ].forEach((tree, tIdx) => {
        const rotorWash =
          Math.abs(huey.x - tree.tx) < 34
            ? Math.sin(phase * 9) * (anyFx ? 1.4 : 0.45)
            : 0;
        const idleSway = Math.sin(phase * 0.65 + tIdx * 1.4) * (anyFx ? 1.6 : 0.35);
        const sway = idleSway + blastWind + rotorWash;
        const crownX = tree.tx + sway;
        const crownY = tree.ty - tree.h;

        ctx.strokeStyle = isThermal ? "#f97316" : "rgba(0, 255, 163, 0.46)";
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(tree.tx, tree.ty);
        ctx.quadraticCurveTo(
          tree.tx + sway * 0.4,
          tree.ty - tree.h * 0.5,
          crownX,
          crownY
        );
        ctx.stroke();

        ctx.strokeStyle = isThermal ? "#fbbf24" : "#00ffa3";
        ctx.lineWidth = 0.95;
        [-1.3, -0.65, 0, 0.65, 1.3].forEach((ang) => {
          const fx = crownX + Math.sin(ang) * 10.0 + sway * 0.35;
          const fy = crownY + Math.abs(ang) * 4.5 - 1.5;
          ctx.beginPath();
          ctx.moveTo(crownX, crownY);
          ctx.quadraticCurveTo((crownX + fx) * 0.5, crownY - 3.5, fx, fy);
          ctx.stroke();
        });
      });

      for (let h = 0; h < 4; h++) {
        hutDamage[h] = (hutDamage[h] || 0) * 0.91;
      }

      // F. Structure 0: Left Stilted Bamboo River House (x: 138)
      {
        const dmg = hutDamage[0];
        const shkX = dmg * Math.sin(phase * 18) * 2.8;
        const roofLift = dmg * 8;
        const hx = 138 + shkX;

        ctx.strokeStyle =
          dmg > 0.15 ? "#ff1e42" : isThermal ? "#f97316" : "#38bdf8";
        ctx.fillStyle = isThermal
          ? "rgba(249, 115, 22, 0.25)"
          : "rgba(8, 18, 32, 0.92)";
        ctx.lineWidth = 1.15;

        ctx.beginPath();
        ctx.moveTo(hx - 10, 61);
        ctx.lineTo(hx - 10, 70);
        ctx.moveTo(hx, 61);
        ctx.lineTo(hx, 69);
        ctx.moveTo(hx + 10, 61);
        ctx.lineTo(hx + 10, 70);
        ctx.moveTo(hx - 14, 58);
        ctx.lineTo(hx - 17, 68);
        ctx.moveTo(hx - 12, 58);
        ctx.lineTo(hx - 15, 68);
        ctx.stroke();

        ctx.beginPath();
        ctx.rect(hx - 12, 49, 24, 12);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle =
          dmg > 0.15 ? "#ffffff" : isThermal ? "#fef08a" : "#fbbf24";
        ctx.fillRect(hx - 3.5, 52.5, 7, 4.5);

        ctx.save();
        ctx.translate(hx, 49 - roofLift);
        ctx.rotate(dmg * 0.32);
        ctx.fillStyle =
          dmg > 0.15
            ? "rgba(255, 30, 66, 0.55)"
            : isThermal
            ? "rgba(234, 88, 12, 0.45)"
            : "rgba(0, 255, 163, 0.18)";
        ctx.strokeStyle =
          dmg > 0.15 ? "#ff1e42" : isThermal ? "#fbbf24" : "#00ffa3";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(-17, 1);
        ctx.quadraticCurveTo(-7, -3, 0, -11);
        ctx.quadraticCurveTo(7, -3, 17, 1);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // G. Structure 1: Center Command Bunker & Longhouse (x: 204)
      {
        const dmg = hutDamage[1];
        const shkX = dmg * Math.cos(phase * 18) * 3.0;
        const roofLift = dmg * 10;
        const hx = 204 + shkX;

        ctx.strokeStyle =
          dmg > 0.15 ? "#ff1e42" : isThermal ? "#f97316" : "#38bdf8";
        ctx.fillStyle = isThermal
          ? "rgba(249, 115, 22, 0.28)"
          : "rgba(8, 18, 32, 0.94)";
        ctx.lineWidth = 1.2;

        ctx.beginPath();
        ctx.rect(hx - 18, 49, 36, 15);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isThermal
          ? "rgba(192, 132, 252, 0.32)"
          : "rgba(24, 34, 50, 0.95)";
        ctx.strokeStyle = isThermal ? "#e879f9" : "rgba(0, 255, 163, 0.5)";
        ctx.lineWidth = 0.9;
        for (let sb = -18; sb <= 12; sb += 6) {
          ctx.fillRect(hx + sb, 60.5, 5.5, 3.5);
          ctx.strokeRect(hx + sb, 60.5, 5.5, 3.5);
        }

        ctx.fillStyle =
          dmg > 0.15 ? "#ffffff" : isThermal ? "#fef08a" : "#fbbf24";
        ctx.fillRect(hx - 13, 52.5, 6, 4.5);
        ctx.fillRect(hx + 7, 52.5, 6, 4.5);
        ctx.fillStyle = isThermal ? "#ff1e42" : "#00ffa3";
        ctx.fillRect(hx - 2.5, 53, 5, 7.5);

        ctx.save();
        ctx.translate(hx, 49 - roofLift);
        ctx.rotate(-dmg * 0.25);

        ctx.strokeStyle = "rgba(56, 189, 248, 0.65)";
        ctx.lineWidth = 0.95;
        ctx.beginPath();
        ctx.moveTo(10, -8);
        ctx.lineTo(12, -21);
        ctx.stroke();
        if (anyFx) {
          ctx.fillStyle = "#ff1e42";
          ctx.beginPath();
          ctx.arc(12, -21, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle =
          dmg > 0.15
            ? "rgba(255, 30, 66, 0.55)"
            : isThermal
            ? "rgba(234, 88, 12, 0.45)"
            : "rgba(0, 255, 163, 0.18)";
        ctx.strokeStyle =
          dmg > 0.15 ? "#ff1e42" : isThermal ? "#fbbf24" : "#00ffa3";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(-23, 1);
        ctx.quadraticCurveTo(-14, -4, -9, -7);
        ctx.lineTo(9, -7);
        ctx.quadraticCurveTo(14, -4, 23, 1);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(-12, -6);
        ctx.quadraticCurveTo(-5, -9, 0, -13);
        ctx.quadraticCurveTo(5, -9, 12, -6);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // H. Structure 2: Right Bamboo Watchtower (x: 272)
      {
        const dmg = hutDamage[2];
        const swayX = dmg * Math.sin(phase * 20) * 3.5;
        const roofLift = dmg * 9;
        const tx = 272 + swayX;

        ctx.strokeStyle =
          dmg > 0.15 ? "#ff1e42" : isThermal ? "#f97316" : "#38bdf8";
        ctx.lineWidth = 1.15;

        ctx.beginPath();
        ctx.moveTo(tx - 8, 65);
        ctx.lineTo(tx - 5, 38);
        ctx.moveTo(tx + 8, 65);
        ctx.lineTo(tx + 5, 38);
        ctx.moveTo(tx - 7, 58);
        ctx.lineTo(tx + 6, 46);
        ctx.moveTo(tx + 7, 58);
        ctx.lineTo(tx - 6, 46);
        ctx.stroke();

        ctx.fillStyle = isThermal
          ? "rgba(254, 240, 138, 0.32)"
          : "rgba(8, 18, 32, 0.92)";
        ctx.beginPath();
        ctx.rect(tx - 8, 31, 16, 8);
        ctx.fill();
        ctx.stroke();

        ctx.save();
        ctx.translate(tx, 31 - roofLift);
        ctx.rotate(dmg * 0.35);
        ctx.fillStyle =
          dmg > 0.15 ? "rgba(255, 30, 66, 0.55)" : "rgba(0, 255, 163, 0.2)";
        ctx.strokeStyle =
          dmg > 0.15 ? "#ff1e42" : isThermal ? "#fbbf24" : "#00ffa3";
        ctx.beginPath();
        ctx.moveTo(-12, 1);
        ctx.quadraticCurveTo(-4, -3, 0, -9);
        ctx.quadraticCurveTo(4, -3, 12, 1);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // I. Structure 3: Authentic Vietnam-Era Bell UH-1D "HUEY" Helicopter in Valley Scope
      {
        ctx.save();
        ctx.translate(huey.x, huey.y);
        const bankAngle =
          huey.facing * 0.05 + hueyDmg * Math.sin(phase * 22) * 0.38;
        ctx.rotate(bankAngle);
        ctx.scale(huey.facing, 1);

        const hStroke =
          hueyDmg > 0.15
            ? "#ff1e42"
            : isThermal
            ? "#fef08a"
            : "#38bdf8";
        const hFill =
          hueyDmg > 0.15
            ? "rgba(255, 30, 66, 0.45)"
            : isThermal
            ? "rgba(249, 115, 22, 0.38)"
            : "rgba(8, 18, 32, 0.95)";

        // Low Tubular Landing Skids & Cross Struts
        ctx.strokeStyle = hStroke;
        ctx.lineWidth = 1.05;
        ctx.beginPath();
        ctx.moveTo(-7.5, 6.6);
        ctx.lineTo(9.5, 6.6);
        ctx.lineTo(12.0, 5.0);
        ctx.moveTo(-4.2, 4.0);
        ctx.lineTo(-4.8, 6.6);
        ctx.moveTo(4.8, 4.0);
        ctx.lineTo(4.4, 6.6);
        ctx.stroke();

        // Bell UH-1D Airframe: Swept Tail Fin, Tapered Tail Boom, Boxy Troop Cabin & Rounded Nose
        ctx.fillStyle = hFill;
        ctx.strokeStyle = hStroke;
        ctx.lineWidth = 1.2;
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(-20, -1.2);
        ctx.lineTo(-23.5, -7.2);
        ctx.lineTo(-19.5, -7.2);
        ctx.lineTo(-16.2, -2.4);
        ctx.lineTo(-7.5, -3.4);
        // Stepped Lycoming T53 Turbine Doghouse Cowling on Roof
        ctx.lineTo(-6.2, -5.0);
        ctx.lineTo(1.5, -5.0);
        ctx.lineTo(2.6, -3.8);
        ctx.lineTo(7.2, -3.8);
        ctx.quadraticCurveTo(12.5, -3.0, 14.0, 1.2);
        ctx.quadraticCurveTo(12.5, 4.2, 7.2, 4.2);
        ctx.lineTo(-7.5, 4.2);
        ctx.lineTo(-20, 0.6);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Open Sliding Troop Cargo Door + Door-Gunner Silhouette
        ctx.fillStyle = "#02050b";
        ctx.fillRect(-4.8, -2.4, 7.2, 5.4);
        ctx.strokeStyle = "rgba(0, 255, 163, 0.55)";
        ctx.lineWidth = 0.85;
        ctx.strokeRect(-4.8, -2.4, 7.2, 5.4);
        ctx.beginPath();
        ctx.moveTo(-1.2, -2.4);
        ctx.lineTo(-1.2, 3.0);
        ctx.stroke();

        // Forward Cockpit Greenhouse Windscreen & Chin Bubble
        ctx.fillStyle =
          hueyDmg > 0.15 ? "#ff1e42" : isThermal ? "#fef08a" : "rgba(56, 189, 248, 0.38)";
        ctx.beginPath();
        ctx.moveTo(4.2, -2.8);
        ctx.lineTo(11.2, -1.2);
        ctx.lineTo(12.2, 1.2);
        ctx.lineTo(4.2, 1.2);
        ctx.closePath();
        ctx.fill();

        // Rotor Mast + Perpendicular Bell Stabilizer Gyro-Bar
        ctx.strokeStyle = "#00ffa3";
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(-1.2, -5.0);
        ctx.lineTo(-1.2, -7.4);
        const gyroSpan = 4.8 * Math.sin(phase * (anyFx ? 20 : 11));
        ctx.moveTo(-1.2 - gyroSpan, -6.2);
        ctx.lineTo(-1.2 + gyroSpan, -6.2);
        ctx.stroke();

        // Wide 2-Blade Teetering Main Rotor
        const bladeSpan = 20.5 * Math.cos(phase * (anyFx ? 20 : 11));
        ctx.strokeStyle =
          hueyDmg > 0.15 ? "#fbbf24" : "rgba(0, 255, 163, 0.9)";
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(-1.2 - bladeSpan, -7.5);
        ctx.lineTo(-1.2 + bladeSpan, -7.5);
        ctx.stroke();

        ctx.strokeStyle = "rgba(56, 189, 248, 0.3)";
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(-21.7, -7.5);
        ctx.lineTo(19.3, -7.5);
        ctx.stroke();

        // Tail Rotor Disc
        ctx.strokeStyle = "#fbbf24";
        ctx.lineWidth = 0.95;
        ctx.beginPath();
        ctx.arc(-21.5, -5.0, 2.8, phase * 16, phase * 16 + Math.PI * 1.3);
        ctx.stroke();

        ctx.restore();
      }

      // J. Foreground River Horizon, Calm Ripples & Drifting Sampan Boat (y: 65..78)
      ctx.strokeStyle = isThermal ? "#f43f5e" : "rgba(56, 189, 248, 0.45)";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(scopeX, 65);
      ctx.lineTo(scopeX + scopeW, 65);
      ctx.stroke();

      ctx.strokeStyle = isThermal
        ? "rgba(251, 191, 36, 0.3)"
        : "rgba(56, 189, 248, 0.2)";
      ctx.lineWidth = 0.85;
      for (let rx = scopeX + 12; rx < scopeX + scopeW - 12; rx += 32) {
        const ripShift = Math.sin(phase * 1.2 + rx * 0.1) * 2.5;
        ctx.beginPath();
        ctx.moveTo(rx + ripShift, 70);
        ctx.lineTo(rx + 14 + ripShift, 70);
        ctx.moveTo(rx + 5 - ripShift, 74);
        ctx.lineTo(rx + 16 - ripShift, 74);
        ctx.stroke();
      }

      {
        const boatX = 172 + Math.sin(phase * 0.18) * 24;
        const boatY = 71 + Math.sin(phase * 1.4) * 0.45;
        ctx.save();
        ctx.translate(boatX, boatY);
        ctx.fillStyle = isThermal ? "#f97316" : "#081424";
        ctx.strokeStyle = isThermal ? "#fef08a" : "#00ffa3";
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(-11, -1.5);
        ctx.quadraticCurveTo(0, 3.0, 11, -1.5);
        ctx.lineTo(7, 1.8);
        ctx.lineTo(-7, 1.8);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = isThermal ? "#fef08a" : "#38bdf8";
        ctx.beginPath();
        ctx.moveTo(-3, -1.5);
        ctx.lineTo(-3, -5.8);
        ctx.moveTo(-6.2, -5.3);
        ctx.lineTo(-3, -8.0);
        ctx.lineTo(0.2, -5.3);
        ctx.closePath();
        ctx.moveTo(-2, -4);
        ctx.lineTo(-7, 3.2);
        ctx.stroke();
        ctx.restore();
      }

      // K. OP-1 Helical Dual-Spring Tank Coil Along River Floor (Driven by 🌊 SPRING & ⚡ DUB THROW!)
      if (springEnergy > 0.02) {
        ctx.save();
        ctx.strokeStyle = `rgba(56, 189, 248, ${Math.min(1, springEnergy * 0.95)})`;
        ctx.lineWidth = 1.15;
        ctx.beginPath();
        const coilStart = scopeX + 10;
        const coilEnd = scopeX + scopeW - 10;
        const turns = 22 + Math.sin(phase * 18) * 3 * springEnergy;
        for (let cx = coilStart; cx <= coilEnd; cx += 1.5) {
          const norm = (cx - coilStart) / (coilEnd - coilStart);
          const env = Math.sin(norm * Math.PI);
          const cy =
            73.5 +
            Math.sin(norm * Math.PI * turns - phase * 22) *
              (4.2 * springEnergy * env);
          if (cx === coilStart) ctx.moveTo(cx, cy);
          else ctx.lineTo(cx, cy);
        }
        ctx.stroke();
        ctx.restore();
      }

      // L. OP-1 Subtractive High-Pass Cutoff Horizon Line when 🎛️ TUBBY HP is ON
      if (st.isTubbyFilterActive) {
        const mistH = Math.max(6, hpNorm * 42);
        const mistGrad = ctx.createLinearGradient(0, H - mistH, 0, H);
        mistGrad.addColorStop(0, "rgba(0, 255, 163, 0.0)");
        mistGrad.addColorStop(1, "rgba(0, 255, 163, 0.28)");
        ctx.fillStyle = mistGrad;
        ctx.fillRect(scopeX, H - mistH, scopeW, mistH);

        ctx.strokeStyle = "#00ffa3";
        ctx.lineWidth = 1.15;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(scopeX, H - mistH);
        ctx.lineTo(scopeX + scopeW, H - mistH);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // M. Rising Dub Echo Smoke Rings & Flying Debris Sparks
      for (let s = smokePlumes.length - 1; s >= 0; s--) {
        const sm = smokePlumes[s];
        sm.x += sm.vx;
        sm.y += sm.vy;
        sm.rad += 0.2;
        sm.age += 0.02;
        if (sm.age >= 1.0) {
          smokePlumes.splice(s, 1);
          continue;
        }
        const alpha = (1 - sm.age) * 0.6;
        ctx.strokeStyle = st.isDubThrowing
          ? `rgba(251, 191, 36, ${alpha})`
          : `rgba(148, 163, 184, ${alpha})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(sm.x, sm.y, sm.rad, 0, Math.PI * 2);
        ctx.stroke();
      }

      for (let p = debrisParticles.length - 1; p >= 0; p--) {
        const pt = debrisParticles[p];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.vy += 0.14;
        pt.rot += pt.vRot;
        pt.age += 0.032;
        if (pt.age >= 1.0) {
          debrisParticles.splice(p, 1);
          continue;
        }
        ctx.save();
        ctx.translate(pt.x, pt.y);
        ctx.rotate(pt.rot);
        ctx.strokeStyle = pt.color;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(-3.2, 0);
        ctx.lineTo(3.2, 0);
        ctx.stroke();
        ctx.restore();
      }

      // N. Phase-Comb Interference Grid when 🪐 FLANGE is ON
      if (st.flangeOn) {
        const combShift = (phase * 5) % 18;
        ctx.strokeStyle = "rgba(45, 212, 191, 0.24)";
        ctx.lineWidth = 0.9;
        for (let gx = scopeX + combShift; gx < scopeX + scopeW; gx += 18) {
          ctx.beginPath();
          ctx.moveTo(gx, 4);
          ctx.lineTo(gx - 10, H - 4);
          ctx.stroke();
        }
      }

      ctx.restore();
    };

    // =========================================================================
    // 4. "APOCALYPSE NOW REDUX" ATMOSPHERIC SUNDOWN HELICOPTER LINE
    //    Photographic aerial-perspective silhouette blending ("less is more"):
    //    - 4 foreground helicopters in a progressive-scale line (2 trailing
    //      OH-6A Loach scouts + 2 leading Bell UH-1D Hueys) with true "evenodd"
    //      sky-cutout windows and zero artificial wireframe borders
    //    - 16 distant micro-silhouette helicopters blended into the golden haze
    //    - Soft solar glare bloom wrapping over the silhouettes & subtle palm
    //      fronds emerging from the smoky dusk mist below.
    // =========================================================================
    const drawMicroHeliSilhouette = (cx, cy, sc, rotorPh, alphaTint = 0.58) => {
      ctx.save();
      ctx.translate(cx, cy);
      const tone = `rgba(38, 19, 9, ${alphaTint})`;
      ctx.fillStyle = tone;

      // Tiny Tapered Tail Boom, Swept Fin & Cabin Pod facing right (no wireframe border)
      ctx.beginPath();
      ctx.moveTo(-14 * sc, -1.5 * sc);
      ctx.lineTo(-16 * sc, -5.5 * sc);
      ctx.lineTo(-14 * sc, -5.5 * sc);
      ctx.lineTo(-12 * sc, -1.8 * sc);
      ctx.lineTo(-4 * sc, -2.5 * sc);
      ctx.lineTo(5 * sc, -2.5 * sc);
      ctx.quadraticCurveTo(9 * sc, -1.5 * sc, 9.5 * sc, 1.5 * sc);
      ctx.quadraticCurveTo(8 * sc, 3.2 * sc, 3 * sc, 3.2 * sc);
      ctx.lineTo(-4 * sc, 2.8 * sc);
      ctx.lineTo(-14 * sc, 0.2 * sc);
      ctx.closePath();
      ctx.fill();

      // Tiny Skids & Soft Motion-Blurred Flat Rotor
      ctx.strokeStyle = tone;
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.moveTo(-3 * sc, 4.4 * sc);
      ctx.lineTo(6 * sc, 4.4 * sc);
      ctx.moveTo(0, -2.5 * sc);
      ctx.lineTo(0, -5.2 * sc);
      const rSpan = (14 + Math.cos(rotorPh) * 2.5) * sc;
      ctx.moveTo(-rSpan, -5.2 * sc);
      ctx.lineTo(rSpan, -5.2 * sc);
      ctx.stroke();
      ctx.restore();
    };

    const drawReduxForegroundHeli = (
      cx,
      cy,
      sc,
      isHuey,
      rotorTiltRad,
      rotorPh,
      silColor
    ) => {
      ctx.save();
      ctx.translate(cx, cy);

      if (isHuey) {
        // =====================================================================
        // RIGHT 2 LEAD SHIPS: Atmospheric Bell UH-1D "Huey" Tonal Silhouette
        // =====================================================================
        // 1. Long Landing Skids & Cross Struts beneath belly
        ctx.strokeStyle = silColor;
        ctx.lineWidth = 1.25 * sc;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(-7.5 * sc, 5.6 * sc);
        ctx.lineTo(10.5 * sc, 5.6 * sc);
        ctx.lineTo(12.0 * sc, 4.4 * sc);
        ctx.moveTo(-4.2 * sc, 3.2 * sc);
        ctx.lineTo(-4.8 * sc, 5.6 * sc);
        ctx.moveTo(5.2 * sc, 3.2 * sc);
        ctx.lineTo(4.8 * sc, 5.6 * sc);
        ctx.stroke();

        // 2. Long Tapered Tail Boom, Swept Vertical Fin, Stepped Turbine Roof & Boxy Cabin
        //    Uses "evenodd" fill rule so cabin/cockpit windows are TRUE transparent cutouts
        //    letting the actual sundown sky & solar glow behind the helicopter shine through!
        ctx.fillStyle = silColor;
        ctx.beginPath();
        // Outer Fuselage Silhouette (Clockwise)
        ctx.moveTo(-25.5 * sc, -2.6 * sc);
        ctx.lineTo(-29.2 * sc, -8.5 * sc);
        ctx.lineTo(-26.4 * sc, -8.7 * sc);
        ctx.lineTo(-22.8 * sc, -3.4 * sc);
        ctx.lineTo(-8.2 * sc, -1.8 * sc);
        ctx.lineTo(-6.8 * sc, -4.4 * sc);
        ctx.lineTo(1.8 * sc, -4.4 * sc);
        ctx.lineTo(3.0 * sc, -3.2 * sc);
        ctx.lineTo(8.2 * sc, -3.0 * sc);
        ctx.quadraticCurveTo(13.2 * sc, -1.8 * sc, 14.2 * sc, 1.4 * sc);
        ctx.quadraticCurveTo(13.0 * sc, 3.8 * sc, 8.0 * sc, 3.8 * sc);
        ctx.lineTo(-7.8 * sc, 3.4 * sc);
        ctx.lineTo(-25.5 * sc, -0.6 * sc);
        ctx.closePath();

        // True Sky-Cutout Window 1: Rear Troop Cargo Door Window
        ctx.rect(-2.4 * sc, -1.8 * sc, 3.1 * sc, 2.7 * sc);
        // True Sky-Cutout Window 2: Forward Cabin Door Window
        ctx.rect(1.9 * sc, -1.8 * sc, 3.3 * sc, 2.7 * sc);
        // True Sky-Cutout Window 3: Forward Pilot Windscreen
        ctx.moveTo(6.6 * sc, -2.0 * sc);
        ctx.lineTo(11.2 * sc, -0.8 * sc);
        ctx.lineTo(11.6 * sc, 0.9 * sc);
        ctx.lineTo(6.6 * sc, 0.9 * sc);
        ctx.closePath();

        ctx.fill("evenodd");

        // Synchronized Elevator Fin on Tail Boom
        ctx.strokeStyle = silColor;
        ctx.lineWidth = 1.05 * sc;
        ctx.beginPath();
        ctx.moveTo(-19.5 * sc, -2.2 * sc);
        ctx.lineTo(-22.2 * sc, -1.2 * sc);
        ctx.stroke();

        // 3. Tall Rotor Mast, Bell Stabilizer Bar & Forward-Tilted Wide 2-Blade Main Rotor
        const mastX = -0.8 * sc;
        const hubY = -7.6 * sc;
        ctx.strokeStyle = silColor;
        ctx.lineWidth = 1.2 * sc;
        ctx.beginPath();
        ctx.moveTo(mastX, -4.4 * sc);
        ctx.lineTo(mastX, hubY);
        const gyroW = 4.2 * sc;
        ctx.moveTo(mastX - gyroW, -6.1 * sc);
        ctx.lineTo(mastX + gyroW, -6.1 * sc);
        ctx.stroke();

        // Forward-Tilted (+7.5 deg) Wide 2-Blade Main Rotor with Natural Motion Blur
        ctx.save();
        ctx.translate(mastX, hubY);
        ctx.rotate(rotorTiltRad);
        const span = 24.5 * sc;
        ctx.strokeStyle = silColor;
        ctx.lineWidth = 1.15 * sc;
        ctx.beginPath();
        ctx.moveTo(-span, 0);
        ctx.lineTo(span, 0);
        ctx.stroke();
        ctx.restore();
      } else {
        // =====================================================================
        // LEFT 2 TRAILING SHIPS: Compact OH-6A "Loach" Teardrop Scout Silhouette
        // =====================================================================
        // 1. High-Mounted Landing Skids & Struts
        ctx.strokeStyle = silColor;
        ctx.lineWidth = 1.2 * sc;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(-5.5 * sc, 6.0 * sc);
        ctx.lineTo(8.5 * sc, 6.0 * sc);
        ctx.lineTo(9.8 * sc, 4.9 * sc);
        ctx.moveTo(-2.5 * sc, 3.4 * sc);
        ctx.lineTo(-3.2 * sc, 6.0 * sc);
        ctx.moveTo(4.2 * sc, 3.4 * sc);
        ctx.lineTo(3.8 * sc, 6.0 * sc);
        ctx.stroke();

        // 2. Rounded Egg/Teardrop Fuselage & Slender Boom with True "evenodd" Window Cutouts
        ctx.fillStyle = silColor;
        ctx.beginPath();
        ctx.moveTo(-19.5 * sc, -2.2 * sc);
        ctx.lineTo(-21.8 * sc, -6.5 * sc);
        ctx.lineTo(-19.6 * sc, -6.5 * sc);
        ctx.lineTo(-17.8 * sc, -2.6 * sc);
        ctx.lineTo(-19.5 * sc, 1.5 * sc);
        ctx.lineTo(-17.2 * sc, -1.2 * sc);
        ctx.lineTo(-6.2 * sc, -1.6 * sc);
        ctx.quadraticCurveTo(-1.0 * sc, -4.6 * sc, 5.5 * sc, -3.5 * sc);
        ctx.quadraticCurveTo(11.2 * sc, -1.6 * sc, 11.4 * sc, 1.8 * sc);
        ctx.quadraticCurveTo(10.0 * sc, 4.4 * sc, 3.5 * sc, 4.4 * sc);
        ctx.quadraticCurveTo(-3.8 * sc, 4.2 * sc, -6.5 * sc, 0.2 * sc);
        ctx.lineTo(-19.5 * sc, -1.2 * sc);
        ctx.closePath();

        // True Sky-Cutout Open Scout Door & Bubble Canopy
        ctx.rect(-1.4 * sc, -1.8 * sc, 2.5 * sc, 4.0 * sc);
        ctx.moveTo(3.0 * sc, -2.1 * sc);
        ctx.quadraticCurveTo(8.3 * sc, -1.1 * sc, 8.6 * sc, 1.5 * sc);
        ctx.lineTo(3.0 * sc, 1.5 * sc);
        ctx.closePath();

        ctx.fill("evenodd");

        // 3. Rotor Mast & Level Main Rotor Disc
        const mastX = 0.8 * sc;
        const hubY = -6.0 * sc;
        ctx.strokeStyle = silColor;
        ctx.lineWidth = 1.1 * sc;
        ctx.beginPath();
        ctx.moveTo(mastX, -3.8 * sc);
        ctx.lineTo(mastX, hubY);
        const span = 18.5 * sc;
        ctx.moveTo(mastX - span, hubY);
        ctx.lineTo(mastX + span, hubY);
        ctx.stroke();
      }

      ctx.restore();
    };

    const drawApocalypseStartupIntro = (W, H, prog, alpha) => {
      ctx.save();
      ctx.globalAlpha = alpha;

      // Phase 1: CRT/OLED Horizontal Vector Aperture Unfold (prog: 0.0 -> 0.08)
      const aperture =
        prog < 0.08 ? Math.min(1, Math.pow(prog / 0.08, 0.65)) : 1.0;
      const halfH = H * 0.5 * aperture;
      const midY = H * 0.5;

      ctx.beginPath();
      ctx.rect(0, midY - halfH, W, halfH * 2);
      ctx.clip();

      // 1. Rich "Apocalypse Now Redux" Golden-Ochre & Warm Umber Sundown Sky Gradient
      const sunSink = prog * 7.0; // Sun slowly sets over the 6-second sequence
      const skyGrad = ctx.createLinearGradient(0, 0, 0, H);
      skyGrad.addColorStop(0, "#4a2711");
      skyGrad.addColorStop(0.28, "#7c3d16");
      skyGrad.addColorStop(0.54, "#683314");
      skyGrad.addColorStop(0.78, "#381d0d");
      skyGrad.addColorStop(1, "#120a05");
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, W, H);

      // 2. Colossal Glowing Orange-Crimson Sundown Disc (Positioned Right-of-Center)
      const sunX = 186;
      const sunY = 23.5 + sunSink;
      const sunR = 27.5;

      // Warm Outer Atmospheric Solar Halo
      const haloGrad = ctx.createRadialGradient(
        sunX,
        sunY,
        sunR * 0.15,
        sunX,
        sunY,
        sunR * 2.2
      );
      haloGrad.addColorStop(0, "rgba(254, 240, 138, 0.62)");
      haloGrad.addColorStop(0.42, "rgba(249, 115, 22, 0.42)");
      haloGrad.addColorStop(0.72, "rgba(220, 38, 38, 0.2)");
      haloGrad.addColorStop(1, "rgba(120, 40, 15, 0.0)");
      ctx.fillStyle = haloGrad;
      ctx.beginPath();
      ctx.arc(sunX, sunY, sunR * 2.2, 0, Math.PI * 2);
      ctx.fill();

      // Smooth Gradient Solar Disc (Bright Golden Top -> Deep Fiery Orange-Red Base)
      const discGrad = ctx.createLinearGradient(
        sunX,
        sunY - sunR,
        sunX,
        sunY + sunR
      );
      discGrad.addColorStop(0, "#fde047");
      discGrad.addColorStop(0.35, "#f97316");
      discGrad.addColorStop(0.75, "#dc2626");
      discGrad.addColorStop(1, "#991b1b");
      ctx.fillStyle = discGrad;
      ctx.beginPath();
      ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
      ctx.fill();

      // Soft Drifting Amber-Umber Mist Veiling the Lower Half of the Sun & Mid-Sky
      const hazeGrad = ctx.createLinearGradient(0, 30, 0, 62);
      hazeGrad.addColorStop(0, "rgba(115, 56, 20, 0.0)");
      hazeGrad.addColorStop(0.45, "rgba(96, 48, 19, 0.58)");
      hazeGrad.addColorStop(0.78, "rgba(68, 35, 15, 0.76)");
      hazeGrad.addColorStop(1, "rgba(36, 19, 9, 0.0)");
      ctx.fillStyle = hazeGrad;
      ctx.fillRect(0, 30, W, 32);

      // 3. Distant Upper-Sky Swarm of 16 Micro-Silhouette Helicopters (Blended into the Haze)
      const microSwarm = [
        // Left Sky Cluster (5 ships)
        { x: 14, y: 25.8, sc: 0.16, spd: 12, a: 0.48 },
        { x: 22, y: 27.2, sc: 0.15, spd: 13, a: 0.44 },
        { x: 36, y: 20.4, sc: 0.22, spd: 15, a: 0.62 },
        { x: 50, y: 26.5, sc: 0.18, spd: 14, a: 0.52 },
        { x: 62, y: 28.2, sc: 0.15, spd: 13, a: 0.45 },
        // Left-Edge of Sun Cluster (5 ships)
        { x: 108, y: 27.8, sc: 0.18, spd: 14, a: 0.58 },
        { x: 116, y: 25.6, sc: 0.20, spd: 15, a: 0.64 },
        { x: 124, y: 23.8, sc: 0.21, spd: 16, a: 0.68 },
        { x: 127, y: 27.4, sc: 0.17, spd: 14, a: 0.55 },
        { x: 150, y: 25.4, sc: 0.19, spd: 15, a: 0.58 },
        // Across Right Half of Sun & Right Sky Cluster (6 ships)
        { x: 178, y: 25.0, sc: 0.14, spd: 12, a: 0.42 },
        { x: 204, y: 26.0, sc: 0.20, spd: 15, a: 0.62 },
        { x: 214, y: 23.4, sc: 0.22, spd: 16, a: 0.66 },
        { x: 230, y: 28.0, sc: 0.19, spd: 15, a: 0.56 },
        { x: 264, y: 24.8, sc: 0.21, spd: 16, a: 0.58 },
        { x: 286, y: 26.2, sc: 0.17, spd: 14, a: 0.48 },
      ];

      microSwarm.forEach((m, idx) => {
        const mx = m.x + prog * m.spd;
        const my = m.y + Math.sin(prog * 3.5 + idx) * 0.35;
        drawMicroHeliSilhouette(mx, my, m.sc, prog * 140 + idx, m.a);
      });

      // 4. Minimalist Smoky Dusk Jungle Mist & Soft Palm Frond Silhouettes at Bottom (No Lumps or River!)
      const lowerMistGrad = ctx.createLinearGradient(0, 52, 0, H);
      lowerMistGrad.addColorStop(0, "rgba(42, 22, 10, 0.0)");
      lowerMistGrad.addColorStop(0.5, "rgba(22, 12, 6, 0.72)");
      lowerMistGrad.addColorStop(1, "rgba(10, 6, 3, 0.96)");
      ctx.fillStyle = lowerMistGrad;
      ctx.fillRect(0, 52, W, H - 52);

      // Subtle, Soft-Blended Coconut Palm Silhouettes Emerging from the Lower Mist (No Outlines!)
      const palmCrowns = [
        { tx: 118, ty: 78, h: 14, lean: -1.8, a: 0.42 },
        { tx: 132, ty: 77, h: 16, lean: 1.4, a: 0.52 },
        { tx: 145, ty: 76, h: 17, lean: -1.5, a: 0.58 },
        { tx: 158, ty: 77, h: 15, lean: 1.8, a: 0.50 },
        { tx: 174, ty: 78, h: 14, lean: -1.2, a: 0.44 },
        { tx: 224, ty: 78, h: 13, lean: 1.8, a: 0.38 },
        { tx: 248, ty: 77, h: 14.5, lean: -1.5, a: 0.44 },
      ];
      palmCrowns.forEach((p, pIdx) => {
        const sway = Math.sin(prog * 2.5 + pIdx) * 0.45;
        const cx = p.tx + p.lean + sway;
        const cy = p.ty - p.h;
        const palmTone = `rgba(16, 9, 5, ${p.a})`;

        ctx.strokeStyle = palmTone;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(p.tx, p.ty);
        ctx.quadraticCurveTo(p.tx + p.lean * 0.4, p.ty - p.h * 0.5, cx, cy);
        ctx.stroke();

        ctx.lineWidth = 0.85;
        [-1.3, -0.75, -0.25, 0.25, 0.75, 1.3].forEach((ang) => {
          const fx = cx + Math.sin(ang) * 5.2;
          const fy = cy + Math.abs(ang) * 2.3 - 0.6;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.quadraticCurveTo((cx + fx) * 0.5, cy - 1.8, fx, fy);
          ctx.stroke();
        });
      });

      // 5. Foreground Line of 4 Progressive-Scale Helicopters (Depth-Graded Atmospheric Tones)
      const fgLine = [
        // Left 2 Trailing OH-6A "Loach" Scouts (softer warm umber so they sit deep in the haze)
        {
          x0: 18,
          y0: 46.5,
          sc: 0.54,
          isHuey: false,
          tilt: 0.02,
          spd: 20,
          tone: "rgba(30, 16, 9, 0.80)",
        },
        {
          x0: 74,
          y0: 45.2,
          sc: 0.70,
          isHuey: false,
          tilt: 0.03,
          spd: 22,
          tone: "rgba(25, 13, 7, 0.85)",
        },
        // Right 2 Lead Bell UH-1D "Huey" Slicks (deeper warm espresso-charcoal)
        {
          x0: 144,
          y0: 43.8,
          sc: 0.88,
          isHuey: true,
          tilt: 0.11,
          spd: 24,
          tone: "rgba(19, 10, 5, 0.90)",
        },
        {
          x0: 238,
          y0: 41.2,
          sc: 1.14,
          isHuey: true,
          tilt: 0.13,
          spd: 26,
          tone: "rgba(15, 8, 4, 0.93)",
        },
      ];

      fgLine.forEach((h, idx) => {
        const hx = h.x0 + prog * h.spd;
        const hy =
          h.y0 -
          prog * 1.5 +
          Math.sin(prog * 3.0 + idx * 1.1) * 0.45;
        drawReduxForegroundHeli(
          hx,
          hy,
          h.sc,
          h.isHuey,
          h.tilt,
          prog * 125 + idx * 1.3,
          h.tone
        );
      });

      // 6. Atmospheric Solar-Glare Bloom & Golden Mist Veil OVER the Helicopters
      //    Wraps the warm sunset light across the silhouettes so they never look pasted on!
      const lensVeil = ctx.createRadialGradient(
        sunX,
        sunY,
        sunR * 0.3,
        sunX,
        sunY,
        sunR * 3.0
      );
      lensVeil.addColorStop(0, "rgba(251, 191, 36, 0.22)");
      lensVeil.addColorStop(0.5, "rgba(234, 88, 12, 0.14)");
      lensVeil.addColorStop(1, "rgba(120, 53, 15, 0.05)");
      ctx.fillStyle = lensVeil;
      ctx.fillRect(0, 0, W, H);

      // CRT Aperture Top & Bottom Scanline Bezel Lips during initial unfold
      if (aperture < 0.99) {
        ctx.strokeStyle = "#fbbf24";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(0, midY - halfH);
        ctx.lineTo(W, midY - halfH);
        ctx.moveTo(0, midY + halfH);
        ctx.lineTo(W, midY + halfH);
        ctx.stroke();
      }

      ctx.restore();
    };

    const renderFrame = () => {
      const st = stateRef.current;
      const anyFx =
        st.isDubThrowing ||
        st.isTubbyFilterActive ||
        st.biPhaseOn ||
        st.flangeOn ||
        st.ringModOn ||
        st.isDubSirenActive ||
        Boolean(st.activePulseFx);

      // Smoothly weave in Mandelbrot Fractal & Sacred 3D Pyramid based on active Dub FX!
      const targetFractalWeave =
        st.biPhaseOn || st.flangeOn || st.ringModOn
          ? 0.95
          : st.isDubThrowing
          ? 0.45
          : 0.0;
      const targetPyramidWeave =
        st.isDubThrowing || st.ringModOn || st.biPhaseOn || st.flangeOn
          ? 0.92
          : 0.0;

      fractalWeaveSmooth += (targetFractalWeave - fractalWeaveSmooth) * 0.045;
      pyramidWeaveSmooth += (targetPyramidWeave - pyramidWeaveSmooth) * 0.05;

      if (st.activePulseFx === "spring") {
        springEnergy = Math.max(springEnergy, 1.0);
      } else if (st.isDubThrowing) {
        springEnergy = Math.max(springEnergy * 0.96, 0.36);
      } else {
        springEnergy *= 0.93;
      }

      if (st.activePulseFx === "thunder") {
        thunderEnergy = Math.max(thunderEnergy, 1.0);
      } else {
        thunderEnergy *= 0.94;
      }

      if (st.activePulseFx === "horn" || st.activePulseFx === "syndrum") {
        subWaveEnergy = Math.max(subWaveEnergy, 1.0);
      } else {
        subWaveEnergy *= 0.92;
      }

      // Predator ONLY fires when at least one Dub Effect or Trigger is active
      const curSig = `${st.isDubThrowing ? 1 : 0}-${
        st.isTubbyFilterActive ? st.tubbyStepFreq : 0
      }-${st.biPhaseOn ? 1 : 0}-${st.flangeOn ? 1 : 0}-${
        st.ringModOn ? 1 : 0
      }-${st.isDubSirenActive ? 1 : 0}-${st.activePulseFx || ""}`;
      if (prevFxSignature && curSig !== prevFxSignature && anyFx) {
        spawnRedLaserShot(1.3);
      }
      prevFxSignature = curSig;

      if (anyFx) {
        autoShotCooldown -= 1;
        const fireInterval =
          st.isDubSirenActive || st.activePulseFx ? 20 : 42;
        if (autoShotCooldown <= 0) {
          spawnRedLaserShot(1.15);
          autoShotCooldown = fireInterval;
        }
      } else {
        autoShotCooldown = 14;
      }

      // Calm, weighted OP-1 motion cadence: near-still when idle (0.0032), responsive when FX are active (0.015)
      const speed = anyFx ? 0.015 : st.isPlaying ? 0.0055 : 0.0032;
      phase = (phase + speed) % (Math.PI * 200);

      // Unified 8.8-Second Wall-Clock Timeline (60Hz / 120Hz ProMotion invariant)
      const elapsedMs = performance.now() - introStartTime;
      introProg = Math.min(1.0, Math.max(0.0, elapsedMs / INTRO_DURATION_MS));

      // Synchronize Two-Stage Film-Credit Titles:
      // Stage 1 ("HILTON SOUND", text only): 0.04..0.14 fade-in, 0.14..0.30 hold, 0.30..0.39 fade-out
      // Stage 2 ("PREDATOR DUB" + Predator Icon): 0.42..0.52 fade-in, 0.52..0.66 hold, 0.66..0.75 fade-out (before background dissolve at 0.78)
      if (creditOverlayRef.current) {
        let creditAlpha = 0.0;
        const isStageTwo = introProg >= 0.405;
        const nextTitle = isStageTwo ? "PREDATOR DUB" : "HILTON SOUND";
        if (
          creditTextRef.current &&
          creditTextRef.current.textContent !== nextTitle
        ) {
          creditTextRef.current.textContent = nextTitle;
        }
        const nextIconDisplay = isStageTwo ? "inline-flex" : "none";
        if (
          creditIconWrapRef.current &&
          creditIconWrapRef.current.style.display !== nextIconDisplay
        ) {
          creditIconWrapRef.current.style.display = nextIconDisplay;
        }
        if (introProg > 0.04 && introProg < 0.39) {
          if (introProg < 0.14) {
            const tIn = (introProg - 0.04) / 0.1;
            creditAlpha = Math.sin(tIn * Math.PI * 0.5);
          } else if (introProg <= 0.3) {
            creditAlpha = 1.0;
          } else {
            const tOut = (0.39 - introProg) / 0.09;
            creditAlpha = Math.sin(Math.max(0, tOut) * Math.PI * 0.5);
          }
        } else if (introProg > 0.42 && introProg < 0.75) {
          if (introProg < 0.52) {
            const tIn = (introProg - 0.42) / 0.1;
            creditAlpha = Math.sin(tIn * Math.PI * 0.5);
          } else if (introProg <= 0.66) {
            creditAlpha = 1.0;
          } else {
            const tOut = (0.75 - introProg) / 0.09;
            creditAlpha = Math.sin(Math.max(0, tOut) * Math.PI * 0.5);
          }
        }
        creditOverlayRef.current.style.opacity = creditAlpha.toFixed(3);
      }

      const W = 316;
      const H = 82;
      // +0.5px physical pixel-center alignment for ultra-crisp OP-1 hairline strokes
      ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0.5, 0.5);
      ctx.clearRect(-1, -1, W + 2, H + 2);

      ctx.fillStyle = "#02050b";
      ctx.fillRect(0, 0, W, H);

      const hpNorm = st.isTubbyFilterActive
        ? Math.min(1, Math.max(0.15, (st.tubbyStepFreq - 90) / 560))
        : 0;

      const scopeX = 94;
      const scopeW = W - scopeX - 2;
      const activeTarget = getVillageTarget(targetStructIdx, phase);

      for (let i = impactWaves.length - 1; i >= 0; i--) {
        impactWaves[i].age += 0.02;
        if (impactWaves[i].age >= 1.0) {
          impactWaves.splice(i, 1);
        }
      }

      // Smooth Sundown Dissolve (0.78 -> 1.00 / 6.9s -> 8.8s) AFTER the Film-Credit Title has already faded out at 0.69 (6.1s)
      const valleyAlpha =
        introProg < 0.78 ? 0.0 : Math.min(1.0, (introProg - 0.78) / 0.22);

      if (valleyAlpha > 0.01) {
        ctx.save();
        ctx.globalAlpha = valleyAlpha;
        // 1. Render Unified OP-1 Predator Jungle + Fractal/Pyramid Weave Scene
        drawJungleVillageScope(scopeX, scopeW, H, st, anyFx, hpNorm);
        ctx.restore();
      }

      if (introProg < 0.995) {
        const introAlpha =
          introProg < 0.78
            ? 1.0
            : Math.max(0.0, 1.0 - (introProg - 0.78) / 0.22);
        if (introAlpha > 0.01) {
          drawApocalypseStartupIntro(W, H, introProg, introAlpha);
        }
      }

      // 1B. Multi-Branch High-Voltage Lightning Tree & Seismic Rings when ⚡ THUNDER is triggered!
      if (thunderEnergy > 0.12) {
        const boltX = 204 + Math.sin(phase * 7) * 22;
        ctx.save();
        ctx.globalAlpha = Math.min(1, thunderEnergy * 1.15);
        ctx.strokeStyle = "#fde047";
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(boltX - 6, 2);
        ctx.lineTo(boltX + 5, 18);
        ctx.lineTo(boltX - 4, 31);
        ctx.lineTo(boltX + 6, 47);
        ctx.lineTo(boltX - 1, 65);
        // Left & Right Forked Branches
        ctx.moveTo(boltX + 5, 18);
        ctx.lineTo(boltX + 21, 36);
        ctx.lineTo(boltX + 26, 49);
        ctx.moveTo(boltX - 4, 31);
        ctx.lineTo(boltX - 19, 48);
        ctx.lineTo(boltX - 14, 59);
        ctx.stroke();

        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 0.95;
        ctx.stroke();

        // Seismic Ground Shockwave Oval at Lightning Strike Point
        const groundRad = (1.0 - thunderEnergy) * 38 + 6;
        ctx.strokeStyle = `rgba(253, 224, 71, ${thunderEnergy * 0.8})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(boltX - 1, 66, groundRad, groundRad * 0.22, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 2. Advance & Render Traveling Predator Plasma Bolts
      const startX = 65;
      const startY = 26.5;
      let hasMuzzleFlash = false;
      const hueyNow = getHueyPos(phase);

      for (let i = laserShots.length - 1; i >= 0; i--) {
        const shot = laserShots[i];
        shot.prog += shot.speed;
        if (shot.prog < 0.2) hasMuzzleFlash = true;

        const destX = shot.targetIdx === 3 ? hueyNow.x : shot.destX;
        const destY = shot.targetIdx === 3 ? hueyNow.y : shot.destY;

        if (shot.prog >= 1.0) {
          impactWaves.push({
            age: 0.01,
            x: destX,
            y: destY,
            cx: 0.0,
            cy: (shot.yOffset / 40) * 0.5,
            strength: shot.strength,
            fxType: shot.fxType,
          });

          const hitSlot = shot.targetIdx % 4;
          hutDamage[hitSlot] = Math.min(
            1.0,
            (hutDamage[hitSlot] || 0) + 0.85
          );
          for (let p = 0; p < 6; p++) {
            const ang = -Math.PI * 0.15 - Math.random() * Math.PI * 0.7;
            const spd = 1.3 + Math.random() * 2.2;
            debrisParticles.push({
              x: destX,
              y: destY - 4,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd - 0.8,
              rot: Math.random() * Math.PI,
              vRot: (Math.random() - 0.5) * 0.32,
              age: 0,
              color: p % 2 === 0 ? "#ff1e42" : "#fbbf24",
            });
          }
          const smokeCount = st.isDubThrowing ? 3 : 1;
          for (let sm = 0; sm < smokeCount; sm++) {
            smokePlumes.push({
              x: destX + (sm - 0.5) * 5,
              y: destY - 6 - sm * 3,
              vx: (Math.random() - 0.5) * 0.3,
              vy: -0.4 - sm * 0.12,
              rad: 3 + sm * 2,
              age: 0,
            });
          }

          laserShots.splice(i, 1);
          continue;
        }

        const headX = startX + (destX - startX) * shot.prog;
        const headY = startY + (destY - startY) * shot.prog;
        const tailProg = Math.max(0, shot.prog - 0.18);
        const tailX = startX + (destX - startX) * tailProg;
        const tailY = startY + (destY - startY) * tailProg;

        ctx.strokeStyle = "rgba(255, 24, 64, 0.95)";
        ctx.lineWidth = 3.0;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(headX, headY);
        ctx.stroke();

        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(
          tailX + (headX - tailX) * 0.35,
          tailY + (headY - tailY) * 0.35
        );
        ctx.lineTo(headX, headY);
        ctx.stroke();
      }

      // 3. Draw Expanding Cymatic Hexagons / Shockwave Rings at Impact Site
      for (let i = 0; i < impactWaves.length; i++) {
        const imp = impactWaves[i];
        if (imp.age < 0.65) {
          const ringAlpha = (1 - imp.age / 0.65) * 0.88;
          const rad = 3 + imp.age * 28;
          ctx.strokeStyle =
            imp.fxType === "syndrum"
              ? `rgba(34, 211, 238, ${ringAlpha})`
              : `rgba(255, 30, 66, ${ringAlpha})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          if (imp.fxType === "syndrum") {
            // Hexagonal OP-1 Cymatic Shockwave for Syndrum!
            for (let k = 0; k < 6; k++) {
              const a = (k * Math.PI) / 3 + imp.age * 1.5;
              const hx = imp.x + Math.cos(a) * rad;
              const hy = imp.y + Math.sin(a) * rad;
              if (k === 0) ctx.moveTo(hx, hy);
              else ctx.lineTo(hx, hy);
            }
            ctx.closePath();
          } else {
            ctx.arc(imp.x, imp.y, rad, 0, Math.PI * 2);
          }
          ctx.stroke();

          if (imp.age < 0.28) {
            ctx.fillStyle = `rgba(251, 191, 36, ${(1 - imp.age / 0.28) * 0.72})`;
            ctx.beginPath();
            ctx.arc(imp.x, imp.y, 5.5 * (1 - imp.age / 0.28), 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // 4. Predator 3-Dot Triangular Laser Reticle (∴) & Optical Stealth De-Cloak (introProg: 0.78 -> 1.0)
      const predatorAlpha =
        introProg < 0.78 ? 0.0 : Math.min(1.0, (introProg - 0.78) / 0.22);

      const scanX = anyFx
        ? activeTarget.x
        : 204 + Math.sin(phase * 0.55) * 46;
      const scanY = anyFx
        ? activeTarget.y
        : 48 + Math.cos(phase * 0.8) * 4.5;

      if (predatorAlpha > 0.01) {
        ctx.save();
        ctx.globalAlpha = predatorAlpha;

        ctx.save();
        ctx.translate(scanX, scanY);
        ctx.rotate(-phase * (anyFx ? 1.8 : 0.35));
        const triRad =
          (anyFx ? 5.0 : 3.6) + (1.0 - predatorAlpha) * 14.0;
        ctx.fillStyle = anyFx ? "#ff1e42" : "rgba(255, 30, 66, 0.55)";
        for (let k = 0; k < 3; k++) {
          const a = (k * Math.PI * 2) / 3 - Math.PI / 2;
          ctx.beginPath();
          ctx.arc(
            Math.cos(a) * triRad,
            Math.sin(a) * triRad,
            1.35,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
        ctx.restore();

        // 5. Render Left-Chamber Predator Silhouette
        drawOp1PredatorSilhouette(
          st,
          anyFx,
          hpNorm,
          scanX,
          scanY,
          hasMuzzleFlash
        );

        // Yautja Optical Stealth De-Cloak Scan Sweep during startup transition (0.72 -> 0.99)
        if (predatorAlpha < 0.99) {
          const scanLineY = 8 + predatorAlpha * 70;
          ctx.strokeStyle = "#00ffa3";
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.moveTo(6, scanLineY);
          ctx.lineTo(90, scanLineY);
          ctx.stroke();

          ctx.strokeStyle = "rgba(56, 189, 248, 0.55)";
          ctx.lineWidth = 0.85;
          for (let cy = 12; cy < 76; cy += 7) {
            const jx = Math.sin(introProg * 65 + cy) * (1 - predatorAlpha) * 8;
            ctx.beginPath();
            ctx.moveTo(16 + jx, cy);
            ctx.lineTo(76 + jx, cy);
            ctx.stroke();
          }
        }

        // 6. Minimalist OP-1 Technical Graticule & Divider (Zero Game Text Clutter!)
        ctx.strokeStyle = "rgba(56, 189, 248, 0.22)";
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(scopeX, 3);
        ctx.lineTo(scopeX, H - 3);
        // Precision calibration tick marks along divider
        for (let ty = 10; ty < H - 6; ty += 12) {
          ctx.moveTo(scopeX - 2, ty);
          ctx.lineTo(scopeX + 2, ty);
        }
        // Subtle top & bottom horizon ruler ticks
        for (let tx = scopeX + 20; tx < W - 10; tx += 28) {
          ctx.moveTo(tx, 2);
          ctx.lineTo(tx, 4.5);
          ctx.moveTo(tx, H - 2);
          ctx.lineTo(tx, H - 4.5);
        }
        ctx.stroke();

        ctx.restore();
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    fireShotRef.current = (replayIntro = false) => {
      if (replayIntro) {
        introStartTime = performance.now();
        introProg = 0.0;
        playHueyTransitionSound();
      } else {
        spawnRedLaserShot(1.35);
      }
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (resizeObserver) resizeObserver.disconnect();
      if (hueySoundCleanup) hueySoundCleanup();
    };
  }, []);

  const filmCreditOverlay = (
    <div
      ref={creditOverlayRef}
      className={`av_scope_film_credit_overlay ${
        isWidescreen ? "is_widescreen" : "is_compact"
      }`}
      aria-hidden="true"
    >
      <div className="av_scope_credit_text_stack">
        <div className="av_scope_credit_title_row">
          <span ref={creditTextRef} className="av_scope_credit_hilton">
            HILTON SOUND
          </span>
        </div>
      </div>
      <span
        ref={creditIconWrapRef}
        style={{ display: "none", alignItems: "center" }}
      >
        <PredatorFrontSilhouetteCrestSvg size={isWidescreen ? 24 : 16} />
      </span>
    </div>
  );

  if (isWidescreen) {
    return (
      <div
        className="hdc_scope_canvas_frame"
        onClick={() => fireShotRef.current?.(false)}
        onDoubleClick={() => fireShotRef.current?.(true)}
        title="Hilton Sound Vector Scope — Click for Predator Plasma Pulse • Double-Click to Replay 3D Helicopter Intro"
      >
        <canvas
          ref={canvasRef}
          width={316 * hiDpiScale}
          height={82 * hiDpiScale}
          className="hdc_widescreen_canvas"
        />
        {filmCreditOverlay}
      </div>
    );
  }

  return (
    <div className="av_hilton_scope_wrap">
      <div
        className="av_hilton_scope_screen"
        onClick={() => fireShotRef.current?.(false)}
        onDoubleClick={() => fireShotRef.current?.(true)}
        title="Hilton Sound Vector Scope — Click for Predator Plasma Pulse • Double-Click to Replay 3D Helicopter Intro"
      >
        <canvas
          ref={canvasRef}
          width={316 * hiDpiScale}
          height={82 * hiDpiScale}
          className="av_hilton_scope_canvas"
        />
        {filmCreditOverlay}
      </div>
    </div>
  );
}

/**
 * Reusable ATLANTIS + ASTRAL VORTEX FO-3 Aligned Wordmark
 */
export function AstralVortexBrandTitle({ className = "" }) {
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
        <span className="jx_eh_wordmark">ASTRAL VORTEX</span>
      </span>
      <span className="jx_fo3_badge">FO-3</span>
    </span>
  );
}

/**
 * 5 Swell Envelope Profiles Specified for Astral Vortex FO-3:
 * 1. Soft Pad Drone: 3–8 seconds attack and Short Decay
 * 2. Rising Swell: 4–12 seconds attack with Medium Decay
 * 3. Texture Noise: 1–3 seconds attack with Short Decay
 * 4. Melodic Element: 0.5–2 seconds attack with Medium Decay
 * 5. Mega Swell: 8–20 seconds glacial S-curve attack with Long Decay & Release
 */
export const SWELL_PROFILES = {
  drone: {
    id: "drone",
    code: "1. SOFT PAD DRONE",
    shortLabel: "1. Soft Pad Drone",
    minAttack: 3.0,
    maxAttack: 8.0,
    defaultAttack: 5.0,
    decaySec: 0.65,
    decayLabel: "SHORT DEC (0.65s)",
    sustainLevel: 0.86,
    releaseSec: 2.4,
    description: "3–8s Attack • Short Decay",
  },
  rising: {
    id: "rising",
    code: "2. RISING SWELL",
    shortLabel: "2. Rising Swell",
    minAttack: 4.0,
    maxAttack: 12.0,
    defaultAttack: 7.5,
    decaySec: 1.85,
    decayLabel: "MED DEC (1.85s)",
    sustainLevel: 0.72,
    releaseSec: 2.8,
    description: "4–12s Attack • Medium Decay",
  },
  texture: {
    id: "texture",
    code: "3. STORM / ATMOSPHERE",
    shortLabel: "3. Storm / Atmosphere",
    minAttack: 1.0,
    maxAttack: 3.0,
    defaultAttack: 2.0,
    decaySec: 0.55,
    decayLabel: "SHORT DEC (0.55s)",
    sustainLevel: 0.68,
    releaseSec: 1.6,
    description: "1–3s Attack • Short Decay",
  },
  melodic: {
    id: "melodic",
    code: "4. MELODIC ELEMENT",
    shortLabel: "4. Melodic Element",
    minAttack: 0.5,
    maxAttack: 2.0,
    defaultAttack: 1.1,
    decaySec: 1.65,
    decayLabel: "MED DEC (1.65s)",
    sustainLevel: 0.62,
    releaseSec: 1.9,
    description: "0.5–2s Attack • Medium Decay",
  },
  mega: {
    id: "mega",
    code: "5. LEHLE VCA SWELL",
    shortLabel: "5. Lehle VCA Swell",
    minAttack: 8.0,
    maxAttack: 30.0,
    defaultAttack: 14.0,
    decaySec: 5.0,
    decayLabel: "LONG DEC (5.0s)",
    sustainLevel: 0.9,
    releaseSec: 8.0,
    taperMode: "lehle",
    description: "8–30s Lehle VCA Pedal Taper • Glacial Decay",
  },
};

export const SWELL_TAPER_MODES = [
  {
    id: "lehle",
    label: "LEHLE VCA",
    exp: 3.35,
    title:
      "Lehle Mono Volume Hall-Sensor VCA Taper (-94 dB silent heel floor + constant dB/s bloom + soft toe knee)",
  },
  {
    id: "whisper",
    label: "WHISPER",
    exp: 4.8,
    title:
      "Ultra-Discreet Shadow Taper (Stays below -40 dB for the first half of the swell before blooming)",
  },
  {
    id: "soft",
    label: "SOFT S",
    exp: 2.1,
    title: "Gentle Parabolic Studio Pad Swell",
  },
];

/**
 * 4 Studio-Calibrated Analog Tape Warmth Modes (Gentle Parallel tanh S-Curve + Velvet De-Emphasis)
 */
export const TAPE_SAT_MODES = [
  {
    id: "silk",
    label: "SLK",
    title:
      "30 IPS Studio Silk — Ultra-transparent tanh soft knee (+2.0 dB @ 110 Hz warmth, -2.5 dB @ 4.2 kHz silk sheen)",
  },
  {
    id: "valve",
    label: "VLV",
    title:
      "15 IPS Valve Console — Warm tube-biased tanh S-curve (+3.0 dB @ 125 Hz body, -4.5 dB @ 3.0 kHz velvet smoothing)",
  },
  {
    id: "oxide",
    label: "OXD",
    title:
      "7.5 IPS Ferric Oxide — Soft magnetic hysteresis glue (+2.8 dB @ 135 Hz, -6.5 dB @ 2.4 kHz oxide absorption)",
  },
  {
    id: "vintage",
    label: "VNT",
    title:
      "3.75 IPS Vintage Reel — Nostalgic dark analog tape warmth (+3.4 dB @ 150 Hz, -8.5 dB @ 1.85 kHz dark velvet roll-off)",
  },
];

/**
 * Cosmic Ear-Candy 1: Astral Harmonic Shimmer & Sub-Octave Halo Modes
 */
export const HALO_MODES = [
  {
    id: "off",
    label: "OFF",
    title: "Harmonic Halo Off (Pure fundamental voices)",
  },
  {
    id: "oct",
    label: "+OCT",
    title: "Angelic +1 Octave Velvet Shimmer Halo (Eno / NightSky style)",
  },
  {
    id: "fifth",
    label: "+5TH",
    title: "Celestial +5th & +12th Harmonic Overtone Halo",
  },
  {
    id: "abyss",
    label: "ABYSS",
    title: "Deep -1 Sub-Octave Foundation + +1 Octave Crystal Shimmer Halo",
  },
  {
    id: "pure",
    label: "PURE",
    title:
      "Natural Overtone Series (2f Octave + 3f Pure Fifth + 5f Major 17th) — Acoustic harmonic partial bloom across synths & WAV samples",
  },
];

/**
 * Cosmic Ear-Candy 2: Stereo Quadrature Dimension Chorus & 3D Binaural Vortex Orbit
 */
export const SPATIAL_MODES = [
  {
    id: "off",
    label: "OFF",
    title: "3D Spatial Processing Off",
  },
  {
    id: "dim",
    label: "DIM",
    title: "Roland Dimension-D Style Quadrature Stereo BBD Chorus",
  },
  {
    id: "orbit",
    label: "ORBIT",
    title: "Dimension-D Stereo Chorus + Slow Binaural 3D Orbital Drift",
  },
];

/**
 * Master Slow-Evolving Auto-Sweep Modes (Operates inside Master HP/LP with non-peaking Q <= 0.85)
 */
export const SWEEP_MODES = [
  {
    id: "tidal",
    label: "TDL",
    title:
      "Tidal Horizon (22s Cycle) — Gently breathes a warm 12dB low-pass horizon up and down without resonant peaking",
  },
  {
    id: "vortex",
    label: "VTX",
    title:
      "Vortex Phaser (16s Cycle) — Slow cosmic notch/phase drift across the midrange while keeping sub-bass & highs intact",
  },
  {
    id: "harmonic",
    label: "HRM",
    title:
      "Harmonic Glow (18s Cycle) — Sweeps a soft +2.8 dB overtone bell across held chords so inner harmonics bloom and recede",
  },
];

/**
 * Per-Track Auto-Filter Sweep Modes (Modulates each track's HP & LP detune in cents around your manual knob positions)
 */
export const TRACK_SWEEP_MODES = [
  {
    id: "off",
    label: "OFF",
    lpCents: 0,
    hpCents: 0,
    title: "Per-Track Auto-Sweep Off (Static HP & LP at manual knob settings)",
  },
  {
    id: "slow",
    label: "SLW",
    lpCents: 1450,
    hpCents: -280,
    title:
      "Slow Auto-Sweep — Breathes this track's LP & HP filters gently in and out of focus around your manual knob settings",
  },
  {
    id: "deep",
    label: "DEP",
    lpCents: 2200,
    hpCents: -520,
    title:
      "Deep Horizon Sweep — Wide 3.6-octave filter evolution from submerged sub-warmth to open starlight",
  },
  {
    id: "xfade",
    label: "XFD",
    lpCents: -1650,
    hpCents: 380,
    title:
      "Counter-Phase Cross-Weave — Sweeps in opposite phase (180°) to SLW/DEP so layered tracks automatically trade places in the mix!",
  },
  {
    id: "harm",
    label: "HRM",
    lpCents: 1200,
    hpCents: -240,
    title:
      "Harmonic Overtone Scan — Gently sweeps a singing overtone resonator peak across the 2nd–6th natural harmonics (works on synths, guitar swells & WAV samples)",
  },
];

export const TRACK_SWEEP_TIMES = [8, 14, 20, 28];

/**
 * Per-Track Slice Grid & Auto-Transient Detection Modes (Amigo / Modern Break Sampler Slicing)
 */
export const TRACK_SLICE_GRID_MODES = [
  {
    id: "trans",
    label: "⚡ TRANS",
    title:
      "Auto-Transient Slicing (Amigo Style) — Automatically detects drum transient attacks (kicks, snares, hats) so slice switches & stutters land on real drum hits",
  },
  {
    id: "16",
    label: "16 SEG",
    title:
      "16-Segment Slice Grid — Divides the active [Start → End] loop region into 16 rhythmic 16th-note slices",
  },
  {
    id: "32",
    label: "32 SEG",
    title:
      "32-Segment Slice Grid — Divides the active [Start → End] loop region into 32 fine 32nd-note micro-slices",
  },
];

/**
 * How Selected Slice Pads (1..N) Behave When One or More Slices Are Highlighted
 */
export const TRACK_SLICE_SELECT_MODES = [
  {
    id: "fx",
    label: "🎯 FX",
    title:
      "Target Selected Slices for Break Mode — Unselected slices play straight; every selected slice actively executes CHOP / DRILL / AMEN / SHUF / TURN!",
  },
  {
    id: "gate",
    label: "🔇 ONLY",
    title:
      "Play ONLY Selected Slices (Mute Unselected) — Does not play anything that is not selected! Unselected slices are gated to silence while selected slices play in time.",
  },
  {
    id: "seq",
    label: "🔁 SEQ",
    title:
      "Sequence ONLY Selected Slices Back-to-Back — Skips unselected slices completely and loops only your selected slices one after another!",
  },
];

/**
 * Per-Track Jungle Break Slicer, Transient Switcher & Turnaround Roll Modes
 */
export const TRACK_STUTTER_MODES = [
  {
    id: "off",
    label: "OFF",
    shortBadge: "⚡ SLICER",
    title: "Break Slicer Off — Loop plays straight from Start to End",
  },
  {
    id: "turn",
    label: "TURN",
    shortBadge: "⚡ TURN",
    title:
      "Turnaround Roll — Plays straight for 87.5%, then triggers an accelerating 1/8 → 1/16 → 1/32 stutter roll (+1.5st pitch lift) on the final turnaround",
  },
  {
    id: "amen",
    label: "AMEN",
    shortBadge: "⚡ AMEN",
    title:
      "Classic 90s Jungle / LTJ Bukem Break Chop — Rearranges transient/grid slices (displaced snare, ghost-shuffle repeat on beat 3, and pitched 1/16 → 1/32 turnaround roll)",
  },
  {
    id: "chop",
    label: "CHOP",
    shortBadge: "⚡ CHOP",
    title:
      "Transient Slice Switcher — Jumps between detected drum transients on beats 2–4 with 1/8 & 1/16 micro-stutters and occasional reversed slices (◀ REV)",
  },
  {
    id: "drill",
    label: "DRILL",
    shortBadge: "⚡ DRILL",
    title:
      "Tracker / Akai S1000 Retrig — Fast 1/16 & 1/32 slice retriggers with stepped pitch-up rolls",
  },
  {
    id: "shuf",
    label: "SHUF",
    shortBadge: "⚡ SHUF",
    title:
      "Evolving Groove Generator — Keeps Beat 1 Kick & Backbeat Snares locked in pocket while evolving inner shuffle slices & micro-stutters every bar",
  },
];

/**
 * Vintage Sampler DAC Bit-Depth & Sample-Rate Crunch Modes (Akai S1000 / S950 / Commodore Amiga Amigo)
 */
export const TRACK_DAC_MODES = [
  {
    id: "hifi",
    label: "HI-FI",
    title: "32-Bit Floating Point Studio Audio (Vintage DAC Crunch Off)",
  },
  {
    id: "s1000",
    label: "S1000",
    title:
      "Akai S1000 (16-Bit / 32kHz) — Warm 90s rack sampler converter drive & punchy midrange presence",
  },
  {
    id: "s950",
    label: "S950",
    title:
      "Akai S950 (12-Bit / 22.05kHz) — Classic 90s Jungle 12-bit linear quantization grit & 22kHz sample-and-hold crunch",
  },
  {
    id: "amigo",
    label: "AMIGO",
    title:
      "Commodore Amiga / Amigo (8-Bit / 16.7kHz Paula Chip) — Crunchy 8-bit 256-step quantization & 16.7kHz zero-order hold aliasing",
  },
];

export const ERODE_MODES = [
  {
    id: "sos",
    label: "SOS",
    title:
      "Frippertronics Pass Decay — Gently attenuates older recorded tape layers on each loop pass so you can improvise endlessly without mud",
  },
  {
    id: "ero",
    label: "ERO",
    title:
      "Generation-Loss Oxide Erosion — Progressively low-passes & darkens older tape layers on each pass so new notes sit bright and clear in front",
  },
  {
    id: "dis",
    label: "DIS",
    title:
      "Basinski Disintegration Loops — Combines progressive oxide high-cut darkening with organic magnetic flake micro-dropouts on each pass",
  },
];

/**
 * Compute Distortion-Free Master Auto-Sweep Filter & LFO Parameters (Modulates detune in cents for exponential octave sweep)
 */
function getSweepModeParams(depth = 0.42, mode = "tidal") {
  const d = Math.min(1, Math.max(0, depth));
  if (d < 0.01) {
    return {
      type: "peaking",
      baseFreq: 1000,
      q: 0.5,
      gainDb: 0,
      lfoHz: 0.05,
      centsDepth: 0,
    };
  }
  if (mode === "vortex") {
    return {
      type: "notch",
      baseFreq: 860,
      q: 0.65,
      gainDb: 0,
      lfoHz: 0.062, // 16.1s cosmic phaser cycle
      centsDepth: d * 1900,
    };
  }
  if (mode === "harmonic") {
    return {
      type: "peaking",
      baseFreq: 920,
      q: 0.82,
      gainDb: d * 2.8,
      lfoHz: 0.055, // 18.2s harmonic overtone cycle
      centsDepth: d * 1850,
    };
  }
  // Default "tidal" (22.2s ocean-tide low-pass horizon)
  return {
    type: "lowpass",
    baseFreq: 2600 - d * 950,
    q: 0.72, // Butterworth flat passband — zero resonant clipping
    gainDb: 0,
    lfoHz: 0.045,
    centsDepth: d * 1750,
  };
}

/**
 * Compute Low-Mid Analog Body & High-Frequency Velvet De-Emphasis EQ for the active Tape Warmth Mode
 */
function getTapeWarmthEqParams(drive = 0.32, mode = "valve") {
  const d = Math.min(1, Math.max(0, drive));
  if (mode === "silk") {
    return {
      bodyFreq: 115,
      bodyGainDb: d * 1.1,
      deEmpFreq: 4200,
      deEmpGainDb: -d * 2.5,
    };
  }
  if (mode === "oxide") {
    return {
      bodyFreq: 140,
      bodyGainDb: d * 1.4,
      deEmpFreq: 2400,
      deEmpGainDb: -d * 6.5,
    };
  }
  if (mode === "vintage") {
    return {
      bodyFreq: 155,
      bodyGainDb: d * 1.5,
      deEmpFreq: 1850,
      deEmpGainDb: -d * 8.5,
    };
  }
  // Default "valve" (15 IPS Valve Console)
  return {
    bodyFreq: 130,
    bodyGainDb: d * 1.3,
    deEmpFreq: 3000,
    deEmpGainDb: -d * 4.5,
  };
}

/**
 * Evaluate a single sample x [-1..1] through a Studio-Calibrated Parallel Hyperbolic Tangent (tanh) Soft-Knee
 * Keeps k in the sweet analog hysteresis zone (0.45..1.20) blended in parallel so chords never buzz or distort.
 */
function evalTanhSatSample(x, drive = 0.32, mode = "valve") {
  const d = Math.min(1, Math.max(0, drive));
  if (d < 0.005) return x;
  const wetMix = d * 0.56; // Parallel dry/wet transformer blend for open polyphonic chords

  let sat;
  if (mode === "silk") {
    const k = 0.45 + d * 0.42;
    sat = Math.tanh(k * x) / (Math.tanh(k) || 1);
  } else if (mode === "valve") {
    const k = 0.55 + d * 0.5;
    const norm = Math.tanh(k) || 1;
    const even = 0.045 * d * x * x;
    sat = (Math.tanh(k * (x + even)) - Math.tanh(k * even)) / norm;
  } else if (mode === "oxide") {
    const k = 0.62 + d * 0.52;
    const s1 = Math.tanh(k * x) / (Math.tanh(k) || 1);
    sat = Math.tanh(0.75 * s1) / Math.tanh(0.75);
  } else {
    // "vintage" (3.75 IPS soft hysteresis curve)
    const k = 0.68 + d * 0.55;
    sat = Math.tanh(k * x) / (Math.tanh(k) || 1);
  }

  return (1 - wetMix) * x + wetMix * sat;
}

/**
 * Generate a 4096-point Float32Array Hyperbolic Tangent (tanh) S-Curve for Web Audio WaveShaperNode
 */
function createTanhSaturationCurve(drive = 0.32, mode = "valve") {
  const n = 4096;
  const curve = new Float32Array(n);
  const makeup = 1.0 / (1.0 + drive * 0.08);
  for (let i = 0; i < n; i++) {
    const x = (i * 2) / (n - 1) - 1;
    curve[i] = evalTanhSatSample(x, drive, mode) * makeup;
  }
  return curve;
}

/**
 * Compute normalized Lehle VCA Pedal gain [0..1] for normalized time u [0..1]
 */
function evalLehleTaper(u, taperMode = "lehle") {
  const clamped = Math.min(1, Math.max(0, u));
  const exp =
    taperMode === "whisper" ? 4.8 : taperMode === "soft" ? 2.1 : 3.35;
  const powerPart = Math.pow(clamped, exp);
  const toeCushion = 0.82 + 0.18 * Math.sin((clamped * Math.PI) / 2);
  return powerPart * toeCushion;
}

/**
 * Build a 96-point Float32Array covering Attack + Decay with a true Lehle VCA dB Taper
 * Starts at 0.00002 (-94 dB silence) so the initial key press transient is 100% inaudible.
 */
function buildLehleVcaGainCurve(
  atkSec,
  decSec,
  peakGain = 0.36,
  sustainLevel = 0.86,
  taperMode = "lehle"
) {
  const numPoints = 96;
  const curve = new Float32Array(numPoints);
  const totalSec = Math.max(0.15, atkSec + decSec);
  const atkRatio = Math.min(0.92, Math.max(0.15, atkSec / totalSec));
  const susGain = Math.max(0.001, peakGain * sustainLevel);
  const silenceFloor = 0.00002; // -94 dB

  for (let i = 0; i < numPoints; i++) {
    const normT = i / (numPoints - 1);
    if (normT <= atkRatio) {
      const u = normT / atkRatio;
      const shaped = evalLehleTaper(u, taperMode);
      curve[i] = silenceFloor + (peakGain - silenceFloor) * shaped;
    } else {
      const v = (normT - atkRatio) / Math.max(0.001, 1 - atkRatio);
      const easeDecay = 0.5 - 0.5 * Math.cos(v * Math.PI);
      curve[i] = peakGain + (susGain - peakGain) * easeDecay;
    }
  }
  return curve;
}

/**
 * Build a 64-point Low-Pass Velvet Filter Bloom Curve synchronized with the Lehle VCA Pedal throw
 */
function buildLehleFilterCurve(startHz, targetHz, taperMode = "lehle") {
  const numPoints = 64;
  const curve = new Float32Array(numPoints);
  const safeStart = Math.max(80, Math.min(startHz, targetHz));
  const safeTarget = Math.max(safeStart + 20, targetHz);
  const ratio = safeTarget / safeStart;
  const exp =
    taperMode === "whisper" ? 3.2 : taperMode === "soft" ? 1.6 : 2.35;

  for (let i = 0; i < numPoints; i++) {
    const u = i / (numPoints - 1);
    curve[i] = safeStart * Math.pow(ratio, Math.pow(u, exp));
  }
  return curve;
}

export const WAVEFORM_OPT_GROUPS = [
  {
    id: "breaks",
    shortTab: "🥁 BREAKS",
    accent: "cat_breaks",
    label: "🥁 DRUM & BASS BREAKBEATS (.WAV)",
    options: [
      {
        id: "dcjvbrk",
        label: "🥁 DCJV Break 175 BPM (.WAV)",
        shortLabel: "DCJV Break",
        tag: "175 BPM • 2B",
        icon: "🥁",
      },
      {
        id: "photekbrk",
        label: "🥁 Photek Razor Break 175 BPM (.WAV)",
        shortLabel: "Photek Break",
        tag: "175 BPM • 1B",
        icon: "🥁",
      },
      {
        id: "egypt172",
        label: "🥁 Egypt Break 172 BPM (.WAV)",
        shortLabel: "Egypt Break",
        tag: "172 BPM • 1B",
        icon: "🥁",
      },
      {
        id: "october168",
        label: "🥁 October Break 168 BPM (.WAV)",
        shortLabel: "October Break",
        tag: "168 BPM • 2B",
        icon: "🥁",
      },
      {
        id: "wellknownbrk",
        label: "🥁 Well Known Break / Amen (.WAV)",
        shortLabel: "Amen Break",
        tag: "170 BPM • 2B",
        icon: "🥁",
      },
      {
        id: "whatsthisbrk",
        label: "🥁 What's This Break (4-Bar Roller .WAV)",
        shortLabel: "What's This",
        tag: "4-BAR ROLLER",
        icon: "🥁",
      },
      {
        id: "drums01brk",
        label: "🥁 Drums 01 Break 174 BPM (.WAV)",
        shortLabel: "Drums 01 Break",
        tag: "174 BPM • 2B",
        icon: "🥁",
      },
      {
        id: "crackerbrk",
        label: "🥁 Cracker Break (.WAV)",
        shortLabel: "Cracker Break",
        tag: "CRACKER • 2.0s",
        icon: "🥁",
      },
    ],
  },
  {
    id: "subs",
    shortTab: "🔊 808 SUBS",
    accent: "cat_subs",
    label: "🔊 808 & REESE SUB-BASS (.WAV)",
    options: [
      {
        id: "bukem808",
        label: "808 Sub Boom (LTJ Bukem .WAV)",
        shortLabel: "Bukem 808",
        tag: "808 BOOM",
        icon: "🔊",
      },
      {
        id: "glrsub",
        label: "Sustained 808 Sub (Good Looking .WAV)",
        shortLabel: "GLR S1000 Sub",
        tag: "S1000 SUB",
        icon: "🔊",
      },
      {
        id: "bukemreese",
        label: "Warm Reese Sub (90s D&B .WAV)",
        shortLabel: "Warm Reese",
        tag: "REESE SUB",
        icon: "🔊",
      },
    ],
  },
  {
    id: "synths",
    shortTab: "🎹 SYNTHS",
    accent: "cat_synths",
    label: "🎹 SYNTHS, PADS & ACOUSTIC INSTRUMENTS",
    options: [
      {
        id: "supersaw",
        label: "Super Saw",
        shortLabel: "Super Saw",
        tag: "7-OSC PAD",
        icon: "🎹",
      },
      {
        id: "ambguitar",
        label: "Ambient Guitar Swell",
        shortLabel: "Amb Guitar",
        tag: "SWELL GTR",
        icon: "🎸",
      },
      {
        id: "ebow",
        label: "E-Bow Infinite String",
        shortLabel: "E-Bow String",
        tag: "SUSTAIN",
        icon: "🎻",
      },
      {
        id: "feltpiano",
        label: "Warm Felt Piano / Rhodes",
        shortLabel: "Felt Rhodes",
        tag: "EP / FELT",
        icon: "🎹",
      },
      {
        id: "glassbell",
        label: "Crystal Glass Bell",
        shortLabel: "Glass Bell",
        tag: "FM BELL",
        icon: "🔔",
      },
      {
        id: "singingbowl",
        label: "Tibetan Singing Bowl (Yoga)",
        shortLabel: "Singing Bowl",
        tag: "OVERTONE",
        icon: "🥣",
      },
      {
        id: "harmonium",
        label: "Shruti Reed Drone (Yoga)",
        shortLabel: "Shruti Drone",
        tag: "REED ORGAN",
        icon: "🪗",
      },
      {
        id: "sawtooth",
        label: "Saw",
        shortLabel: "Warm Saw",
        tag: "ANALOG",
        icon: "⊿",
      },
      {
        id: "square",
        label: "Square",
        shortLabel: "Hollow Square",
        tag: "PULSE",
        icon: "⊓",
      },
      {
        id: "triangle",
        label: "Triangle",
        shortLabel: "Pure Triangle",
        tag: "FLUTE / TRI",
        icon: "△",
      },
      {
        id: "sine",
        label: "Sine / Sub",
        shortLabel: "Pure Sine",
        tag: "FUNDAMENTAL",
        icon: "∿",
      },
    ],
  },
  {
    id: "stems",
    shortTab: "🌿 STEMS",
    accent: "cat_stems",
    label: "🌿 STUDIO STEMS & NATURE (.WAV / .MP3)",
    options: [
      {
        id: "jv1080",
        label: "JV1080 Pad D Minor (.WAV)",
        shortLabel: "JV-1080 Pad",
        tag: "D-MIN WAV",
        icon: "🌌",
      },
      {
        id: "birds",
        label: "Morning Birds (Ambience .WAV)",
        shortLabel: "Morning Birds",
        tag: "NATURE WAV",
        icon: "🐦",
      },
      {
        id: "forest",
        label: "Primeval Forest (MP3)",
        shortLabel: "Forest Air",
        tag: "NATURE MP3",
        icon: "🌲",
      },
      {
        id: "droid",
        label: "Droid Telemetry (.WAV)",
        shortLabel: "Droid FX",
        tag: "SCI-FI WAV",
        icon: "🛰️",
      },
      {
        id: "spaceship",
        label: "Space Ship FX (.WAV)",
        shortLabel: "Space Ship",
        tag: "ATMOS WAV",
        icon: "🚀",
      },
    ],
  },
  {
    id: "noise",
    shortTab: "🌊 NOISE",
    accent: "cat_noise",
    label: "🌊 TEXTURE NOISE & TAPE ATMOSPHERE",
    options: [
      {
        id: "noise",
        label: "Brown Noise (Warm)",
        shortLabel: "Brown Noise",
        tag: "-6dB WARM",
        icon: "🌊",
      },
      {
        id: "whitenoise",
        label: "White Noise (Silk Air)",
        shortLabel: "Silk Air",
        tag: "AIR HISS",
        icon: "💨",
      },
      {
        id: "whiterain",
        label: "Pink Rain (Soft Wash)",
        shortLabel: "Pink Rain",
        tag: "RAIN WASH",
        icon: "🌧️",
      },
      {
        id: "storm",
        label: "Distant Storm (Subtle)",
        shortLabel: "Distant Storm",
        tag: "RUMBLE",
        icon: "⛈️",
      },
      {
        id: "vinyl",
        label: "Vinyl & Tape Dust",
        shortLabel: "Vinyl Dust",
        tag: "CRACKLE",
        icon: "💿",
      },
    ],
  },
  {
    id: "custom",
    shortTab: "🎙️ INPUT",
    accent: "cat_custom",
    label: "🎙️ CUSTOM DISK / LIVE INPUT",
    options: [
      {
        id: "wav",
        label: "WAV Sample (Disk)",
        shortLabel: "Disk .WAV",
        tag: "USER FILE",
        icon: "📁",
      },
      {
        id: "mic",
        label: "Live Mic Recording",
        shortLabel: "Live Mic",
        tag: "AUDIO IN",
        icon: "🎙️",
      },
    ],
  },
];

export const WAVEFORM_OPTIONS = WAVEFORM_OPT_GROUPS.flatMap((g) =>
  g.options.map((opt) => ({
    ...opt,
    groupId: g.id,
    groupTab: g.shortTab,
    groupAccent: g.accent,
  }))
);

export const BUILT_IN_SAMPLE_MAP = {
  dcjvbrk: {
    url: dcjvBrkWav,
    name: "DCJVBrk 175.wav",
    isSub: false,
    isBreak: true,
  },
  photekbrk: {
    url: photekBrkWav,
    name: "Photek Break 175.wav",
    isSub: false,
    isBreak: true,
  },
  egypt172: {
    url: egyptBrkWav,
    name: "Egypt Break 172.wav",
    isSub: false,
    isBreak: true,
  },
  october168: {
    url: octoberBrkWav,
    name: "October Break 168.wav",
    isSub: false,
    isBreak: true,
  },
  wellknownbrk: {
    url: wellKnownBrkWav,
    name: "Well Known Break.wav",
    isSub: false,
    isBreak: true,
  },
  whatsthisbrk: {
    url: whatsThisBrkWav,
    name: "Whats This Break.wav",
    isSub: false,
    isBreak: true,
  },
  drums01brk: {
    url: drums01BrkWav,
    name: "Drums 01 Break 174.wav",
    isSub: false,
    isBreak: true,
  },
  crackerbrk: {
    url: crackerBrkWav,
    name: "Cracker Break.wav",
    isSub: false,
    isBreak: true,
  },
  jv1080: {
    url: jv1080Wav,
    name: "JV1080 Pad (D Min).wav",
    isSub: false,
  },
  droid: {
    url: droidWav,
    name: "Droid Telemetry.wav",
    isSub: false,
  },
  spaceship: {
    url: spaceShipWav,
    name: "Space Ship FX.wav",
    isSub: false,
  },
  birds: {
    url: birdsWav,
    name: "Morning Birds Ambience.wav",
    isSub: false,
  },
  forest: { url: forestMp3, name: "Primeval Forest.mp3", isSub: false },
  bukem808: {
    url: bukem808Wav,
    name: "LTJ Bukem 808 Boom (C).wav",
    isSub: true,
  },
  glrsub: {
    url: glrSubWav,
    name: "Good Looking S1000 Sub (C).wav",
    isSub: true,
  },
  bukemreese: {
    url: bukemReeseWav,
    name: "Bukem Warm Reese Sub (C).wav",
    isSub: true,
  },
};

export function isStemWaveform(waveform) {
  return (
    waveform === "wav" ||
    waveform === "mic" ||
    waveform === "dcjvbrk" ||
    waveform === "photekbrk" ||
    waveform === "egypt172" ||
    waveform === "october168" ||
    waveform === "wellknownbrk" ||
    waveform === "whatsthisbrk" ||
    waveform === "drums01brk" ||
    waveform === "crackerbrk" ||
    waveform === "jv1080" ||
    waveform === "droid" ||
    waveform === "spaceship" ||
    waveform === "forest" ||
    waveform === "birds"
  );
}

export function is808WavInstrument(waveform) {
  return (
    waveform === "bukem808" ||
    waveform === "glrsub" ||
    waveform === "bukemreese"
  );
}

export function isSampleWaveform(waveform) {
  return isStemWaveform(waveform) || is808WavInstrument(waveform);
}

export const TAPE_LENGTH_OPTIONS = [8, 16, 24, 30, 45, 60];

/**
 * Incommensurable Prime Loop Multipliers for ∞ ASYNC Polyrhythmic Reels
 * Prevents the 4 tracks from aligning at the same repeat seam (Eno / Perry Frank technique)
 */
export const ASYNC_TRACK_RATIOS = {
  1: 1.0, // Anchor foundation (100% of Master LEN)
  2: 0.79, // Golden counter-swell (79% of Master LEN)
  3: 1.17, // Extended horizon (117% of Master LEN)
  4: 0.62, // Fibonacci melodic cycle (62% of Master LEN)
};

export function getTrackEffectiveLoopSec(trackId, baseLoopSec, isAsync) {
  if (!isAsync) return baseLoopSec;
  const ratio = ASYNC_TRACK_RATIOS[trackId] || 1.0;
  return Number((baseLoopSec * ratio).toFixed(1));
}

export const CHORD_TYPES = [
  { id: "single", label: "1-Note", intervals: [0] },
  { id: "maj", label: "Maj", intervals: [0, 4, 7, 12] },
  { id: "min", label: "Min", intervals: [0, 3, 7, 12] },
  { id: "maj7", label: "Maj7", intervals: [0, 4, 7, 11] },
  { id: "min7", label: "Min7", intervals: [0, 3, 7, 10] },
  { id: "sus2", label: "Sus2", intervals: [0, 2, 7, 12] },
  { id: "sus4", label: "Sus4", intervals: [0, 5, 7, 12] },
  { id: "add9", label: "Add9", intervals: [0, 4, 7, 14] },
];

/**
 * 1–2 Note Minimalist Ambient Voicings (Pure Root or Two-Note Dyads)
 */
export const AMBIENT_DYADS = [
  { id: "pure1", label: "Pure 1", intervals: [0], desc: "Single-note pure ambient drone" },
  { id: "fifth", label: "5th", intervals: [0, 7], desc: "Open hollow fifth dyad (2 notes)" },
  { id: "fourth", label: "4th", intervals: [0, 5], desc: "Suspended fourth dyad (2 notes)" },
  { id: "octave", label: "Oct", intervals: [0, 12], desc: "Pure octave dyad (2 notes)" },
  { id: "min3", label: "m3", intervals: [0, 3], desc: "Intimate minor third dyad (2 notes)" },
  { id: "maj3", label: "M3", intervals: [0, 4], desc: "Warm major third dyad (2 notes)" },
  { id: "min6", label: "m6", intervals: [0, 8], desc: "Cinematic minor sixth dyad (2 notes)" },
  { id: "maj7", label: "M7", intervals: [0, 11], desc: "Glass shimmer major seventh dyad (2 notes)" },
  { id: "open9", label: "9th", intervals: [0, 14], desc: "Wide open ninth dyad (2 notes)" },
];

/**
 * Curated 2-Note Ambient Progressions (Each step voices 1 or 2 notes max)
 */
export const AMBIENT_PROGRESSIONS = [
  {
    id: "eno-horizon",
    name: "Eno Horizon (I–IV–vi–V)",
    steps: [
      { id: "s1", label: "I (D+A)", rootOffset: 2, dyadId: "fifth", intervals: [0, 7] },
      { id: "s2", label: "IV (G+Eb)", rootOffset: 7, dyadId: "min6", intervals: [0, 8] },
      { id: "s3", label: "vi (B+F#)", rootOffset: 11, dyadId: "fifth", intervals: [0, 7] },
      { id: "s4", label: "V (A+D)", rootOffset: 9, dyadId: "fourth", intervals: [0, 5] },
    ],
  },
  {
    id: "sub-zero",
    name: "Sub-Zero Drift (i–VI–III–VII)",
    steps: [
      { id: "s1", label: "i (D+A)", rootOffset: 2, dyadId: "fifth", intervals: [0, 7] },
      { id: "s2", label: "VI (Bb+G)", rootOffset: 10, dyadId: "maj3", intervals: [0, 9] },
      { id: "s3", label: "III (F+C)", rootOffset: 5, dyadId: "fifth", intervals: [0, 7] },
      { id: "s4", label: "VII (C+F)", rootOffset: 0, dyadId: "fourth", intervals: [0, 5] },
    ],
  },
  {
    id: "cathedral",
    name: "Cathedral Glass (i–iv–v–i)",
    steps: [
      { id: "s1", label: "i (C Oct)", rootOffset: 0, dyadId: "octave", intervals: [0, 12] },
      { id: "s2", label: "iv (F+C)", rootOffset: 5, dyadId: "fifth", intervals: [0, 7] },
      { id: "s3", label: "v (G+Eb)", rootOffset: 7, dyadId: "min6", intervals: [0, 8] },
      { id: "s4", label: "i9 (C+D)", rootOffset: 0, dyadId: "open9", intervals: [0, 14] },
    ],
  },
  {
    id: "monolith",
    name: "Monolith Drone (I–bVII–IV–I)",
    steps: [
      { id: "s1", label: "I (D Pure)", rootOffset: 2, dyadId: "pure1", intervals: [0] },
      { id: "s2", label: "bVII (C+G)", rootOffset: 0, dyadId: "fifth", intervals: [0, 7] },
      { id: "s3", label: "IV (G+C)", rootOffset: 7, dyadId: "fourth", intervals: [0, 5] },
      { id: "s4", label: "I (D Oct)", rootOffset: 2, dyadId: "octave", intervals: [0, 12] },
    ],
  },
  {
    id: "beyond-dunes",
    name: "Beyond The Dunes (Egyptian Hijaz)",
    steps: [
      { id: "s1", label: "I (D+F#)", rootOffset: 2, dyadId: "maj3", intervals: [0, 4] },
      { id: "s2", label: "bII (Eb+Bb)", rootOffset: 3, dyadId: "fifth", intervals: [0, 7] },
      { id: "s3", label: "iv (G+D)", rootOffset: 7, dyadId: "fifth", intervals: [0, 7] },
      { id: "s4", label: "V7 (A+C#)", rootOffset: 9, dyadId: "maj3", intervals: [0, 4] },
    ],
  },
];

const DIM_CHEAT_INTERVALS = [0, 3, 6, 9, 12];

const NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const BLACK_SEMITONES = new Set([1, 3, 6, 8, 10]);

export const BLANK_TAPE_PRESET = {
  id: "blank-tape",
  name: "Blank Tape (Neutral / All FX Off)",
  code: "INIT",
  loopLengthSec: 16,
  tapeSpeed: 1.0,
  reverbMix: 0,
  reverbMode: "hall",
  delayMix: 0,
  delayMode: "warm",
  tapeSat: 0,
  tapeSatMode: "valve",
  tapeAge: 0,
  flutterDepth: 0,
  haloMode: "off",
  spatialMode: "off",
  sosDecay: false,
  asyncReels: false,
  evolveHarmony: false,
  masterVol: 0.85,
  masterHp: 20,
  masterLp: 18000,
  masterSweep: 0,
  tracks: [
    {
      id: 1,
      waveform: "supersaw",
      swellProfileId: "drone",
      attackSec: 5.0,
      swellEnabled: true,
      volume: 0.8,
      fxSend: 0,
      hp: 20,
      lp: 16000,
      pan: 0,
      reverse: false,
      recArmed: true,
      droneNotes: [],
      recordedSegments: [],
    },
    {
      id: 2,
      waveform: "triangle",
      swellProfileId: "rising",
      attackSec: 7.5,
      swellEnabled: true,
      volume: 0.8,
      fxSend: 0,
      hp: 20,
      lp: 16000,
      pan: 0,
      reverse: false,
      recArmed: false,
      droneNotes: [],
      recordedSegments: [],
    },
    {
      id: 3,
      waveform: "noise",
      swellProfileId: "texture",
      attackSec: 2.0,
      swellEnabled: true,
      volume: 0.6,
      fxSend: 0,
      hp: 20,
      lp: 16000,
      pan: 0,
      reverse: false,
      recArmed: false,
      droneNotes: [],
      recordedSegments: [],
    },
    {
      id: 4,
      waveform: "square",
      swellProfileId: "melodic",
      attackSec: 1.1,
      swellEnabled: true,
      volume: 0.75,
      fxSend: 0,
      hp: 20,
      lp: 16000,
      pan: 0,
      reverse: false,
      recArmed: false,
      droneNotes: [],
      recordedSegments: [],
    },
  ],
};

export const VORTEX_PRESETS = [
  {
    id: "vortex-1",
    name: "Astral Drift",
    code: "V1",
    loopLengthSec: 16,
    tapeSpeed: 1.0,
    reverbMix: 0.68,
    tracks: [
      {
        id: 1,
        waveform: "supersaw",
        swellProfileId: "drone",
        attackSec: 5.0,
        swellEnabled: true,
        volume: 0.82,
        hp: 55,
        lp: 4200,
        pan: -0.25,
        reverse: false,
        droneNotes: [50, 57, 62, 65], // Dm7
      },
      {
        id: 2,
        waveform: "triangle",
        swellProfileId: "rising",
        attackSec: 7.5,
        swellEnabled: true,
        volume: 0.76,
        hp: 90,
        lp: 3600,
        pan: 0.28,
        reverse: false,
        droneNotes: [58, 62, 65, 69], // Bbmaj7
      },
      {
        id: 3,
        waveform: "noise",
        swellProfileId: "texture",
        attackSec: 2.0,
        swellEnabled: true,
        volume: 0.52,
        hp: 35,
        lp: 3200,
        pan: -0.15,
        reverse: false,
        droneNotes: [62],
      },
      {
        id: 4,
        waveform: "square",
        swellProfileId: "melodic",
        attackSec: 1.1,
        swellEnabled: true,
        volume: 0.64,
        hp: 160,
        lp: 3900,
        pan: 0.2,
        reverse: false,
        droneNotes: [69, 74, 76], // A4 D5 E5 motif
      },
    ],
  },
  {
    id: "vortex-2",
    name: "Sub-Zero Tape",
    code: "V2",
    loopLengthSec: 24,
    tapeSpeed: 0.85,
    reverbMix: 0.78,
    tracks: [
      {
        id: 1,
        waveform: "supersaw",
        swellProfileId: "drone",
        attackSec: 6.5,
        swellEnabled: true,
        volume: 0.84,
        hp: 45,
        lp: 3200,
        pan: -0.3,
        reverse: false,
        droneNotes: [48, 55, 58, 63], // Cm7
      },
      {
        id: 2,
        waveform: "sawtooth",
        swellProfileId: "rising",
        attackSec: 9.0,
        swellEnabled: true,
        volume: 0.74,
        hp: 80,
        lp: 2900,
        pan: 0.32,
        reverse: true,
        droneNotes: [56, 60, 63, 67], // Abmaj7
      },
      {
        id: 3,
        waveform: "whiterain",
        swellProfileId: "texture",
        attackSec: 2.4,
        swellEnabled: true,
        volume: 0.5,
        hp: 40,
        lp: 2800,
        pan: 0.1,
        reverse: false,
        droneNotes: [60],
      },
      {
        id: 4,
        waveform: "sine",
        swellProfileId: "melodic",
        attackSec: 1.4,
        swellEnabled: true,
        volume: 0.68,
        hp: 120,
        lp: 4800,
        pan: -0.2,
        reverse: false,
        droneNotes: [67, 70, 74],
      },
    ],
  },
  {
    id: "vortex-3",
    name: "Studio Stems WAV",
    code: "V3",
    loopLengthSec: 12,
    tapeSpeed: 1.0,
    reverbMix: 0.64,
    useBuiltInStems: true,
    tracks: [
      {
        id: 1,
        waveform: "jv1080",
        builtInUrl: jv1080Wav,
        builtInName: "JV1080 Pad (D Min).wav",
        swellProfileId: "drone",
        attackSec: 4.5,
        swellEnabled: true,
        volume: 0.85,
        hp: 50,
        lp: 6200,
        pan: -0.2,
        reverse: false,
        droneNotes: [50, 57, 62],
      },
      {
        id: 2,
        waveform: "supersaw",
        swellProfileId: "rising",
        attackSec: 6.5,
        swellEnabled: true,
        volume: 0.72,
        hp: 80,
        lp: 4100,
        pan: 0.25,
        reverse: false,
        droneNotes: [53, 57, 60, 64], // Fmaj7
      },
      {
        id: 3,
        waveform: "dcjvbrk",
        builtInUrl: dcjvBrkWav,
        builtInName: "DCJVBrk 175.wav",
        swellProfileId: "texture",
        attackSec: 1.8,
        swellEnabled: false,
        volume: 0.82,
        fxSend: 0,
        hp: 20,
        lp: 16000,
        pan: 0,
        reverse: false,
        droneNotes: [62],
      },
      {
        id: 4,
        waveform: "droid",
        builtInUrl: droidWav,
        builtInName: "Droid Telemetry.wav",
        swellProfileId: "melodic",
        attackSec: 0.9,
        swellEnabled: true,
        volume: 0.52,
        hp: 240,
        lp: 5200,
        pan: 0.3,
        reverse: false,
        droneNotes: [69, 72],
      },
    ],
  },
  {
    id: "vortex-4",
    name: "Perry Frank Horizon (Async Guitar Swells)",
    code: "V4",
    loopLengthSec: 30,
    tapeSpeed: 0.95,
    reverbMix: 0.76,
    reverbMode: "mirage",
    delayMix: 0.46,
    delayMode: "multi",
    haloMode: "abyss",
    asyncReels: true,
    evolveHarmony: true,
    tracks: [
      {
        id: 1,
        waveform: "ambguitar",
        swellProfileId: "mega",
        attackSec: 11.5,
        swellEnabled: true,
        taperMode: "lehle",
        autoSweepMode: "slow",
        autoSweepSec: 20,
        volume: 0.84,
        hp: 55,
        lp: 3800,
        pan: -0.24,
        reverse: false,
        droneNotes: [50, 57, 64], // D5 add9
        evolveChords: [
          [50, 57, 64], // Dm(add9)
          [46, 53, 62], // Bbmaj7
          [53, 60, 67], // Fmaj9
          [45, 52, 57], // Asus4
        ],
      },
      {
        id: 2,
        waveform: "ebow",
        swellProfileId: "rising",
        attackSec: 8.5,
        swellEnabled: true,
        taperMode: "lehle",
        autoSweepMode: "xfade",
        autoSweepSec: 20,
        volume: 0.72,
        hp: 110,
        lp: 3400,
        pan: 0.28,
        reverse: false,
        droneNotes: [62, 69],
        evolveChords: [
          [62, 69], // D4 + A4
          [65, 72], // F4 + C5
          [60, 67], // C4 + G4
          [64, 69], // E4 + A4
        ],
      },
      {
        id: 3,
        waveform: "whiterain",
        swellProfileId: "texture",
        attackSec: 2.5,
        swellEnabled: true,
        autoSweepMode: "slow",
        autoSweepSec: 28,
        volume: 0.46,
        hp: 45,
        lp: 2600,
        pan: -0.12,
        reverse: false,
        droneNotes: [62],
      },
      {
        id: 4,
        waveform: "glassbell",
        swellProfileId: "melodic",
        attackSec: 1.6,
        swellEnabled: true,
        autoSweepMode: "deep",
        autoSweepSec: 14,
        volume: 0.62,
        hp: 180,
        lp: 4600,
        pan: 0.22,
        reverse: true,
        droneNotes: [74, 81],
        evolveChords: [
          [74, 81],
          [72, 79],
          [69, 76],
          [76, 81],
        ],
      },
    ],
  },
  {
    id: "vortex-5",
    name: "Eno Airports (45s Asynchronous Tape Loops)",
    code: "V5",
    loopLengthSec: 45,
    tapeSpeed: 0.85,
    reverbMix: 0.82,
    reverbMode: "mirage",
    delayMix: 0.42,
    delayMode: "drift",
    haloMode: "oct",
    asyncReels: true,
    evolveHarmony: true,
    tracks: [
      {
        id: 1,
        waveform: "glassbell",
        swellProfileId: "mega",
        attackSec: 14.0,
        swellEnabled: true,
        taperMode: "lehle",
        autoSweepMode: "slow",
        autoSweepSec: 28,
        volume: 0.8,
        hp: 65,
        lp: 4200,
        pan: -0.28,
        reverse: false,
        droneNotes: [53, 64], // F3 + E4
        evolveChords: [
          [53, 64], // Fmaj7 dyad
          [56, 63], // Ab5 dyad
          [49, 60], // Dbmaj7 dyad
          [51, 62], // Eb6 dyad
        ],
      },
      {
        id: 2,
        waveform: "supersaw",
        swellProfileId: "mega",
        attackSec: 16.0,
        swellEnabled: true,
        taperMode: "whisper",
        autoSweepMode: "xfade",
        autoSweepSec: 28,
        volume: 0.74,
        hp: 45,
        lp: 2900,
        pan: 0.3,
        reverse: false,
        droneNotes: [41, 48, 57],
        evolveChords: [
          [41, 48, 57], // F2 C3 A3
          [44, 51, 60], // Ab2 Eb3 C4
          [37, 44, 53], // Db2 Ab2 F3
          [39, 46, 55], // Eb2 Bb2 G3
        ],
      },
      {
        id: 3,
        waveform: "ebow",
        swellProfileId: "rising",
        attackSec: 10.0,
        swellEnabled: true,
        autoSweepMode: "slow",
        autoSweepSec: 20,
        volume: 0.66,
        hp: 120,
        lp: 3500,
        pan: -0.18,
        reverse: false,
        droneNotes: [65, 72],
        evolveChords: [
          [65, 72],
          [68, 75],
          [63, 70],
          [60, 67],
        ],
      },
      {
        id: 4,
        waveform: "triangle",
        swellProfileId: "drone",
        attackSec: 6.5,
        swellEnabled: true,
        autoSweepMode: "xfade",
        autoSweepSec: 14,
        volume: 0.6,
        hp: 160,
        lp: 3800,
        pan: 0.25,
        reverse: true,
        droneNotes: [72, 77],
        evolveChords: [
          [72, 77],
          [68, 75],
          [70, 77],
          [65, 72],
        ],
      },
    ],
  },
  {
    id: "vortex-6",
    name: "Deep Ocean Sleep (60s Ultra-Slow Horizon)",
    code: "V6",
    loopLengthSec: 60,
    tapeSpeed: 0.65,
    reverbMix: 0.78,
    reverbMode: "hall",
    delayMix: 0.34,
    delayMode: "drift",
    tapeSatMode: "vintage",
    haloMode: "oct",
    asyncReels: true,
    evolveHarmony: true,
    tracks: [
      {
        id: 1,
        waveform: "sine",
        swellProfileId: "mega",
        attackSec: 18.0,
        swellEnabled: true,
        taperMode: "whisper",
        autoSweepMode: "slow",
        autoSweepSec: 28,
        volume: 0.7,
        hp: 65,
        lp: 1800,
        pan: -0.15,
        reverse: false,
        droneNotes: [55, 62],
        evolveChords: [
          [55, 62], // G3 + D4 (Warm 127Hz–191Hz Cello Register at 0.65x Speed)
          [53, 60], // F3 + C4
          [51, 58], // Eb3 + Bb3
          [50, 57], // D3 + A3
        ],
      },
      {
        id: 2,
        waveform: "ambguitar",
        swellProfileId: "mega",
        attackSec: 15.0,
        swellEnabled: true,
        taperMode: "whisper",
        autoSweepMode: "xfade",
        autoSweepSec: 28,
        volume: 0.76,
        hp: 65,
        lp: 2600,
        pan: 0.24,
        reverse: false,
        droneNotes: [55, 62, 67],
        evolveChords: [
          [55, 62, 67],
          [53, 60, 65],
          [51, 58, 63],
          [50, 57, 62],
        ],
      },
      {
        id: 3,
        waveform: "noise",
        swellProfileId: "texture",
        attackSec: 3.0,
        swellEnabled: true,
        autoSweepMode: "slow",
        autoSweepSec: 28,
        volume: 0.48,
        hp: 30,
        lp: 1600,
        pan: -0.1,
        reverse: false,
        droneNotes: [55],
      },
      {
        id: 4,
        waveform: "ebow",
        swellProfileId: "rising",
        attackSec: 11.0,
        swellEnabled: true,
        autoSweepMode: "deep",
        autoSweepSec: 28,
        volume: 0.64,
        hp: 110,
        lp: 2800,
        pan: 0.2,
        reverse: true,
        droneNotes: [63, 70],
        evolveChords: [
          [63, 70],
          [62, 69],
          [60, 67],
          [58, 65],
        ],
      },
    ],
  },
  {
    id: "vortex-7",
    name: "Forest Sanctuary (Nature MP3 + Guitar Swells)",
    code: "V7",
    loopLengthSec: 30,
    tapeSpeed: 0.9,
    reverbMix: 0.72,
    reverbMode: "hall",
    delayMix: 0.4,
    delayMode: "warm",
    haloMode: "fifth",
    asyncReels: true,
    evolveHarmony: true,
    useBuiltInStems: true,
    tracks: [
      {
        id: 1,
        waveform: "ambguitar",
        swellProfileId: "mega",
        attackSec: 10.5,
        swellEnabled: true,
        taperMode: "lehle",
        autoSweepMode: "slow",
        autoSweepSec: 20,
        volume: 0.82,
        hp: 60,
        lp: 3900,
        pan: -0.22,
        reverse: false,
        droneNotes: [52, 59, 66], // Em9
        evolveChords: [
          [52, 59, 66], // Em9
          [48, 55, 64], // Cmaj7
          [55, 62, 69], // Gmaj9
          [50, 57, 66], // Dadd9
        ],
      },
      {
        id: 2,
        waveform: "ebow",
        swellProfileId: "rising",
        attackSec: 8.5,
        swellEnabled: true,
        autoSweepMode: "xfade",
        autoSweepSec: 20,
        volume: 0.7,
        hp: 110,
        lp: 3500,
        pan: 0.25,
        reverse: false,
        droneNotes: [64, 71],
        evolveChords: [
          [64, 71],
          [67, 74],
          [62, 69],
          [66, 71],
        ],
      },
      {
        id: 3,
        waveform: "forest",
        builtInUrl: forestMp3,
        builtInName: "Primeval Forest.mp3",
        swellProfileId: "texture",
        attackSec: 2.0,
        swellEnabled: false,
        volume: 0.56,
        hp: 90,
        lp: 5800,
        pan: -0.15,
        reverse: false,
        droneNotes: [60],
      },
      {
        id: 4,
        waveform: "glassbell",
        swellProfileId: "melodic",
        attackSec: 1.4,
        swellEnabled: true,
        autoSweepMode: "slow",
        autoSweepSec: 14,
        volume: 0.62,
        hp: 180,
        lp: 4800,
        pan: 0.22,
        reverse: true,
        droneNotes: [71, 78],
        evolveChords: [
          [71, 78],
          [74, 79],
          [69, 76],
          [71, 76],
        ],
      },
    ],
  },
  {
    id: "vortex-8",
    name: "Ambient Harmonics (Warm Overtone Bloom)",
    code: "V8",
    loopLengthSec: 45,
    tapeSpeed: 0.95,
    reverbMix: 0.76,
    reverbMode: "mirage",
    delayMix: 0.36,
    delayMode: "multi",
    tapeSat: 0.14,
    tapeSatMode: "silk",
    haloMode: "pure",
    spatialMode: "orbit",
    asyncReels: true,
    evolveHarmony: true,
    masterHp: 110,
    masterLp: 4200,
    masterSweep: 0.26,
    masterEqLow: -4.0,
    masterEqMid: -3.5,
    masterEqHigh: -1.0,
    tracks: [
      {
        id: 1,
        waveform: "ambguitar",
        swellProfileId: "mega",
        attackSec: 12.0,
        swellEnabled: true,
        taperMode: "whisper",
        breathGapRatio: 0.3,
        autoSweepMode: "harm",
        autoSweepSec: 20,
        volume: 0.74,
        fxSend: 0.85,
        hp: 160,
        lp: 2400,
        pan: -0.24,
        reverse: false,
        droneNotes: [57, 64], // A3 + E4 (Open Airy Fifth)
        evolveChords: [
          [57, 64], // A3 + E4
          [55, 62], // G3 + D4
          [60, 67], // C4 + G4
          [52, 59], // E3 + B3
        ],
      },
      {
        id: 2,
        waveform: "ebow",
        swellProfileId: "rising",
        attackSec: 10.5,
        swellEnabled: true,
        taperMode: "whisper",
        breathGapRatio: 0.36,
        autoSweepMode: "harm",
        autoSweepSec: 28,
        volume: 0.64,
        fxSend: 0.85,
        hp: 190,
        lp: 2100,
        pan: 0.26,
        reverse: false,
        droneNotes: [62, 69], // D4 + A4
        evolveChords: [
          [62, 69],
          [60, 67],
          [65, 72],
          [57, 64],
        ],
      },
      {
        id: 3,
        waveform: "feltpiano",
        swellProfileId: "drone",
        attackSec: 8.5,
        swellEnabled: true,
        taperMode: "whisper",
        breathGapRatio: 0.42,
        autoSweepMode: "xfade",
        autoSweepSec: 20,
        volume: 0.58,
        fxSend: 0.88,
        hp: 210,
        lp: 1950,
        pan: -0.2,
        reverse: true,
        droneNotes: [64, 71], // E4 + B4
        evolveChords: [
          [64, 71],
          [62, 69],
          [67, 74],
          [59, 66],
        ],
      },
      {
        id: 4,
        waveform: "singingbowl",
        swellProfileId: "mega",
        attackSec: 14.0,
        swellEnabled: true,
        taperMode: "whisper",
        breathGapRatio: 0.35,
        autoSweepMode: "harm",
        autoSweepSec: 28,
        volume: 0.62,
        fxSend: 0.8,
        hp: 140,
        lp: 2000,
        pan: 0.18,
        reverse: false,
        droneNotes: [50, 62], // Clean D3 + D4 Octave (No muddy low-fifths)
        evolveChords: [
          [50, 62],
          [48, 60],
          [53, 65],
          [45, 57],
        ],
      },
    ],
  },
  {
    id: "vortex-9",
    name: "Yoga Sunrise (Pure Sine, Singing Bowl & Morning Birds)",
    code: "V9",
    loopLengthSec: 45,
    tapeSpeed: 0.9,
    reverbMix: 0.78,
    reverbMode: "mirage",
    delayMix: 0.34,
    delayMode: "drift",
    tapeSat: 0.12,
    tapeSatMode: "silk",
    haloMode: "pure",
    spatialMode: "orbit",
    asyncReels: true,
    evolveHarmony: true,
    useBuiltInStems: true,
    masterHp: 65,
    masterLp: 3800,
    masterSweep: 0.22,
    masterEqLow: -2.0,
    masterEqMid: -3.5,
    masterEqHigh: -1.5,
    tracks: [
      {
        id: 1,
        waveform: "sine",
        swellProfileId: "mega",
        attackSec: 11.5,
        swellEnabled: true,
        taperMode: "whisper",
        breathGapRatio: 0.4, // Inhales & exhales softly, then leaves an 18s peaceful silence gap
        autoSweepMode: "harm",
        autoSweepSec: 28,
        volume: 0.7,
        fxSend: 0.86,
        hp: 75,
        lp: 1550,
        pan: -0.18,
        reverse: false,
        droneNotes: [50, 57, 62], // Warm D3 + A3 + D4 Pure Sine Sunrise Open Fifth
        evolveChords: [
          [50, 57, 62], // D5 Sunrise
          [55, 62, 66], // Gmaj7 Warmth
          [47, 54, 62], // Bm7 Calm
          [45, 52, 57], // Asus4 Breath
        ],
      },
      {
        id: 2,
        waveform: "singingbowl",
        swellProfileId: "rising",
        attackSec: 10.0,
        swellEnabled: true,
        taperMode: "whisper",
        breathGapRatio: 0.46, // Spacious 46% meditative breathing gap between singing bowl swells
        autoSweepMode: "harm",
        autoSweepSec: 28,
        volume: 0.62,
        fxSend: 0.88,
        hp: 165,
        lp: 1750,
        pan: 0.24,
        reverse: false,
        droneNotes: [57, 66], // A3 + F#4 Tibetan Singing Bowl Sixth
        evolveChords: [
          [57, 66], // A3 + F#4
          [59, 67], // B3 + G4
          [55, 64], // G3 + E4
          [57, 64], // A3 + E4
        ],
      },
      {
        id: 3,
        waveform: "birds",
        builtInUrl: birdsWav,
        builtInName: "Morning Birds Ambience.wav",
        swellProfileId: "texture",
        attackSec: 2.5,
        swellEnabled: false,
        volume: 0.48,
        fxSend: 0.3,
        hp: 200,
        lp: 5200,
        pan: -0.12,
        reverse: false,
        droneNotes: [60],
      },
      {
        id: 4,
        waveform: "feltpiano",
        swellProfileId: "mega",
        attackSec: 9.5,
        swellEnabled: true,
        taperMode: "whisper",
        breathGapRatio: 0.5, // Sounds for half the cycle, then rests in morning birdsong
        autoSweepMode: "xfade",
        autoSweepSec: 20,
        volume: 0.56,
        fxSend: 0.86,
        hp: 175,
        lp: 1700,
        pan: 0.22,
        reverse: true,
        droneNotes: [62, 69], // D4 + A4 Warm Felt-Piano Fifth
        evolveChords: [
          [62, 69], // D4 + A4
          [64, 71], // E4 + B4
          [59, 66], // B3 + F#4
          [61, 69], // C#4 + A4
        ],
      },
    ],
  },
  {
    id: "vortex-10",
    name: "Beyond The Dunes (Egyptian Pyramid Drone, Desert Wind, Village Reed & Oasis Mirage)",
    shortLabel: "DUNES",
    code: "V10",
    loopLengthSec: 60,
    tapeSpeed: 0.85,
    reverbMix: 0.82,
    reverbMode: "mirage",
    delayMix: 0.44,
    delayMode: "multi",
    tapeSat: 0.28,
    tapeSatMode: "oxide",
    tapeAge: 0.26,
    flutterDepth: 0.22,
    haloMode: "fifth",
    spatialMode: "orbit",
    asyncReels: true,
    evolveHarmony: true,
    masterHp: 45,
    masterLp: 4400,
    masterSweep: 0.34,
    masterEqLow: 1.5,
    masterEqMid: -1.5,
    masterEqHigh: -1.0,
    tracks: [
      {
        id: 1,
        waveform: "harmonium",
        swellProfileId: "mega",
        attackSec: 14.0,
        swellEnabled: true,
        taperMode: "lehle",
        autoSweepMode: "harm",
        autoSweepSec: 28,
        volume: 0.8,
        fxSend: 0.88,
        hp: 55,
        lp: 2600,
        pan: -0.22,
        reverse: false,
        droneNotes: [50, 57, 66], // D3 + A3 + F#4 (Egyptian Hijaz / Pyramid Chamber Root)
        evolveChords: [
          [50, 57, 66], // 1. Pyramid Shadow: D Hijaz Root (D3 + A3 + F#4)
          [51, 58, 66], // 2. Sun-Scorched Dunes: Eb Flat-II Survival Tension (Eb3 + Bb3 + F#4)
          [55, 62, 67], // 3. Distant Village Smoke: Gm Modal Lift (G3 + D4 + G4)
          [50, 57, 62, 66], // 4. Oasis Sanctuary: D Phrygian Dominant Resolve (D3 + A3 + D4 + F#4)
        ],
      },
      {
        id: 2,
        waveform: "ebow",
        swellProfileId: "rising",
        attackSec: 9.5,
        swellEnabled: true,
        taperMode: "lehle",
        breathGapRatio: 0.28,
        autoSweepMode: "xfade",
        autoSweepSec: 20,
        volume: 0.68,
        fxSend: 0.9,
        hp: 150,
        lp: 3100,
        pan: 0.26,
        reverse: false,
        droneNotes: [62, 66, 69], // D4 + F#4 + A4 (Mystic Village Duduk / Bowed String)
        evolveChords: [
          [62, 66, 69], // 1. D4 + F#4 + A4 (Hijaz Triad)
          [63, 66, 70], // 2. Eb4 + F#4 + Bb4 (Augmented Desert Mirage)
          [62, 67, 70], // 3. D4 + G4 + Bb4 (Nomad Village Lament)
          [61, 66, 69], // 4. C#4 + F#4 + A4 (Double Harmonic Leading-Tone Cadence)
        ],
      },
      {
        id: 3,
        waveform: "storm",
        swellProfileId: "texture",
        attackSec: 2.8,
        swellEnabled: true,
        autoSweepMode: "deep",
        autoSweepSec: 28,
        volume: 0.54,
        fxSend: 0.72,
        hp: 55,
        lp: 2400,
        pan: -0.14,
        reverse: false,
        droneNotes: [58], // Desert Simoom Wind & Distant Sandstorm Horizon Rumble
      },
      {
        id: 4,
        waveform: "singingbowl",
        swellProfileId: "mega",
        attackSec: 11.5,
        swellEnabled: true,
        taperMode: "whisper",
        breathGapRatio: 0.38,
        autoSweepMode: "harm",
        autoSweepSec: 14,
        volume: 0.64,
        fxSend: 0.92,
        hp: 180,
        lp: 3400,
        pan: 0.24,
        reverse: true,
        droneNotes: [69, 74], // Reversed Bronze Temple Bowl / Shimmering Oasis Water Mirage
        evolveChords: [
          [69, 74], // 1. A4 + D5 (Oasis Water Shimmer)
          [70, 75], // 2. Bb4 + Eb5 (Mirage Horizon)
          [66, 74], // 3. F#4 + D5 (Luminous Egyptian Sixth)
          [69, 73], // 4. A4 + C#5 (Sacred Pyramid Resonance)
        ],
      },
    ],
  },
  // =========================================================================
  // INTELLIGENT BUKEM D&B CATEGORY (B1–B4): 60s Tape + 175 BPM Break Timekeeper + Lush Super Saw
  // =========================================================================
  {
    id: "bukem-1",
    category: "bukem",
    name: "Bukem Horizon 60s (JV-1080 + Lush Super Saw + 175 Break)",
    shortLabel: "HORIZON 60s",
    code: "B1",
    loopLengthSec: 60,
    tapeSpeed: 1.0,
    reverbMix: 0.68,
    reverbMode: "hall",
    delayMix: 0.36,
    delayMode: "warm",
    haloMode: "oct",
    spatialMode: "orbit",
    evolveHarmony: true,
    useBuiltInStems: true,
    tracks: [
      {
        id: 1,
        waveform: "jv1080",
        builtInUrl: jv1080Wav,
        builtInName: "JV1080 Pad (D Min).wav",
        swellProfileId: "drone",
        attackSec: 4.5,
        swellEnabled: true,
        volume: 0.85,
        fxSend: 0.85,
        hp: 50,
        lp: 6200,
        pan: -0.22,
        reverse: false,
        droneNotes: [50, 57, 62],
      },
      {
        id: 2,
        waveform: "supersaw",
        swellProfileId: "rising",
        attackSec: 6.5,
        phraseSec: 15,
        swellEnabled: true,
        autoSweepMode: "slow",
        autoSweepSec: 20,
        volume: 0.76,
        fxSend: 0.88,
        hp: 75,
        lp: 4200,
        pan: 0.25,
        reverse: false,
        droneNotes: [53, 57, 60, 64], // Fmaj7
        evolveChords: [
          [53, 57, 60, 64], // Fmaj7
          [50, 57, 62, 65], // Dm7
          [46, 53, 58, 62], // Bbmaj7
          [55, 58, 62, 65], // Gm7
        ],
      },
      {
        id: 3,
        waveform: "dcjvbrk",
        builtInUrl: dcjvBrkWav,
        builtInName: "DCJVBrk 175.wav",
        swellProfileId: "texture",
        attackSec: 1.8,
        swellEnabled: false,
        volume: 0.84,
        fxSend: 0,
        hp: 20,
        lp: 16000,
        pan: 0,
        reverse: false,
        droneNotes: [62],
      },
      {
        id: 4,
        waveform: "supersaw",
        swellProfileId: "drone",
        attackSec: 5.5,
        phraseSec: 15,
        swellEnabled: true,
        autoSweepMode: "xfade",
        autoSweepSec: 20,
        volume: 0.62,
        fxSend: 0.9,
        hp: 160,
        lp: 4800,
        pan: 0.28,
        reverse: false,
        droneNotes: [62, 65, 69, 72], // Dm7 Upper Shimmer
        evolveChords: [
          [62, 65, 69, 72], // Dm7 high voicing
          [60, 64, 67, 72], // Am7/C high voicing
          [58, 62, 65, 69], // Bbmaj7 high voicing
          [57, 60, 64, 69], // Am7 high voicing
        ],
      },
    ],
  },
  {
    id: "bukem-2",
    category: "bukem",
    name: "Atlantis Super Saw 60s (Dual Super Saw + GLR 808 Sub + Shuffle Break)",
    shortLabel: "SUPER SAW",
    code: "B2",
    loopLengthSec: 60,
    tapeSpeed: 1.0,
    reverbMix: 0.72,
    reverbMode: "mirage",
    delayMix: 0.38,
    delayMode: "multi",
    haloMode: "oct",
    spatialMode: "orbit",
    evolveHarmony: true,
    useBuiltInStems: true,
    tracks: [
      {
        id: 1,
        waveform: "supersaw",
        swellProfileId: "mega",
        attackSec: 7.5,
        phraseSec: 15,
        swellEnabled: true,
        autoSweepMode: "xfade",
        autoSweepSec: 20,
        volume: 0.8,
        fxSend: 0.88,
        hp: 65,
        lp: 3900,
        pan: -0.26,
        reverse: false,
        droneNotes: [50, 57, 62, 65], // Dm7
        evolveChords: [
          [50, 57, 62, 65], // Dm7
          [53, 57, 60, 64], // Fmaj7
          [46, 53, 58, 62], // Bbmaj7
          [48, 55, 58, 64], // C9sus4
        ],
      },
      {
        id: 2,
        waveform: "supersaw",
        swellProfileId: "rising",
        attackSec: 6.0,
        phraseSec: 15,
        swellEnabled: true,
        autoSweepMode: "slow",
        autoSweepSec: 14,
        volume: 0.7,
        fxSend: 0.9,
        hp: 140,
        lp: 4600,
        pan: 0.28,
        reverse: false,
        droneNotes: [62, 65, 69, 76], // Dm9 Celestial Top
        evolveChords: [
          [62, 65, 69, 76], // Dm9
          [64, 67, 72, 76], // Cmaj7/F
          [62, 65, 70, 74], // Bb6/9
          [60, 64, 67, 74], // Cadd9
        ],
      },
      {
        id: 3,
        waveform: "october168",
        builtInUrl: octoberBrkWav,
        builtInName: "October Break 168.wav",
        swellProfileId: "texture",
        attackSec: 1.8,
        swellEnabled: false,
        sliceGridMode: "16",
        stutterMode: "shuf",
        stutterDensity: 0.35,
        volume: 0.84,
        fxSend: 0,
        hp: 20,
        lp: 16000,
        pan: 0,
        reverse: false,
        droneNotes: [62],
      },
      {
        id: 4,
        waveform: "glrsub",
        builtInUrl: glrSubWav,
        builtInName: "Good Looking S1000 Sub (C).wav",
        swellProfileId: "drone",
        attackSec: 2.2,
        phraseSec: 15,
        swellEnabled: true,
        volume: 0.74,
        fxSend: 0.1,
        hp: 28,
        lp: 380,
        pan: 0,
        reverse: false,
        droneNotes: [50], // D3 Sub Root
        evolveChords: [
          [50], // D
          [53], // F
          [46], // Bb
          [48], // C
        ],
      },
    ],
  },
  {
    id: "bukem-3",
    category: "bukem",
    name: "Logical Progression 60s (JV-1080 + Super Saw + Rhodes + S1000 Break)",
    shortLabel: "GLR RHODES",
    code: "B3",
    loopLengthSec: 60,
    tapeSpeed: 1.0,
    reverbMix: 0.68,
    reverbMode: "hall",
    delayMix: 0.4,
    delayMode: "warm",
    haloMode: "fifth",
    spatialMode: "orbit",
    evolveHarmony: true,
    useBuiltInStems: true,
    tracks: [
      {
        id: 1,
        waveform: "jv1080",
        builtInUrl: jv1080Wav,
        builtInName: "JV1080 Pad (D Min).wav",
        swellProfileId: "drone",
        attackSec: 4.5,
        swellEnabled: true,
        volume: 0.82,
        fxSend: 0.85,
        hp: 55,
        lp: 5800,
        pan: -0.22,
        reverse: false,
        droneNotes: [50, 57, 62],
      },
      {
        id: 2,
        waveform: "supersaw",
        swellProfileId: "rising",
        attackSec: 6.5,
        phraseSec: 15,
        swellEnabled: true,
        autoSweepMode: "slow",
        autoSweepSec: 20,
        volume: 0.74,
        fxSend: 0.88,
        hp: 85,
        lp: 4000,
        pan: 0.25,
        reverse: false,
        droneNotes: [53, 57, 60, 64], // Fmaj7
        evolveChords: [
          [53, 57, 60, 64], // Fmaj7
          [50, 57, 62, 65], // Dm7
          [55, 58, 62, 65], // Gm7
          [52, 57, 60, 64], // Am7
        ],
      },
      {
        id: 3,
        waveform: "egypt172",
        builtInUrl: egyptBrkWav,
        builtInName: "Egypt Break 172.wav",
        swellProfileId: "texture",
        attackSec: 1.8,
        swellEnabled: false,
        samplerDacMode: "s1000",
        sliceGridMode: "16",
        stutterMode: "turn",
        stutterDensity: 0.35,
        volume: 0.84,
        fxSend: 0.08,
        hp: 20,
        lp: 16000,
        pan: 0,
        reverse: false,
        droneNotes: [62],
      },
      {
        id: 4,
        waveform: "feltpiano",
        swellProfileId: "melodic",
        attackSec: 1.8,
        phraseSec: 15,
        swellEnabled: true,
        autoSweepMode: "xfade",
        autoSweepSec: 14,
        volume: 0.68,
        fxSend: 0.85,
        hp: 140,
        lp: 4400,
        pan: 0.18,
        reverse: false,
        droneNotes: [65, 69, 72, 76], // Fmaj7 Rhodes Voicing
        evolveChords: [
          [65, 69, 72, 76], // Fmaj7
          [62, 65, 69, 74], // Dm7
          [62, 67, 70, 74], // Gm7
          [64, 69, 72, 76], // Am7
        ],
      },
    ],
  },
  {
    id: "bukem-4",
    category: "bukem",
    name: "Cosmic Amen Vortex 60s (Super Saw + E-Bow + Warm Reese + Amen Slicer)",
    shortLabel: "AMEN VORTEX",
    code: "B4",
    loopLengthSec: 60,
    tapeSpeed: 1.0,
    reverbMix: 0.7,
    reverbMode: "mirage",
    delayMix: 0.36,
    delayMode: "drift",
    haloMode: "oct",
    spatialMode: "orbit",
    evolveHarmony: true,
    useBuiltInStems: true,
    tracks: [
      {
        id: 1,
        waveform: "supersaw",
        swellProfileId: "mega",
        attackSec: 7.0,
        phraseSec: 15,
        swellEnabled: true,
        autoSweepMode: "slow",
        autoSweepSec: 20,
        volume: 0.8,
        fxSend: 0.88,
        hp: 70,
        lp: 4100,
        pan: -0.25,
        reverse: false,
        droneNotes: [50, 57, 62, 65], // Dm7
        evolveChords: [
          [50, 57, 62, 65], // Dm7
          [46, 53, 58, 62], // Bbmaj7
          [53, 57, 60, 64], // Fmaj7
          [45, 52, 57, 60], // Am7
        ],
      },
      {
        id: 2,
        waveform: "ebow",
        swellProfileId: "rising",
        attackSec: 6.5,
        phraseSec: 15,
        swellEnabled: true,
        autoSweepMode: "xfade",
        autoSweepSec: 20,
        volume: 0.68,
        fxSend: 0.9,
        hp: 150,
        lp: 4200,
        pan: 0.26,
        reverse: false,
        droneNotes: [62, 69, 74],
        evolveChords: [
          [62, 69, 74],
          [65, 70, 74],
          [60, 69, 72],
          [64, 69, 76],
        ],
      },
      {
        id: 3,
        waveform: "wellknownbrk",
        builtInUrl: wellKnownBrkWav,
        builtInName: "Well Known Break.wav",
        swellProfileId: "texture",
        attackSec: 1.8,
        swellEnabled: false,
        samplerDacMode: "s1000",
        sliceGridMode: "16",
        stutterMode: "amen",
        stutterDensity: 0.45,
        volume: 0.84,
        fxSend: 0,
        hp: 20,
        lp: 16000,
        pan: 0,
        reverse: false,
        droneNotes: [62],
      },
      {
        id: 4,
        waveform: "bukemreese",
        builtInUrl: bukemReeseWav,
        builtInName: "Bukem Warm Reese Sub (C).wav",
        swellProfileId: "drone",
        attackSec: 3.0,
        phraseSec: 15,
        swellEnabled: true,
        volume: 0.72,
        fxSend: 0.1,
        hp: 30,
        lp: 340,
        pan: 0,
        reverse: false,
        droneNotes: [50], // D3 Reese Sub
        evolveChords: [
          [50], // D
          [46], // Bb
          [53], // F
          [45], // A
        ],
      },
    ],
  },
  {
    id: "bukem-5",
    category: "bukem",
    name: "Dm9 ↔ Cm9 Dual Resolve 60s (2x Dm9–Cm9 + Bbmaj9 & Fmaj9 Resolves)",
    shortLabel: "Dm9/Cm9",
    code: "B5",
    loopLengthSec: 60,
    tapeSpeed: 1.0,
    reverbMix: 0.72,
    reverbMode: "mirage",
    delayMix: 0.38,
    delayMode: "warm",
    haloMode: "oct",
    spatialMode: "orbit",
    evolveHarmony: true,
    useBuiltInStems: true,
    tracks: [
      {
        id: 1,
        waveform: "supersaw",
        swellProfileId: "mega",
        attackSec: 4.5,
        phraseSec: 10,
        swellEnabled: true,
        autoSweepMode: "xfade",
        autoSweepSec: 20,
        volume: 0.82,
        fxSend: 0.88,
        hp: 65,
        lp: 4100,
        pan: -0.25,
        reverse: false,
        droneNotes: [50, 57, 60, 64, 65], // Dm9 (D3 A3 C4 E4 F4)
        evolveChords: [
          [50, 57, 60, 64, 65], // 1. Dm9 (0s–10s)
          [48, 55, 58, 62, 63], // 2. Cm9 (10s–20s)
          [50, 57, 60, 64, 65], // 3. Dm9 Repeat (20s–30s)
          [48, 55, 58, 62, 63], // 4. Cm9 Repeat (30s–40s)
          [46, 53, 57, 60, 62], // 5. Resolve 1: Bbmaj9 Horizon Lift (40s–50s)
          [53, 57, 60, 64, 67], // 6. Resolve 2: Fmaj9 Soulful Turnaround -> Dm9 (50s–60s)
        ],
      },
      {
        id: 2,
        waveform: "supersaw",
        swellProfileId: "rising",
        attackSec: 4.2,
        phraseSec: 10,
        swellEnabled: true,
        autoSweepMode: "slow",
        autoSweepSec: 14,
        volume: 0.7,
        fxSend: 0.9,
        hp: 145,
        lp: 4600,
        pan: 0.27,
        reverse: false,
        droneNotes: [62, 65, 69, 72, 76], // Dm9 Upper Shimmer
        evolveChords: [
          [62, 65, 69, 72, 76], // 1. Dm9 Upper (D4 F4 A4 C5 E5)
          [60, 63, 67, 70, 74], // 2. Cm9 Upper (C4 Eb4 G4 Bb4 D5)
          [62, 65, 69, 72, 76], // 3. Dm9 Upper Repeat
          [60, 63, 67, 70, 74], // 4. Cm9 Upper Repeat
          [58, 62, 65, 69, 72], // 5. Resolve 1: Bbmaj9 Upper (Bb3 D4 F4 A4 C5)
          [60, 64, 67, 71, 74], // 6. Resolve 2: Fmaj9(#11)/Am11 Turnaround
        ],
      },
      {
        id: 3,
        waveform: "dcjvbrk",
        builtInUrl: dcjvBrkWav,
        builtInName: "DCJVBrk 175.wav",
        swellProfileId: "texture",
        attackSec: 1.8,
        swellEnabled: false,
        samplerDacMode: "s1000",
        sliceGridMode: "16",
        stutterMode: "shuf",
        stutterDensity: 0.35,
        volume: 0.84,
        fxSend: 0,
        hp: 20,
        lp: 16000,
        pan: 0,
        reverse: false,
        droneNotes: [62],
      },
      {
        id: 4,
        waveform: "glrsub",
        builtInUrl: glrSubWav,
        builtInName: "Good Looking S1000 Sub (C).wav",
        swellProfileId: "drone",
        attackSec: 1.8,
        phraseSec: 10,
        swellEnabled: true,
        volume: 0.74,
        fxSend: 0.08,
        hp: 28,
        lp: 380,
        pan: 0,
        reverse: false,
        droneNotes: [50], // D3 Sub Root
        evolveChords: [
          [50], // 1. D (Dm9)
          [48], // 2. C (Cm9)
          [50], // 3. D (Dm9)
          [48], // 4. C (Cm9)
          [46], // 5. Bb (Resolve 1: Bbmaj9)
          [53], // 6. F (Resolve 2: Fmaj9 -> Dm9)
        ],
      },
    ],
  },
];

function midiToFreq(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function createPinkNoiseBuffer(ctx, durationSec = 6) {
  const length = Math.floor(ctx.sampleRate * durationSec);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const out = buffer.getChannelData(0);
  let b0 = 0,
    b1 = 0,
    b2 = 0,
    b3 = 0,
    b4 = 0,
    b5 = 0,
    b6 = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.969 * b2 + white * 0.153852;
    b3 = 0.8665 * b3 + white * 0.3104856;
    b4 = 0.55 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.016898;
    out[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.075;
    b6 = white * 0.115926;
  }
  return buffer;
}

/**
 * Pure Brownian (-6 dB/octave) Warm Noise Buffer — Whisper-calibrated for ambient beds
 */
function createBrownNoiseBuffer(ctx, durationSec = 8) {
  const length = Math.floor(ctx.sampleRate * durationSec);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const out = buffer.getChannelData(0);
  let lastOut = 0.0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    lastOut = (lastOut + 0.02 * white) / 1.02;
    out[i] = lastOut * 0.75; // Soft, warm Brownian bed (never overpowering)
  }
  return buffer;
}

/**
 * Velvet White Noise Buffer — Gentle 1-pole air smoothing so high frequencies shimmer softly
 */
function createWhiteNoiseBuffer(ctx, durationSec = 8) {
  const length = Math.floor(ctx.sampleRate * durationSec);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const out = buffer.getChannelData(0);
  let lp = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    lp = lp * 0.62 + white * 0.38;
    out[i] = lp * 0.16;
  }
  return buffer;
}

/**
 * Sparse Distant Thunder Rumble Buffer — Soft, occasional horizon rumbles every ~9s (never continuous or overpowering)
 */
function createThunderRumbleBuffer(ctx, durationSec = 10) {
  const length = Math.floor(ctx.sampleRate * durationSec);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const out = buffer.getChannelData(0);
  let brown = 0;
  let lp = 0;
  for (let i = 0; i < length; i++) {
    const t = i / ctx.sampleRate;
    const white = Math.random() * 2 - 1;
    brown = (brown + 0.016 * white) / 1.016;
    lp = lp * 0.986 + brown * 0.014;
    // Sparse, gentle distant thunder crests (~9s apart) with long quiet valleys
    const wave1 = Math.pow(0.5 + 0.5 * Math.sin(t * 2 * Math.PI * 0.11), 4);
    const wave2 = Math.pow(
      0.5 + 0.5 * Math.cos(t * 2 * Math.PI * 0.17 + 1.4),
      5
    );
    const swellEnv = 0.06 + 0.65 * Math.max(wave1, wave2 * 0.8);
    out[i] = Math.tanh(lp * 4.2 * swellEnv) * 0.28;
  }
  return buffer;
}

/**
 * Warm Analog Tape Air & Filtered Vinyl / Campfire Dust Buffer
 */
function createVinylDustBuffer(ctx, durationSec = 8) {
  const length = Math.floor(ctx.sampleRate * durationSec);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const out = buffer.getChannelData(0);
  let warmAir = 0;
  let crackleEnv = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    warmAir = warmAir * 0.94 + white * 0.06;
    if (Math.random() < 0.00065) {
      crackleEnv = 0.22 + Math.random() * 0.35;
    }
    crackleEnv *= 0.965;
    const dust = white * crackleEnv;
    out[i] = (warmAir * 0.42 + dust * 0.38) * 0.55;
  }
  return buffer;
}

/**
 * Synchronous Zero-Latency 808 Sub-Bass Buffer Generator (Ensures instant 0ms playback for bukem808, glrsub & bukemreese)
 */
function createBuiltIn808Buffer(ctx, mode = "bukem808", durationSec = 4.0) {
  const sr = ctx.sampleRate;
  const length = Math.floor(sr * durationSec);
  const buffer = ctx.createBuffer(1, length, sr);
  const out = buffer.getChannelData(0);
  const fBase = 65.4064; // C2 fundamental

  if (mode === "bukem808") {
    let phase = 0;
    for (let i = 0; i < length; i++) {
      const t = i / sr;
      const fInst =
        fBase * (1 - 0.018 * (t / durationSec)) + 88.0 * Math.exp(-t / 0.026);
      phase += (2 * Math.PI * fInst) / sr;
      const fundamental = Math.sin(phase);
      const secondHarm = 0.22 * Math.sin(phase * 2 + 0.15) * Math.exp(-t / 1.8);
      const thirdHarm = 0.075 * Math.sin(phase * 3) * Math.exp(-t / 0.75);
      const punchClick = 0.14 * Math.sin(phase * 4.5) * Math.exp(-t / 0.011);
      const atk = 1 - Math.exp(-t / 0.0035);
      const dec = 0.22 * Math.exp(-t / 0.35) + 0.78 * Math.exp(-t / 1.95);
      const tailFade = t > durationSec - 0.08 ? (durationSec - t) / 0.08 : 1.0;
      const raw =
        (fundamental * 0.84 + secondHarm + thirdHarm + punchClick) *
        atk *
        dec *
        tailFade;
      out[i] = (Math.tanh(raw * 1.3) / Math.tanh(1.3)) * 0.88;
    }
  } else if (mode === "glrsub") {
    let phase = 0;
    for (let i = 0; i < length; i++) {
      const t = i / sr;
      const fInst = fBase + 26.0 * Math.exp(-t / 0.018);
      phase += (2 * Math.PI * fInst) / sr;
      const breath = 1 + 0.1 * Math.sin(2 * Math.PI * 0.5 * t);
      const h1 = Math.sin(phase) * 0.8;
      const h2 = Math.sin(phase * 2 + 0.2) * 0.2 * breath;
      const h3 = Math.sin(phase * 3) * 0.08 * breath;
      const fadeIn = Math.min(1, t / 0.018);
      const fadeOut = Math.min(1, (durationSec - t) / 0.035);
      const raw = (h1 + h2 + h3) * fadeIn * fadeOut;
      out[i] = (Math.tanh(raw * 1.2) / Math.tanh(1.2)) * 0.86;
    }
  } else {
    // bukemreese: Warm low-passed Reese + 808 sub core
    const f1 = fBase * Math.pow(2, -8 / 1200);
    const f2 = fBase * Math.pow(2, 8 / 1200);
    let p0 = 0,
      p1 = 0,
      p2 = 0,
      lp1 = 0,
      lp2 = 0;
    for (let i = 0; i < length; i++) {
      const t = i / sr;
      p0 += (2 * Math.PI * fBase) / sr;
      p1 += (2 * Math.PI * f1) / sr;
      p2 += (2 * Math.PI * f2) / sr;
      let sawPair = 0;
      for (let k = 1; k <= 5; k++) {
        sawPair +=
          (Math.sin(p1 * k) + Math.sin(p2 * k)) * (0.5 / Math.pow(k, 1.4));
      }
      const cutoffHz = 160 + 65 * Math.sin(2 * Math.PI * 0.25 * t);
      const alpha = Math.min(0.25, (2 * Math.PI * cutoffHz) / sr);
      lp1 += alpha * (sawPair - lp1);
      lp2 += alpha * (lp1 - lp2);
      const fadeIn = Math.min(1, t / 0.025);
      const fadeOut = Math.min(1, (durationSec - t) / 0.04);
      const raw = (Math.sin(p0) * 0.65 + lp2 * 0.45) * fadeIn * fadeOut;
      out[i] = (Math.tanh(raw * 1.25) / Math.tanh(1.25)) * 0.85;
    }
  }
  return buffer;
}

function createReverbImpulseByMode(ctx, mode = "hall") {
  const duration =
    mode === "mirage"
      ? 4.6
      : mode === "hall"
      ? 3.6
      : mode === "plate"
      ? 2.4
      : 1.9;
  const length = Math.floor(ctx.sampleRate * duration);
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
  const springTaps = [0.036, 0.074, 0.115, 0.158, 0.204, 0.252];

  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    let lp1 = 0;
    let lp2 = 0;
    let lp3 = 0;
    for (let i = 0; i < length; i++) {
      const t = i / length;
      const timeSec = i / ctx.sampleRate;
      const bloomRate = mode === "mirage" ? 7 : mode === "hall" ? 14 : 26;
      const decayExp = mode === "mirage" ? 1.65 : mode === "plate" ? 2.0 : 2.25;
      const env =
        Math.sin(Math.min(1, t * bloomRate) * (Math.PI / 2)) *
        Math.pow(1 - t, decayExp);

      let mod = 1.0;
      if (mode === "spring") {
        for (let k = 0; k < springTaps.length; k++) {
          const tapCenter = springTaps[k] + (ch === 1 ? 0.005 : 0);
          const dist = Math.abs(timeSec - tapCenter);
          if (dist < 0.012) {
            mod +=
              Math.cos(((timeSec - tapCenter) / 0.012) * (Math.PI / 2)) *
              0.65 *
              Math.pow(0.78, k);
          }
        }
      } else if (mode === "mirage") {
        mod =
          1 +
          0.35 *
            Math.sin(timeSec * (ch === 0 ? 11.5 : 14.2)) *
            Math.cos(timeSec * 3.4);
      }

      const raw = (Math.random() * 2 - 1) * env * mod;
      const damp = mode === "plate" ? 0.74 : mode === "spring" ? 0.85 : 0.8;
      lp1 = lp1 * damp + raw * (1 - damp);
      lp2 = lp2 * damp + lp1 * (1 - damp);
      lp3 = lp3 * 0.78 + lp2 * 0.22;
      data[i] = lp3 * 0.048;
    }
  }
  return impulse;
}

function cloneAndReverseBuffer(ctx, srcBuffer) {
  if (!srcBuffer) return null;
  const rev = ctx.createBuffer(
    srcBuffer.numberOfChannels,
    srcBuffer.length,
    srcBuffer.sampleRate
  );
  for (let ch = 0; ch < srcBuffer.numberOfChannels; ch++) {
    const src = srcBuffer.getChannelData(ch);
    const dst = rev.getChannelData(ch);
    for (let i = 0, len = src.length; i < len; i++) {
      dst[i] = src[len - 1 - i];
    }
  }
  return rev;
}

function extractWaveformPeaks(audioBuffer, numBins = 480) {
  if (!audioBuffer) return null;
  const data = audioBuffer.getChannelData(0);
  const step = Math.max(1, Math.floor(data.length / numBins));
  const peaks = [];
  for (let i = 0; i < numBins; i++) {
    let max = 0;
    const start = i * step;
    for (let j = 0; j < step && start + j < data.length; j++) {
      const v = Math.abs(data[start + j]);
      if (v > max) max = v;
    }
    peaks.push(Math.min(1, max));
  }
  return peaks;
}

/**
 * Auto-Transient Onset Detector (Amigo / Breakbeat Sampler Style)
 * Scans an AudioBuffer using an onset flux envelope to locate drum transient attacks (kicks, snares, hats)
 */
function detectBufferTransients(audioBuffer, maxCandidates = 36) {
  if (!audioBuffer) return null;
  const data = audioBuffer.getChannelData(0);
  const numFrames = 400;
  const frameLen = Math.max(64, Math.floor(data.length / numFrames));
  const rms = new Float32Array(numFrames);

  for (let i = 0; i < numFrames; i++) {
    let sumSq = 0;
    const start = i * frameLen;
    let count = 0;
    for (let j = 0; j < frameLen && start + j < data.length; j++) {
      const s = data[start + j];
      sumSq += s * s;
      count++;
    }
    rms[i] = count > 0 ? Math.sqrt(sumSq / count) : 0;
  }

  // Positive onset energy flux
  const flux = new Float32Array(numFrames);
  let maxFlux = 0.0001;
  for (let i = 1; i < numFrames; i++) {
    const d = Math.max(0, rms[i] - rms[i - 1] * 1.1);
    flux[i] = d;
    if (d > maxFlux) maxFlux = d;
  }

  // Collect ranked local onset peaks (normalized score 0..1) for live SENS% filtering
  const candidates = [];
  for (let i = 2; i < numFrames - 2; i++) {
    if (
      flux[i] > maxFlux * 0.035 &&
      flux[i] >= flux[i - 1] &&
      flux[i] >= flux[i + 1]
    ) {
      candidates.push({
        pos: Number((i / numFrames).toFixed(4)),
        score: Number((flux[i] / maxFlux).toFixed(4)),
      });
    }
  }
  candidates.sort((a, b) => b.score - a.score);

  const filtered = [];
  for (const cand of candidates) {
    if (filtered.length >= maxCandidates) break;
    if (cand.pos < 0.025 || cand.pos > 0.975) continue;
    if (filtered.every((c) => Math.abs(c.pos - cand.pos) >= 0.022)) {
      filtered.push(cand);
    }
  }
  return filtered;
}

/**
 * Returns normalized slice boundary fractions [0, s1, s2, ..., 1] within the track's active [startOffset, endOffset] loop window.
 * Respects user-edited customSlices (deleted/dragged/added markers) and live Transient Sensitivity (transientSens).
 */
function getActiveLoopSlices(track) {
  if (
    Array.isArray(track?.customSlices) &&
    track.customSlices.length >= 2
  ) {
    return track.customSlices;
  }

  const mode = track?.sliceGridMode || "trans";
  const startFrac = Math.min(0.9, Math.max(0, track?.startOffset || 0));
  const endFrac = Math.max(
    startFrac + 0.05,
    Math.min(1, track?.endOffset ?? 1)
  );
  const span = Math.max(0.05, endFrac - startFrac);

  if (mode === "trans") {
    const sens = Math.min(1, Math.max(0.1, track?.transientSens ?? 0.55));
    const maxSlices = Math.round(4 + sens * 26); // 6 slices at 10% SENS up to 30 slices at 100% SENS
    const minScore = Math.max(0.04, 0.54 - sens * 0.5);
    const minGap = Math.max(0.024, 0.085 - sens * 0.058);

    if (
      Array.isArray(track?.sampleTransients) &&
      track.sampleTransients.length > 0
    ) {
      const chosen = [0];
      for (const item of track.sampleTransients) {
        if (chosen.length >= maxSlices) break;
        const pos = typeof item === "number" ? item : item.pos;
        const score = typeof item === "number" ? 0.5 : item.score;
        if (score < minScore) continue;
        if (pos <= startFrac + span * 0.03 || pos >= endFrac - span * 0.03) {
          continue;
        }
        const normPos = Number(((pos - startFrac) / span).toFixed(4));
        if (
          normPos > minGap &&
          normPos < 1 - minGap &&
          chosen.every((p) => Math.abs(p - normPos) >= minGap)
        ) {
          chosen.push(normPos);
        }
      }

      if (chosen.length >= 3) {
        chosen.push(1);
        chosen.sort((a, b) => a - b);
        return chosen;
      }
    }

    // Fallback when no sample is loaded yet or smooth pad has no sharp transients: sensitivity-scaled grid (4..24 slices)
    const fallbackSegs = Math.max(4, Math.min(24, Math.round(4 + sens * 20)));
    const fallback = [];
    for (let i = 0; i <= fallbackSegs; i++) {
      fallback.push(Number((i / fallbackSegs).toFixed(4)));
    }
    return fallback;
  }

  const numSegs = mode === "32" ? 32 : 16;
  const bounds = [];
  for (let i = 0; i <= numSegs; i++) {
    bounds.push(Number((i / numSegs).toFixed(4)));
  }
  return bounds;
}

/**
 * Snaps a sample index to the nearest zero-crossing in an audio channel buffer within +/- searchRadius samples
 */
function snapSampleToZeroCrossing(channelData, targetIdx, searchRadius = 256) {
  if (!channelData || channelData.length === 0) return targetIdx;
  const len = channelData.length;
  const center = Math.min(len - 2, Math.max(1, Math.floor(targetIdx)));
  let bestIdx = center;
  let minAbs = Math.abs(channelData[center]);

  for (let d = 0; d <= searchRadius; d++) {
    const i1 = center - d;
    if (i1 >= 1 && i1 < len - 1) {
      const s0 = channelData[i1 - 1];
      const s1 = channelData[i1];
      if ((s0 <= 0 && s1 >= 0) || (s0 >= 0 && s1 <= 0)) {
        return Math.abs(s1) < Math.abs(s0) ? i1 : i1 - 1;
      }
      if (Math.abs(s1) < minAbs) {
        minAbs = Math.abs(s1);
        bestIdx = i1;
      }
    }
    const i2 = center + d;
    if (i2 >= 1 && i2 < len - 1) {
      const s0 = channelData[i2 - 1];
      const s1 = channelData[i2];
      if ((s0 <= 0 && s1 >= 0) || (s0 >= 0 && s1 <= 0)) {
        return Math.abs(s1) < Math.abs(s0) ? i2 : i2 - 1;
      }
      if (Math.abs(s1) < minAbs) {
        minAbs = Math.abs(s1);
        bestIdx = i2;
      }
    }
  }
  return bestIdx;
}

/**
 * Curated Late-90s / Early-2000s Tracker D&B 16-Step Pattern Tables (4-Bar Evolving Phrase Cycles)
 * Each step entry is [srcStep16 (0..15), fxCmd (0=norm, 1=E92 32nd double-tap, 2=E91 64th buzz, 3=0B0 reverse pickup, 4=02x Akai pitch-drop, 5=01x pitch-rise), tier (1=subtle >=15%, 2=sweet-spot >=35%, 3=dense >=65%)]
 */
const TRACKER_DNB_PATTERNS = {
  amen: [
    // Bar 1: Pocket groove + repeat of steps 6-7 ("chicka-chicka" ghost shuffle) on beat 3 + 32nd snare pickup on step 15
    [
      [0, 0, 1], [1, 0, 1], [2, 0, 1], [3, 0, 1],
      [4, 0, 1], [5, 0, 1], [6, 0, 1], [7, 0, 1],
      [6, 0, 2], [7, 0, 2], [10, 0, 1], [11, 0, 1],
      [12, 0, 1], [13, 0, 1], [14, 0, 1], [12, 1, 1],
    ],
    // Bar 2: Double-kick intro (tier 3) + displaced backbeat snare on beat 3 (steps 10-11) + 2-step turnaround roll
    [
      [0, 0, 1], [1, 0, 1], [0, 0, 3], [1, 0, 3],
      [4, 0, 1], [5, 0, 1], [6, 0, 1], [7, 1, 3],
      [8, 0, 1], [9, 0, 1], [4, 0, 2], [5, 0, 2],
      [6, 0, 2], [7, 0, 2], [12, 1, 1], [12, 5, 1],
    ],
    // Bar 3: Rolling groove + E92 32nd ghost-hat tap on step 6 + 0B0 reversed snare suck on step 11 into Beat 4 Snare
    [
      [0, 0, 1], [1, 0, 1], [2, 0, 1], [3, 0, 1],
      [4, 0, 1], [5, 0, 1], [6, 1, 2], [7, 0, 1],
      [8, 0, 1], [9, 0, 1], [10, 0, 1], [4, 3, 2],
      [12, 0, 1], [13, 0, 1], [6, 0, 3], [7, 0, 3],
    ],
    // Bar 4: Classic 90s Good Looking / Bukem 4-bar turnaround (double-kick bounce -> snare -> Akai pitch-drop & 64th roll)
    [
      [0, 0, 1], [1, 0, 1], [2, 0, 1], [3, 0, 1],
      [4, 0, 1], [5, 0, 1], [6, 0, 1], [7, 0, 1],
      [0, 0, 2], [1, 0, 2], [4, 0, 2], [5, 0, 2],
      [12, 0, 1], [12, 1, 2], [12, 4, 1], [12, 2, 1],
    ],
  ],
  chop: [
    // Bar 1: Linear groove with surgical E92 32nd ghost-shuffle tap (step 7) & Akai 02x pitch-drop turnaround (step 15)
    [
      [0, 0, 1], [1, 0, 1], [2, 0, 1], [3, 0, 1],
      [4, 0, 1], [5, 0, 1], [6, 0, 1], [7, 1, 1],
      [8, 0, 1], [9, 0, 1], [10, 0, 1], [11, 0, 1],
      [12, 0, 1], [13, 0, 1], [12, 0, 2], [12, 4, 1],
    ],
    // Bar 2: Snare micro-tap (step 5) + repeated "chicka-chicka" shuffle (steps 8-9) + 0B0 reverse snare pickup (step 11)
    [
      [0, 0, 1], [1, 0, 1], [2, 0, 1], [3, 0, 1],
      [4, 0, 1], [4, 1, 2], [6, 0, 1], [7, 0, 1],
      [6, 0, 1], [7, 0, 1], [10, 0, 1], [4, 3, 2],
      [12, 0, 1], [13, 0, 1], [14, 0, 1], [14, 1, 3],
    ],
    // Bar 3: Double-kick (step 1) + mid-bar E92 shuffle tap (step 9) + double-snare bounce (steps 12-13)
    [
      [0, 0, 1], [0, 0, 2], [2, 0, 1], [3, 1, 3],
      [4, 0, 1], [5, 0, 1], [6, 0, 1], [7, 0, 1],
      [8, 0, 1], [9, 1, 1], [10, 0, 1], [11, 0, 1],
      [12, 0, 1], [12, 0, 2], [14, 0, 1], [15, 2, 3],
    ],
    // Bar 4: Tracker micro-edit showcase turnaround (shuffle repeat -> reverse pickup -> 32nd tap -> Akai pitch-drop)
    [
      [0, 0, 1], [1, 0, 1], [2, 0, 1], [3, 0, 1],
      [4, 0, 1], [5, 0, 1], [6, 0, 1], [7, 1, 3],
      [6, 0, 2], [7, 0, 2], [10, 0, 1], [4, 3, 1],
      [12, 0, 1], [12, 1, 2], [12, 4, 1], [12, 2, 1],
    ],
  ],
  drill: [
    // Bar 1: Crisp E92 32nd & E91 64th tracker retriggers on ghost notes & snare turnaround
    [
      [0, 0, 1], [1, 0, 1], [2, 1, 2], [3, 0, 1],
      [4, 0, 1], [5, 0, 1], [6, 1, 1], [7, 2, 3],
      [8, 0, 1], [9, 0, 1], [10, 1, 2], [11, 0, 1],
      [12, 0, 1], [13, 0, 1], [12, 1, 1], [12, 5, 1],
    ],
    // Bar 2: Syncopated double-snare + Akai 02x pitch-drop roll
    [
      [0, 0, 1], [0, 1, 3], [2, 0, 1], [3, 0, 1],
      [4, 0, 1], [4, 4, 2], [6, 0, 1], [7, 0, 1],
      [6, 1, 2], [7, 0, 2], [4, 0, 1], [5, 0, 1],
      [12, 1, 2], [12, 4, 1], [12, 2, 1], [12, 3, 2],
    ],
    // Bar 3: Photek / Squarepusher style micro-drill
    [
      [0, 0, 1], [1, 0, 1], [2, 0, 1], [3, 2, 2],
      [4, 0, 1], [5, 0, 1], [6, 1, 1], [7, 0, 1],
      [8, 0, 1], [8, 1, 2], [10, 0, 1], [4, 3, 2],
      [12, 0, 1], [13, 1, 3], [14, 1, 1], [15, 2, 1],
    ],
    // Bar 4: 4-step escalating tracker drill turnaround (32nd -> 64th -> Pitch-Rise -> Pitch-Drop)
    [
      [0, 0, 1], [1, 0, 1], [2, 0, 1], [3, 0, 1],
      [4, 0, 1], [5, 0, 1], [6, 1, 2], [7, 0, 1],
      [0, 0, 2], [1, 0, 2], [4, 1, 2], [5, 0, 2],
      [12, 1, 1], [12, 2, 1], [12, 5, 1], [12, 4, 1],
    ],
  ],
  shuf: [
    // Bar 1: Deep Liquid Funk rolling ghost-shuffle (Kicks on 0,10 and Snares on 4,12 stay 100% anchored)
    [
      [0, 0, 1], [1, 0, 1], [6, 0, 2], [7, 0, 2],
      [4, 0, 1], [5, 0, 1], [6, 0, 1], [7, 0, 1],
      [6, 0, 1], [7, 0, 1], [10, 0, 1], [11, 0, 1],
      [12, 0, 1], [13, 0, 1], [6, 0, 2], [7, 1, 1],
    ],
    // Bar 2: Rolling double-shuffle with soft 32nd ghost-hat flutter
    [
      [0, 0, 1], [1, 0, 1], [2, 0, 1], [3, 0, 1],
      [4, 0, 1], [5, 0, 1], [6, 0, 1], [7, 1, 2],
      [2, 0, 2], [3, 0, 2], [10, 0, 1], [11, 0, 1],
      [12, 0, 1], [13, 0, 1], [6, 0, 1], [7, 0, 1],
    ],
    // Bar 3: Syncopated ghost-hat weave + reversed tail pickup into Beat 4
    [
      [0, 0, 1], [1, 0, 1], [6, 0, 3], [7, 0, 3],
      [4, 0, 1], [5, 0, 1], [6, 0, 1], [7, 0, 1],
      [8, 0, 1], [9, 1, 2], [10, 0, 1], [7, 3, 2],
      [12, 0, 1], [13, 0, 1], [14, 0, 1], [15, 1, 1],
    ],
    // Bar 4: Rolling turnaround with Akai pitch-drop on step 15
    [
      [0, 0, 1], [1, 0, 1], [2, 0, 1], [3, 0, 1],
      [4, 0, 1], [5, 0, 1], [6, 0, 1], [7, 0, 1],
      [6, 0, 1], [7, 0, 1], [10, 0, 1], [11, 1, 2],
      [12, 0, 1], [13, 0, 1], [6, 1, 1], [12, 4, 1],
    ],
  ],
  turn: [
    // Bars 1-3: 100% straight groove on steps 0..13, crisp turnaround roll on steps 14..15
    [
      [0, 0, 1], [1, 0, 1], [2, 0, 1], [3, 0, 1],
      [4, 0, 1], [5, 0, 1], [6, 0, 1], [7, 0, 1],
      [8, 0, 1], [9, 0, 1], [10, 0, 1], [11, 0, 1],
      [12, 0, 1], [13, 0, 1], [12, 1, 1], [12, 5, 1],
    ],
    [
      [0, 0, 1], [1, 0, 1], [2, 0, 1], [3, 0, 1],
      [4, 0, 1], [5, 0, 1], [6, 0, 1], [7, 0, 1],
      [8, 0, 1], [9, 0, 1], [10, 0, 1], [11, 0, 1],
      [12, 0, 1], [13, 0, 1], [14, 1, 1], [14, 4, 1],
    ],
    [
      [0, 0, 1], [1, 0, 1], [2, 0, 1], [3, 0, 1],
      [4, 0, 1], [5, 0, 1], [6, 0, 1], [7, 0, 1],
      [8, 0, 1], [9, 0, 1], [10, 0, 1], [11, 0, 1],
      [12, 0, 1], [13, 0, 1], [12, 1, 1], [12, 2, 1],
    ],
    [
      [0, 0, 1], [1, 0, 1], [2, 0, 1], [3, 0, 1],
      [4, 0, 1], [5, 0, 1], [6, 0, 1], [7, 0, 1],
      [8, 0, 1], [9, 0, 1], [10, 0, 1], [11, 0, 1],
      [12, 0, 1], [12, 1, 2], [12, 4, 1], [12, 2, 1],
    ],
  ],
};

function encodeFloat32ChunksToWavBlob(chunks, sampleRate = 44100) {
  const totalSamples = chunks.reduce((acc, c) => acc + c.length, 0);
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
 * Compact Rotary Potentiometer for Track Channel Strip & Master Section
 */
function VortexMiniKnob({
  label,
  subLabel,
  value,
  min,
  max,
  step = 1,
  defaultValue,
  toggleValue,
  displayValue,
  onChange,
  accentColor = "#38bdf8",
  size = 46,
}) {
  const dragRef = useRef({ active: false, startY: 0, startVal: value });
  const lastActiveRef = useRef(toggleValue);
  const normalized = Math.min(1, Math.max(0, (value - min) / (max - min)));
  const angleDeg = -135 + normalized * 270;
  const isBypassedOff = displayValue === "OFF" || displayValue === "MUTE";
  const effectiveAccent = isBypassedOff
    ? "rgba(255, 255, 255, 0.38)"
    : accentColor;

  useEffect(() => {
    if (
      defaultValue !== undefined &&
      Math.abs(value - defaultValue) > 0.001
    ) {
      lastActiveRef.current = value;
    }
  }, [defaultValue, value]);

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
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const deltaY = dragRef.current.startY - e.clientY;
    const deltaVal = (deltaY / 120) * (max - min);
    onChange(clampAndStep(dragRef.current.startVal + deltaVal));
  };

  const handlePointerUp = (e) => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const handleWheel = (e) => {
    e.preventDefault();
    const dir = e.deltaY < 0 ? 1 : -1;
    onChange(clampAndStep(value + ((max - min) / 36) * dir));
  };

  const handleDoubleClick = () => {
    if (defaultValue === undefined) return;
    if (Math.abs(value - defaultValue) > 0.001) {
      lastActiveRef.current = value;
      onChange(defaultValue);
    } else if (
      lastActiveRef.current !== undefined &&
      Math.abs(lastActiveRef.current - defaultValue) > 0.001
    ) {
      onChange(lastActiveRef.current);
    } else if (toggleValue !== undefined) {
      onChange(toggleValue);
    } else {
      onChange(defaultValue);
    }
  };

  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const arcLength = circumference * 0.75;
  const activeArc = isBypassedOff ? 0 : arcLength * normalized;
  const capSize = Math.round(size * 0.65);

  return (
    <div className="av_mini_knob_unit">
      {label && <span className="av_col_mini_label">{label}</span>}
      <div
        className="av_mini_knob_dial"
        style={{ width: size, height: size }}
        role="slider"
        tabIndex={0}
        aria-label={label || subLabel}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onWheel={handleWheel}
        onDoubleClick={handleDoubleClick}
        title="Drag up/down or scroll • Double-click to toggle OFF / Neutral"
      >
        <svg className="av_mini_knob_svg" viewBox="0 0 46 46">
          <circle
            cx="23"
            cy="23"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="2.4"
            strokeDasharray={`${arcLength} ${circumference}`}
            transform="rotate(135 23 23)"
            strokeLinecap="round"
          />
          <circle
            cx="23"
            cy="23"
            r={radius}
            fill="none"
            stroke={effectiveAccent}
            strokeWidth="2.4"
            strokeDasharray={`${activeArc} ${circumference}`}
            transform="rotate(135 23 23)"
            strokeLinecap="round"
          />
        </svg>
        <div
          className="av_mini_knob_cap"
          style={{
            width: capSize,
            height: capSize,
            transform: `rotate(${angleDeg.toFixed(1)}deg)`,
          }}
        >
          <span
            className="av_mini_knob_pointer"
            style={{
              background: effectiveAccent,
              boxShadow: isBypassedOff ? "none" : `0 0 5px ${accentColor}`,
            }}
          />
        </div>
      </div>
      <span className="av_col_mini_val" style={{ color: effectiveAccent }}>
        {displayValue}
      </span>
      {subLabel && (
        <span
          className="av_col_mini_label"
          style={{ fontSize: "0.48rem", opacity: 0.55 }}
        >
          {subLabel}
        </span>
      )}
    </div>
  );
}

/**
 * OP-1 Style Animated Dual Reel-to-Reel Tape Deck Display for the Top Transport Bar
 */
function VortexTapeReelsDisplay({
  isPlaying,
  isOverdubbing,
  tapeSpeed,
  globalReverse,
  selectedTrackId,
  elapsedLoopSec,
  loopLengthSec,
  onMouseEnter,
  onMouseLeave,
}) {
  const leftReelRef = useRef(null);
  const rightReelRef = useRef(null);
  const angleRef = useRef(0);

  useEffect(() => {
    let animId;
    const animate = () => {
      if (isPlaying) {
        const dir = globalReverse ? -1 : 1;
        angleRef.current = (angleRef.current + dir * 1.45 * tapeSpeed) % 360;
        if (leftReelRef.current) {
          leftReelRef.current.setAttribute(
            "transform",
            `rotate(${angleRef.current.toFixed(1)} 40 26)`
          );
        }
        if (rightReelRef.current) {
          rightReelRef.current.setAttribute(
            "transform",
            `rotate(${(angleRef.current * 0.92).toFixed(1)} 118 26)`
          );
        }
      }
      animId = requestAnimationFrame(animate);
    };
    animate();
    return () => {
      if (animId) cancelAnimationFrame(animId);
    };
  }, [globalReverse, isPlaying, tapeSpeed]);

  return (
    <div
      className={`av_op1_reel_window ${isOverdubbing ? "is_overdubbing" : ""}`}
      aria-label="OP-1 Style Reel-to-Reel Tape Deck"
      data-av-tooltip="OP-1 Reel-to-Reel Tape Deck — Displays live capstan speed, loop timer, direction (▶/◀), and active overdub target track"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <svg viewBox="0 0 158 56" className="av_op1_reel_svg" aria-hidden="true">
        {/* Magnetic Tape Path Connecting Supply Reel -> Guides -> Read/Write Head -> Take-Up Reel */}
        <path
          d="M 24 36 L 34 49 L 124 49 L 134 36"
          fill="none"
          stroke={isOverdubbing ? "#ff2a85" : isPlaying ? "#00ffa3" : "#38bdf8"}
          strokeWidth="1.6"
          strokeOpacity={isPlaying ? "0.9" : "0.45"}
        />
        {/* Left & Right Tape Guide Rollers */}
        <circle cx="34" cy="48" r="2.6" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.2" />
        <circle cx="124" cy="48" r="2.6" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.2" />

        {/* Central Magnetic Read / Write Tape Head Block */}
        <rect
          x="70"
          y="42"
          width="18"
          height="10"
          rx="2"
          fill="#0f172a"
          stroke={isOverdubbing ? "#ff2a85" : "#38bdf8"}
          strokeWidth="1.4"
        />
        <circle
          cx="79"
          cy="47"
          r="2.4"
          fill={isOverdubbing ? "#ff2a85" : isPlaying ? "#00ffa3" : "#475569"}
        />

        {/* LEFT SUPPLY REEL */}
        <g ref={leftReelRef}>
          <circle
            cx="40"
            cy="26"
            r="21"
            fill="rgba(15, 23, 42, 0.9)"
            stroke="#38bdf8"
            strokeWidth="1.5"
          />
          <circle
            cx="40"
            cy="26"
            r="15"
            fill="none"
            stroke="rgba(168, 85, 247, 0.35)"
            strokeWidth="4"
          />
          {/* 3 OP-1 Style Reel Spokes */}
          {[0, 120, 240].map((deg) => (
            <line
              key={deg}
              x1="40"
              y1="19"
              x2="40"
              y2="8"
              stroke="#e2e8f0"
              strokeWidth="2.4"
              strokeLinecap="round"
              transform={`rotate(${deg} 40 26)`}
            />
          ))}
          <circle cx="40" cy="26" r="5.5" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
          <circle cx="40" cy="26" r="2" fill="#f8fafc" />
        </g>

        {/* RIGHT TAKE-UP REEL */}
        <g ref={rightReelRef}>
          <circle
            cx="118"
            cy="26"
            r="21"
            fill="rgba(15, 23, 42, 0.9)"
            stroke="#c084fc"
            strokeWidth="1.5"
          />
          <circle
            cx="118"
            cy="26"
            r="14"
            fill="none"
            stroke="rgba(56, 189, 248, 0.35)"
            strokeWidth="4"
          />
          {[0, 120, 240].map((deg) => (
            <line
              key={deg}
              x1="118"
              y1="19"
              x2="118"
              y2="8"
              stroke="#e2e8f0"
              strokeWidth="2.4"
              strokeLinecap="round"
              transform={`rotate(${deg} 118 26)`}
            />
          ))}
          <circle cx="118" cy="26" r="5.5" fill="#1e293b" stroke="#c084fc" strokeWidth="1.5" />
          <circle cx="118" cy="26" r="2" fill="#f8fafc" />
        </g>
      </svg>

      <div className="av_op1_bottom_bar">
        <span className={`av_op1_status_tag ${isOverdubbing ? "rec_active" : ""}`}>
          <span className="av_op1_head_dot" />
          <span>
            {isOverdubbing
              ? `OVERDUB → TRK ${selectedTrackId}`
              : isPlaying
              ? `ROLLING (${tapeSpeed.toFixed(1)}x)`
              : `READY → TRK ${selectedTrackId}`}
          </span>
        </span>
        <span className="av_op1_tape_title">
          {elapsedLoopSec.toFixed(1).padStart(4, "0")}s / {loopLengthSec}s{" "}
          {globalReverse ? "◀" : "▶"}
        </span>
      </div>
    </div>
  );
}

/**
 * Per-Track Interactive Waveform Canvas (Synth Waveform, Swell Envelope, Dropped WAV or Mic Recording)
 */
function TrackWaveformCanvas({
  track,
  isPlaying,
  isAuditioning,
  tapeLoopSec,
  globalReverse,
  tapeHeadPosRef,
  stutterDisplayPosRef,
  activeSliceDisplayRef,
  trackBuffersRef,
  audioCtxRef,
  canvasWidth = 360,
  canvasHeight = 54,
  showTimeRuler = false,
}) {
  const canvasRef = useRef(null);
  const phaseRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const c = canvas.getContext("2d");
    let animId;

    const profile =
      SWELL_PROFILES[track.swellProfileId] || SWELL_PROFILES.drone;
    const effectiveReverse = Boolean(track.reverse) !== Boolean(globalReverse);
    const segments = track.recordedSegments || [];
    const hasFullDrone = track.droneNotes && track.droneNotes.length > 0;
    const isSamplerKeyMode =
      track.samplePlayMode === "sampler" || is808WavInstrument(track.waveform);
    const hasLoadedSamplePeaks =
      isSampleWaveform(track.waveform) &&
      track.samplePeaks &&
      track.samplePeaks.length > 0;
    const hasWavOrMic = !isSamplerKeyMode && hasLoadedSamplePeaks;
    const hasRecordedSynth = hasFullDrone || segments.length > 0;

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      c.clearRect(0, 0, w, h);

      // Subtle CRT grid
      c.strokeStyle = "rgba(56, 189, 248, 0.08)";
      c.lineWidth = 1;
      for (let x = 0; x < w; x += 28) {
        c.beginPath();
        c.moveTo(x, 0);
        c.lineTo(x, h);
        c.stroke();
      }
      c.beginPath();
      c.moveTo(0, h / 2);
      c.lineTo(w, h / 2);
      c.stroke();

      if ((isPlaying || isAuditioning) && !track.muted) {
        phaseRef.current += effectiveReverse ? -0.09 : 0.09;
      }

      // Helper to render high-resolution 1px PCM min/max/rms waveform directly from AudioBuffer (or 480-bin peaks fallback)
      const drawFinePcmWaveform = (isGhostMode) => {
        const rawBuf = trackBuffersRef?.current?.[track.id]?.forward;
        const isMic = track.waveform === "mic";
        const mainColor = isGhostMode
          ? isMic
            ? "rgba(255, 42, 133, 0.22)"
            : "rgba(0, 255, 163, 0.22)"
          : isMic
          ? "#ff2a85"
          : "#00ffa3";
        const rmsColor = isGhostMode
          ? isMic
            ? "rgba(255, 42, 133, 0.1)"
            : "rgba(0, 255, 163, 0.1)"
          : isMic
          ? "rgba(255, 42, 133, 0.34)"
          : "rgba(0, 255, 163, 0.34)";
        const scaleH = h * (isGhostMode ? 0.38 : 0.44);
        const midY = h / 2;

        if (rawBuf && rawBuf.length > 0) {
          const chData = rawBuf.getChannelData(0);
          const totalLen = chData.length;
          const samplesPerPx = Math.max(1, totalLen / w);
          const stride = Math.max(1, Math.floor(samplesPerPx / 32));

          // 1. Crisp 1px vertical min-to-max transient stems
          c.strokeStyle = mainColor;
          c.lineWidth = 1;
          c.beginPath();
          for (let x = 0; x < w; x++) {
            const sStart = Math.floor(x * samplesPerPx);
            const sEnd = Math.min(
              totalLen,
              Math.floor((x + 1) * samplesPerPx)
            );
            let minV = 0;
            let maxV = 0;
            for (let j = sStart; j < sEnd; j += stride) {
              const v = chData[j];
              if (v < minV) minV = v;
              if (v > maxV) maxV = v;
            }
            const yTop = midY - maxV * scaleH;
            const yBot = midY - minV * scaleH;
            c.moveTo(x + 0.5, yTop);
            c.lineTo(x + 0.5, Math.max(yTop + 1, yBot));
          }
          c.stroke();

          // 2. Soft inner RMS core for visual body & transient contrast
          c.fillStyle = rmsColor;
          for (let x = 0; x < w; x++) {
            const sStart = Math.floor(x * samplesPerPx);
            const sEnd = Math.min(
              totalLen,
              Math.floor((x + 1) * samplesPerPx)
            );
            let sumSq = 0;
            let cnt = 0;
            for (let j = sStart; j < sEnd; j += stride * 2) {
              const v = chData[j];
              sumSq += v * v;
              cnt++;
            }
            const rmsAmp = cnt > 0 ? Math.sqrt(sumSq / cnt) * scaleH : 0;
            if (rmsAmp > 0.5) {
              c.fillRect(x, midY - rmsAmp, 1, rmsAmp * 2);
            }
          }
          return;
        }

        // Fallback when only samplePeaks array is present
        const peaks = track.samplePeaks;
        if (!peaks || peaks.length === 0) return;
        c.strokeStyle = mainColor;
        c.lineWidth = 1;
        c.beginPath();
        for (let x = 0; x < w; x++) {
          const pIdx = Math.min(
            peaks.length - 1,
            Math.floor((x / w) * peaks.length)
          );
          const amp = peaks[pIdx] * scaleH;
          c.moveTo(x + 0.5, midY - amp);
          c.lineTo(x + 0.5, midY + amp);
        }
        c.stroke();
      };

      // If in Playable Key-Sampler Mode (🎹 KEY), draw a subtle ghost silhouette of the loaded sample behind the tape reel
      if (isSamplerKeyMode && hasLoadedSamplePeaks) {
        drawFinePcmWaveform(true);
      }

      // 1. Stationary WAV or Live Mic High-Res 1px Waveform in Continuous Stem Mode
      if (hasWavOrMic) {
        drawFinePcmWaveform(false);
      } else if (hasRecordedSynth || isAuditioning) {
        // 2. Determine which horizontal spans [startRatio, endRatio] have recorded audio (kept stationary)
        const activeSpans =
          hasFullDrone || (isAuditioning && segments.length === 0)
            ? [{ startRatio: 0, endRatio: 1, isLive: isAuditioning }]
            : segments.map((seg) => {
                const s0 = Math.max(0, Math.min(1, seg.startSec / tapeLoopSec));
                const s1 = Math.max(
                  s0 + 0.015,
                  Math.min(1, seg.endSec / tapeLoopSec)
                );
                return { startRatio: s0, endRatio: s1, isLive: seg.isActiveRec };
              });

        // Draw shaded Swell Envelope inside each recorded span
        if (track.swellEnabled) {
          activeSpans.forEach((sp) => {
            const spanW = Math.max(4, (sp.endRatio - sp.startRatio) * w);
            const x0 = sp.startRatio * w;
            const x1 = sp.endRatio * w;
            const spanSec = Math.max(0.4, (sp.endRatio - sp.startRatio) * tapeLoopSec);
            const atkRatio = Math.min(0.68, track.attackSec / spanSec);
            const decRatio = Math.min(0.25, profile.decaySec / spanSec);
            const sus = profile.sustainLevel;

            c.beginPath();
            c.moveTo(x0, h);
            c.lineTo(x0 + spanW * atkRatio, h * 0.14);
            c.lineTo(x0 + spanW * (atkRatio + decRatio), h * (1 - sus * 0.78));
            c.lineTo(x1, h * (1 - sus * 0.72));
            c.lineTo(x1, h);
            c.closePath();
            c.fillStyle = sp.isLive
              ? "rgba(255, 42, 133, 0.22)"
              : "rgba(168, 85, 247, 0.16)";
            c.fill();
          });
        }

        // Draw Synth Waveform (flat outside recorded spans, oscillating inside recorded spans)
        c.beginPath();
        c.lineWidth = 1.8;
        c.strokeStyle = track.muted
          ? "rgba(255,255,255,0.25)"
          : track.waveform === "ambguitar"
          ? "#fbbf24"
          : track.waveform === "ebow"
          ? "#2dd4bf"
          : track.waveform === "glassbell"
          ? "#f472b6"
          : track.waveform === "supersaw"
          ? "#38bdf8"
          : track.waveform === "sawtooth"
          ? "#00ffa3"
          : track.waveform === "square"
          ? "#c084fc"
          : track.waveform === "noise" ||
            track.waveform === "whitenoise" ||
            track.waveform === "whiterain" ||
            track.waveform === "storm" ||
            track.waveform === "vinyl" ||
            track.waveform === "forest"
          ? "#ff9500"
          : "#38bdf8";

        for (let x = 0; x < w; x++) {
          const normX = x / w;
          const matchingSpan = activeSpans.find(
            (sp) => normX >= sp.startRatio && normX <= sp.endRatio
          );

          if (!matchingSpan) {
            const y = h / 2;
            if (x === 0) c.moveTo(x, y);
            else c.lineTo(x, y);
            continue;
          }

          const spanLen = Math.max(
            0.02,
            matchingSpan.endRatio - matchingSpan.startRatio
          );
          const pos = (normX - matchingSpan.startRatio) / spanLen;
          const spanSec = Math.max(0.5, spanLen * tapeLoopSec);

          let envGain = 0.85;
          if (track.swellEnabled) {
            const atkFrac = Math.min(0.68, track.attackSec / spanSec);
            if (pos < atkFrac) {
              envGain = 0.12 + 0.88 * (pos / Math.max(0.04, atkFrac));
            } else {
              envGain =
                profile.sustainLevel +
                (1 - profile.sustainLevel) * Math.exp(-(pos - atkFrac) * 4);
            }
          }

          const t = x * 0.09 + phaseRef.current;
          let sample;
          if (track.waveform === "ambguitar") {
            sample =
              (Math.sin(t) +
                0.52 * Math.sin(t * 2.0 + 0.35) +
                0.28 * Math.cos(t * 3.0 + 0.8)) /
              1.8;
          } else if (track.waveform === "ebow") {
            sample =
              (0.6 * Math.sin(t) +
                0.55 * Math.sin(t * 2.0) +
                0.35 * Math.sin(t * 3.0 + 0.4)) /
              1.5;
          } else if (track.waveform === "glassbell") {
            sample =
              (0.75 * Math.sin(t) + 0.38 * Math.sin(t * 3.0 + 0.2)) / 1.13;
          } else if (track.waveform === "supersaw") {
            sample =
              (Math.sin(t) +
                0.65 * Math.sin(t * 1.98 + 0.5) +
                0.45 * Math.cos(t * 3.03)) /
              2.1;
          } else if (track.waveform === "sawtooth") {
            const p = ((t / (2 * Math.PI)) % 1 + 1) % 1;
            sample = 2 * p - 1;
          } else if (track.waveform === "square") {
            sample = Math.sin(t * 0.65) >= 0 ? 0.78 : -0.78;
          } else if (track.waveform === "triangle") {
            const p = ((t / (2 * Math.PI)) % 1 + 1) % 1;
            sample = 1 - 4 * Math.abs(Math.round(p - 0.25) - (p - 0.25));
          } else if (
            track.waveform === "noise" ||
            track.waveform === "whitenoise" ||
            track.waveform === "whiterain" ||
            track.waveform === "storm" ||
            track.waveform === "vinyl" ||
            track.waveform === "forest"
          ) {
            sample =
              0.48 * Math.sin(t * 0.45) +
              0.32 * Math.sin(t * 2.3 + x * 0.17) +
              0.2 * Math.cos(t * 5.7 + phaseRef.current * 1.4);
          } else {
            sample = Math.sin(t);
          }

          const y = h / 2 - sample * (h * 0.36) * envGain;
          if (x === 0) c.moveTo(x, y);
          else c.lineTo(x, y);
        }
        c.stroke();
      } else {
        // 3. Blank Tape State: Flat dashed magnetic tape line
        c.strokeStyle = track.recArmed
          ? "rgba(255, 42, 133, 0.55)"
          : "rgba(56, 189, 248, 0.28)";
        c.lineWidth = 1.5;
        c.setLineDash([6, 4]);
        c.beginPath();
        c.moveTo(0, h / 2);
        c.lineTo(w, h / 2);
        c.stroke();
        c.setLineDash([]);
      }

      // Draw Loop Start (|▶) & End (◀|) Trim Curtains + Marker Lines
      const startOffsetFrac = Math.min(
        0.9,
        Math.max(0, track.startOffset || 0)
      );
      const endOffsetFrac = Math.max(
        startOffsetFrac + 0.05,
        Math.min(1, track.endOffset ?? 1)
      );
      const startX = startOffsetFrac * w;
      const endX = endOffsetFrac * w;

      if (showTimeRuler) {
        // Highlight active loop window band along the top edge
        c.fillStyle = "rgba(56, 189, 248, 0.14)";
        c.fillRect(startX, 0, Math.max(2, endX - startX), 5);
      }

      // Draw Slice Grid (16 / 32) or Auto-Detected Transient Markers (⚡ TRANS) + Selected Slices & Active Slice Highlight
      const slicerActive = track.stutterMode && track.stutterMode !== "off";
      if (slicerActive || showTimeRuler) {
        const activeW = Math.max(4, endX - startX);
        const sliceBounds = getActiveLoopSlices(track);
        const isTransGrid = (track.sliceGridMode || "trans") === "trans";
        const selSlices = Array.isArray(track.selectedSlices)
          ? track.selectedSlices
          : [];

        // If user has selected specific target slices (1..N), highlight selected slices and dim unselected slices
        if (selSlices.length > 0) {
          for (let sIdx = 0; sIdx < sliceBounds.length - 1; sIdx++) {
            const sx0 = startX + sliceBounds[sIdx] * activeW;
            const sx1 = startX + sliceBounds[sIdx + 1] * activeW;
            if (selSlices.includes(sIdx)) {
              c.fillStyle = "rgba(168, 85, 247, 0.18)";
              c.fillRect(sx0, 0, Math.max(1, sx1 - sx0), h);
            } else {
              c.fillStyle = "rgba(2, 6, 23, 0.48)";
              c.fillRect(sx0, 0, Math.max(1, sx1 - sx0), h);
            }
          }
        }

        // Highlight currently active / stuttering / jumping slice in real time
        const activeSliceInfo = activeSliceDisplayRef?.current?.[track.id];
        if (activeSliceInfo && isPlaying) {
          const sx0 = startX + activeSliceInfo.startNorm * activeW;
          const sx1 = startX + activeSliceInfo.endNorm * activeW;
          c.fillStyle = activeSliceInfo.isStuttering
            ? "rgba(232, 121, 249, 0.25)"
            : "rgba(56, 189, 248, 0.14)";
          c.fillRect(sx0, 0, Math.max(2, sx1 - sx0), h);
        } else if (slicerActive && track.stutterMode === "turn") {
          const sttrW = activeW * 0.125;
          const sttrX = effectiveReverse ? startX : endX - sttrW;
          c.fillStyle = "rgba(192, 132, 252, 0.18)";
          c.fillRect(sttrX, 0, sttrW, h);
        }

        // Draw vertical slice / transient markers across the active loop region
        for (let sIdx = 1; sIdx < sliceBounds.length - 1; sIdx++) {
          const bNorm = sliceBounds[sIdx];
          const sx = startX + bNorm * activeW;
          const isMajorBeat = !isTransGrid && sIdx % 4 === 0;
          c.strokeStyle = isTransGrid
            ? "rgba(232, 121, 249, 0.48)"
            : isMajorBeat
            ? "rgba(56, 189, 248, 0.45)"
            : "rgba(148, 163, 184, 0.22)";
          c.lineWidth = isMajorBeat ? 1.2 : 1;
          c.setLineDash(isTransGrid ? [2, 2] : [3, 3]);
          c.beginPath();
          c.moveTo(sx, showTimeRuler ? 16 : 0);
          c.lineTo(sx, showTimeRuler ? h - 12 : h);
          c.stroke();
          c.setLineDash([]);

          // Draw top transient tick diamond in Expanded Editor (or when ⚡ TRANS is active)
          if (isTransGrid && (showTimeRuler || slicerActive)) {
            c.fillStyle = "#e879f9";
            c.beginPath();
            const topY = showTimeRuler ? 16 : 1;
            c.moveTo(sx - 3, topY);
            c.lineTo(sx + 3, topY);
            c.lineTo(sx, topY + 5);
            c.closePath();
            c.fill();
          }
        }
      }

      if (startOffsetFrac > 0.002 || showTimeRuler) {
        if (startOffsetFrac > 0.002) {
          c.fillStyle = "rgba(2, 6, 23, 0.68)";
          c.fillRect(0, 0, startX, h);
        }

        const lineX = Math.max(1, startX);
        c.strokeStyle = "#fbbf24";
        c.lineWidth = showTimeRuler ? 2 : 1.5;
        c.setLineDash([3, 2]);
        c.beginPath();
        c.moveTo(lineX, 0);
        c.lineTo(lineX, h);
        c.stroke();
        c.setLineDash([]);

        c.fillStyle = "#fbbf24";
        c.beginPath();
        c.moveTo(lineX, 0);
        c.lineTo(Math.min(w, lineX + 7), 4);
        c.lineTo(lineX, 8);
        c.closePath();
        c.fill();
      }

      if (endOffsetFrac < 0.998 || showTimeRuler) {
        if (endOffsetFrac < 0.998) {
          c.fillStyle = "rgba(2, 6, 23, 0.68)";
          c.fillRect(endX, 0, Math.max(0, w - endX), h);
        }

        const lineX = Math.min(w - 1, endX);
        c.strokeStyle = "#fb7185";
        c.lineWidth = showTimeRuler ? 2 : 1.5;
        c.setLineDash([3, 2]);
        c.beginPath();
        c.moveTo(lineX, 0);
        c.lineTo(lineX, h);
        c.stroke();
        c.setLineDash([]);

        c.fillStyle = "#fb7185";
        c.beginPath();
        c.moveTo(lineX, 0);
        c.lineTo(Math.max(0, lineX - 7), 4);
        c.lineTo(lineX, 8);
        c.closePath();
        c.fill();
      }

      // Optional Calibrated Time Ruler along the bottom edge (Expanded Waveform Editor)
      if (showTimeRuler) {
        const sampleBufForRuler =
          !isSamplerKeyMode &&
          isStemWaveform(track.waveform) &&
          trackBuffersRef?.current?.[track.id]?.forward
            ? trackBuffersRef.current[track.id].forward
            : null;
        const totalDurSec = sampleBufForRuler
          ? Math.max(0.5, sampleBufForRuler.duration)
          : Math.max(1, tapeLoopSec);
        const tickCount = 10;
        c.font = "700 9px Menlo, Monaco, Consolas, monospace";
        c.textBaseline = "bottom";
        for (let tIdx = 0; tIdx <= tickCount; tIdx++) {
          const frac = tIdx / tickCount;
          const tx = frac * w;
          c.strokeStyle = "rgba(148, 163, 184, 0.35)";
          c.lineWidth = 1;
          c.beginPath();
          c.moveTo(tx, h - 12);
          c.lineTo(tx, h);
          c.stroke();
          if (tIdx < tickCount) {
            c.fillStyle = "rgba(226, 232, 240, 0.68)";
            c.fillText(`${(frac * totalDurSec).toFixed(1)}s`, tx + 3, h - 2);
          }
        }
      }

      // Playhead line: driven by the track's live sample-by-sample tape head position
      // Moves left-to-right when forward, and immediately reverses to move right-to-left when REV is active
      if (isPlaying) {
        const sr = audioCtxRef?.current?.sampleRate || 44100;
        const sampleBuf =
          !isSamplerKeyMode &&
          isStemWaveform(track.waveform) &&
          trackBuffersRef?.current?.[track.id]?.forward
            ? trackBuffersRef.current[track.id].forward
            : null;
        const totalSamples = sampleBuf
          ? Math.max(1, sampleBuf.length)
          : Math.max(1, Math.floor(tapeLoopSec * sr));
        const rawHead =
          stutterDisplayPosRef?.current?.[track.id] ??
          tapeHeadPosRef?.current?.[track.id] ??
          0;
        const isStutteringNow =
          stutterDisplayPosRef?.current?.[track.id] !== null &&
          stutterDisplayPosRef?.current?.[track.id] !== undefined;
        const normPos =
          (((rawHead % totalSamples) + totalSamples) % totalSamples) /
          totalSamples;
        const playheadX = normPos * w;
        const headColor = isStutteringNow
          ? "#e879f9"
          : effectiveReverse
          ? "#ffb800"
          : "#00ffa3";

        c.strokeStyle = headColor;
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(playheadX, 0);
        c.lineTo(playheadX, h);
        c.stroke();

        // Direction indicator flag on playhead (▶ forward / ◀ reverse)
        c.fillStyle = headColor;
        c.beginPath();
        if (effectiveReverse) {
          c.moveTo(Math.max(0, playheadX - 6), 5);
          c.lineTo(playheadX, 1);
          c.lineTo(playheadX, 9);
        } else {
          c.moveTo(Math.min(w, playheadX + 6), 5);
          c.lineTo(playheadX, 1);
          c.lineTo(playheadX, 9);
        }
        c.closePath();
        c.fill();
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => {
      if (animId) cancelAnimationFrame(animId);
    };
  }, [
    audioCtxRef,
    activeSliceDisplayRef,
    canvasHeight,
    canvasWidth,
    globalReverse,
    isAuditioning,
    isPlaying,
    showTimeRuler,
    stutterDisplayPosRef,
    tapeHeadPosRef,
    tapeLoopSec,
    track,
    trackBuffersRef,
  ]);

  return (
    <canvas
      ref={canvasRef}
      width={canvasWidth}
      height={canvasHeight}
      className="av_waveform_canvas"
    />
  );
}

/**
 * Live SVG ADSR Envelope Visualizer for Each Track's Swell Profile
 * Renders the true concave Lehle VCA Pedal taper along the Attack stage
 */
function TrackAdsrGraph({
  attackSec,
  decaySec,
  sustainLevel,
  releaseSec,
  taperMode = "lehle",
}) {
  const totalTime = Math.max(2.5, attackSec + decaySec + releaseSec + 2.5);
  const w = 180;
  const h = 30;
  const padX = 4;
  const topY = 4;
  const botY = h - 3;
  const usableW = w - padX * 2;
  const usableH = botY - topY;

  const atkW = Math.max(14, (attackSec / totalTime) * usableW);
  const decW = Math.max(8, (decaySec / totalTime) * usableW);
  const relW = Math.max(10, (releaseSec / totalTime) * usableW);
  const susW = Math.max(12, usableW - atkW - decW - relW);

  const x0 = padX;
  const xAtk = x0 + atkW;
  const xDec = xAtk + decW;
  const xSus = xDec + susW;
  const xRel = Math.min(w - padX, xSus + relW);

  const yPeak = topY;
  const ySus = botY - Math.min(1, Math.max(0.05, sustainLevel)) * usableH;

  // Sample 16 points along the Lehle VCA Attack Taper so the SVG curve matches the exact audio taper
  const atkPts = [];
  for (let i = 0; i <= 16; i++) {
    const u = i / 16;
    const x = x0 + u * atkW;
    const gainNorm = evalLehleTaper(u, taperMode);
    const y = botY - gainNorm * usableH;
    atkPts.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)},${y.toFixed(1)}`);
  }

  const linePath = `${atkPts.join(" ")} Q ${
    xAtk + decW * 0.35
  },${ySus} ${xDec},${ySus} L ${xSus},${ySus} Q ${
    xSus + (xRel - xSus) * 0.35
  },${botY} ${xRel},${botY}`;
  const fillPath = `${linePath} L ${x0},${botY} Z`;

  return (
    <div className="av_adsr_svg_wrap">
      <svg
        viewBox={`0 0 ${w} ${h}`}
        preserveAspectRatio="none"
        className="av_adsr_svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="avAdsrGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00ffa3" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        <path d={fillPath} fill="url(#avAdsrGrad)" />
        <path
          d={linePath}
          fill="none"
          stroke="#00ffa3"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx={xAtk} cy={yPeak} r="2.2" fill="#00ffa3" />
        <circle cx={xDec} cy={ySus} r="2.1" fill="#38bdf8" />
        <circle cx={xSus} cy={ySus} r="2.1" fill="#c084fc" />
      </svg>
      <span className="av_adsr_readout_overlay">
        A:{attackSec.toFixed(1)}s D:{decaySec.toFixed(1)}s S:
        {Math.round(sustainLevel * 100)}% R:{releaseSec.toFixed(1)}s
      </span>
    </div>
  );
}

export const AstralVortexSynth = ({ initialPresetId }) => {
  const initialPreset =
    VORTEX_PRESETS.find((p) => p.id === initialPresetId) || BLANK_TAPE_PRESET;

  // Top Transport & Tape Loop State
  const [activePresetId, setActivePresetId] = useState(initialPreset.id);
  const [presetCategory, setPresetCategory] = useState(
    initialPreset.category === "bukem" ? "bukem" : "vortex"
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [tapeSpeed, setTapeSpeed] = useState(initialPreset.tapeSpeed || 1.0);
  const [loopEnabled, setLoopEnabled] = useState(true);
  const [globalReverse, setGlobalReverse] = useState(false);
  const [loopLengthSec, setLoopLengthSec] = useState(
    initialPreset.loopLengthSec || 16
  );
  const [elapsedLoopSec, setElapsedLoopSec] = useState(0);

  // 4-Track State (Starts with Blank Tape by default; sweeps default to OFF unless specified by preset!)
  const [tracks, setTracks] = useState(() =>
    initialPreset.tracks.map((t) => {
      const prof = SWELL_PROFILES[t.swellProfileId] || SWELL_PROFILES.drone;
      return {
        ...t,
        fxSend: t.fxSend ?? 0,
        pitchSemitones: t.pitchSemitones ?? 0,
        startOffset: t.startOffset ?? 0,
        endOffset: t.endOffset ?? 1,
        sliceGridMode: t.sliceGridMode || "trans",
        transientSens: t.transientSens ?? 0.35,
        customSlices: null,
        selectedSlices: [],
        sliceSelectMode: t.sliceSelectMode || "fx",
        sliceDrawMode: false,
        samplerDacMode: t.samplerDacMode || "hifi",
        sliceStretchFit: Boolean(t.sliceStretchFit),
        stutterMode: t.stutterMode || "off",
        stutterDensity: t.stutterDensity ?? 0.35,
        sampleTransients: null,
        waveExpanded: false,
        syncLocked: Boolean(t.syncLocked),
        autoSweepMode: t.autoSweepMode ?? "off",
        autoSweepSec: t.autoSweepSec ?? (t.id <= 2 ? 14 : 20),
        decaySec: t.decaySec ?? prof.decaySec,
        sustainLevel: t.sustainLevel ?? prof.sustainLevel,
        releaseSec: t.releaseSec ?? prof.releaseSec,
        taperMode: t.taperMode ?? "lehle",
        showAdsr: false,
        muted: false,
        soloed: false,
        recArmed: Boolean(t.recArmed),
        isMicRecording: false,
        sampleName: t.builtInName || "",
        samplePeaks: null,
        recordedSegments: t.recordedSegments ? [...t.recordedSegments] : [],
        overdubEvents: [],
      };
    })
  );
  const [selectedTrackId, setSelectedTrackId] = useState(1);
  const [trackDeckViewMode, setTrackDeckViewMode] = useState("all"); // "all" | "focus" | "compact" | "custom"
  const [collapsedTracks, setCollapsedTracks] = useState({
    1: false,
    2: false,
    3: false,
    4: false,
  });
  const [dragOverTrackId, setDragOverTrackId] = useState(null);
  const [liveTrackFilters, setLiveTrackFilters] = useState({});
  const [openSoundMenuTrackId, setOpenSoundMenuTrackId] = useState(null);
  const [soundMenuTab, setSoundMenuTab] = useState("breaks");

  // Polyphonic Keyboard, 1–2 Note Ambient Mode & Chord Cheat Mode State
  const [baseOctave, setBaseOctave] = useState(3); // C3–B4 default
  const [activeChordType, setActiveChordType] = useState("min7");
  const [dimCheatMode, setDimCheatMode] = useState(false);
  const [ambientChordMode, setAmbientChordMode] = useState(false);
  const [activeAmbientDyad, setActiveAmbientDyad] = useState("fifth");
  const [activeAmbientProgId, setActiveAmbientProgId] = useState("eno-horizon");
  const [activeAmbientStepId, setActiveAmbientStepId] = useState(null);
  const [droneHold, setDroneHold] = useState(false);
  const [activeKeyMidis, setActiveKeyMidis] = useState([]);

  // USB MIDI Keyboard & Controller (Web MIDI API) State & Refs
  const [midiSupported] = useState(
    () =>
      typeof navigator !== "undefined" &&
      typeof navigator.requestMIDIAccess === "function"
  );
  const [midiInputs, setMidiInputs] = useState([]);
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
  const selectedTrackIdRef = useRef(selectedTrackId);

  // Master Console, Cosmic Ear Candy (Halo / 3D Orbit / SOS / Async / Evolve), Tape Saturation, Tape Age, Flutter, Delay, Reverb & Bounce
  // All FX default to OFF / Neutral on INIT unless explicitly enabled by a preset or user
  const [masterOverdubEnabled, setMasterOverdubEnabled] = useState(true);
  const [haloMode, setHaloMode] = useState(initialPreset.haloMode || "off"); // "off" | "oct" | "fifth" | "abyss"
  const [spatialMode, setSpatialMode] = useState(
    initialPreset.spatialMode || "off"
  ); // "off" | "dim" | "orbit"
  const [sosDecay, setSosDecay] = useState(Boolean(initialPreset.sosDecay)); // Frippertronics Sound-on-Sound gentle loop evolution
  const [erodeDepth, setErodeDepth] = useState(
    initialPreset.erodeDepth ?? (initialPreset.sosDecay ? 0.35 : 0)
  ); // 0..1 Continuous Loop Decay / Generation-Loss Oxide Erosion (0 = OFF / Infinite Loop)
  const [erodeMode, setErodeMode] = useState(
    initialPreset.erodeMode || "ero"
  ); // "sos" | "ero" | "dis"
  const [isFrozenCloud, setIsFrozenCloud] = useState(false); // ❄️ FREEZE Infinite Cloud Micro-Looper Latch
  const [isDubThrowing, setIsDubThrowing] = useState(false); // ⚡ DUB THROW Momentary RE-201 Space Echo Self-Oscillation
  const [isTubbyFilterActive, setIsTubbyFilterActive] = useState(false); // 🎛️ TUBBY HP Momentary Altec 9069B Stepped Resonant Dub Sweep
  const [tubbyStepFreq, setTubbyStepFreq] = useState(42); // Current Altec High-Pass Step Frequency (110Hz..640Hz) for OP-1 Vector Scope
  const [biPhaseOn, setBiPhaseOn] = useState(false); // 🌀 BI-PHASE Lee "Scratch" Perry 4-Stage Optical Dub Phaser
  const [flangeOn, setFlangeOn] = useState(false); // 🪐 FLANGE Kingston Through-Zero Tape Reel Flanger
  const [ringModOn, setRingModOn] = useState(false); // 💍 RING MOD Scientist / Jah Shaka Metallic Ring Modulator
  const [isDubSirenActive, setIsDubSirenActive] = useState(false); // 🚨 SIREN Momentary NJD Analog Dub Siren
  const [dubSirenStep, setDubSirenStep] = useState(0); // Cycles 3 classic NJD siren LFO patterns on each press
  const [dubSyndrumStep, setDubSyndrumStep] = useState(0); // 💥 SYNDRUM Cycles 3 Pollard Syndrum pitch-drop zaps
  const [dubHornStep, setDubHornStep] = useState(0); // 📯 DUB HORN Cycles 3 Sound-System Horn / Laser / Sub-Bomb triggers
  const [dubThunderStep, setDubThunderStep] = useState(0); // ⚡ THUNDER Cycles 3 Classic Dub FX (0: Lightning Crack, 1: Augustus Pablo Melodica Skank, 2: King Tubby Spring Rimshot)
  const [activePulseFx, setActivePulseFx] = useState(null); // Momentary scope trigger pulse ("spring" | "syndrum" | "horn" | "thunder" | null)
  const [isDubChamberPatched, setIsDubChamberPatched] = useState(false); // Starts unpatched/bypassed on init until selected into the signal chain
  const [isDubChamberExpanded, setIsDubChamberExpanded] = useState(false); // Expands full-width Hilton Sound Dub Chamber below Row 3
  const [asyncReels, setAsyncReels] = useState(
    Boolean(initialPreset.asyncReels)
  ); // ∞ ASYNC Polyrhythmic prime loop ratios per track
  const [evolveHarmony, setEvolveHarmony] = useState(
    Boolean(initialPreset.evolveHarmony)
  ); // ✨ EVOLVE Silent zero-crossing chord progression drift
  const [tapeSat, setTapeSat] = useState(initialPreset.tapeSat ?? 0); // 0..1 Hyperbolic Tangent (tanh) S-Curve Drive (0 = OFF)
  const [tapeSatMode, setTapeSatMode] = useState(
    initialPreset.tapeSatMode || "valve"
  ); // "silk" | "valve" | "oxide" | "vintage"
  const [tapeAge, setTapeAge] = useState(initialPreset.tapeAge ?? 0); // 0..1 (0 = OFF)
  const [flutterDepth, setFlutterDepth] = useState(
    initialPreset.flutterDepth ?? 0
  ); // 0..1 (0 = OFF)
  const [delayMix, setDelayMix] = useState(initialPreset.delayMix ?? 0); // 0..0.95 (0 = OFF)
  const [delayMode, setDelayMode] = useState(initialPreset.delayMode || "warm"); // "warm" | "multi" | "drift"
  const [reverbMix, setReverbMix] = useState(initialPreset.reverbMix ?? 0); // 0..1 (0 = OFF)
  const [reverbMode, setReverbMode] = useState(
    initialPreset.reverbMode || "hall"
  ); // "plate" | "spring" | "hall" | "mirage"
  const [masterVol, setMasterVol] = useState(initialPreset.masterVol ?? 0.85);
  const [masterHp, setMasterHp] = useState(initialPreset.masterHp ?? 20);
  const [masterLp, setMasterLp] = useState(initialPreset.masterLp ?? 18000);
  const [masterSweep, setMasterSweep] = useState(
    initialPreset.masterSweep ?? 0
  ); // 0..1 Master Slow-Evolving Auto-Sweep Depth (Defaults to OFF / 0 unless preset or user enables it)
  const [masterSweepMode, setMasterSweepMode] = useState("tidal"); // "tidal" | "vortex" | "harmonic"
  const [masterEqLow, setMasterEqLow] = useState(
    initialPreset.masterEqLow ?? 0
  ); // -12..+6 dB Low Shelf @ 95Hz (0 = Flat/OFF)
  const [masterEqMid, setMasterEqMid] = useState(
    initialPreset.masterEqMid ?? 0
  ); // -12..+6 dB Mid Bell @ 650Hz (0 = Flat/OFF)
  const [masterEqHigh, setMasterEqHigh] = useState(
    initialPreset.masterEqHigh ?? 0
  ); // -12..+6 dB Air Shelf @ 4.2kHz (0 = Flat/OFF)
  const [isRecordingMaster, setIsRecordingMaster] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [lastExportUrl, setLastExportUrl] = useState(null);
  const [lastExportName, setLastExportName] = useState("");
  const [micStatusMsg, setMicStatusMsg] = useState("");
  const [hoveredTopInfo, setHoveredTopInfo] = useState(null);

  // Web Audio Graph Refs
  const audioCtxRef = useRef(null);
  const masterGainRef = useRef(null);
  const masterHpRef = useRef(null);
  const masterLpRef = useRef(null);
  const masterEqLowRef = useRef(null);
  const masterEqMidRef = useRef(null);
  const masterEqHighRef = useRef(null);
  const sweepFilterRef = useRef(null);
  const sweepLfoRef = useRef(null);
  const sweepDepthGainRef = useRef(null);
  const headBumpFilterRef = useRef(null);
  const tapeSatShaperRef = useRef(null);
  const tapeDeEmphasisRef = useRef(null);
  const dimensionWetRef = useRef(null);
  const orbitDepthRef = useRef(null);
  const sympatheticWetRef = useRef(null);
  const tapeAgeFilterRef = useRef(null);
  const wowGainRef = useRef(null);
  const delayNode1Ref = useRef(null);
  const delayNode2Ref = useRef(null);
  const delayFeedbackRef = useRef(null);
  const delayWetRef = useRef(null);
  const delayHead2GainRef = useRef(null);
  const convolverRef = useRef(null);
  const reverbBuffersRef = useRef({});
  const reverbWetRef = useRef(null);
  const noiseBufferRef = useRef(null);
  const brownBufferRef = useRef(null);
  const whiteBufferRef = useRef(null);
  const thunderBufferRef = useRef(null);
  const vinylBufferRef = useRef(null);
  const builtIn808BuffersRef = useRef({});
  const trackNodesRef = useRef({});
  const trackBuffersRef = useRef({});
  const activeLoopSourcesRef = useRef({});
  const trackLoopTimersRef = useRef({});
  const trackChordStepRef = useRef({ 1: 0, 2: 0, 3: 0, 4: 0 });
  const heldVoicesRef = useRef([]);
  const isRecordingRef = useRef(false);
  const recordedChunksRef = useRef([]);
  const recordTimerRef = useRef(null);
  const loopStartTimestampRef = useRef(0);
  const elapsedRef = useRef(0);
  const fileInputsRef = useRef({});
  const micStreamRef = useRef(null);
  const micProcessorRef = useRef(null);
  const micChunksRef = useRef([]);
  const tracksRef = useRef(tracks);
  const activeKeyRecRef = useRef({});
  const tapeReelsRef = useRef({});
  const tapeHeadPosRef = useRef({ 1: 0, 2: 0, 3: 0, 4: 0 });
  const stutterHoldRef = useRef({ 1: null, 2: null, 3: null, 4: null });
  const stutterDisplayPosRef = useRef({ 1: null, 2: null, 3: null, 4: null });
  const activeSliceDisplayRef = useRef({ 1: null, 2: null, 3: null, 4: null });
  const slicerXfadeRef = useRef({ 1: null, 2: null, 3: null, 4: null });
  const dacHoldStateRef = useRef({
    1: { phase: 0, held: 0 },
    2: { phase: 0, held: 0 },
    3: { phase: 0, held: 0 },
    4: { phase: 0, held: 0 },
  });
  const barPassCountRef = useRef({ 1: 0, 2: 0, 3: 0, 4: 0 });
  const lastNormProgRef = useRef({ 1: 0, 2: 0, 3: 0, 4: 0 });
  const [stutterHoldingTrackId, setStutterHoldingTrackId] = useState(null);
  const isPlayingRef = useRef(isPlaying);
  const loopLengthRef = useRef(loopLengthSec);
  const tapeSpeedRef = useRef(tapeSpeed);
  const globalReverseRef = useRef(globalReverse);
  const masterOverdubRef = useRef(masterOverdubEnabled);
  const sosDecayRef = useRef(sosDecay);
  const erodeDepthRef = useRef(erodeDepth);
  const erodeModeRef = useRef(erodeMode);
  const erodeStateRef = useRef({
    1: { lastIdx: -1, lpZ: 0, dropEnv: 1, dropPhase: 0 },
    2: { lastIdx: -1, lpZ: 0, dropEnv: 1, dropPhase: 0 },
    3: { lastIdx: -1, lpZ: 0, dropEnv: 1, dropPhase: 0 },
    4: { lastIdx: -1, lpZ: 0, dropEnv: 1, dropPhase: 0 },
  });
  const freezeRingBufRef = useRef(null);
  const freezeRingPosRef = useRef(0);
  const freezeCloudNodesRef = useRef(null);
  const dubSirenNodesRef = useRef(null);
  const tubbyTimerRef = useRef(null);
  const subSonicGuardRef = useRef(null);
  const dubFxBusRef = useRef(null);
  const dubTubbyFilterRef = useRef(null);
  const biPhaseWetRef = useRef(null);
  const flangeWetRef = useRef(null);
  const ringModWetRef = useRef(null);
  const pulseFxTimerRef = useRef(null);
  const masterBusTargetRef = useRef(null);
  const asyncReelsRef = useRef(asyncReels);
  const evolveHarmonyRef = useRef(evolveHarmony);

  const triggerScopePulse = useCallback((fxName, durationMs = 700) => {
    setActivePulseFx(fxName);
    if (pulseFxTimerRef.current) clearTimeout(pulseFxTimerRef.current);
    pulseFxTimerRef.current = setTimeout(() => {
      setActivePulseFx(null);
    }, durationMs);
  }, []);

  useEffect(() => {
    tracksRef.current = tracks;
  }, [tracks]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    loopLengthRef.current = loopLengthSec;
  }, [loopLengthSec]);

  useEffect(() => {
    tapeSpeedRef.current = tapeSpeed;
  }, [tapeSpeed]);

  useEffect(() => {
    globalReverseRef.current = globalReverse;
  }, [globalReverse]);

  useEffect(() => {
    masterOverdubRef.current = masterOverdubEnabled;
  }, [masterOverdubEnabled]);

  useEffect(() => {
    sosDecayRef.current = sosDecay;
  }, [sosDecay]);

  useEffect(() => {
    erodeDepthRef.current = erodeDepth;
  }, [erodeDepth]);

  useEffect(() => {
    erodeModeRef.current = erodeMode;
  }, [erodeMode]);

  useEffect(() => {
    asyncReelsRef.current = asyncReels;
  }, [asyncReels]);

  useEffect(() => {
    evolveHarmonyRef.current = evolveHarmony;
  }, [evolveHarmony]);

  useEffect(() => {
    selectedTrackIdRef.current = selectedTrackId;
  }, [selectedTrackId]);

  // Select a track and exclusively arm its REC / OVERDUB head so holding keys only plays & records onto this selected track
  const selectAndArmTrack = useCallback((trackId) => {
    selectedTrackIdRef.current = trackId;
    setSelectedTrackId(trackId);
    setMasterOverdubEnabled(true);
    setTrackDeckViewMode((curMode) => {
      if (curMode === "focus") {
        setCollapsedTracks({
          1: trackId !== 1,
          2: trackId !== 2,
          3: trackId !== 3,
          4: trackId !== 4,
        });
      }
      return curMode;
    });
    setTracks((prev) => {
      const next = prev.map((t) => ({
        ...t,
        recArmed: t.id === trackId,
      }));
      tracksRef.current = next;
      return next;
    });
  }, []);

  // Switch Track Deck Layout Mode: "all" (All 4 Expanded), "focus" (Auto-Focus Armed Track Only), or "compact" (All 4 Slim Strips)
  const handleSetTrackDeckViewMode = useCallback(
    (nextMode) => {
      setTrackDeckViewMode(nextMode);
      if (nextMode === "all") {
        setCollapsedTracks({ 1: false, 2: false, 3: false, 4: false });
      } else if (nextMode === "focus") {
        const curSel = selectedTrackIdRef.current || 1;
        setCollapsedTracks({
          1: curSel !== 1,
          2: curSel !== 2,
          3: curSel !== 3,
          4: curSel !== 4,
        });
      } else if (nextMode === "compact") {
        setCollapsedTracks({ 1: true, 2: true, 3: true, 4: true });
      }
    },
    []
  );

  // Toggle collapse/expand on an individual track (or Solo-Focus on Shift+Click)
  const toggleTrackCollapsed = useCallback((trackId, soloFocus = false) => {
    if (soloFocus) {
      selectedTrackIdRef.current = trackId;
      setSelectedTrackId(trackId);
      setTrackDeckViewMode("focus");
      setCollapsedTracks({
        1: trackId !== 1,
        2: trackId !== 2,
        3: trackId !== 3,
        4: trackId !== 4,
      });
      return;
    }
    setCollapsedTracks((prev) => {
      const next = { ...prev, [trackId]: !prev[trackId] };
      const vals = [next[1], next[2], next[3], next[4]];
      if (vals.every((v) => !v)) {
        setTrackDeckViewMode("all");
      } else if (vals.every((v) => v)) {
        setTrackDeckViewMode("compact");
      } else {
        setTrackDeckViewMode("custom");
      }
      return next;
    });
  }, []);

  // Initialize Web Audio Context, 4 Track Strips & Master Bus
  const ensureAudioEngine = useCallback(() => {
    if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
      if (audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume();
      }
      return audioCtxRef.current;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    audioCtxRef.current = ctx;

    noiseBufferRef.current = createPinkNoiseBuffer(ctx, 8);
    brownBufferRef.current = createBrownNoiseBuffer(ctx, 8);
    whiteBufferRef.current = createWhiteNoiseBuffer(ctx, 8);
    thunderBufferRef.current = createThunderRumbleBuffer(ctx, 10);
    vinylBufferRef.current = createVinylDustBuffer(ctx, 8);

    ["bukem808", "glrsub", "bukemreese"].forEach((subMode) => {
      const fwd = createBuiltIn808Buffer(ctx, subMode, 4.0);
      builtIn808BuffersRef.current[subMode] = {
        forward: fwd,
        reversed: cloneAndReverseBuffer(ctx, fwd),
        peaks: extractWaveformPeaks(fwd),
      };
    });

    const masterHpNode = ctx.createBiquadFilter();
    masterHpNode.type = "highpass";
    masterHpNode.frequency.value = masterHp;
    masterHpRef.current = masterHpNode;

    // Analog Tape Warmth Stage: Low-Mid Body Bell -> Parallel tanh S-Curve WaveShaper -> High-Frequency Velvet De-Emphasis
    const warmthEq = getTapeWarmthEqParams(tapeSat, tapeSatMode);
    const headBumpFilter = ctx.createBiquadFilter();
    headBumpFilter.type = "peaking";
    headBumpFilter.frequency.value = warmthEq.bodyFreq;
    headBumpFilter.Q.value = 0.55;
    headBumpFilter.gain.value = warmthEq.bodyGainDb;
    headBumpFilterRef.current = headBumpFilter;

    const tapeSatShaper = ctx.createWaveShaper();
    tapeSatShaper.curve = createTanhSaturationCurve(tapeSat, tapeSatMode);
    tapeSatShaper.oversample = "4x";
    tapeSatShaperRef.current = tapeSatShaper;

    const tapeDeEmphasis = ctx.createBiquadFilter();
    tapeDeEmphasis.type = "highshelf";
    tapeDeEmphasis.frequency.value = warmthEq.deEmpFreq;
    tapeDeEmphasis.gain.value = warmthEq.deEmpGainDb;
    tapeDeEmphasisRef.current = tapeDeEmphasis;

    const masterLpNode = ctx.createBiquadFilter();
    masterLpNode.type = "lowpass";
    masterLpNode.frequency.value = masterLp;
    masterLpRef.current = masterLpNode;

    // Master Slow-Evolving Auto-Sweep Filter (Modulated in cents for distortion-free exponential octave sweeps)
    const sweepParams = getSweepModeParams(masterSweep, masterSweepMode);
    const sweepFilter = ctx.createBiquadFilter();
    sweepFilter.type = sweepParams.type;
    sweepFilter.frequency.value = sweepParams.baseFreq;
    sweepFilter.Q.value = sweepParams.q;
    sweepFilter.gain.value = sweepParams.gainDb;
    sweepFilterRef.current = sweepFilter;

    const sweepLfo = ctx.createOscillator();
    sweepLfo.type = "sine";
    sweepLfo.frequency.value = sweepParams.lfoHz;
    sweepLfoRef.current = sweepLfo;

    const sweepDepthGain = ctx.createGain();
    sweepDepthGain.gain.value = sweepParams.centsDepth;
    sweepDepthGainRef.current = sweepDepthGain;

    sweepLfo.connect(sweepDepthGain);
    sweepDepthGain.connect(sweepFilter.detune);
    sweepLfo.start();

    // Strymon El Capistan Inspired Multi-Head dTape Echo Stage (with Wow & Flutter + Tape Age Low-Pass)
    const delay1 = ctx.createDelay(2.5);
    delay1.delayTime.value = 0.42;
    delayNode1Ref.current = delay1;

    const delay2 = ctx.createDelay(2.5);
    delay2.delayTime.value = 0.315;
    delayNode2Ref.current = delay2;

    const delayHead2Gain = ctx.createGain();
    delayHead2Gain.gain.value = delayMode === "multi" ? 0.55 : 0.0;
    delayHead2GainRef.current = delayHead2Gain;

    const tapeAgeFilter = ctx.createBiquadFilter();
    tapeAgeFilter.type = "lowpass";
    tapeAgeFilter.frequency.value = Math.max(
      900,
      6800 - tapeAge * 5600
    );
    tapeAgeFilterRef.current = tapeAgeFilter;

    const delayFeedback = ctx.createGain();
    delayFeedback.gain.value = delayMode === "drift" ? 0.72 : 0.52;
    delayFeedbackRef.current = delayFeedback;

    const wowLfo = ctx.createOscillator();
    wowLfo.type = "sine";
    wowLfo.frequency.value = 1.45;
    const wowGain = ctx.createGain();
    wowGain.gain.value = 0.0002 + flutterDepth * 0.0068;
    wowGainRef.current = wowGain;
    wowLfo.connect(wowGain);
    wowGain.connect(delay1.delayTime);
    wowLfo.start();

    const delayWet = ctx.createGain();
    delayWet.gain.value = delayMix;
    delayWetRef.current = delayWet;

    // 260 Hz Wet-Space High-Pass Filter (Prevents sub-bass & 100–250 Hz low-mid boom from entering Delay feedback, Chorus & Reverb tanks)
    const wetSpaceHp = ctx.createBiquadFilter();
    wetSpaceHp.type = "highpass";
    wetSpaceHp.frequency.value = 260;
    wetSpaceHp.Q.value = 0.54;

    sweepFilter.connect(wetSpaceHp);
    wetSpaceHp.connect(delay1);
    wetSpaceHp.connect(delay2);
    delay1.connect(tapeAgeFilter);
    tapeAgeFilter.connect(delayFeedback);
    delayFeedback.connect(delay1);
    tapeAgeFilter.connect(delayWet);
    delay2.connect(delayHead2Gain);
    delayHead2Gain.connect(delayWet);

    // 4-Algorithm Reverb Stage (Plate / Spring / Hall / Mirage)
    reverbBuffersRef.current = {
      plate: createReverbImpulseByMode(ctx, "plate"),
      spring: createReverbImpulseByMode(ctx, "spring"),
      hall: createReverbImpulseByMode(ctx, "hall"),
      mirage: createReverbImpulseByMode(ctx, "mirage"),
    };

    const convolver = ctx.createConvolver();
    convolver.buffer =
      reverbBuffersRef.current[reverbMode] || reverbBuffersRef.current.hall;
    convolverRef.current = convolver;

    const reverbWet = ctx.createGain();
    reverbWet.gain.value = reverbMix;
    reverbWetRef.current = reverbWet;

    const masterGain = ctx.createGain();
    masterGain.gain.value = masterVol;
    masterGainRef.current = masterGain;

    // Quadrature Stereo Dimension-D BBD Chorus + 3D Binaural Orbital Drift Stage
    const dimDelayL = ctx.createDelay(0.05);
    dimDelayL.delayTime.value = 0.0078;
    const dimDelayR = ctx.createDelay(0.05);
    dimDelayR.delayTime.value = 0.0114;

    const dimLfo = ctx.createOscillator();
    dimLfo.type = "sine";
    dimLfo.frequency.value = 0.28;
    const dimModL = ctx.createGain();
    dimModL.gain.value = 0.0018;
    const dimModR = ctx.createGain();
    dimModR.gain.value = -0.0018; // Opposite phase for wide quadrature stereo image
    dimLfo.connect(dimModL);
    dimLfo.connect(dimModR);
    dimModL.connect(dimDelayL.delayTime);
    dimModR.connect(dimDelayR.delayTime);
    dimLfo.start();

    const dimMerger = ctx.createChannelMerger(2);
    dimDelayL.connect(dimMerger, 0, 0);
    dimDelayR.connect(dimMerger, 0, 1);

    const orbitPanner = ctx.createStereoPanner
      ? ctx.createStereoPanner()
      : ctx.createGain();
    const orbitLfo = ctx.createOscillator();
    orbitLfo.type = "sine";
    orbitLfo.frequency.value = 0.085; // 11.7s slow 3D binaural horizon orbit
    const orbitDepth = ctx.createGain();
    orbitDepth.gain.value = spatialMode === "orbit" ? 0.56 : 0.0;
    orbitDepthRef.current = orbitDepth;
    if (orbitPanner.pan) {
      orbitLfo.connect(orbitDepth);
      orbitDepth.connect(orbitPanner.pan);
    }
    orbitLfo.start();

    const dimensionWet = ctx.createGain();
    dimensionWet.gain.value = spatialMode === "off" ? 0.0 : 0.44;
    dimensionWetRef.current = dimensionWet;

    wetSpaceHp.connect(dimDelayL);
    wetSpaceHp.connect(dimDelayR);
    dimMerger.connect(orbitPanner);
    orbitPanner.connect(dimensionWet);

    // Sympathetic Natural Overtone Resonator Bank (Strictly >= 440 Hz upper partials so 200–300 Hz low-mids never boom)
    const sympVelvetLp = ctx.createBiquadFilter();
    sympVelvetLp.type = "lowpass";
    sympVelvetLp.frequency.value = 1450;
    sympVelvetLp.Q.value = 0.5;

    const sympatheticWet = ctx.createGain();
    sympatheticWet.gain.value =
      haloMode === "off" ? 0.0 : haloMode === "pure" ? 0.14 : 0.09;
    sympatheticWetRef.current = sympatheticWet;

    const sympLfo = ctx.createOscillator();
    sympLfo.type = "sine";
    sympLfo.frequency.value = 0.095; // 10.5s slow overtone breathing
    sympLfo.start();

    [440.0, 587.33, 880.0, 1174.66].forEach((freq, idx) => {
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = freq;
      bp.Q.value = 6.5;

      const lfoDepth = ctx.createGain();
      lfoDepth.gain.value = (idx % 2 === 0 ? 1 : -1) * 110; // Gentle counter-phase partial breathing in cents
      sympLfo.connect(lfoDepth);
      lfoDepth.connect(bp.detune);

      wetSpaceHp.connect(bp);
      bp.connect(sympVelvetLp);
    });
    sympVelvetLp.connect(sympatheticWet);

    // 42 Hz Sub-Sonic Rumble Guard (Also serves as King Tubby's Altec 9069B Stepped High-Pass Filter during 🎛️ TUBBY HP — kept at 0.0 dB flat Q so it never spikes or distorts!)
    const subSonicGuard = ctx.createBiquadFilter();
    subSonicGuard.type = "highpass";
    subSonicGuard.frequency.value = 42;
    subSonicGuard.Q.value = 0.0;
    subSonicGuardRef.current = subSonicGuard;

    // Lee "Scratch" Perry Black Ark 4-Stage All-Pass Optical Bi-Phase Dub Phaser (🌀 BI-PHASE — 100% feed-forward, zero feedback loops)
    const phaserStages = [320, 680, 1420, 2840].map((freq) => {
      const ap = ctx.createBiquadFilter();
      ap.type = "allpass";
      ap.frequency.value = freq;
      ap.Q.value = 0.7;
      return ap;
    });
    for (let i = 0; i < phaserStages.length - 1; i++) {
      phaserStages[i].connect(phaserStages[i + 1]);
    }
    const biPhaseLfo = ctx.createOscillator();
    biPhaseLfo.type = "sine";
    biPhaseLfo.frequency.value = 0.22; // Classic slow 4.5s Krautrock / Black Ark sweep
    const biPhaseDepth = ctx.createGain();
    biPhaseDepth.gain.value = 950; // +/- 950 cents all-pass notch sweep
    biPhaseLfo.connect(biPhaseDepth);
    phaserStages.forEach((ap) => biPhaseDepth.connect(ap.detune));
    biPhaseLfo.start();

    const biPhaseWet = ctx.createGain();
    biPhaseWet.gain.value = 0.0;
    biPhaseWetRef.current = biPhaseWet;
    subSonicGuard.connect(phaserStages[0]);
    phaserStages[phaserStages.length - 1].connect(biPhaseWet);

    // Kingston Through-Zero Style Tape Reel Flanger (🪐 FLANGE — Modulated 1.4ms..5.8ms Comb Delay Line)
    const flangeDelay = ctx.createDelay(0.05);
    flangeDelay.delayTime.value = 0.0036;
    const flangeLfo = ctx.createOscillator();
    flangeLfo.type = "triangle";
    flangeLfo.frequency.value = 0.16; // 6.25s slow studio reel flange sweep
    const flangeDepth = ctx.createGain();
    flangeDepth.gain.value = 0.0022;
    flangeLfo.connect(flangeDepth);
    flangeDepth.connect(flangeDelay.delayTime);
    flangeLfo.start();

    const flangeLp = ctx.createBiquadFilter();
    flangeLp.type = "lowpass";
    flangeLp.frequency.value = 3400;
    flangeLp.Q.value = 0.5;

    const flangeFb = ctx.createGain();
    flangeFb.gain.value = 0.44;
    flangeDelay.connect(flangeLp);
    flangeLp.connect(flangeFb);
    flangeFb.connect(flangeDelay);

    const flangeWet = ctx.createGain();
    flangeWet.gain.value = 0.0;
    flangeWetRef.current = flangeWet;
    subSonicGuard.connect(flangeDelay);
    flangeLp.connect(flangeWet);

    // Scientist / Jah Shaka Analog Ring Modulator (💍 RING MOD — 110Hz Carrier + 0.35Hz LFO Drift across Dub Bus & Master)
    const ringModNode = ctx.createGain();
    ringModNode.gain.value = 0.0; // Modulated by carrier oscillator between -1 and +1!
    const ringCarrier = ctx.createOscillator();
    ringCarrier.type = "sine";
    ringCarrier.frequency.value = 110.0; // A2 metallic dub ring-mod carrier
    const ringDriftLfo = ctx.createOscillator();
    ringDriftLfo.type = "sine";
    ringDriftLfo.frequency.value = 0.28;
    const ringDriftDepth = ctx.createGain();
    ringDriftDepth.gain.value = 34; // +/- 34 Hz sci-fi carrier sweep
    ringDriftLfo.connect(ringDriftDepth);
    ringDriftDepth.connect(ringCarrier.frequency);
    ringCarrier.connect(ringModNode.gain);
    ringCarrier.start();
    ringDriftLfo.start();

    const ringModLp = ctx.createBiquadFilter();
    ringModLp.type = "lowpass";
    ringModLp.frequency.value = 2400;
    ringModLp.Q.value = 0.7;

    const ringModWet = ctx.createGain();
    ringModWet.gain.value = 0.0;
    ringModWetRef.current = ringModWet;
    subSonicGuard.connect(ringModNode);
    ringModNode.connect(ringModLp);
    ringModLp.connect(ringModWet);

    // Dedicated Dub Studio Bus (Routes 🌊 SPRING, 🚨 SIREN, 💥 SYNDRUM, 📯 DUB HORN & ⚡ THUNDER through 🎛️ TUBBY HP -> 🌀 BI-PHASE / 🪐 FLANGE / 💍 RING MOD -> ⚡ DUB THROW Echo & Reverb)
    const dubFxBus = ctx.createGain();
    dubFxBus.gain.value = 1.0;
    dubFxBusRef.current = dubFxBus;

    const dubTubbyFilter = ctx.createBiquadFilter();
    dubTubbyFilter.type = "highpass";
    dubTubbyFilter.frequency.value = 45;
    dubTubbyFilter.Q.value = 0.0;
    dubTubbyFilterRef.current = dubTubbyFilter;

    dubFxBus.connect(dubTubbyFilter);
    dubTubbyFilter.connect(subSonicGuard);
    dubTubbyFilter.connect(phaserStages[0]);
    dubTubbyFilter.connect(flangeDelay);
    dubTubbyFilter.connect(ringModNode);
    dubTubbyFilter.connect(delay1);
    dubTubbyFilter.connect(delay2);
    dubTubbyFilter.connect(convolver);
    biPhaseWet.connect(delay1);
    flangeWet.connect(delay1);
    ringModWet.connect(delay1);
    ringModWet.connect(convolver);

    const eqLowNode = ctx.createBiquadFilter();
    eqLowNode.type = "lowshelf";
    eqLowNode.frequency.value = 105;
    eqLowNode.gain.value = masterEqLow;
    masterEqLowRef.current = eqLowNode;

    const eqMidNode = ctx.createBiquadFilter();
    eqMidNode.type = "peaking";
    eqMidNode.frequency.value = 230;
    eqMidNode.Q.value = 1.0;
    eqMidNode.gain.value = masterEqMid;
    masterEqMidRef.current = eqMidNode;

    const eqHighNode = ctx.createBiquadFilter();
    eqHighNode.type = "highshelf";
    eqHighNode.frequency.value = 4200;
    eqHighNode.gain.value = masterEqHigh;
    masterEqHighRef.current = eqHighNode;

    const masterLimiter = ctx.createDynamicsCompressor();
    masterLimiter.threshold.value = -7.5;
    masterLimiter.knee.value = 16;
    masterLimiter.ratio.value = 8;
    masterLimiter.attack.value = 0.003;
    masterLimiter.release.value = 0.18;

    // Master Routing: Tracks -> Master HP -> Analog Body -> Parallel tanh S-Curve -> Velvet De-Emphasis -> Master LP -> Auto-Sweep -> Dry + Wet-HP Dimension/Orbit + Sympathetic Harmonics + Delay + Reverb -> Sub-Sonic Guard -> 3-Band Master EQ -> Studio Limiter -> Master Vol
    masterHpNode.connect(headBumpFilter);
    headBumpFilter.connect(tapeSatShaper);
    tapeSatShaper.connect(tapeDeEmphasis);
    tapeDeEmphasis.connect(masterLpNode);
    masterLpNode.connect(sweepFilter);
    sweepFilter.connect(subSonicGuard);
    dimensionWet.connect(subSonicGuard);
    dimensionWet.connect(convolver);
    sympatheticWet.connect(subSonicGuard);
    sympatheticWet.connect(convolver);
    delayWet.connect(subSonicGuard);
    delayWet.connect(convolver);
    wetSpaceHp.connect(convolver);
    convolver.connect(reverbWet);
    reverbWet.connect(subSonicGuard);
    subSonicGuard.connect(eqLowNode);
    biPhaseWet.connect(eqLowNode);
    flangeWet.connect(eqLowNode);
    ringModWet.connect(eqLowNode);
    eqLowNode.connect(eqMidNode);
    eqMidNode.connect(eqHighNode);
    eqHighNode.connect(masterLimiter);
    masterLimiter.connect(masterGain);
    masterGain.connect(ctx.destination);
    masterBusTargetRef.current = subSonicGuard;

    // 3.2-Second Circular Audio Buffer for ❄️ FREEZE Infinite Cloud Micro-Looper + Master PCM WAV Recorder Tap
    const freezeLen = Math.floor(ctx.sampleRate * 3.2);
    freezeRingBufRef.current = new Float32Array(freezeLen);
    freezeRingPosRef.current = 0;

    const recorder = ctx.createScriptProcessor(4096, 1, 1);
    recorder.onaudioprocess = (e) => {
      const input = e.inputBuffer.getChannelData(0);
      const ring = freezeRingBufRef.current;
      if (ring && ring.length > 0) {
        let rPos = freezeRingPosRef.current;
        const rLen = ring.length;
        for (let i = 0; i < input.length; i++) {
          ring[rPos] = input[i];
          rPos = (rPos + 1) % rLen;
        }
        freezeRingPosRef.current = rPos;
      }
      if (!isRecordingRef.current) return;
      recordedChunksRef.current.push(new Float32Array(input));
    };
    const silent = ctx.createGain();
    silent.gain.value = 0;
    masterGain.connect(recorder);
    recorder.connect(silent);
    silent.connect(ctx.destination);

    // Create per-track channel strip nodes with True Sample-by-Sample Reel-to-Reel Tape Read/Write Head (Up to 60s Loop)
    const maxTapeSamples = ctx.sampleRate * 62;
    [1, 2, 3, 4].forEach((tid) => {
      const trk = tracksRef.current.find((t) => t.id === tid) || {
        volume: 0.8,
        hp: 50,
        lp: 5000,
        pan: 0,
      };
      if (!tapeReelsRef.current[tid]) {
        tapeReelsRef.current[tid] = new Float32Array(maxTapeSamples);
      }

      const inputGain = ctx.createGain();
      inputGain.gain.value = 1.0;

      // Per-Track Reel-to-Reel Read/Write Tape Head (1024-sample precision for instant forward/reverse direction switching)
      const tapeHead = ctx.createScriptProcessor(1024, 1, 1);
      tapeHead.onaudioprocess = (e) => {
        const inChan = e.inputBuffer.getChannelData(0);
        const outChan = e.outputBuffer.getChannelData(0);
        const reel = tapeReelsRef.current[tid];

        if (!isPlayingRef.current || !reel) {
          for (let i = 0; i < inChan.length; i++) {
            outChan[i] = inChan[i];
          }
          return;
        }

        const currentTrk = tracksRef.current.find((t) => t.id === tid);
        const bufEntry =
          trackBuffersRef.current[tid] ||
          builtIn808BuffersRef.current[currentTrk?.waveform];
        const isSamplerKeyMode =
          currentTrk?.samplePlayMode === "sampler" ||
          is808WavInstrument(currentTrk?.waveform);
        const sampleBuf =
          !isSamplerKeyMode &&
          isStemWaveform(currentTrk?.waveform) &&
          bufEntry?.forward
            ? bufEntry.forward
            : null;
        const isSampleSource = Boolean(sampleBuf);
        const isArmed =
          !isSampleSource &&
          Boolean(masterOverdubRef.current) &&
          Boolean(currentTrk?.recArmed);
        const effectiveRev =
          Boolean(currentTrk?.reverse) !== Boolean(globalReverseRef.current);
        const pitchRatio = Math.pow(
          2,
          (currentTrk?.pitchSemitones || 0) / 12
        );
        const trkLoopSec = getTrackEffectiveLoopSec(
          tid,
          loopLengthRef.current,
          asyncReelsRef.current
        );
        const totalSamples = isSampleSource
          ? Math.max(1, sampleBuf.length)
          : Math.min(
              reel.length,
              Math.max(1, Math.floor(trkLoopSec * ctx.sampleRate))
            );
        const startOffsetFrac = Math.min(
          0.9,
          Math.max(0, currentTrk?.startOffset || 0)
        );
        const endOffsetFrac = Math.max(
          startOffsetFrac + 0.05,
          Math.min(1, currentTrk?.endOffset ?? 1)
        );
        const startSample = Math.floor(startOffsetFrac * totalSamples);
        const endSample = Math.max(
          startSample + 256,
          Math.min(totalSamples, Math.floor(endOffsetFrac * totalSamples))
        );
        const activeLoopSamples = Math.max(256, endSample - startSample);

        const sampleRateScale = isSampleSource
          ? sampleBuf.sampleRate / ctx.sampleRate
          : 1;

        // Beat-Match Loop Sync (🔗 SYNC): scales step rate so this track's active [startOffset, endOffset] loop matches the anchor track's loop cycle
        let syncRateScale = 1.0;
        if (currentTrk?.syncLocked) {
          const thisDurSec = isSampleSource
            ? activeLoopSamples / sampleBuf.sampleRate
            : activeLoopSamples / ctx.sampleRate;
          const anchorTrk = tracksRef.current.find(
            (t) =>
              t.id !== tid &&
              t.samplePlayMode !== "sampler" &&
              isStemWaveform(t.waveform) &&
              trackBuffersRef.current[t.id]?.forward
          );
          let anchorDurSec = Math.max(0.5, loopLengthRef.current);
          if (anchorTrk && trackBuffersRef.current[anchorTrk.id]?.forward) {
            const aBuf = trackBuffersRef.current[anchorTrk.id].forward;
            const aStartFrac = Math.min(
              0.9,
              Math.max(0, anchorTrk.startOffset || 0)
            );
            const aEndFrac = Math.max(
              aStartFrac + 0.05,
              Math.min(1, anchorTrk.endOffset ?? 1)
            );
            const aStartSample = Math.floor(aStartFrac * aBuf.length);
            const aEndSample = Math.max(
              aStartSample + 256,
              Math.min(aBuf.length, Math.floor(aEndFrac * aBuf.length))
            );
            const aActiveSamples = Math.max(256, aEndSample - aStartSample);
            anchorDurSec = Math.max(0.25, aActiveSamples / aBuf.sampleRate);
          }
          let bestMult = 1;
          let bestDiff = Infinity;
          [0.125, 0.25, 0.5, 1, 2, 4, 8].forEach((m) => {
            const candidate = anchorDurSec * m;
            const diff = Math.abs(thisDurSec - candidate) / candidate;
            if (diff < bestDiff) {
              bestDiff = diff;
              bestMult = m;
            }
          });
          const targetDurSec = anchorDurSec * bestMult;
          syncRateScale = Math.min(
            2.5,
            Math.max(0.4, thisDurSec / Math.max(0.2, targetDurSec))
          );
        }

        const step =
          (effectiveRev ? -tapeSpeedRef.current : tapeSpeedRef.current) *
          pitchRatio *
          sampleRateScale *
          syncRateScale;
        let headPos = tapeHeadPosRef.current[tid] ?? startSample;
        if (headPos < startSample || headPos >= endSample) {
          headPos =
            startSample +
            ((((headPos - startSample) % activeLoopSamples) +
              activeLoopSamples) %
              activeLoopSamples);
        }

        const sttrMode = currentTrk?.stutterMode || "off";
        const sttrDensity = Math.min(
          1,
          Math.max(0.1, currentTrk?.stutterDensity ?? 0.35)
        );
        const stretchFit = Boolean(currentTrk?.sliceStretchFit);
        const holdState = stutterHoldRef.current[tid];
        const selSlicesArr = Array.isArray(currentTrk?.selectedSlices)
          ? currentTrk.selectedSlices
          : [];
        const sliceSelectMode = currentTrk?.sliceSelectMode || "fx";
        const sliceBounds =
          sttrMode !== "off" ||
          stretchFit ||
          selSlicesArr.length > 0 ||
          (holdState && holdState.active)
            ? getActiveLoopSlices(currentTrk)
            : null;
        const numSlices = sliceBounds
          ? Math.max(1, sliceBounds.length - 1)
          : 16;
        const hasTargetSelection = selSlicesArr.length > 0 && sliceBounds;

        // Track continuous multi-bar pass count (0..63) each time the track's playhead wraps around its loop
        const curNormBlock =
          (((headPos - startSample) % activeLoopSamples) + activeLoopSamples) %
          activeLoopSamples /
          activeLoopSamples;
        const prevNormBlock = lastNormProgRef.current[tid] ?? 0;
        if (
          (!effectiveRev && prevNormBlock > 0.72 && curNormBlock < 0.28) ||
          (effectiveRev && prevNormBlock < 0.28 && curNormBlock > 0.72)
        ) {
          barPassCountRef.current[tid] =
            ((barPassCountRef.current[tid] || 0) + 1) % 64;
        }
        lastNormProgRef.current[tid] = curNormBlock;

        const passCount = barPassCountRef.current[tid] || 0;
        const bar4 = passCount % 4; // 4-bar tracker phrase cycle (0..3)
        let lastStutterReadPos = null;
        let lastActiveSliceInfo = null;

        if (!slicerXfadeRef.current[tid]) {
          slicerXfadeRef.current[tid] = {
            lastReadRel: null,
            tailRel: 0,
            xfadePos: 192,
            gateGain: 1.0,
          };
        }
        const xfState = slicerXfadeRef.current[tid];
        if (xfState.gateGain === undefined) xfState.gateGain = 1.0;
        const absStep = Math.abs(step);
        const oneStepSamples = activeLoopSamples / 16;

        // Precompute 16th-note start positions (in ⚡ TRANS mode, snaps each 16th offset to any nearby detected drum transient within +/-3.2%!)
        const step16Starts = new Float64Array(16);
        const isTransGrid = (currentTrk?.sliceGridMode || "trans") === "trans";
        for (let s = 0; s < 16; s++) {
          const idealNorm = s / 16;
          let chosenNorm = idealNorm;
          if (isTransGrid && sliceBounds && sliceBounds.length > 2) {
            let bestDist = 0.032;
            for (let bIdx = 0; bIdx < sliceBounds.length - 1; bIdx++) {
              const bNorm = sliceBounds[bIdx];
              const d = Math.abs(bNorm - idealNorm);
              if (d < bestDist) {
                bestDist = d;
                chosenNorm = bNorm;
              }
            }
          }
          step16Starts[s] = Math.floor(chosenNorm * activeLoopSamples);
        }

        // Precompute the active 16-step Tracker Pattern Row when no specific slices are solo-selected
        const patternBars =
          TRACKER_DNB_PATTERNS[sttrMode] || TRACKER_DNB_PATTERNS.chop;
        const rawBarRow = patternBars[bar4] || patternBars[0];
        const resolvedBar = new Array(16);
        for (let s = 0; s < 16; s++) {
          const entry = rawBarRow[s] || [s, 0, 1];
          const rawSrc = entry[0];
          const rawFx = entry[1];
          const tier = entry[2] || 1;
          const tierThreshold =
            tier === 1 ? 0.15 : tier === 2 ? 0.32 : 0.62;
          const isEditActive =
            sttrMode !== "off" && sttrDensity >= tierThreshold;
          const srcStep = isEditActive ? rawSrc : s;
          const fxCmd = isEditActive ? rawFx : 0;
          resolvedBar[s] = {
            srcStep,
            fxCmd,
            phraseOriginSrc: srcStep,
            stepsIntoPhrase: 0,
          };
        }
        // Link contiguous fxCmd===0 steps (e.g. step 8 -> src 6, step 9 -> src 7) so multi-step drum phrases play unbroken!
        for (let s = 1; s < 16; s++) {
          const cur = resolvedBar[s];
          const prev = resolvedBar[s - 1];
          if (
            cur.fxCmd === 0 &&
            prev.fxCmd === 0 &&
            cur.srcStep === prev.srcStep + 1
          ) {
            cur.phraseOriginSrc = prev.phraseOriginSrc;
            cur.stepsIntoPhrase = prev.stepsIntoPhrase + 1;
          }
        }

        // Helper to apply CHOP / DRILL / AMEN / SHUF / TURN directly onto a single selected slice [sNorm0, sNorm1]
        const evalSelectedSliceBreakFx = (
          sliceIdx,
          selPos,
          posInSlice,
          sNorm0,
          sNorm1
        ) => {
          let useStartNorm = sNorm0;
          let useEndNorm = sNorm1;

          // In SHUF mode (or every 3rd selected slice in CHOP when multiple slices are selected), swap between the user's selected slices!
          if (
            selSlicesArr.length > 1 &&
            (sttrMode === "shuf" ||
              (sttrMode === "chop" && (selPos + bar4) % 3 === 2))
          ) {
            const swapSliceIdx =
              selSlicesArr[(selPos + 1 + bar4) % selSlicesArr.length];
            useStartNorm = sliceBounds[swapSliceIdx] ?? sNorm0;
            useEndNorm = Math.max(
              useStartNorm + 0.02,
              sliceBounds[swapSliceIdx + 1] ?? sNorm1
            );
          }

          const baseStart = Math.floor(useStartNorm * activeLoopSamples);
          const sliceLen = Math.max(
            512,
            Math.floor((useEndNorm - useStartNorm) * activeLoopSamples)
          );
          let offsetSamples = posInSlice * sliceLen;

          if (sttrMode === "chop") {
            const chopType = (selPos + bar4) % 3;
            if (chopType === 0) {
              // E92 Double-Tap across the selected slice
              offsetSamples = ((posInSlice * 2) % 1) * (sliceLen * 0.5);
            } else if (chopType === 1) {
              // 0B0 Forward transient hit (first 50%) -> Reverse tail suck (second 50%)
              offsetSamples =
                posInSlice < 0.5
                  ? posInSlice * sliceLen
                  : (1 - posInSlice) * sliceLen;
            } else {
              // Swapped selected slice with a 32nd double-tap on the back half
              offsetSamples =
                posInSlice < 0.5
                  ? posInSlice * sliceLen
                  : ((posInSlice - 0.5) * 2) * (sliceLen * 0.45);
            }
          } else if (sttrMode === "drill") {
            const drillType = (selPos + bar4) % 3;
            if (drillType === 0) {
              // E91 4x Quad Buzz Roll
              offsetSamples = ((posInSlice * 4) % 1) * (sliceLen * 0.28);
            } else if (drillType === 1) {
              // 02x Akai Pitch-Drop 4x Roll (1.0x -> 0.91x -> 0.82x -> 0.74x)
              const tapIdx = Math.min(3, Math.floor(posInSlice * 4));
              const subProg = (posInSlice * 4) % 1;
              const rate = 1.0 - tapIdx * 0.085;
              offsetSamples = subProg * (sliceLen * 0.28) * rate;
            } else {
              // 01x Accelerating 2x -> 4x Pitch-Rise Roll
              offsetSamples =
                posInSlice < 0.5
                  ? ((posInSlice * 2) % 1) * (sliceLen * 0.45)
                  : ((posInSlice * 4) % 1) * (sliceLen * 0.25) * 1.12;
            }
          } else if (sttrMode === "amen") {
            // Classic 90s Jungle chop: punchy hit on first half + rapid ghost-shuffle / roll on second half
            if ((selPos + bar4) % 2 === 0) {
              offsetSamples = ((posInSlice * 2) % 1) * (sliceLen * 0.52);
            } else {
              offsetSamples =
                posInSlice < 0.5
                  ? posInSlice * sliceLen
                  : ((posInSlice * 4) % 1) * (sliceLen * 0.26);
            }
          } else if (sttrMode === "shuf") {
            // Swapped selected slice + soft double-tap on alternating selected slices
            offsetSamples =
              (selPos + bar4) % 2 === 1
                ? ((posInSlice * 2) % 1) * (sliceLen * 0.5)
                : posInSlice * sliceLen;
          } else if (sttrMode === "turn") {
            // Turnaround roll (2x -> 4x with +1.5st pitch lift)
            offsetSamples =
              posInSlice < 0.5
                ? ((posInSlice * 2) % 1) * (sliceLen * 0.48)
                : ((posInSlice * 4) % 1) * (sliceLen * 0.25) * 1.1;
          }

          const readRel = effectiveRev
            ? (((activeLoopSamples - 1 - baseStart - offsetSamples) %
                activeLoopSamples) +
                activeLoopSamples) %
              activeLoopSamples
            : (baseStart + offsetSamples) % activeLoopSamples;
          return { readRel, useStartNorm, useEndNorm };
        };

        // Compute Strict 16-Step Tracker Read Position (Dual-pointer 192-sample crossfader handles all slice transitions!)
        const computeStutterReadRel = (relPos) => {
          // 1. Momentary Live Hold-to-Chop (either via ⚡ HOLD CHOP or clicking & holding a slice in the Expanded Editor)
          if (holdState && holdState.active) {
            const anchorRel = holdState.anchorRel ?? 0;
            const sliceLen = Math.max(
              1024,
              holdState.sliceLen || Math.floor(activeLoopSamples / numSlices)
            );
            const curPhase = ((holdState.phase || 0) + absStep) % sliceLen;
            holdState.phase = curPhase;

            const readRel = effectiveRev
              ? (((anchorRel + sliceLen - 1 - curPhase) % activeLoopSamples) +
                  activeLoopSamples) %
                activeLoopSamples
              : (anchorRel + curPhase) % activeLoopSamples;
            const sNorm = Math.min(
              0.96,
              Math.max(0, anchorRel / activeLoopSamples)
            );
            const eNorm = Math.min(1, sNorm + sliceLen / activeLoopSamples);
            lastActiveSliceInfo = {
              startNorm: sNorm,
              endNorm: eNorm,
              isStuttering: true,
            };
            return { readRel, isStuttering: true, muteGate: false };
          }

          const loopProg = effectiveRev
            ? 1 - relPos / activeLoopSamples
            : relPos / activeLoopSamples;

          // 2. User-Selected Slices Mode (When 1 or more Slice Pads 1..N are selected!)
          if (hasTargetSelection) {
            // Mode A: 🔁 SEQ — Sequence ONLY the selected slices back-to-back across the bar (skips unselected slices completely!)
            if (sliceSelectMode === "seq") {
              const numStepsInSeq = Math.max(4, selSlicesArr.length * 2);
              const seqFloat = loopProg * numStepsInSeq;
              const seqSlot = Math.min(
                numStepsInSeq - 1,
                Math.max(0, Math.floor(seqFloat))
              );
              const posInSlice = seqFloat - seqSlot;
              const selPos = seqSlot % selSlicesArr.length;
              const chosenSliceIdx = selSlicesArr[selPos];
              const sNorm0 = sliceBounds[chosenSliceIdx] ?? 0;
              const sNorm1 = Math.max(
                sNorm0 + 0.02,
                sliceBounds[chosenSliceIdx + 1] ?? 1
              );

              if (sttrMode !== "off") {
                const { readRel, useStartNorm, useEndNorm } =
                  evalSelectedSliceBreakFx(
                    chosenSliceIdx,
                    selPos,
                    posInSlice,
                    sNorm0,
                    sNorm1
                  );
                lastActiveSliceInfo = {
                  startNorm: useStartNorm,
                  endNorm: useEndNorm,
                  isStuttering: true,
                };
                return { readRel, isStuttering: true, muteGate: false };
              }

              const baseStart = Math.floor(sNorm0 * activeLoopSamples);
              const sliceLen = Math.max(
                512,
                Math.floor((sNorm1 - sNorm0) * activeLoopSamples)
              );
              const offsetSamples = posInSlice * sliceLen;
              const readRel = effectiveRev
                ? (((activeLoopSamples - 1 - baseStart - offsetSamples) %
                    activeLoopSamples) +
                    activeLoopSamples) %
                  activeLoopSamples
                : (baseStart + offsetSamples) % activeLoopSamples;
              lastActiveSliceInfo = {
                startNorm: sNorm0,
                endNorm: sNorm1,
                isStuttering: true,
              };
              return { readRel, isStuttering: true, muteGate: false };
            }

            // Mode B (🔇 ONLY / Gate Unselected) & Mode C (🎯 FX on Selected Slices):
            // Find which slice [bIdx] the playhead is currently inside
            let curSliceIdx = 0;
            for (let bIdx = 0; bIdx < sliceBounds.length - 1; bIdx++) {
              if (
                loopProg >= sliceBounds[bIdx] &&
                loopProg <= sliceBounds[bIdx + 1]
              ) {
                curSliceIdx = bIdx;
                break;
              }
            }
            const sNorm0 = sliceBounds[curSliceIdx] ?? 0;
            const sNorm1 = Math.max(
              sNorm0 + 0.02,
              sliceBounds[curSliceIdx + 1] ?? 1
            );
            const selPos = selSlicesArr.indexOf(curSliceIdx);
            const isSliceSelected = selPos >= 0;

            if (!isSliceSelected) {
              // Unselected slice: if 🔇 ONLY (gate) mode is active, mute unselected slices completely!
              lastActiveSliceInfo = {
                startNorm: sNorm0,
                endNorm: sNorm1,
                isStuttering: false,
              };
              return {
                readRel: relPos,
                isStuttering: false,
                muteGate: sliceSelectMode === "gate",
              };
            }

            // Selected slice! If Break Mode (CHOP / DRILL / AMEN / SHUF / TURN) is active, execute it on this selected slice!
            if (sttrMode !== "off") {
              const posInSlice = Math.min(
                0.999,
                Math.max(0, (loopProg - sNorm0) / Math.max(0.01, sNorm1 - sNorm0))
              );
              const { readRel, useStartNorm, useEndNorm } =
                evalSelectedSliceBreakFx(
                  curSliceIdx,
                  selPos,
                  posInSlice,
                  sNorm0,
                  sNorm1
                );
              lastActiveSliceInfo = {
                startNorm: useStartNorm,
                endNorm: useEndNorm,
                isStuttering: true,
              };
              return { readRel, isStuttering: true, muteGate: false };
            }

            lastActiveSliceInfo = {
              startNorm: sNorm0,
              endNorm: sNorm1,
              isStuttering: true,
            };
            return { readRel: relPos, isStuttering: false, muteGate: false };
          }

          // 2. Strict 16-Step 4/4 Tracker Breakbeat Sequencer (AMEN / CHOP / DRILL / SHUF / TURN)
          if (sttrMode !== "off") {
            const stepFloat = loopProg * 16;
            const step16 = Math.min(15, Math.max(0, Math.floor(stepFloat)));
            const posInStep = stepFloat - step16; // 0..1 inside this 16th-note step
            const cell = resolvedBar[step16];
            const { srcStep, fxCmd, phraseOriginSrc, stepsIntoPhrase } = cell;

            const sNorm0 = srcStep / 16;
            const sNorm1 = (srcStep + 1) / 16;

            // If this step is part of an unedited straight run from step 0..step16, return relPos directly!
            if (
              fxCmd === 0 &&
              phraseOriginSrc === 0 &&
              stepsIntoPhrase === step16 &&
              !stretchFit
            ) {
              lastActiveSliceInfo = {
                startNorm: sNorm0,
                endNorm: sNorm1,
                isStuttering: false,
              };
              return { readRel: relPos, isStuttering: false };
            }

            let readRel;
            if (fxCmd === 0) {
              // 09xx Phrase Offset: plays continuously from phraseOriginSrc across multi-step drum cells (e.g. "chicka-chicka" steps 6->7)
              const baseStart = step16Starts[phraseOriginSrc];
              const offsetSamples =
                (stepsIntoPhrase + posInStep) * oneStepSamples;
              readRel = effectiveRev
                ? (((activeLoopSamples - 1 - baseStart - offsetSamples) %
                    activeLoopSamples) +
                    activeLoopSamples) %
                  activeLoopSamples
                : (baseStart + offsetSamples) % activeLoopSamples;
            } else if (fxCmd === 1) {
              // E92 32nd-Note Double-Tap: splits the 16th note into two clean 32nd-note hits
              const baseStart = step16Starts[srcStep];
              const subProg = (posInStep * 2) % 1;
              const offsetSamples = subProg * (oneStepSamples * 0.5);
              readRel = effectiveRev
                ? (((activeLoopSamples - 1 - baseStart - offsetSamples) %
                    activeLoopSamples) +
                    activeLoopSamples) %
                  activeLoopSamples
                : (baseStart + offsetSamples) % activeLoopSamples;
            } else if (fxCmd === 2) {
              // E91 64th-Note Buzz Roll: splits the 16th note into four tight 64th-note hits
              const baseStart = step16Starts[srcStep];
              const subProg = (posInStep * 4) % 1;
              const offsetSamples = subProg * (oneStepSamples * 0.25);
              readRel = effectiveRev
                ? (((activeLoopSamples - 1 - baseStart - offsetSamples) %
                    activeLoopSamples) +
                    activeLoopSamples) %
                  activeLoopSamples
                : (baseStart + offsetSamples) % activeLoopSamples;
            } else if (fxCmd === 3) {
              // 0B0 Reverse Pickup Suck: plays slice srcStep in reverse across this 16th step into the next beat!
              const baseStart = step16Starts[srcStep];
              const offsetSamples = (1 - posInStep) * oneStepSamples;
              readRel = effectiveRev
                ? (((activeLoopSamples - 1 - baseStart - offsetSamples) %
                    activeLoopSamples) +
                    activeLoopSamples) %
                  activeLoopSamples
                : (baseStart + offsetSamples) % activeLoopSamples;
            } else {
              // fxCmd === 4 (02x Akai Pitch-Drop 32nd Roll) or fxCmd === 5 (01x Pitch-Rise 32nd Roll)
              const baseStart = step16Starts[srcStep];
              const halfIdx = posInStep < 0.5 ? 0 : 1;
              const subProg = (posInStep * 2) % 1;
              const rateMult =
                fxCmd === 4
                  ? halfIdx === 0
                    ? 0.92
                    : 0.82
                  : halfIdx === 0
                  ? 1.08
                  : 1.18;
              const offsetSamples =
                subProg * (oneStepSamples * 0.5) * rateMult;
              readRel = effectiveRev
                ? (((activeLoopSamples - 1 - baseStart - offsetSamples) %
                    activeLoopSamples) +
                    activeLoopSamples) %
                  activeLoopSamples
                : (baseStart + offsetSamples) % activeLoopSamples;
            }

            const isModifiedStep = srcStep !== step16 || fxCmd !== 0;
            lastActiveSliceInfo = {
              startNorm: sNorm0,
              endNorm: sNorm1,
              isStuttering: isModifiedStep,
            };
            return { readRel, isStuttering: isModifiedStep };
          }

          // 3. Per-Slice Time-Stretch (⇄ FIT) when sttrMode === "off"
          if (stretchFit && sliceBounds) {
            const slotFloat = loopProg * numSlices;
            const slotIdx = Math.min(
              numSlices - 1,
              Math.max(0, Math.floor(slotFloat))
            );
            const posInSlot = slotFloat - slotIdx;
            const sNorm0 = sliceBounds[slotIdx] ?? 0;
            const sNorm1 = Math.max(
              sNorm0 + 0.02,
              sliceBounds[slotIdx + 1] ?? 1
            );
            const sliceStartRel = Math.floor(sNorm0 * activeLoopSamples);
            const fullSliceSamples = Math.max(
              512,
              Math.floor((sNorm1 - sNorm0) * activeLoopSamples)
            );
            const warpedOff = posInSlot * fullSliceSamples;
            const readRel = effectiveRev
              ? Math.max(
                  0,
                  Math.min(
                    activeLoopSamples - 1,
                    sliceStartRel + fullSliceSamples - 1 - warpedOff
                  )
                )
              : Math.max(
                  0,
                  Math.min(activeLoopSamples - 1, sliceStartRel + warpedOff)
                );
            lastActiveSliceInfo = {
              startNorm: sNorm0,
              endNorm: sNorm1,
              isStuttering: false,
            };
            return { readRel, isStuttering: false };
          }

          return { readRel: relPos, isStuttering: false };
        };

        // Vintage Sampler DAC Bit-Depth & Sample-Rate Crunch (Akai S1000 16b/32k | S950 12b/22k | Amigo 8b/16.7k)
        const dacMode = currentTrk?.samplerDacMode || "hifi";
        const dacState = dacHoldStateRef.current[tid] || { phase: 0, held: 0 };
        dacHoldStateRef.current[tid] = dacState;
        const applySamplerDac = (inSample) => {
          if (dacMode === "hifi") return inSample;
          const targetSr =
            dacMode === "s1000"
              ? 32000
              : dacMode === "s950"
              ? 22050
              : 16726;
          const decim = Math.max(1, ctx.sampleRate / targetSr);
          dacState.phase += 1;
          if (dacState.phase >= decim) {
            dacState.phase -= decim;
            const drive =
              dacMode === "s1000"
                ? 1.25
                : dacMode === "s950"
                ? 1.34
                : 1.44;
            const driven = Math.tanh(inSample * drive) / Math.tanh(drive);
            const levels =
              dacMode === "s1000"
                ? 16384
                : dacMode === "s950"
                ? 512
                : 48;
            dacState.held = Math.round(driven * levels) / levels;
          }
          return dacState.held;
        };

        if (isSampleSource) {
          const ch0 = sampleBuf.getChannelData(0);
          const ch1 =
            sampleBuf.numberOfChannels > 1 ? sampleBuf.getChannelData(1) : null;
          const profile =
            SWELL_PROFILES[currentTrk?.swellProfileId] || SWELL_PROFILES.drone;
          const totalDurSec = activeLoopSamples / sampleBuf.sampleRate;
          const atkSec = Math.max(
            0.08,
            currentTrk?.attackSec ?? profile.defaultAttack
          );
          const atkFrac = Math.min(0.75, atkSec / Math.max(0.5, totalDurSec));
          const sus = Math.min(
            1,
            Math.max(0.05, currentTrk?.sustainLevel ?? profile.sustainLevel)
          );
          const useSwell = Boolean(currentTrk?.swellEnabled);

          const readWavAtRel = (rPos) => {
            const wrapped =
              (((rPos % activeLoopSamples) + activeLoopSamples) %
                activeLoopSamples);
            const absIdx = startSample + wrapped;
            const idx0 = Math.min(endSample - 1, Math.floor(absIdx));
            const frac = absIdx - idx0;
            const idx1 = idx0 + 1 >= endSample ? startSample : idx0 + 1;
            const s0 = ch1 ? (ch0[idx0] + ch1[idx0]) * 0.5 : ch0[idx0];
            const s1 = ch1 ? (ch0[idx1] + ch1[idx1]) * 0.5 : ch0[idx1];
            return (s0 + frac * (s1 - s0)) * 0.72;
          };

          for (let i = 0; i < inChan.length; i++) {
            const relPos =
              (((headPos - startSample + step) % activeLoopSamples) +
                activeLoopSamples) %
              activeLoopSamples;
            headPos = startSample + relPos;

            const { readRel, isStuttering, muteGate } =
              computeStutterReadRel(relPos);
            const readSamplePos = startSample + readRel;
            if (isStuttering) {
              lastStutterReadPos = readSamplePos;
            }

            // Smooth 96-sample (~2.1ms) gate envelope for 🔇 ONLY (Play Only Selected Slices) mode
            const targetGate = muteGate ? 0.0 : 1.0;
            xfState.gateGain += (targetGate - xfState.gateGain) * 0.032;
            if (xfState.gateGain < 0.0005 && muteGate) {
              xfState.gateGain = 0.0;
            }

            // Detect any slice jump / retrig discontinuity (> 48 samples) and trigger a 192-sample (4.3ms) dual-pointer crossfade!
            if (xfState.lastReadRel !== null) {
              const expectedNext =
                (((xfState.lastReadRel + step) % activeLoopSamples) +
                  activeLoopSamples) %
                activeLoopSamples;
              const jumpDist = Math.abs(readRel - expectedNext);
              if (jumpDist > 48 && jumpDist < activeLoopSamples - 48) {
                xfState.tailRel = expectedNext;
                xfState.xfadePos = 0;
              }
            }
            xfState.lastReadRel = readRel;

            let wavSample = readWavAtRel(readRel);
            if (xfState.xfadePos < 192) {
              const tailSample = readWavAtRel(xfState.tailRel);
              const alpha =
                0.5 - 0.5 * Math.cos(Math.PI * (xfState.xfadePos / 192));
              wavSample = tailSample * (1 - alpha) + wavSample * alpha;
              xfState.tailRel =
                (((xfState.tailRel + step) % activeLoopSamples) +
                  activeLoopSamples) %
                activeLoopSamples;
              xfState.xfadePos++;
            }

            wavSample *= xfState.gateGain;

            // Seamless 64-sample zero-crossing de-click at outer [startSample, endSample] loop wrap boundaries
            const edgeDist = Math.min(readRel, activeLoopSamples - 1 - readRel);
            if (edgeDist < 64) {
              wavSample *= Math.max(0, edgeDist / 64);
            }

            if (useSwell) {
              const normProgress = effectiveRev
                ? 1 - relPos / activeLoopSamples
                : relPos / activeLoopSamples;
              let env;
              if (normProgress < atkFrac) {
                const u = normProgress / Math.max(0.001, atkFrac);
                env = u * u;
              } else if (normProgress > 0.92) {
                env = sus * Math.max(0, (1 - normProgress) / 0.08);
              } else {
                const decProgress =
                  (normProgress - atkFrac) / Math.max(0.05, 0.92 - atkFrac);
                env = sus + (1 - sus) * Math.exp(-decProgress * 3.5);
              }
              wavSample *= env;
            }

            wavSample = applySamplerDac(wavSample);

            const liveIn = inChan[i] || 0;
            outChan[i] = Math.abs(liveIn) > 0.0005 ? liveIn : wavSample;
          }
        } else {
          for (let i = 0; i < inChan.length; i++) {
            const relPos =
              (((headPos - startSample + step) % activeLoopSamples) +
                activeLoopSamples) %
              activeLoopSamples;
            headPos = startSample + relPos;

            const { readRel, isStuttering, muteGate } =
              computeStutterReadRel(relPos);
            const readSamplePos = startSample + readRel;
            if (isStuttering) {
              lastStutterReadPos = readSamplePos;
            }

            const targetGate = muteGate ? 0.0 : 1.0;
            xfState.gateGain += (targetGate - xfState.gateGain) * 0.032;

            const idx0 = Math.min(endSample - 1, Math.floor(readSamplePos));
            const idx1 = idx0 + 1 >= endSample ? startSample : idx0 + 1;
            const frac = readSamplePos - idx0;
            const recordedSample =
              ((reel[idx0] || 0) * (1 - frac) + (reel[idx1] || 0) * frac) *
              xfState.gateGain;
            const liveSample = inChan[i] || 0;
            const erDepth = erodeDepthRef.current || 0;
            const erMode = erodeModeRef.current || "ero";
            const erState = erodeStateRef.current[tid];

            if (isArmed && Math.abs(liveSample) > 0.00001) {
              // Sound-on-sound magnetic tape overdub (scaled by ERODE / SOS depth)
              const oldLayerRetention =
                erDepth > 0.01
                  ? Math.max(0.68, 0.96 - erDepth * 0.24)
                  : sosDecayRef.current
                  ? 0.88
                  : 0.98;
              const combined =
                recordedSample * oldLayerRetention + liveSample * 0.88;
              const overdubbed = Math.tanh(combined * 0.9) / Math.tanh(0.9);
              reel[idx0] = overdubbed;
              if (erState) {
                erState.lpZ = overdubbed;
                erState.lastIdx = idx0;
              }
              outChan[i] = overdubbed;
            } else {
              // Continuous Pass-by-Pass Loop Erosion (SOS Fade | ERO Generation-Loss Oxide Darkening | DIS Basinski Disintegration)
              let agedSample = recordedSample;
              if (erDepth > 0.01 && !isStuttering && erState) {
                // Apply pass-level oxide aging once each time the read/write head steps onto a new reel sample index
                if (idx0 !== erState.lastIdx) {
                  erState.lastIdx = idx0;
                  const rawCell = reel[idx0] || 0;
                  if (Math.abs(rawCell) > 0.000005) {
                    if (erMode === "sos") {
                      // Pure Frippertronics Pass Decay: smoothly attenuates each loop generation
                      const passGain = 1.0 - erDepth * 0.000045;
                      reel[idx0] = rawCell * passGain;
                    } else if (erMode === "ero") {
                      // Generation-Loss Oxide Erosion: progressive 1-pole low-pass filtering + gentle pass fade on the reel buffer
                      const lpAlpha = 0.08 + erDepth * 0.54;
                      erState.lpZ =
                        erState.lpZ * lpAlpha + rawCell * (1 - lpAlpha);
                      const passGain = 1.0 - erDepth * 0.000028;
                      reel[idx0] = erState.lpZ * passGain;
                    } else {
                      // Basinski Disintegration (DIS): oxide darkening + slow organic magnetic flake dropouts
                      const lpAlpha = 0.12 + erDepth * 0.58;
                      erState.lpZ =
                        erState.lpZ * lpAlpha + rawCell * (1 - lpAlpha);
                      erState.dropPhase += 1;
                      if (erState.dropPhase > 2048) {
                        erState.dropPhase = 0;
                        if (Math.random() < erDepth * 0.22) {
                          erState.dropEnv = Math.max(
                            0.35,
                            1.0 - erDepth * (0.3 + Math.random() * 0.45)
                          );
                        } else {
                          erState.dropEnv = Math.min(
                            1.0,
                            erState.dropEnv + 0.18
                          );
                        }
                      }
                      const passGain =
                        (1.0 - erDepth * 0.000038) *
                        (0.9997 + 0.0003 * erState.dropEnv);
                      reel[idx0] = erState.lpZ * passGain;
                    }
                    agedSample = reel[idx0] * xfState.gateGain;
                  }
                }
              } else if (sosDecayRef.current && !isStuttering) {
                agedSample = recordedSample * 0.999985;
                reel[idx0] = agedSample;
              }
              outChan[i] = agedSample + liveSample;
            }
          }
        }

        tapeHeadPosRef.current[tid] = headPos;
        stutterDisplayPosRef.current[tid] = lastStutterReadPos;
        activeSliceDisplayRef.current[tid] = lastActiveSliceInfo;
      };

      const hpFilter = ctx.createBiquadFilter();
      hpFilter.type = "highpass";
      hpFilter.frequency.value = trk.hp;
      hpFilter.Q.value = 0.68;

      // Per-Track Harmonic Overtone Scanner (Flat 0dB unless HRM mode is active, where it scans warm 220–1550 Hz partials)
      const harmFilter = ctx.createBiquadFilter();
      harmFilter.type = "peaking";
      harmFilter.frequency.value = 660;
      harmFilter.Q.value = 1.35;
      harmFilter.gain.value = trk.autoSweepMode === "harm" ? 3.2 : 0.0;

      const lpFilter = ctx.createBiquadFilter();
      lpFilter.type = "lowpass";
      lpFilter.frequency.value = trk.lp;
      lpFilter.Q.value = 0.72;

      const panner = ctx.createStereoPanner
        ? ctx.createStereoPanner()
        : ctx.createGain();
      if (panner.pan) panner.pan.value = trk.pan;

      const volGain = ctx.createGain();
      volGain.gain.value = trk.volume;

      const fxSendLevel = Math.min(1, Math.max(0, trk.fxSend ?? 0));
      const fxSendGain = ctx.createGain();
      fxSendGain.gain.value = fxSendLevel;

      const dryBypassGain = ctx.createGain();
      dryBypassGain.gain.value = 1 - fxSendLevel;

      // Signal Chain: Synth/Mic Input -> Reel-to-Reel Tape Head -> HP -> Harmonic Overtone Scanner -> LP -> Pan -> Volume -> [Dry Direct + Master FX Send]
      inputGain.connect(tapeHead);
      tapeHead.connect(hpFilter);
      hpFilter.connect(harmFilter);
      harmFilter.connect(lpFilter);
      lpFilter.connect(panner);
      panner.connect(volGain);
      volGain.connect(fxSendGain);
      fxSendGain.connect(masterHpNode);
      volGain.connect(dryBypassGain);
      dryBypassGain.connect(subSonicGuard);

      trackNodesRef.current[tid] = {
        inputGain,
        tapeHead,
        hpFilter,
        harmFilter,
        lpFilter,
        panner,
        volGain,
        fxSendGain,
        dryBypassGain,
      };
    });

    return ctx;
  }, [
    delayMix,
    delayMode,
    flutterDepth,
    haloMode,
    masterEqHigh,
    masterEqLow,
    masterEqMid,
    masterHp,
    masterLp,
    masterSweep,
    masterSweepMode,
    masterVol,
    reverbMix,
    reverbMode,
    spatialMode,
    tapeAge,
    tapeSat,
    tapeSatMode,
  ]);

  // Decode built-in WAV / MP3 stems when needed
  const loadBuiltInWavForTrack = useCallback(
    async (trackId, url, fileName, waveformType = "wav") => {
      try {
        const ctx = ensureAudioEngine();
        const res = await fetch(url);
        const arr = await res.arrayBuffer();
        const decoded = await ctx.decodeAudioData(arr.slice(0));
        trackBuffersRef.current[trackId] = {
          forward: decoded,
          reversed: cloneAndReverseBuffer(ctx, decoded),
        };
        tapeHeadPosRef.current[trackId] = 0;
        const peaks = extractWaveformPeaks(decoded);
        const transients = detectBufferTransients(decoded);
        setTracks((prev) => {
          const next = prev.map((t) =>
            t.id === trackId
              ? {
                  ...t,
                  waveform: waveformType,
                  sampleName: fileName,
                  samplePeaks: peaks,
                  sampleTransients: transients,
                  sampleDurationSec: decoded.duration,
                  droneNotes:
                    t.samplePlayMode === "sampler"
                      ? t.droneNotes || []
                      : t.droneNotes && t.droneNotes.length
                      ? t.droneNotes
                      : [60],
                }
              : t
          );
          tracksRef.current = next;
          return next;
        });
      } catch (err) {
        console.error("Failed to load built-in WAV stem:", err);
      }
    },
    [ensureAudioEngine]
  );

  // Sync Per-Track Mute/Solo/Volume/FX Send/HP/LP/Pan with Web Audio Nodes
  useEffect(() => {
    const ctx = audioCtxRef.current;
    if (!ctx) return;
    const anySolo = tracks.some((t) => t.soloed);
    tracks.forEach((t) => {
      const nodes = trackNodesRef.current[t.id];
      if (!nodes) return;
      const audible = anySolo ? t.soloed && !t.muted : !t.muted;
      const targetVol = audible ? t.volume : 0;
      nodes.volGain.gain.setTargetAtTime(targetVol, ctx.currentTime, 0.03);
      const fxSendLevel = Math.min(1, Math.max(0, t.fxSend ?? 0));
      if (nodes.fxSendGain) {
        nodes.fxSendGain.gain.setTargetAtTime(
          fxSendLevel,
          ctx.currentTime,
          0.03
        );
      }
      if (nodes.dryBypassGain) {
        nodes.dryBypassGain.gain.setTargetAtTime(
          1 - fxSendLevel,
          ctx.currentTime,
          0.03
        );
      }
      if (nodes.harmFilter && t.autoSweepMode !== "harm") {
        nodes.harmFilter.gain.setTargetAtTime(0.0, ctx.currentTime, 0.04);
      }
      if (!t.autoSweepMode || t.autoSweepMode === "off") {
        nodes.hpFilter.frequency.setTargetAtTime(t.hp, ctx.currentTime, 0.03);
        nodes.lpFilter.frequency.setTargetAtTime(t.lp, ctx.currentTime, 0.03);
      }
      if (nodes.panner.pan) {
        nodes.panner.pan.setTargetAtTime(t.pan, ctx.currentTime, 0.03);
      }
    });
  }, [tracks]);

  // Real-Time Animated HP & LP Pot Rotation + Direct Filter Cutoff / Harmonic Overtone Modulation for Per-Track Auto-Sweep
  useEffect(() => {
    const timer = setInterval(() => {
      const nowSec = performance.now() / 1000;
      const ctx = audioCtxRef.current;
      const nextLive = {};
      let anyActive = false;

      tracksRef.current.forEach((t) => {
        const mode = t.autoSweepMode || "off";
        if (mode === "off") {
          nextLive[t.id] = { hp: t.hp, lp: t.lp };
          return;
        }
        anyActive = true;
        const cycleSec = Math.max(
          3,
          (t.autoSweepSec || 14) / Math.max(0.5, tapeSpeedRef.current || 1)
        );
        // Unique phase per track; XFD is inverted (180°) relative to Track 1 so Track 1 and Track 2 cross-weave!
        const phaseOffset =
          mode === "xfade"
            ? Math.PI
            : t.id === 1
            ? 0
            : t.id === 2
            ? Math.PI
            : t.id * 1.1;
        const lfo = Math.sin((nowSec * 2 * Math.PI) / cycleSec + phaseOffset);

        const lpSpan =
          mode === "deep"
            ? 6200
            : mode === "xfade"
            ? 4500
            : mode === "harm"
            ? 1100
            : 3800;
        const hpSpan =
          mode === "deep"
            ? 640
            : mode === "xfade"
            ? 420
            : mode === "harm"
            ? 140
            : 340;

        const modLp = Math.round(
          Math.min(15800, Math.max(240, t.lp + lfo * lpSpan))
        );
        const modHp = Math.round(
          Math.min(
            Math.max(80, modLp - 220),
            Math.max(20, t.hp + 160 - lfo * hpSpan)
          )
        );

        nextLive[t.id] = { hp: modHp, lp: modLp };

        if (ctx && trackNodesRef.current[t.id]) {
          const nodes = trackNodesRef.current[t.id];
          nodes.hpFilter.frequency.setTargetAtTime(
            modHp,
            ctx.currentTime,
            0.04
          );
          nodes.lpFilter.frequency.setTargetAtTime(
            modLp,
            ctx.currentTime,
            0.04
          );
          if (nodes.harmFilter) {
            if (mode === "harm") {
              // Upper overtone scan (440 Hz – 1600 Hz, avoiding both 200–350 Hz low-mid boom and 2.5–3.5 kHz piercing highs)
              const norm = (lfo + 1) * 0.5;
              const harmFreq = 440 * Math.pow(1600 / 440, norm);
              nodes.harmFilter.frequency.setTargetAtTime(
                harmFreq,
                ctx.currentTime,
                0.04
              );
              nodes.harmFilter.gain.setTargetAtTime(
                2.4,
                ctx.currentTime,
                0.05
              );
            } else {
              nodes.harmFilter.gain.setTargetAtTime(
                0.0,
                ctx.currentTime,
                0.05
              );
            }
          }
        }
      });

      if (anyActive) {
        setLiveTrackFilters(nextLive);
      }
    }, 45);

    return () => clearInterval(timer);
  }, []);

  // Sync Master Controls
  useEffect(() => {
    const ctx = audioCtxRef.current;
    if (!ctx) return;
    if (masterGainRef.current) {
      masterGainRef.current.gain.setTargetAtTime(
        masterVol,
        ctx.currentTime,
        0.03
      );
    }
    if (masterHpRef.current) {
      masterHpRef.current.frequency.setTargetAtTime(
        masterHp,
        ctx.currentTime,
        0.03
      );
    }
    if (masterLpRef.current) {
      masterLpRef.current.frequency.setTargetAtTime(
        masterLp,
        ctx.currentTime,
        0.03
      );
    }
    if (reverbWetRef.current) {
      reverbWetRef.current.gain.setTargetAtTime(
        reverbMix,
        ctx.currentTime,
        0.03
      );
    }
    if (delayWetRef.current) {
      delayWetRef.current.gain.setTargetAtTime(delayMix, ctx.currentTime, 0.03);
    }
    if (delayNode1Ref.current) {
      const targetTime =
        delayMode === "drift" ? 0.58 : delayMode === "multi" ? 0.38 : 0.42;
      delayNode1Ref.current.delayTime.setTargetAtTime(
        targetTime,
        ctx.currentTime,
        0.04
      );
    }
    if (delayFeedbackRef.current) {
      const targetFb =
        delayMode === "drift" ? 0.74 : delayMode === "multi" ? 0.58 : 0.5;
      delayFeedbackRef.current.gain.setTargetAtTime(
        targetFb,
        ctx.currentTime,
        0.03
      );
    }
    if (delayHead2GainRef.current) {
      delayHead2GainRef.current.gain.setTargetAtTime(
        delayMode === "multi" ? 0.55 : 0.0,
        ctx.currentTime,
        0.03
      );
    }
    if (tapeAgeFilterRef.current) {
      const targetCutoff = Math.max(900, 6800 - tapeAge * 5600);
      tapeAgeFilterRef.current.frequency.setTargetAtTime(
        targetCutoff,
        ctx.currentTime,
        0.04
      );
    }
    if (wowGainRef.current) {
      const targetFlutter = 0.0002 + flutterDepth * 0.0068;
      wowGainRef.current.gain.setTargetAtTime(
        targetFlutter,
        ctx.currentTime,
        0.04
      );
    }
    const warmthEq = getTapeWarmthEqParams(tapeSat, tapeSatMode);
    if (headBumpFilterRef.current) {
      headBumpFilterRef.current.frequency.setTargetAtTime(
        warmthEq.bodyFreq,
        ctx.currentTime,
        0.04
      );
      headBumpFilterRef.current.gain.setTargetAtTime(
        warmthEq.bodyGainDb,
        ctx.currentTime,
        0.04
      );
    }
    if (tapeDeEmphasisRef.current) {
      tapeDeEmphasisRef.current.frequency.setTargetAtTime(
        warmthEq.deEmpFreq,
        ctx.currentTime,
        0.04
      );
      tapeDeEmphasisRef.current.gain.setTargetAtTime(
        warmthEq.deEmpGainDb,
        ctx.currentTime,
        0.04
      );
    }
    if (tapeSatShaperRef.current) {
      tapeSatShaperRef.current.curve = createTanhSaturationCurve(
        tapeSat,
        tapeSatMode
      );
    }
    if (dimensionWetRef.current) {
      dimensionWetRef.current.gain.setTargetAtTime(
        spatialMode === "off" ? 0.0 : 0.44,
        ctx.currentTime,
        0.04
      );
    }
    if (orbitDepthRef.current) {
      orbitDepthRef.current.gain.setTargetAtTime(
        spatialMode === "orbit" ? 0.56 : 0.0,
        ctx.currentTime,
        0.04
      );
    }
    if (sympatheticWetRef.current) {
      const targetSymp =
        haloMode === "off" ? 0.0 : haloMode === "pure" ? 0.16 : 0.11;
      sympatheticWetRef.current.gain.setTargetAtTime(
        targetSymp,
        ctx.currentTime,
        0.05
      );
    }
    const sweepParams = getSweepModeParams(masterSweep, masterSweepMode);
    if (sweepFilterRef.current) {
      if (sweepFilterRef.current.type !== sweepParams.type) {
        sweepFilterRef.current.type = sweepParams.type;
      }
      sweepFilterRef.current.frequency.setTargetAtTime(
        sweepParams.baseFreq,
        ctx.currentTime,
        0.06
      );
      sweepFilterRef.current.Q.setTargetAtTime(
        sweepParams.q,
        ctx.currentTime,
        0.06
      );
      sweepFilterRef.current.gain.setTargetAtTime(
        sweepParams.gainDb,
        ctx.currentTime,
        0.06
      );
    }
    if (sweepLfoRef.current) {
      sweepLfoRef.current.frequency.setTargetAtTime(
        sweepParams.lfoHz,
        ctx.currentTime,
        0.06
      );
    }
    if (sweepDepthGainRef.current) {
      sweepDepthGainRef.current.gain.setTargetAtTime(
        sweepParams.centsDepth,
        ctx.currentTime,
        0.06
      );
    }
    if (masterEqLowRef.current) {
      masterEqLowRef.current.gain.setTargetAtTime(
        masterEqLow,
        ctx.currentTime,
        0.04
      );
    }
    if (masterEqMidRef.current) {
      masterEqMidRef.current.gain.setTargetAtTime(
        masterEqMid,
        ctx.currentTime,
        0.04
      );
    }
    if (masterEqHighRef.current) {
      masterEqHighRef.current.gain.setTargetAtTime(
        masterEqHigh,
        ctx.currentTime,
        0.04
      );
    }
  }, [
    delayMix,
    delayMode,
    flutterDepth,
    haloMode,
    masterEqHigh,
    masterEqLow,
    masterEqMid,
    masterHp,
    masterLp,
    masterSweep,
    masterSweepMode,
    masterVol,
    reverbMix,
    spatialMode,
    tapeAge,
    tapeSat,
    tapeSatMode,
  ]);

  // Swap Reverb Impulse Buffer when Reverb Mode changes (Plate / Spring / Hall / Mirage)
  useEffect(() => {
    if (
      convolverRef.current &&
      reverbBuffersRef.current &&
      reverbBuffersRef.current[reverbMode]
    ) {
      convolverRef.current.buffer = reverbBuffersRef.current[reverbMode];
    }
  }, [reverbMode]);

  // Trigger a Swell Synth Voice or Sample Voice on a Specific Track
  const triggerTrackVoice = useCallback(
    (track, midiNotes, durationSec = null) => {
      const ctx = ensureAudioEngine();
      const nodes = trackNodesRef.current[track.id];
      if (!nodes) return [];

      const profile =
        SWELL_PROFILES[track.swellProfileId] || SWELL_PROFILES.drone;
      const effectiveReverse =
        Boolean(track.reverse) !== Boolean(globalReverseRef.current);
      const now = ctx.currentTime;

      const atk = track.swellEnabled
        ? Math.max(
            0.08,
            (track.attackSec ?? profile.defaultAttack) / Math.max(0.5, tapeSpeed)
          )
        : 0.04;
      const dec = track.swellEnabled
        ? Math.max(0.08, track.decaySec ?? profile.decaySec)
        : 0.2;
      const sus = track.swellEnabled
        ? Math.min(1, Math.max(0.05, track.sustainLevel ?? profile.sustainLevel))
        : 0.85;
      const rel = track.swellEnabled
        ? Math.max(0.2, track.releaseSec ?? profile.releaseSec)
        : 0.4;
      const taperMode = track.taperMode || "lehle";

      // Synchronized Lehle VCA Velvet Low-Pass Filter + 96-Point Hall-Sensor dB Gain Curve
      const swellFilter = ctx.createBiquadFilter();
      swellFilter.type = "lowpass";
      const targetLp = Math.max(350, track.lp || 4200);
      if (track.swellEnabled) {
        const startCutoff = Math.min(140, targetLp * 0.14);
        const filterCurve = buildLehleFilterCurve(
          startCutoff,
          targetLp,
          taperMode
        );
        try {
          swellFilter.frequency.setValueCurveAtTime(
            filterCurve,
            now,
            Math.max(0.12, atk)
          );
        } catch {
          swellFilter.frequency.setValueAtTime(startCutoff, now);
          swellFilter.frequency.exponentialRampToValueAtTime(
            targetLp,
            now + Math.max(0.12, atk)
          );
        }
      } else {
        swellFilter.frequency.setValueAtTime(targetLp, now);
      }

      const voiceEnv = ctx.createGain();

      if (durationSec && !track.swellEnabled) {
        // Immediate full-clarity loop playback when SWELL is OFF (ideal for dropped .WAV / Mic stems forward or reversed)
        voiceEnv.gain.setValueAtTime(0.42, now);
        voiceEnv.gain.setValueAtTime(
          0.42,
          now + Math.max(0.05, durationSec - 0.04)
        );
        voiceEnv.gain.linearRampToValueAtTime(0.0001, now + durationSec + 0.04);
      } else if (durationSec) {
        // Scheduled loop voice with Swell ON: supports meditative breathing gaps (track.breathGapRatio) so swells inhale, exhale, and rest in silence
        const gapRatio = Math.min(0.65, Math.max(0, track.breathGapRatio || 0));
        const activeSpanSec = Math.max(1.5, durationSec * (1 - gapRatio));
        const effectiveAtk = Math.min(atk, activeSpanSec * 0.55);
        const effectiveDec = Math.min(dec, activeSpanSec * 0.2);
        const curveDur = Math.max(0.15, effectiveAtk + effectiveDec);
        const vcaCurve = buildLehleVcaGainCurve(
          effectiveAtk,
          effectiveDec,
          0.28,
          sus,
          taperMode
        );
        try {
          voiceEnv.gain.setValueCurveAtTime(vcaCurve, now, curveDur);
          const releaseStart = Math.max(
            now + curveDur + 0.02,
            now +
              activeSpanSec -
              Math.min(Math.max(2.0, rel * 0.7), activeSpanSec * 0.35)
          );
          voiceEnv.gain.setValueAtTime(0.28 * sus, releaseStart);
          voiceEnv.gain.exponentialRampToValueAtTime(
            0.00002,
            now + activeSpanSec
          );
        } catch {
          voiceEnv.gain.setValueAtTime(0.00002, now);
          voiceEnv.gain.exponentialRampToValueAtTime(0.28, now + effectiveAtk);
        }
      } else if (track.swellEnabled) {
        // Live Lehle VCA Volume Pedal Swell: starts at -94 dB (0.00002) silence and sweeps along the 96-point VCA dB curve
        const vcaCurve = buildLehleVcaGainCurve(
          atk,
          dec,
          0.28,
          sus,
          taperMode
        );
        try {
          voiceEnv.gain.setValueCurveAtTime(
            vcaCurve,
            now,
            Math.max(0.15, atk + dec)
          );
        } catch {
          voiceEnv.gain.setValueAtTime(0.00002, now);
          voiceEnv.gain.exponentialRampToValueAtTime(0.28, now + atk);
        }
      } else {
        voiceEnv.gain.setValueAtTime(0.32, now);
        voiceEnv.gain.linearRampToValueAtTime(0.36, now + 0.04);
      }

      swellFilter.connect(voiceEnv);
      voiceEnv.connect(nodes.inputGain);
      const voiceInput = swellFilter;
      const sources = [];
      const trackPitchRatio = Math.pow(2, (track.pitchSemitones || 0) / 12);

      // If track is in WAV, Mic Sample, Built-In 808 Sub WAV, or Primeval Forest MP3 mode and has a decoded buffer
      // 808 Sub-Basses (bukem808, glrsub, bukemreese) voice monophonically on the root note so basslines stay pure & tight!
      const bufEntry =
        trackBuffersRef.current[track.id] ||
        builtIn808BuffersRef.current[track.waveform];
      if (isSampleWaveform(track.waveform) && bufEntry && bufEntry.forward) {
        const is808Sub =
          track.waveform === "bukem808" ||
          track.waveform === "glrsub" ||
          track.waveform === "bukemreese";
        const noteList =
          Array.isArray(midiNotes) && midiNotes.length > 0
            ? is808Sub
              ? [midiNotes[0]]
              : midiNotes
            : [60];
        noteList.forEach((midi) => {
          const src = ctx.createBufferSource();
          src.buffer = effectiveReverse ? bufEntry.reversed : bufEntry.forward;
          const semitoneRatio = Math.pow(2, (midi - 60) / 12);
          src.playbackRate.value = tapeSpeed * semitoneRatio * trackPitchRatio;
          src.loop = true;

          const sampleNoteGain = ctx.createGain();
          sampleNoteGain.gain.value = 0.85 / Math.sqrt(noteList.length);

          src.connect(sampleNoteGain);
          sampleNoteGain.connect(voiceInput);
          src.start(now);
          if (durationSec) {
            src.stop(now + durationSec + 0.1);
          }
          sources.push(src);
        });
      } else if (
        track.waveform === "noise" ||
        track.waveform === "whitenoise" ||
        track.waveform === "whiterain" ||
        track.waveform === "storm" ||
        track.waveform === "vinyl" ||
        track.waveform === "forest"
      ) {
        // Whisper-Calibrated Pure Noise & Delicate Atmosphere Generators (Controlled by Keyboard + Track PITCH)
        const rootMidi = midiNotes[0] || 60;
        const keyRatio = Math.pow(2, (rootMidi - 60) / 24);
        const pitchRatio = Math.min(
          4.0,
          Math.max(0.22, keyRatio * trackPitchRatio)
        );

        if (track.waveform === "noise") {
          // 1. BROWN NOISE (WARM): Pure, silky -6dB/oct Brownian warmth at a delicate ambient level
          const brownSrc = ctx.createBufferSource();
          brownSrc.buffer =
            brownBufferRef.current || noiseBufferRef.current;
          brownSrc.loop = true;
          brownSrc.playbackRate.value =
            tapeSpeed * Math.min(2.5, Math.max(0.3, pitchRatio));

          const brownLp = ctx.createBiquadFilter();
          brownLp.type = "lowpass";
          brownLp.frequency.value = Math.min(2400, Math.max(90, 420 * pitchRatio));
          brownLp.Q.value = 0.42;

          const brownGain = ctx.createGain();
          brownGain.gain.value = 0.24;

          brownSrc.connect(brownLp);
          brownLp.connect(brownGain);
          brownGain.connect(voiceInput);
          brownSrc.start(now);
          if (durationSec) brownSrc.stop(now + durationSec + 0.1);
          sources.push(brownSrc);
        } else if (track.waveform === "whitenoise") {
          // 2. WHITE NOISE (SILK AIR): Whisper-soft high-altitude air shimmer
          const whiteSrc = ctx.createBufferSource();
          whiteSrc.buffer =
            whiteBufferRef.current || noiseBufferRef.current;
          whiteSrc.loop = true;
          whiteSrc.playbackRate.value =
            tapeSpeed * Math.min(2.5, Math.max(0.35, pitchRatio));

          const whiteHp = ctx.createBiquadFilter();
          whiteHp.type = "highpass";
          whiteHp.frequency.value = Math.min(1800, Math.max(80, 260 * pitchRatio));
          whiteHp.Q.value = 0.4;

          const whiteLp = ctx.createBiquadFilter();
          whiteLp.type = "lowpass";
          whiteLp.frequency.value = Math.min(7500, Math.max(450, 2800 * pitchRatio));
          whiteLp.Q.value = 0.42;

          const whiteGain = ctx.createGain();
          whiteGain.gain.value = 0.18;

          whiteSrc.connect(whiteHp);
          whiteHp.connect(whiteLp);
          whiteLp.connect(whiteGain);
          whiteGain.connect(voiceInput);
          whiteSrc.start(now);
          if (durationSec) whiteSrc.stop(now + durationSec + 0.1);
          sources.push(whiteSrc);
        } else if (track.waveform === "whiterain" || track.waveform === "forest") {
          // 3. PINK RAIN (SOFT WASH): Delicate -3dB/oct rainfall & 9s breeze LFO
          const surfSrc = ctx.createBufferSource();
          surfSrc.buffer = noiseBufferRef.current;
          surfSrc.loop = true;
          surfSrc.playbackRate.value =
            tapeSpeed * Math.min(2.2, Math.max(0.35, pitchRatio));

          const surfLp = ctx.createBiquadFilter();
          surfLp.type = "lowpass";
          surfLp.frequency.value = Math.min(4200, Math.max(240, 1050 * pitchRatio));
          surfLp.Q.value = 0.42;

          const surfLfo = ctx.createOscillator();
          surfLfo.type = "sine";
          surfLfo.frequency.value = 0.11;
          const surfLfoGain = ctx.createGain();
          surfLfoGain.gain.value = 450;
          surfLfo.connect(surfLfoGain);
          surfLfoGain.connect(surfLp.detune);
          surfLfo.start(now);
          if (durationSec) surfLfo.stop(now + durationSec + 0.1);
          sources.push(surfLfo);

          const surfGain = ctx.createGain();
          surfGain.gain.value = 0.22;

          surfSrc.connect(surfLp);
          surfLp.connect(surfGain);
          surfGain.connect(voiceInput);
          surfSrc.start(now);
          if (durationSec) surfSrc.stop(now + durationSec + 0.1);
          sources.push(surfSrc);
        } else if (track.waveform === "storm") {
          // 4. DISTANT STORM (SUBTLE): Whisper-soft rainfall + sparse, gentle distant thunder swells (-12 dB tamed)
          const thunderSrc = ctx.createBufferSource();
          thunderSrc.buffer =
            thunderBufferRef.current || brownBufferRef.current;
          thunderSrc.loop = true;
          thunderSrc.playbackRate.value =
            tapeSpeed * Math.min(2.0, Math.max(0.35, pitchRatio));

          const thunderLp = ctx.createBiquadFilter();
          thunderLp.type = "lowpass";
          thunderLp.frequency.value = Math.min(260, Math.max(45, 92 * pitchRatio));
          thunderLp.Q.value = 0.45;

          const thunderGain = ctx.createGain();
          thunderGain.gain.value = 0.24; // Subtle distant horizon rumble — never overpowering

          thunderSrc.connect(thunderLp);
          thunderLp.connect(thunderGain);
          thunderGain.connect(voiceInput);
          thunderSrc.start(now);
          if (durationSec) thunderSrc.stop(now + durationSec + 0.1);
          sources.push(thunderSrc);

          const rainSrc = ctx.createBufferSource();
          rainSrc.buffer = noiseBufferRef.current;
          rainSrc.loop = true;
          rainSrc.playbackRate.value =
            tapeSpeed * Math.min(2.2, Math.max(0.4, pitchRatio));

          const rainHp = ctx.createBiquadFilter();
          rainHp.type = "highpass";
          rainHp.frequency.value = 220;
          rainHp.Q.value = 0.4;

          const rainLp = ctx.createBiquadFilter();
          rainLp.type = "lowpass";
          rainLp.frequency.value = Math.min(3600, Math.max(350, 1200 * pitchRatio));
          rainLp.Q.value = 0.4;

          const rainGain = ctx.createGain();
          rainGain.gain.value = 0.16;

          rainSrc.connect(rainHp);
          rainHp.connect(rainLp);
          rainLp.connect(rainGain);
          rainGain.connect(voiceInput);
          rainSrc.start(now);
          if (durationSec) rainSrc.stop(now + durationSec + 0.1);
          sources.push(rainSrc);
        } else {
          // 5. VINYL & TAPE DUST: Warm Analog Bias Air + Soft Filtered Campfire/Vinyl Crackle
          const vinylSrc = ctx.createBufferSource();
          vinylSrc.buffer = vinylBufferRef.current || noiseBufferRef.current;
          vinylSrc.loop = true;
          vinylSrc.playbackRate.value =
            tapeSpeed * Math.min(2.2, Math.max(0.35, pitchRatio));

          const vinylLp = ctx.createBiquadFilter();
          vinylLp.type = "lowpass";
          vinylLp.frequency.value = Math.min(3200, Math.max(300, 1450 * pitchRatio));
          vinylLp.Q.value = 0.45;

          const vinylGain = ctx.createGain();
          vinylGain.gain.value = 0.24;

          vinylSrc.connect(vinylLp);
          vinylLp.connect(vinylGain);
          vinylGain.connect(voiceInput);
          vinylSrc.start(now);
          if (durationSec) vinylSrc.stop(now + durationSec + 0.1);
          sources.push(vinylSrc);
        }
      } else if (!isSampleWaveform(track.waveform)) {
        // Polyphonic Synth & Organic Ambient Voices (Ambient Guitar, E-Bow, Crystal Glass, Singing Bowl, Felt Piano, Shruti Harmonium, Super Saw, Saw, Square, Triangle, Sine)
        midiNotes.forEach((midi) => {
          const freq = midiToFreq(midi) * tapeSpeed * trackPitchRatio;
          // Gentle low-end headroom contour (<155 Hz) so rising sub/bass swells stay pillowy & relaxing without booming
          const lowFreqScale =
            freq < 155
              ? 0.68 + 0.32 * Math.max(0, (freq - 45) / 110)
              : 1.0;

          if (track.waveform === "singingbowl") {
            // Tibetan Singing Bowl (Yoga Sound Bath): Pure rounded sine fundamental + slowly undulating 0.6Hz rim harmonics through a warm 900Hz filter
            const bowlFilter = ctx.createBiquadFilter();
            bowlFilter.type = "lowpass";
            bowlFilter.frequency.value = Math.min(1150, Math.max(380, freq * 3.4));
            bowlFilter.Q.value = 0.55;
            bowlFilter.connect(voiceInput);

            [
              { ratio: 1.0, type: "sine", detune: -2.2, level: 0.38 },
              { ratio: 1.0, type: "sine", detune: 2.2, level: 0.34 },
              { ratio: 2.0, type: "sine", detune: 3.5, level: 0.14 },
              { ratio: 2.756, type: "sine", detune: -3.5, level: 0.065 }, // Classic singing-bowl rim overtone
            ].forEach((part) => {
              const osc = ctx.createOscillator();
              osc.type = part.type;
              osc.frequency.value = Math.min(8000, freq * part.ratio);
              osc.detune.value = part.detune;
              const g = ctx.createGain();
              g.gain.value =
                (part.level * lowFreqScale) / Math.sqrt(midiNotes.length);
              osc.connect(g);
              g.connect(bowlFilter);
              osc.start(now);
              if (durationSec) osc.stop(now + durationSec + 0.1);
              sources.push(osc);
            });
          } else if (track.waveform === "feltpiano") {
            // Warm Felt Piano / Velvet Rhodes: Wool-damped sine & soft triangle overtones with zero harshness
            const feltFilter = ctx.createBiquadFilter();
            feltFilter.type = "lowpass";
            feltFilter.frequency.value = Math.min(1250, Math.max(420, freq * 3.8));
            feltFilter.Q.value = 0.5;
            feltFilter.connect(voiceInput);

            [
              { ratio: 1.0, type: "sine", detune: -3, level: 0.4 },
              { ratio: 1.0, type: "triangle", detune: 3, level: 0.18 },
              { ratio: 2.0, type: "sine", detune: 2, level: 0.12 },
              { ratio: 3.0, type: "sine", detune: -2, level: 0.045 },
            ].forEach((part) => {
              const osc = ctx.createOscillator();
              osc.type = part.type;
              osc.frequency.value = Math.min(8000, freq * part.ratio);
              osc.detune.value = part.detune;
              const g = ctx.createGain();
              g.gain.value =
                (part.level * lowFreqScale) / Math.sqrt(midiNotes.length);
              osc.connect(g);
              g.connect(feltFilter);
              osc.start(now);
              if (durationSec) osc.stop(now + durationSec + 0.1);
              sources.push(osc);
            });
          } else if (track.waveform === "harmonium") {
            // Shruti Box / Warm Yoga Reed Harmonium: Soft wooden-bellows fifth (1.5f) & octave (2.0f) harmonic warmth
            const reedFilter = ctx.createBiquadFilter();
            reedFilter.type = "lowpass";
            reedFilter.frequency.value = Math.min(1100, Math.max(360, freq * 3.2));
            reedFilter.Q.value = 0.6;
            reedFilter.connect(voiceInput);

            [
              { ratio: 1.0, type: "triangle", detune: -4, level: 0.34 },
              { ratio: 1.0, type: "sine", detune: 4, level: 0.34 },
              { ratio: 1.4983, type: "sine", detune: -2, level: 0.13 }, // Pure 5th reed partial
              { ratio: 2.0, type: "sine", detune: 3, level: 0.14 },
            ].forEach((part) => {
              const osc = ctx.createOscillator();
              osc.type = part.type;
              osc.frequency.value = Math.min(8000, freq * part.ratio);
              osc.detune.value = part.detune;
              const g = ctx.createGain();
              g.gain.value =
                (part.level * lowFreqScale) / Math.sqrt(midiNotes.length);
              osc.connect(g);
              g.connect(reedFilter);
              osc.start(now);
              if (durationSec) osc.stop(now + durationSec + 0.1);
              sources.push(osc);
            });
          } else if (track.waveform === "ambguitar") {
            // Perry Frank Style Neck-Pickup Electric Guitar Swell (Warm Fundamental + 2nd/3rd Tube Harmonics + Chorus Detune)
            const guitarBody = ctx.createBiquadFilter();
            guitarBody.type = "lowpass";
            guitarBody.frequency.value = Math.min(3400, Math.max(650, freq * 5.2));
            guitarBody.Q.value = 0.75;
            guitarBody.connect(voiceInput);

            [
              { ratio: 1.0, type: "triangle", detune: -5, level: 0.44 },
              { ratio: 1.0, type: "sine", detune: 5, level: 0.38 },
              { ratio: 2.0, type: "sine", detune: -3, level: 0.22 },
              { ratio: 3.0, type: "triangle", detune: 4, level: 0.09 },
            ].forEach((part) => {
              const osc = ctx.createOscillator();
              osc.type = part.type;
              osc.frequency.value = Math.min(12000, freq * part.ratio);
              osc.detune.value = part.detune;
              const g = ctx.createGain();
              g.gain.value =
                (part.level * lowFreqScale) / Math.sqrt(midiNotes.length);
              osc.connect(g);
              g.connect(guitarBody);
              osc.start(now);
              if (durationSec) osc.stop(now + durationSec + 0.1);
              sources.push(osc);
            });
          } else if (track.waveform === "ebow") {
            // E-Bow Infinite Magnetic Bowed String (Singing 1st/2nd/3rd/5th Harmonics + Gentle Expressive Vibrato)
            const ebowBody = ctx.createBiquadFilter();
            ebowBody.type = "peaking";
            ebowBody.frequency.value = Math.min(2800, Math.max(400, freq * 2.0));
            ebowBody.Q.value = 1.1;
            ebowBody.gain.value = 3.2;
            ebowBody.connect(voiceInput);

            const vibLfo = ctx.createOscillator();
            vibLfo.type = "sine";
            vibLfo.frequency.value = 4.1;
            const vibGain = ctx.createGain();
            vibGain.gain.value = 5.5;
            vibLfo.connect(vibGain);
            vibLfo.start(now);
            if (durationSec) vibLfo.stop(now + durationSec + 0.1);
            sources.push(vibLfo);

            [
              { ratio: 1.0, type: "sine", detune: 0, level: 0.42 },
              { ratio: 2.0, type: "triangle", detune: 4, level: 0.34 },
              { ratio: 3.0, type: "sine", detune: -4, level: 0.18 },
              { ratio: 5.0, type: "sine", detune: 2, level: 0.05 },
            ].forEach((part) => {
              const osc = ctx.createOscillator();
              osc.type = part.type;
              osc.frequency.value = Math.min(12000, freq * part.ratio);
              osc.detune.value = part.detune;
              vibGain.connect(osc.detune);
              const g = ctx.createGain();
              g.gain.value =
                (part.level * lowFreqScale) / Math.sqrt(midiNotes.length);
              osc.connect(g);
              g.connect(ebowBody);
              osc.start(now);
              if (durationSec) osc.stop(now + durationSec + 0.1);
              sources.push(osc);
            });
          } else if (track.waveform === "glassbell") {
            // Crystal Glass Rhodes / Celesta Harmonics (Pure Sine/Triangle + Shimmering Overtone Chime)
            [
              { ratio: 1.0, type: "sine", detune: -3, level: 0.48 },
              { ratio: 1.0, type: "triangle", detune: 3, level: 0.26 },
              { ratio: 2.0, type: "sine", detune: 5, level: 0.2 },
              { ratio: 3.0, type: "sine", detune: -5, level: 0.09 },
            ].forEach((part) => {
              const osc = ctx.createOscillator();
              osc.type = part.type;
              osc.frequency.value = Math.min(12000, freq * part.ratio);
              osc.detune.value = part.detune;
              const g = ctx.createGain();
              g.gain.value =
                (part.level * lowFreqScale) / Math.sqrt(midiNotes.length);
              osc.connect(g);
              g.connect(voiceInput);
              osc.start(now);
              if (durationSec) osc.stop(now + durationSec + 0.1);
              sources.push(osc);
            });
          } else if (track.waveform === "supersaw") {
            [-14, 0, 14].forEach((detuneCents) => {
              const osc = ctx.createOscillator();
              osc.type = "sawtooth";
              osc.frequency.value = freq;
              osc.detune.value = detuneCents;
              const g = ctx.createGain();
              g.gain.value =
                (0.32 * lowFreqScale) / Math.sqrt(midiNotes.length);
              osc.connect(g);
              g.connect(voiceInput);
              osc.start(now);
              if (durationSec) osc.stop(now + durationSec + 0.1);
              sources.push(osc);
            });
          } else if (track.waveform === "sine") {
            // Calibrated Sine / Sub with subtle 2nd-harmonic warmth so low bass notes translate cleanly on laptop speakers without cone rattle
            const osc = ctx.createOscillator();
            osc.type = "sine";
            osc.frequency.value = freq;
            const g = ctx.createGain();
            g.gain.value =
              (0.32 * lowFreqScale) / Math.sqrt(midiNotes.length);
            osc.connect(g);
            g.connect(voiceInput);
            osc.start(now);
            if (durationSec) osc.stop(now + durationSec + 0.1);
            sources.push(osc);

            const warmOvertone = ctx.createOscillator();
            warmOvertone.type = "sine";
            warmOvertone.frequency.value = Math.min(12000, freq * 2.0);
            const wg = ctx.createGain();
            wg.gain.value =
              (0.065 * lowFreqScale) / Math.sqrt(midiNotes.length);
            warmOvertone.connect(wg);
            wg.connect(voiceInput);
            warmOvertone.start(now);
            if (durationSec) warmOvertone.stop(now + durationSec + 0.1);
            sources.push(warmOvertone);
          } else {
            const osc = ctx.createOscillator();
            osc.type = track.waveform;
            osc.frequency.value = freq;
            const g = ctx.createGain();
            g.gain.value =
              (0.42 * lowFreqScale) / Math.sqrt(midiNotes.length);
            osc.connect(g);
            g.connect(voiceInput);
            osc.start(now);
            if (durationSec) osc.stop(now + durationSec + 0.1);
            sources.push(osc);
          }

          // Cosmic Ear Candy: Astral Harmonic Shimmer & Sub-Octave Halo Generator (Scaled by Track FX Send)
          const trkFxSend = Math.min(1, Math.max(0, track.fxSend ?? 0));
          if (haloMode !== "off" && trkFxSend > 0.01) {
            const haloFilter = ctx.createBiquadFilter();
            haloFilter.type = "lowpass";
            haloFilter.frequency.value = 1350; // Warm velvet high-cut so shimmer is soft, rounded, and never piercing
            haloFilter.connect(voiceInput);

            const spawnHaloOsc = (ratio, type, level, detune = 6) => {
              const hOsc = ctx.createOscillator();
              hOsc.type = type;
              hOsc.frequency.value = Math.min(12000, Math.max(46, freq * ratio));
              hOsc.detune.value = detune;
              const hGain = ctx.createGain();
              hGain.gain.value =
                (level * trkFxSend) / Math.sqrt(midiNotes.length);
              hOsc.connect(hGain);
              hGain.connect(haloFilter);
              hOsc.start(now);
              if (durationSec) hOsc.stop(now + durationSec + 0.1);
              sources.push(hOsc);
            };

            if (haloMode === "oct") {
              spawnHaloOsc(2.0, "sine", 0.16, 6);
              spawnHaloOsc(2.0, "sine", 0.12, -6);
            } else if (haloMode === "fifth") {
              spawnHaloOsc(1.4983, "sine", 0.15, 5); // +7st Perfect Fifth
              spawnHaloOsc(2.9966, "sine", 0.075, -5); // +19st Twelfth
            } else if (haloMode === "abyss") {
              // Frequency-aware sub-octave taper: reduces -12st sub level when fundamental is already low (<160 Hz) so laptop speakers never clip
              const subScale = Math.min(1.0, Math.max(0.18, (freq - 75) / 110));
              spawnHaloOsc(0.5, "sine", 0.16 * subScale, -4); // -12st Deep Sub-Octave Foundation
              spawnHaloOsc(2.0, "sine", 0.14, 6); // +12st Warm Shimmer Halo
            } else if (haloMode === "pure") {
              // Soft Singing-Bowl Natural Overtone Series (Just Intonation Pure Sines: 1.5f Fifth, 2f Octave, 3f Twelfth)
              spawnHaloOsc(1.5, "sine", 0.14, -4);
              spawnHaloOsc(2.0, "sine", 0.13, 4);
              spawnHaloOsc(3.0, "sine", 0.075, -5);
            }
          }
        });
      }

      return [{ voiceEnv, sources, rel }];
    },
    [ensureAudioEngine, haloMode, tapeSpeed]
  );

  // Stop all active tape loop voices and per-track asynchronous timers
  const stopAllLoopVoices = useCallback(() => {
    Object.values(trackLoopTimersRef.current).forEach((tmr) =>
      clearInterval(tmr)
    );
    trackLoopTimersRef.current = {};
    Object.values(activeLoopSourcesRef.current).forEach((voiceList) => {
      voiceList.forEach((v) => {
        try {
          v.sources.forEach((s) => s.stop());
          v.voiceEnv.disconnect();
        } catch {
          // ignore
        }
      });
    });
    activeLoopSourcesRef.current = {};
  }, []);

  // Compute the next evolved chord voicing for a track when ✨ EVOLVE is active
  const getEvolvedNotesForTrack = useCallback((trk, stepIdx) => {
    if (Array.isArray(trk.evolveChords) && trk.evolveChords.length > 0) {
      return trk.evolveChords[stepIdx % trk.evolveChords.length];
    }
    const base = trk.droneNotes || [];
    if (base.length <= 1) return base;
    // Gentle 4-step ambient diatonic/modal drift for any user or preset chord
    const shifts = [0, -2, 3, -4];
    const shift = shifts[stepIdx % shifts.length];
    return base.map((m) => m + shift);
  }, []);

  // Trigger a full tape loop cycle across all 4 tracks (supports ∞ ASYNC per-track prime loop lengths & ✨ EVOLVE chord drift)
  const triggerTapeCycle = useCallback(() => {
    stopAllLoopVoices();
    const isAsync = asyncReelsRef.current;

    tracksRef.current.forEach((trk) => {
      const isContinuousStem =
        isStemWaveform(trk.waveform) && trk.samplePlayMode !== "sampler";
      if (!isContinuousStem && trk.droneNotes && trk.droneNotes.length > 0) {
        const hasPhraseCycle =
          Boolean(trk.phraseSec) && trk.phraseSec < loopLengthSec;
        const trkDur = hasPhraseCycle
          ? trk.phraseSec
          : getTrackEffectiveLoopSec(trk.id, loopLengthSec, isAsync);
        const stepIdx = trackChordStepRef.current[trk.id] || 0;
        const notesToPlay = evolveHarmonyRef.current
          ? getEvolvedNotesForTrack(trk, stepIdx)
          : trk.droneNotes;

        activeLoopSourcesRef.current[trk.id] = triggerTrackVoice(
          trk,
          notesToPlay,
          trkDur
        );

        // When ∞ ASYNC is active or a track has sub-loop phraseSec (e.g. 15s chord swells across a 60s tape), run its own independent phrase timer
        if (isAsync || hasPhraseCycle) {
          trackLoopTimersRef.current[trk.id] = setInterval(() => {
            if (!isPlayingRef.current) return;
            const prevVoices = activeLoopSourcesRef.current[trk.id] || [];
            prevVoices.forEach((v) => {
              try {
                v.sources.forEach((s) => s.stop());
                v.voiceEnv.disconnect();
              } catch {
                // ignore
              }
            });

            const latestTrk = tracksRef.current.find((t) => t.id === trk.id);
            if (!latestTrk || !latestTrk.droneNotes?.length) return;

            if (evolveHarmonyRef.current) {
              const stepMod =
                Array.isArray(latestTrk.evolveChords) &&
                latestTrk.evolveChords.length > 0
                  ? latestTrk.evolveChords.length
                  : 4;
              trackChordStepRef.current[trk.id] =
                ((trackChordStepRef.current[trk.id] || 0) + 1) % stepMod;
            }
            const nextStep = trackChordStepRef.current[trk.id] || 0;
            const nextNotes = evolveHarmonyRef.current
              ? getEvolvedNotesForTrack(latestTrk, nextStep)
              : latestTrk.droneNotes;

            activeLoopSourcesRef.current[trk.id] = triggerTrackVoice(
              latestTrk,
              nextNotes,
              trkDur
            );
          }, trkDur * 1000);
        }
      }
    });
  }, [
    getEvolvedNotesForTrack,
    loopLengthSec,
    stopAllLoopVoices,
    triggerTrackVoice,
  ]);

  // Transport Play / Stop Loop Engine (Tape Read/Write Head handles audio playback of recorded keys & WAV/Mic buffers!)
  useEffect(() => {
    if (!isPlaying) {
      stopAllLoopVoices();
      return;
    }

    triggerTapeCycle();
    loopStartTimestampRef.current =
      performance.now() - elapsedRef.current * 1000;

    const interval = setInterval(() => {
      const nowMs = performance.now();
      const rawSec = (nowMs - loopStartTimestampRef.current) / 1000;
      if (rawSec >= loopLengthSec) {
        if (loopEnabled) {
          const activeRecIds = Object.keys(activeKeyRecRef.current);
          if (activeRecIds.length > 0) {
            setTracks((prev) =>
              prev.map((t) => {
                const rec = activeKeyRecRef.current[t.id];
                if (!rec) return t;
                const newSegId = `seg-${Date.now()}-${t.id}`;
                activeKeyRecRef.current[t.id] = {
                  ...rec,
                  segId: newSegId,
                  startSec: 0,
                };
                return {
                  ...t,
                  recordedSegments: [
                    ...(t.recordedSegments || []).map((s) =>
                      s.id === rec.segId
                        ? { ...s, endSec: loopLengthSec, isActiveRec: false }
                        : s
                    ),
                    {
                      id: newSegId,
                      startSec: 0,
                      endSec: 0.1,
                      notes: rec.notes,
                      waveform: rec.waveform || t.waveform,
                      isActiveRec: true,
                    },
                  ],
                };
              })
            );
          }

          loopStartTimestampRef.current = nowMs;
          elapsedRef.current = 0;
          setElapsedLoopSec(0);
          if (!asyncReelsRef.current) {
            if (evolveHarmonyRef.current) {
              [1, 2, 3, 4].forEach((tid) => {
                const trkObj = tracksRef.current.find((t) => t.id === tid);
                const stepMod =
                  Array.isArray(trkObj?.evolveChords) &&
                  trkObj.evolveChords.length > 0
                    ? trkObj.evolveChords.length
                    : 4;
                trackChordStepRef.current[tid] =
                  ((trackChordStepRef.current[tid] || 0) + 1) % stepMod;
              });
            }
            triggerTapeCycle();
          }
        } else {
          setIsPlaying(false);
          elapsedRef.current = 0;
          setElapsedLoopSec(0);
          stopAllLoopVoices();
        }
      } else {
        elapsedRef.current = rawSec;
        setElapsedLoopSec(rawSec);

        // Extend any currently-held keyboard recording segments visually on the track oscilloscope
        const activeRecIds = Object.keys(activeKeyRecRef.current);
        if (activeRecIds.length > 0) {
          setTracks((prev) =>
            prev.map((t) => {
              const rec = activeKeyRecRef.current[t.id];
              if (!rec) return t;
              return {
                ...t,
                recordedSegments: (t.recordedSegments || []).map((s) =>
                  s.id === rec.segId
                    ? { ...s, endSec: Math.max(s.startSec + 0.08, rawSec) }
                    : s
                ),
              };
            })
          );
        }
      }
    }, 50);

    return () => {
      clearInterval(interval);
    };
  }, [
    isPlaying,
    loopEnabled,
    loopLengthSec,
    stopAllLoopVoices,
    triggerTapeCycle,
  ]);

  // Handle Drag & Drop or File Input .WAV Loading onto a Specific Track
  const handleTrackFileLoad = useCallback(
    async (trackId, file) => {
      if (!file) return;
      try {
        const ctx = ensureAudioEngine();
        const arrayBuf = await file.arrayBuffer();
        const decoded = await ctx.decodeAudioData(arrayBuf.slice(0));
        trackBuffersRef.current[trackId] = {
          forward: decoded,
          reversed: cloneAndReverseBuffer(ctx, decoded),
        };
        tapeHeadPosRef.current[trackId] = 0;
        if (tapeReelsRef.current[trackId]) {
          tapeReelsRef.current[trackId].fill(0);
        }
        const peaks = extractWaveformPeaks(decoded);
        const transients = detectBufferTransients(decoded);
        setTracks((prev) => {
          const next = prev.map((t) =>
            t.id === trackId
              ? {
                  ...t,
                  waveform: "wav",
                  samplePlayMode: "stem",
                  sampleName: file.name,
                  samplePeaks: peaks,
                  sampleTransients: transients,
                  sampleDurationSec: decoded.duration,
                  swellEnabled: false,
                  fxSend: 0,
                  startOffset: 0,
                  endOffset: 1,
                  sliceGridMode: "trans",
                  transientSens: 0.35,
                  customSlices: null,
                  selectedSlices: [],
                  sliceDrawMode: false,
                  samplerDacMode: "hifi",
                  sliceStretchFit: false,
                  stutterMode: "off",
                  stutterDensity: 0.35,
                  syncLocked: false,
                  recordedSegments: [],
                  droneNotes: t.droneNotes.length ? t.droneNotes : [60],
                }
              : t
          );
          tracksRef.current = next;
          return next;
        });
        if (isPlaying) {
          setTimeout(() => triggerTapeCycle(), 20);
        }
      } catch (err) {
        console.error("Error decoding audio file onto track:", err);
      }
    },
    [ensureAudioEngine, isPlaying, triggerTapeCycle]
  );

  // Live Computer Microphone Recording into Any Track
  const handleToggleMicRecordOnTrack = useCallback(
    async (trackId) => {
      const targetTrack = tracksRef.current.find((t) => t.id === trackId);
      if (!targetTrack) return;

      // If currently recording mic on this track, stop and commit buffer to track!
      if (targetTrack.isMicRecording) {
        if (micProcessorRef.current) {
          try {
            micProcessorRef.current.disconnect();
          } catch {
            // ignore
          }
          micProcessorRef.current = null;
        }
        if (micStreamRef.current) {
          micStreamRef.current.getTracks().forEach((tr) => tr.stop());
          micStreamRef.current = null;
        }

        const ctx = ensureAudioEngine();
        const chunks = micChunksRef.current;
        const totalLen = chunks.reduce((acc, c) => acc + c.length, 0);
        if (totalLen > 0) {
          const audioBuf = ctx.createBuffer(1, totalLen, ctx.sampleRate);
          const channel = audioBuf.getChannelData(0);
          let offset = 0;
          chunks.forEach((c) => {
            channel.set(c, offset);
            offset += c.length;
          });
          trackBuffersRef.current[trackId] = {
            forward: audioBuf,
            reversed: cloneAndReverseBuffer(ctx, audioBuf),
          };
          tapeHeadPosRef.current[trackId] = 0;
          const peaks = extractWaveformPeaks(audioBuf);
          const transients = detectBufferTransients(audioBuf);
          const durationLabel = `${(totalLen / ctx.sampleRate).toFixed(1)}s`;
          setTracks((prev) => {
            const next = prev.map((t) =>
              t.id === trackId
                ? {
                    ...t,
                    isMicRecording: false,
                    waveform: "mic",
                    samplePlayMode: "stem",
                    sampleName: `Mic Take (${durationLabel})`,
                    samplePeaks: peaks,
                    sampleTransients: transients,
                    sampleDurationSec: audioBuf.duration,
                    swellEnabled: false,
                    fxSend: 0,
                    startOffset: 0,
                    endOffset: 1,
                    sliceGridMode: "trans",
                    transientSens: 0.35,
                    customSlices: null,
                    selectedSlices: [],
                    sliceDrawMode: false,
                    samplerDacMode: "hifi",
                    sliceStretchFit: false,
                    stutterMode: "off",
                    stutterDensity: 0.35,
                    syncLocked: false,
                    recordedSegments: [],
                    droneNotes: [60],
                  }
                : t
            );
            tracksRef.current = next;
            return next;
          });
          setMicStatusMsg(
            `Captured ${durationLabel} microphone recording into TRACK ${trackId}.`
          );
          if (isPlaying) {
            setTimeout(() => triggerTapeCycle(), 40);
          }
        } else {
          setTracks((prev) =>
            prev.map((t) =>
              t.id === trackId ? { ...t, isMicRecording: false } : t
            )
          );
        }
        return;
      }

      // Start Microphone Capture into Track
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setMicStatusMsg("Microphone API not available in this browser.");
        return;
      }

      try {
        const ctx = ensureAudioEngine();
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        micStreamRef.current = stream;
        micChunksRef.current = [];

        const micSource = ctx.createMediaStreamSource(stream);
        const proc = ctx.createScriptProcessor(4096, 1, 1);
        proc.onaudioprocess = (e) => {
          const input = e.inputBuffer.getChannelData(0);
          micChunksRef.current.push(new Float32Array(input));
        };
        const silent = ctx.createGain();
        silent.gain.value = 0;
        micSource.connect(proc);
        proc.connect(silent);
        silent.connect(ctx.destination);
        micProcessorRef.current = proc;

        setTracks((prev) =>
          prev.map((t) =>
            t.id === trackId
              ? { ...t, isMicRecording: true, waveform: "mic" }
              : { ...t, isMicRecording: false }
          )
        );
        setMicStatusMsg(
          `Recording live microphone into TRACK ${trackId}... Click MIC again to finish.`
        );
      } catch (err) {
        console.error("Microphone permission error:", err);
        setMicStatusMsg(
          "Microphone access was denied or unavailable. Check browser permissions."
        );
      }
    },
    [ensureAudioEngine, isPlaying, triggerTapeCycle]
  );

  // Update a single track property (synchronously updating tracksRef so immediate triggerTapeCycle calls see the new state)
  const updateTrack = useCallback((trackId, patch) => {
    setTracks((prev) => {
      const next = prev.map((t) =>
        t.id === trackId ? { ...t, ...patch } : t
      );
      tracksRef.current = next;
      return next;
    });
  }, []);

  // Snap a track's playhead phase (0..1 within its active [startOffset, endOffset] loop window) to match the anchor stem track (or Master LEN clock)
  const alignTrackPlayheadToAnchor = useCallback(
    (trackId, overrideStartOffset = null, overrideEndOffset = null) => {
      const sr = audioCtxRef.current?.sampleRate || 44100;
      const trk = tracksRef.current.find((t) => t.id === trackId);
      if (!trk) return;

      const isSamplerKeyMode =
        trk.samplePlayMode === "sampler" || is808WavInstrument(trk.waveform);
      const sampleBuf =
        !isSamplerKeyMode &&
        isStemWaveform(trk.waveform) &&
        trackBuffersRef.current[trackId]?.forward
          ? trackBuffersRef.current[trackId].forward
          : null;
      const trkLoopSec = getTrackEffectiveLoopSec(
        trackId,
        loopLengthRef.current,
        asyncReelsRef.current
      );
      const totalSamples = sampleBuf
        ? Math.max(1, sampleBuf.length)
        : Math.max(1, Math.floor(trkLoopSec * sr));
      const startFrac = Math.min(
        0.9,
        Math.max(0, overrideStartOffset ?? trk.startOffset ?? 0)
      );
      const endFrac = Math.max(
        startFrac + 0.05,
        Math.min(1, overrideEndOffset ?? trk.endOffset ?? 1)
      );
      const startSample = Math.floor(startFrac * totalSamples);
      const endSample = Math.max(
        startSample + 256,
        Math.min(totalSamples, Math.floor(endFrac * totalSamples))
      );
      const activeLoopSamples = Math.max(256, endSample - startSample);

      // Find anchor track normalized progress (0..1)
      const anchorTrk = tracksRef.current.find(
        (t) =>
          t.id !== trackId &&
          t.samplePlayMode !== "sampler" &&
          isStemWaveform(t.waveform) &&
          trackBuffersRef.current[t.id]?.forward
      );
      let anchorProgress =
        (elapsedRef.current % Math.max(0.5, loopLengthRef.current)) /
        Math.max(0.5, loopLengthRef.current);

      if (anchorTrk && trackBuffersRef.current[anchorTrk.id]?.forward) {
        const aBuf = trackBuffersRef.current[anchorTrk.id].forward;
        const aStartFrac = Math.min(
          0.9,
          Math.max(0, anchorTrk.startOffset || 0)
        );
        const aEndFrac = Math.max(
          aStartFrac + 0.05,
          Math.min(1, anchorTrk.endOffset ?? 1)
        );
        const aStartSample = Math.floor(aStartFrac * aBuf.length);
        const aEndSample = Math.max(
          aStartSample + 256,
          Math.min(aBuf.length, Math.floor(aEndFrac * aBuf.length))
        );
        const aActive = Math.max(256, aEndSample - aStartSample);
        const aHead = tapeHeadPosRef.current[anchorTrk.id] ?? aStartSample;
        anchorProgress =
          (((aHead - aStartSample) % aActive) + aActive) % aActive / aActive;
      }

      tapeHeadPosRef.current[trackId] =
        startSample + Math.floor(anchorProgress * activeLoopSamples);
    },
    []
  );

  // Nudge a track's loop start offset (|▶) & live playhead phase forward/backward
  const nudgeTrackLoopStart = useCallback(
    (trackId, deltaFrac) => {
      const sr = audioCtxRef.current?.sampleRate || 44100;
      const trk = tracksRef.current.find((t) => t.id === trackId);
      if (!trk) return;
      const curStart = trk.startOffset || 0;
      const curEnd = trk.endOffset ?? 1;
      const maxStart = Math.max(0, Math.min(0.9, curEnd - 0.05));
      const nextStart = Number(
        Math.min(maxStart, Math.max(0, curStart + deltaFrac)).toFixed(3)
      );
      updateTrack(trackId, { startOffset: nextStart });

      const isSamplerKeyMode =
        trk.samplePlayMode === "sampler" || is808WavInstrument(trk.waveform);
      const sampleBuf =
        !isSamplerKeyMode &&
        isStemWaveform(trk.waveform) &&
        trackBuffersRef.current[trackId]?.forward
          ? trackBuffersRef.current[trackId].forward
          : null;
      const trkLoopSec = getTrackEffectiveLoopSec(
        trackId,
        loopLengthRef.current,
        asyncReelsRef.current
      );
      const totalSamples = sampleBuf
        ? Math.max(1, sampleBuf.length)
        : Math.max(1, Math.floor(trkLoopSec * sr));
      const nextStartSample = Math.floor(nextStart * totalSamples);
      const endSample = Math.max(
        nextStartSample + 256,
        Math.min(totalSamples, Math.floor(curEnd * totalSamples))
      );
      const activeSamples = Math.max(256, endSample - nextStartSample);
      const curHead = tapeHeadPosRef.current[trackId] ?? nextStartSample;
      const nudged =
        nextStartSample +
        ((((curHead - nextStartSample + deltaFrac * totalSamples) %
          activeSamples) +
          activeSamples) %
          activeSamples);
      tapeHeadPosRef.current[trackId] = nudged;
    },
    [updateTrack]
  );

  // Nudge a track's loop end offset (◀|) earlier or later
  const nudgeTrackLoopEnd = useCallback(
    (trackId, deltaFrac) => {
      const sr = audioCtxRef.current?.sampleRate || 44100;
      const trk = tracksRef.current.find((t) => t.id === trackId);
      if (!trk) return;
      const curStart = trk.startOffset || 0;
      const curEnd = trk.endOffset ?? 1;
      const minEnd = Math.min(1, curStart + 0.05);
      const nextEnd = Number(
        Math.min(1, Math.max(minEnd, curEnd + deltaFrac)).toFixed(3)
      );
      updateTrack(trackId, { endOffset: nextEnd });

      const isSamplerKeyMode =
        trk.samplePlayMode === "sampler" || is808WavInstrument(trk.waveform);
      const sampleBuf =
        !isSamplerKeyMode &&
        isStemWaveform(trk.waveform) &&
        trackBuffersRef.current[trackId]?.forward
          ? trackBuffersRef.current[trackId].forward
          : null;
      const trkLoopSec = getTrackEffectiveLoopSec(
        trackId,
        loopLengthRef.current,
        asyncReelsRef.current
      );
      const totalSamples = sampleBuf
        ? Math.max(1, sampleBuf.length)
        : Math.max(1, Math.floor(trkLoopSec * sr));
      const startSample = Math.floor(curStart * totalSamples);
      const nextEndSample = Math.max(
        startSample + 256,
        Math.min(totalSamples, Math.floor(nextEnd * totalSamples))
      );
      const curHead = tapeHeadPosRef.current[trackId] ?? startSample;
      if (curHead >= nextEndSample) {
        const activeSamples = Math.max(256, nextEndSample - startSample);
        tapeHeadPosRef.current[trackId] =
          startSample + ((curHead - startSample) % activeSamples);
      }
      if (trk.syncLocked) {
        alignTrackPlayheadToAnchor(trackId, curStart, nextEnd);
      }
    },
    [alignTrackPlayheadToAnchor, updateTrack]
  );

  // Interactive Pointer Dragging for Loop Start (|▶), Loop End (◀|), or Full Loop Window Slip
  const startLoopMarkerDrag = useCallback(
    (e, trackId, mode) => {
      e.stopPropagation();
      e.preventDefault();
      const stageEl = e.currentTarget.closest(
        ".av_waveform_box, .av_expanded_wave_stage"
      );
      if (!stageEl) return;
      const rect = stageEl.getBoundingClientRect();
      const trk0 = tracksRef.current.find((t) => t.id === trackId);
      if (!trk0) return;

      const initStart = trk0.startOffset || 0;
      const initEnd = trk0.endOffset ?? 1;
      const spanLen = Math.max(0.05, initEnd - initStart);
      const initClientX = e.clientX;

      const onPointerMove = (moveEvt) => {
        const curTrk = tracksRef.current.find((t) => t.id === trackId);
        if (!curTrk) return;
        const sr = audioCtxRef.current?.sampleRate || 44100;
        const isSamplerKeyMode =
          curTrk.samplePlayMode === "sampler" ||
          is808WavInstrument(curTrk.waveform);
        const sampleBuf =
          !isSamplerKeyMode &&
          isStemWaveform(curTrk.waveform) &&
          trackBuffersRef.current[trackId]?.forward
            ? trackBuffersRef.current[trackId].forward
            : null;
        const trkLoopSec = getTrackEffectiveLoopSec(
          trackId,
          loopLengthRef.current,
          asyncReelsRef.current
        );
        const totalSamples = sampleBuf
          ? Math.max(1, sampleBuf.length)
          : Math.max(1, Math.floor(trkLoopSec * sr));

        if (mode === "start") {
          const curEnd = curTrk.endOffset ?? 1;
          const rawFrac =
            (moveEvt.clientX - rect.left) / Math.max(1, rect.width);
          const nextStart = Number(
            Math.min(
              Math.min(0.9, curEnd - 0.05),
              Math.max(0, rawFrac)
            ).toFixed(3)
          );
          updateTrack(trackId, { startOffset: nextStart });
          const nextStartSample = Math.floor(nextStart * totalSamples);
          if ((tapeHeadPosRef.current[trackId] ?? 0) < nextStartSample) {
            tapeHeadPosRef.current[trackId] = nextStartSample;
          }
          if (curTrk.syncLocked) {
            alignTrackPlayheadToAnchor(trackId, nextStart, curEnd);
          }
        } else if (mode === "end") {
          const curStart = curTrk.startOffset || 0;
          const rawFrac =
            (moveEvt.clientX - rect.left) / Math.max(1, rect.width);
          const nextEnd = Number(
            Math.min(1, Math.max(curStart + 0.05, rawFrac)).toFixed(3)
          );
          updateTrack(trackId, { endOffset: nextEnd });
          const nextEndSample = Math.floor(nextEnd * totalSamples);
          if ((tapeHeadPosRef.current[trackId] ?? 0) >= nextEndSample) {
            tapeHeadPosRef.current[trackId] = Math.floor(
              curStart * totalSamples
            );
          }
          if (curTrk.syncLocked) {
            alignTrackPlayheadToAnchor(trackId, curStart, nextEnd);
          }
        } else if (mode === "window") {
          const deltaFrac =
            (moveEvt.clientX - initClientX) / Math.max(1, rect.width);
          const nextStart = Number(
            Math.min(1 - spanLen, Math.max(0, initStart + deltaFrac)).toFixed(3)
          );
          const nextEnd = Number(Math.min(1, nextStart + spanLen).toFixed(3));
          updateTrack(trackId, {
            startOffset: nextStart,
            endOffset: nextEnd,
          });
          if (curTrk.syncLocked) {
            alignTrackPlayheadToAnchor(trackId, nextStart, nextEnd);
          }
        }
      };

      const onPointerUp = () => {
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
      };

      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", onPointerUp);
    },
    [alignTrackPlayheadToAnchor, updateTrack]
  );

  // Cycle a track's Breakbeat Turnaround Stutter Mode (OFF -> 1/8 -> 1/16 -> 1/32 -> ROLL -> OFF)
  const cycleTrackStutterMode = useCallback(
    (trackId) => {
      const trk = tracksRef.current.find((t) => t.id === trackId);
      if (!trk) return;
      const curMode = trk.stutterMode || "off";
      const idx = TRACK_STUTTER_MODES.findIndex((m) => m.id === curMode);
      const nextObj =
        TRACK_STUTTER_MODES[(idx + 1) % TRACK_STUTTER_MODES.length];
      updateTrack(trackId, { stutterMode: nextObj.id });
    },
    [updateTrack]
  );

  // Momentary Live Break Stutter Hold (Freezes & repeats the current or clicked transient/grid slice while held)
  const setTrackStutterHold = useCallback(
    (trackId, active, clickRelNorm = null) => {
      if (!active) {
        stutterHoldRef.current[trackId] = null;
        stutterDisplayPosRef.current[trackId] = null;
        setStutterHoldingTrackId((prev) => (prev === trackId ? null : prev));
        return;
      }
      const sr = audioCtxRef.current?.sampleRate || 44100;
      const trk = tracksRef.current.find((t) => t.id === trackId);
      if (!trk) return;
      const isSamplerKeyMode =
        trk.samplePlayMode === "sampler" || is808WavInstrument(trk.waveform);
      const sampleBuf =
        !isSamplerKeyMode &&
        isStemWaveform(trk.waveform) &&
        trackBuffersRef.current[trackId]?.forward
          ? trackBuffersRef.current[trackId].forward
          : null;
      const trkLoopSec = getTrackEffectiveLoopSec(
        trackId,
        loopLengthRef.current,
        asyncReelsRef.current
      );
      const totalSamples = sampleBuf
        ? Math.max(1, sampleBuf.length)
        : Math.max(1, Math.floor(trkLoopSec * sr));
      const startFrac = Math.min(0.9, Math.max(0, trk.startOffset || 0));
      const endFrac = Math.max(
        startFrac + 0.05,
        Math.min(1, trk.endOffset ?? 1)
      );
      const startSample = Math.floor(startFrac * totalSamples);
      const endSample = Math.max(
        startSample + 256,
        Math.min(totalSamples, Math.floor(endFrac * totalSamples))
      );
      const activeLoopSamples = Math.max(256, endSample - startSample);

      const sliceBounds = getActiveLoopSlices(trk);
      let targetNorm = clickRelNorm;
      if (targetNorm === null || targetNorm === undefined) {
        const curHead = tapeHeadPosRef.current[trackId] ?? startSample;
        const curRel =
          (((curHead - startSample) % activeLoopSamples) + activeLoopSamples) %
          activeLoopSamples;
        targetNorm = curRel / activeLoopSamples;
      }

      // Snap to the slice boundary containing targetNorm
      let sliceIdx = 0;
      for (let i = 0; i < sliceBounds.length - 1; i++) {
        if (targetNorm >= sliceBounds[i] && targetNorm <= sliceBounds[i + 1]) {
          sliceIdx = i;
          break;
        }
      }
      const s0 = sliceBounds[sliceIdx] ?? 0;
      const s1 = Math.max(s0 + 0.025, sliceBounds[sliceIdx + 1] ?? 1);
      const ch0 = sampleBuf ? sampleBuf.getChannelData(0) : null;
      const rawStartIdx = startSample + Math.floor(s0 * activeLoopSamples);
      const rawEndIdx = startSample + Math.floor(s1 * activeLoopSamples);
      const snappedStartIdx = ch0
        ? snapSampleToZeroCrossing(ch0, rawStartIdx, 256)
        : rawStartIdx;
      const snappedEndIdx = ch0
        ? snapSampleToZeroCrossing(ch0, rawEndIdx, 256)
        : rawEndIdx;

      const anchorRel = Math.max(
        0,
        Math.min(activeLoopSamples - 1024, snappedStartIdx - startSample)
      );
      // Repeat the ENTIRE selected slice [s0 -> s1] so you hear the full drum hit + micro-shuffle tail without cutting it short!
      const sliceLen = Math.max(1024, snappedEndIdx - snappedStartIdx);

      stutterHoldRef.current[trackId] = {
        active: true,
        anchorRel,
        sliceLen,
        phase: 0,
      };
      setStutterHoldingTrackId(trackId);
    },
    []
  );

  // Delete an interior slice marker (1 .. sliceBounds.length - 2) in any mode (⚡ TRANS, 16 SEG, or 32 SEG), merging the two adjacent slices
  const deleteTrackSliceMarker = useCallback(
    (trackId, markerIndex) => {
      const trk = tracksRef.current.find((t) => t.id === trackId);
      if (!trk) return;
      const curBounds = [...getActiveLoopSlices(trk)];
      if (
        markerIndex <= 0 ||
        markerIndex >= curBounds.length - 1 ||
        curBounds.length <= 3
      ) {
        return;
      }
      curBounds.splice(markerIndex, 1);
      updateTrack(trackId, { customSlices: curBounds, selectedSlices: [] });
    },
    [updateTrack]
  );

  // Insert a new slice marker at normalized loop position (0..1 within [startOffset, endOffset])
  const addTrackSliceMarker = useCallback(
    (trackId, normPosInLoop) => {
      const trk = tracksRef.current.find((t) => t.id === trackId);
      if (!trk) return;
      const clamped = Number(
        Math.min(0.98, Math.max(0.02, normPosInLoop)).toFixed(4)
      );
      const curBounds = [...getActiveLoopSlices(trk)];
      if (curBounds.some((p) => Math.abs(p - clamped) < 0.018)) return;
      curBounds.push(clamped);
      curBounds.sort((a, b) => a - b);
      updateTrack(trackId, { customSlices: curBounds });
    },
    [updateTrack]
  );

  // Toggle whether a specific slice index (0 .. numSlices - 1) is selected/targeted for Break FX or Solo Playback
  const toggleTrackSelectedSlice = useCallback(
    (trackId, sliceIdx) => {
      const trk = tracksRef.current.find((t) => t.id === trackId);
      if (!trk) return;
      const curSel = Array.isArray(trk.selectedSlices)
        ? [...trk.selectedSlices]
        : [];
      const existingPos = curSel.indexOf(sliceIdx);
      if (existingPos >= 0) {
        curSel.splice(existingPos, 1);
      } else {
        curSel.push(sliceIdx);
        curSel.sort((a, b) => a - b);
      }
      const nextPatch = { selectedSlices: curSel };
      // If selecting a slice in 🎯 FX mode while Break Mode is OFF, auto-engage CHOP so you hear the chop on your selected slice immediately!
      if (
        curSel.length > 0 &&
        (trk.sliceSelectMode || "fx") === "fx" &&
        (!trk.stutterMode || trk.stutterMode === "off")
      ) {
        nextPatch.stutterMode = "chop";
      }
      updateTrack(trackId, nextPatch);
    },
    [updateTrack]
  );

  // Drag an interior slice marker left or right to align with a drum hit (and stretch/compress adjacent slices when ⇄ FIT is active)
  const startSliceMarkerDrag = useCallback(
    (e, trackId, markerIndex) => {
      e.stopPropagation();
      e.preventDefault();
      const stageEl = e.currentTarget.closest(".av_expanded_wave_stage");
      if (!stageEl) return;
      const rect = stageEl.getBoundingClientRect();
      const trk0 = tracksRef.current.find((t) => t.id === trackId);
      if (!trk0) return;

      const initBounds = [...getActiveLoopSlices(trk0)];
      if (markerIndex <= 0 || markerIndex >= initBounds.length - 1) return;
      const minBound = Number((initBounds[markerIndex - 1] + 0.018).toFixed(4));
      const maxBound = Number((initBounds[markerIndex + 1] - 0.018).toFixed(4));
      if (minBound >= maxBound) return;

      const onPointerMove = (moveEvt) => {
        const curTrk = tracksRef.current.find((t) => t.id === trackId);
        if (!curTrk) return;
        const startFrac = Math.min(0.9, Math.max(0, curTrk.startOffset || 0));
        const endFrac = Math.max(
          startFrac + 0.05,
          Math.min(1, curTrk.endOffset ?? 1)
        );
        const span = Math.max(0.05, endFrac - startFrac);
        const rawStageFrac =
          (moveEvt.clientX - rect.left) / Math.max(1, rect.width);
        const rawLoopNorm = (rawStageFrac - startFrac) / span;
        const nextVal = Number(
          Math.min(maxBound, Math.max(minBound, rawLoopNorm)).toFixed(4)
        );
        const nextBounds = [...getActiveLoopSlices(curTrk)];
        if (markerIndex > 0 && markerIndex < nextBounds.length - 1) {
          nextBounds[markerIndex] = nextVal;
          updateTrack(trackId, { customSlices: nextBounds });
        }
      };

      const onPointerUp = () => {
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
      };

      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", onPointerUp);
    },
    [updateTrack]
  );

  // Clear a Track's Tape Loop / Overdubs (Smart Clear: on a WAV/Mic stem track, 1st click erases the loop & switches to Playable Key-Sampler Mode while keeping your sample loaded!)
  const handleClearTrack = useCallback((trackId) => {
    const targetTrk = tracksRef.current.find((t) => t.id === trackId);
    const hasLoadedStemSample =
      isStemWaveform(targetTrk?.waveform) &&
      Boolean(trackBuffersRef.current[trackId]?.forward);
    const hasRecordedLoopOnSampler =
      targetTrk?.samplePlayMode === "sampler" &&
      ((targetTrk?.recordedSegments &&
        targetTrk.recordedSegments.length > 0) ||
        (targetTrk?.droneNotes && targetTrk.droneNotes.length > 0));

    delete activeKeyRecRef.current[trackId];
    tapeHeadPosRef.current[trackId] = 0;
    if (tapeReelsRef.current[trackId]) {
      tapeReelsRef.current[trackId].fill(0);
    }
    if (trackLoopTimersRef.current[trackId]) {
      clearInterval(trackLoopTimersRef.current[trackId]);
      delete trackLoopTimersRef.current[trackId];
    }
    if (activeLoopSourcesRef.current[trackId]) {
      activeLoopSourcesRef.current[trackId].forEach((v) => {
        try {
          v.sources.forEach((s) => s.stop());
          v.voiceEnv.disconnect();
        } catch {
          // ignore
        }
      });
      delete activeLoopSourcesRef.current[trackId];
    }

    // If an external WAV/Mic/Forest stem is loaded and either in continuous "stem" mode OR has recorded keyboard overdubs,
    // erase the tape reel and switch into Playable Key-Sampler Mode (🎹 KEY) while keeping the sample loaded!
    if (
      hasLoadedStemSample &&
      (targetTrk?.samplePlayMode !== "sampler" || hasRecordedLoopOnSampler)
    ) {
      setSelectedTrackId(trackId);
      setMasterOverdubEnabled(true);
      setTracks((prev) => {
        const next = prev.map((t) =>
          t.id === trackId
            ? {
                ...t,
                samplePlayMode: "sampler",
                recArmed: true,
                droneNotes: [],
                recordedSegments: [],
                overdubEvents: [],
              }
            : t
        );
        tracksRef.current = next;
        return next;
      });
      return;
    }

    // For built-in 808 WAV instruments (bukem808, glrsub, bukemreese), keep the 808 instrument selected & wipe the recorded loop
    if (is808WavInstrument(targetTrk?.waveform)) {
      setSelectedTrackId(trackId);
      setMasterOverdubEnabled(true);
      setTracks((prev) => {
        const next = prev.map((t) =>
          t.id === trackId
            ? {
                ...t,
                recArmed: true,
                droneNotes: [],
                recordedSegments: [],
                overdubEvents: [],
              }
            : t
        );
        tracksRef.current = next;
        return next;
      });
      return;
    }

    // Otherwise (blank synth track, or 2nd CLEAR click on an already-blank Key-Sampler track), unload sample completely
    delete trackBuffersRef.current[trackId];
    setTracks((prev) => {
      const next = prev.map((t) =>
        t.id === trackId
          ? {
              ...t,
              waveform: isStemWaveform(t.waveform) ? "ambguitar" : t.waveform,
              samplePlayMode: "stem",
              sampleName: "",
              samplePeaks: null,
              sampleTransients: null,
              fxSend: 0,
              startOffset: 0,
              endOffset: 1,
              sliceGridMode: "trans",
              transientSens: 0.35,
              customSlices: null,
              selectedSlices: [],
              sliceDrawMode: false,
              samplerDacMode: "hifi",
              sliceStretchFit: false,
              stutterMode: "off",
              stutterDensity: 0.35,
              syncLocked: false,
              droneNotes: [],
              recordedSegments: [],
              overdubEvents: [],
            }
          : t
      );
      tracksRef.current = next;
      return next;
    });
  }, []);

  // Build Chord MIDI Notes from Root Key + Selected Chord / Ambient 1–2 Note Mode / Dim Cheat Mode
  const getVoicedNotes = useCallback(
    (rootMidi, customIntervals = null) => {
      if (Array.isArray(customIntervals) && customIntervals.length > 0) {
        return customIntervals.map((iv) => rootMidi + iv);
      }
      if (ambientChordMode) {
        const dyadObj =
          AMBIENT_DYADS.find((d) => d.id === activeAmbientDyad) ||
          AMBIENT_DYADS[1];
        return dyadObj.intervals.map((iv) => rootMidi + iv);
      }
      if (dimCheatMode) {
        return DIM_CHEAT_INTERVALS.map((iv) => rootMidi + iv);
      }
      const chordObj =
        CHORD_TYPES.find((c) => c.id === activeChordType) || CHORD_TYPES[0];
      return chordObj.intervals.map((iv) => rootMidi + iv);
    },
    [activeAmbientDyad, activeChordType, ambientChordMode, dimCheatMode]
  );

  // Release currently held keyboard voices (allowing lush ADSR release tail to print onto tape!)
  const releaseKeyboardVoices = useCallback(() => {
    const ctx = audioCtxRef.current;
    heldVoicesRef.current.forEach((v) => {
      try {
        if (ctx) {
          const now = ctx.currentTime;
          const relTime = Math.min(15.0, Math.max(0.25, v.rel || 1.5));
          const currentVal = Math.max(0.00002, v.voiceEnv.gain.value || 0.18);
          v.voiceEnv.gain.cancelScheduledValues(now);
          v.voiceEnv.gain.setValueAtTime(currentVal, now);
          v.voiceEnv.gain.exponentialRampToValueAtTime(0.00002, now + relTime);
          v.sources.forEach((s) => s.stop(now + relTime + 0.06));
        }
      } catch {
        // ignore
      }
    });
    heldVoicesRef.current = [];
    setActiveKeyMidis([]);
    setActiveAmbientStepId(null);

    const activeRecIds = Object.keys(activeKeyRecRef.current);
    if (activeRecIds.length > 0) {
      const endPos = elapsedRef.current;
      setTracks((prev) =>
        prev.map((t) => {
          const rec = activeKeyRecRef.current[t.id];
          if (!rec) return t;
          return {
            ...t,
            recordedSegments: (t.recordedSegments || []).map((s) =>
              s.id === rec.segId
                ? {
                    ...s,
                    endSec: Math.min(
                      loopLengthSec,
                      Math.max(s.startSec + 0.45, endPos + 0.35)
                    ),
                    isActiveRec: false,
                  }
                : s
            ),
          };
        })
      );
      activeKeyRecRef.current = {};
    }
  }, [loopLengthSec]);

  // Trigger Keyboard Note / Chord onto Selected Track (and any REC/OVERDUB Armed Tracks)
  const handleKeyDownNote = useCallback(
    (rootMidi, customIntervals = null, directMidiArray = null) => {
      releaseKeyboardVoices();
      const midiNotes =
        Array.isArray(directMidiArray) && directMidiArray.length > 0
          ? directMidiArray
          : getVoicedNotes(rootMidi, customIntervals);
      setActiveKeyMidis(midiNotes);

      const armedTracks = tracksRef.current.filter((t) => t.recArmed);
      const targetTracks =
        armedTracks.length > 0
          ? armedTracks
          : tracksRef.current.filter((t) => t.id === selectedTrackId);

      // If any target track has REC / OVERDUB armed (and Master RECORD is engaged) and transport is stopped, auto-start tape loop!
      const shouldRecordToTape =
        masterOverdubEnabled &&
        targetTracks.some((t) => t.recArmed || droneHold);
      if (shouldRecordToTape && !isPlaying) {
        ensureAudioEngine();
        setIsPlaying(true);
      }

      const startPos = elapsedRef.current;
      const spawned = [];
      targetTracks.forEach((trk) => {
        const voices = triggerTrackVoice(trk, midiNotes, null);
        spawned.push(...voices);

        if (masterOverdubEnabled && (trk.recArmed || droneHold)) {
          const segId = `seg-${Date.now()}-${trk.id}-${Math.random()
            .toString(36)
            .slice(2, 6)}`;
          activeKeyRecRef.current[trk.id] = {
            segId,
            startSec: startPos,
            notes: midiNotes,
            waveform: trk.waveform,
          };
          setTracks((prev) =>
            prev.map((t) =>
              t.id === trk.id
                ? {
                    ...t,
                    recordedSegments: [
                      ...(t.recordedSegments || []),
                      {
                        id: segId,
                        startSec: startPos,
                        endSec: Math.min(
                          loopLengthSec,
                          droneHold ? loopLengthSec : startPos + 0.2
                        ),
                        notes: midiNotes,
                        waveform: trk.waveform,
                        isActiveRec: !droneHold,
                      },
                    ],
                  }
                : t
            )
          );
        }
      });

      heldVoicesRef.current = spawned;
    },
    [
      droneHold,
      ensureAudioEngine,
      getVoicedNotes,
      isPlaying,
      loopLengthSec,
      masterOverdubEnabled,
      releaseKeyboardVoices,
      selectedTrackId,
      triggerTrackVoice,
    ]
  );

  const handleKeyUpNote = useCallback(() => {
    if (!droneHold) {
      releaseKeyboardVoices();
    }
  }, [droneHold, releaseKeyboardVoices]);

  // =========================================================================
  // USB MIDI KEYBOARD ENGINE (Web MIDI API: Note On/Off, Velocity, Sustain, Pitch Bend & CC)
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
    const bendCents = bendSemis * 100;

    heldVoicesRef.current.forEach((v) => {
      v.sources.forEach((src) => {
        if (src && src.detune) {
          try {
            src.detune.setTargetAtTime(bendCents, now, 0.015);
          } catch {
            // ignore
          }
        }
      });
    });
  }, []);

  const handleMidiMessage = useCallback(
    (event) => {
      const data = event.data;
      if (!data || data.length < 1) return;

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
          if (heldSorted.length > 1) {
            handleKeyDownNote(heldSorted[0], null, heldSorted);
          } else {
            handleKeyDownNote(midiNote, null, null);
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

          if (sustainPedalRef.current) {
            sustainedNotesRef.current.add(midiNote);
          } else if (heldSorted.length > 0) {
            if (heldSorted.length > 1) {
              handleKeyDownNote(heldSorted[0], null, heldSorted);
            } else {
              handleKeyDownNote(heldSorted[0], null, null);
            }
          } else if (!droneHold) {
            releaseKeyboardVoices();
          }
          continue;
        }

        // CONTROL CHANGE (0xB0): Sustain Pedal (CC 64), Mod Wheel (CC 1 -> Master Sweep), Volume/Expression (CC 7/11), Filter Cutoff (CC 74)
        if (status === 0xb0) {
          const ccNum = data1;
          const ccVal = data2;
          setLastMidiMsg(`CH${channel} CC${ccNum} VAL ${ccVal}`);

          if (ccNum === 64) {
            const isDown = ccVal >= 64;
            sustainPedalRef.current = isDown;
            setSustainActive(isDown);
            if (!isDown) {
              sustainedNotesRef.current.clear();
              if (heldMidiNotesRef.current.size === 0 && !droneHold) {
                releaseKeyboardVoices();
              }
            }
          } else if (ccNum === 1) {
            // Mod Wheel -> Master Slow-Evolving Sweep Depth
            setMasterSweep(Number((ccVal / 127).toFixed(2)));
          } else if (ccNum === 74) {
            // CC 74 Filter Brightness -> Selected Track LP Cutoff (200Hz - 16000Hz)
            const nextLp = Math.round(
              200 + Math.pow(ccVal / 127, 1.6) * (16000 - 200)
            );
            updateTrack(selectedTrackIdRef.current, { lp: nextLp });
          } else if (ccNum === 11 || ccNum === 7) {
            // Expression / Lehle MIDI Volume Pedal -> Selected Track Volume
            const nextVol = Number((ccVal / 127).toFixed(2));
            updateTrack(selectedTrackIdRef.current, { volume: nextVol });
          }
          continue;
        }

        // PITCH BEND (0xE0): +/- 2 semitones smooth analog bend
        if (status === 0xe0) {
          const bend14 = (data2 << 7) | data1;
          const normalized = (bend14 - 8192) / 8192;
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
      droneHold,
      handleKeyDownNote,
      pulseMidiLed,
      releaseKeyboardVoices,
      updateTrack,
    ]
  );

  useEffect(() => {
    handleMidiMessageRef.current = handleMidiMessage;
  }, [handleMidiMessage]);

  // Unlock browser Web Audio engine on the first user gesture
  const unlockAudioEngine = useCallback(() => {
    const ctx = ensureAudioEngine();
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
  }, [ensureAudioEngine]);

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
        const ctx = ensureAudioEngine();
        if (ctx.state === "suspended") {
          await ctx.resume().catch(() => {});
        }
        setAudioSuspended(ctx.state !== "running");
        // Brief confirmation fifth (C4 + G4) on selected track
        const selTrk =
          tracksRef.current.find((t) => t.id === selectedTrackIdRef.current) ||
          tracksRef.current[0];
        if (selTrk) {
          triggerTrackVoice(selTrk, [60, 67], 1.2);
        }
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
    [ensureAudioEngine, midiSupported, triggerTrackVoice]
  );

  useEffect(() => {
    connectUsbMidi();
    return () => {
      if (midiLedTimerRef.current) clearTimeout(midiLedTimerRef.current);
    };
  }, [connectUsbMidi]);

  // Master Live WAV Recording & Bounce Export
  const startMasterWavRecord = useCallback(() => {
    const ctx = ensureAudioEngine();
    recordedChunksRef.current = [];
    isRecordingRef.current = true;
    setIsRecordingMaster(true);
    setRecordSeconds(0);
    if (!isPlaying) {
      setIsPlaying(true);
    }
    recordTimerRef.current = setInterval(() => {
      setRecordSeconds((s) => s + 1);
    }, 1000);
    return ctx;
  }, [ensureAudioEngine, isPlaying]);

  const stopAndBounceWav = useCallback(() => {
    isRecordingRef.current = false;
    setIsRecordingMaster(false);
    if (recordTimerRef.current) {
      clearInterval(recordTimerRef.current);
      recordTimerRef.current = null;
    }
    const sampleRate = audioCtxRef.current?.sampleRate || 44100;
    if (recordedChunksRef.current.length === 0) {
      // If user clicked BOUNCE without recording first, start recording a pass
      startMasterWavRecord();
      return;
    }
    const wavBlob = encodeFloat32ChunksToWavBlob(
      recordedChunksRef.current,
      sampleRate
    );
    if (lastExportUrl) URL.revokeObjectURL(lastExportUrl);
    const url = URL.createObjectURL(wavBlob);
    const fileName = `astral-vortex-fo3-${loopLengthSec}s-loop.wav`;
    setLastExportUrl(url);
    setLastExportName(fileName);

    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }, [lastExportUrl, loopLengthSec, startMasterWavRecord]);

  // ❄️ FREEZE Infinite Cloud Micro-Looper: Captures the last 3.2s of master audio into a cosine-crossfaded stereo spectral cloud
  const stopFreezeCloud = useCallback((immediate = false) => {
    const active = freezeCloudNodesRef.current;
    if (!active) {
      setIsFrozenCloud(false);
      return;
    }
    freezeCloudNodesRef.current = null;
    setIsFrozenCloud(false);
    const ctx = audioCtxRef.current;
    if (!ctx || immediate) {
      active.sources.forEach((s) => {
        try {
          s.stop();
        } catch {
          // ignore
        }
      });
      try {
        active.cloudGain.disconnect();
      } catch {
        // ignore
      }
      return;
    }
    const now = ctx.currentTime;
    try {
      active.cloudGain.gain.cancelScheduledValues(now);
      active.cloudGain.gain.setValueAtTime(
        Math.max(0.0001, active.cloudGain.gain.value),
        now
      );
      active.cloudGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);
      setTimeout(() => {
        active.sources.forEach((s) => {
          try {
            s.stop();
          } catch {
            // ignore
          }
        });
        try {
          active.cloudGain.disconnect();
        } catch {
          // ignore
        }
      }, 1900);
    } catch {
      // ignore
    }
  }, []);

  const toggleFreezeCloud = useCallback(() => {
    if (freezeCloudNodesRef.current) {
      stopFreezeCloud(false);
      return;
    }
    const ctx = ensureAudioEngine();
    const ring = freezeRingBufRef.current;
    if (!ring || ring.length === 0) return;

    const rLen = ring.length;
    const writeHead = freezeRingPosRef.current;
    const xfadeSamples = Math.min(Math.floor(rLen * 0.22), Math.floor(ctx.sampleRate * 0.55));
    const loopLen = rLen - xfadeSamples;
    const cloudBuf = ctx.createBuffer(1, loopLen, ctx.sampleRate);
    const out = cloudBuf.getChannelData(0);

    // Unwrap circular buffer & apply seamless equal-power cosine crossfade at the loop seam
    let peak = 0;
    for (let i = 0; i < loopLen; i++) {
      const sMain = ring[(writeHead + xfadeSamples + i) % rLen] || 0;
      if (i < xfadeSamples) {
        const sTail = ring[(writeHead + i) % rLen] || 0;
        const alpha = 0.5 - 0.5 * Math.cos(Math.PI * (i / xfadeSamples));
        out[i] = sTail * (1 - alpha) + sMain * alpha;
      } else {
        out[i] = sMain;
      }
      const absV = Math.abs(out[i]);
      if (absV > peak) peak = absV;
    }

    // If the ring buffer was nearly silent when clicked, synthesize a warm D-minor fifth cloud pad so FREEZE always works even from silence!
    if (peak < 0.003) {
      const freqs = [146.83, 220.0, 293.66, 329.63]; // D3 A3 D4 E4
      for (let i = 0; i < loopLen; i++) {
        const t = i / ctx.sampleRate;
        const win =
          i < xfadeSamples
            ? 0.5 - 0.5 * Math.cos(Math.PI * (i / xfadeSamples))
            : i > loopLen - xfadeSamples
            ? 0.5 - 0.5 * Math.cos(Math.PI * ((loopLen - i) / xfadeSamples))
            : 1.0;
        let v = 0;
        freqs.forEach((f, idx) => {
          v += Math.sin(2 * Math.PI * f * t + idx * 0.7) * 0.12;
        });
        out[i] = v * win;
      }
    } else {
      const normScale = Math.min(2.4, Math.max(0.45, 0.36 / peak));
      for (let i = 0; i < loopLen; i++) {
        out[i] *= normScale;
      }
    }

    const cloudFilter = ctx.createBiquadFilter();
    cloudFilter.type = "lowpass";
    cloudFilter.frequency.value = 1750;
    cloudFilter.Q.value = 0.55;

    const cloudGain = ctx.createGain();
    const now = ctx.currentTime;
    cloudGain.gain.setValueAtTime(0.0001, now);
    cloudGain.gain.exponentialRampToValueAtTime(0.58, now + 1.1);

    cloudFilter.connect(cloudGain);
    if (masterBusTargetRef.current) {
      cloudGain.connect(masterBusTargetRef.current);
    }
    if (convolverRef.current) {
      cloudGain.connect(convolverRef.current);
    }

    // Spawn 3 detuned micro-loop voices (Unison Left, Unison Drift Right, +12st Velvet Shimmer)
    const rates = [1.0, 0.996, 2.0];
    const gains = [0.52, 0.52, 0.14];
    const sources = rates.map((rate, idx) => {
      const src = ctx.createBufferSource();
      src.buffer = cloudBuf;
      src.loop = true;
      src.playbackRate.value = rate;
      const vGain = ctx.createGain();
      vGain.gain.value = gains[idx];
      src.connect(vGain);
      vGain.connect(cloudFilter);
      src.start(now, (idx * 0.37) % Math.max(0.5, cloudBuf.duration));
      return src;
    });

    freezeCloudNodesRef.current = { sources, cloudGain, cloudFilter };
    setIsFrozenCloud(true);
  }, [ensureAudioEngine, stopFreezeCloud]);

  // ⚡ DUB THROW: 1-Click Toggle ON/OFF Warm RE-201 Space Echo Swell (Smooth, controlled 78% feedback that never clips or freaks out)
  const stopDubThrow = useCallback(() => {
    setIsDubThrowing(false);
    const ctx = audioCtxRef.current;
    if (!ctx) return;
    const now = ctx.currentTime;

    tracksRef.current.forEach((t) => {
      const nodes = trackNodesRef.current[t.id];
      const fxSendLevel = Math.min(1, Math.max(0, t.fxSend ?? 0));
      if (nodes?.fxSendGain) {
        nodes.fxSendGain.gain.cancelScheduledValues(now);
        nodes.fxSendGain.gain.setTargetAtTime(fxSendLevel, now, 0.08);
      }
      if (nodes?.dryBypassGain) {
        nodes.dryBypassGain.gain.cancelScheduledValues(now);
        nodes.dryBypassGain.gain.setTargetAtTime(1 - fxSendLevel, now, 0.08);
      }
    });

    if (delayWetRef.current) {
      delayWetRef.current.gain.cancelScheduledValues(now);
      delayWetRef.current.gain.setTargetAtTime(delayMix, now, 0.25);
    }
    if (delayFeedbackRef.current) {
      const normalFb =
        delayMode === "drift" ? 0.74 : delayMode === "multi" ? 0.58 : 0.5;
      delayFeedbackRef.current.gain.cancelScheduledValues(now);
      delayFeedbackRef.current.gain.setTargetAtTime(normalFb, now, 0.16);
    }
    if (tapeAgeFilterRef.current) {
      const targetCutoff = Math.max(900, 6800 - tapeAge * 5600);
      tapeAgeFilterRef.current.frequency.cancelScheduledValues(now);
      tapeAgeFilterRef.current.frequency.setTargetAtTime(
        targetCutoff,
        now,
        0.18
      );
    }
    if (reverbWetRef.current) {
      reverbWetRef.current.gain.cancelScheduledValues(now);
      reverbWetRef.current.gain.setTargetAtTime(reverbMix, now, 0.3);
    }
  }, [delayMix, delayMode, reverbMix, tapeAge]);

  const toggleDubThrow = useCallback(() => {
    if (isDubThrowing) {
      stopDubThrow();
      return;
    }
    const ctx = ensureAudioEngine();
    const now = ctx.currentTime;
    setIsDubThrowing(true);

    // Gently route dry tracks into the tape echo while proportionally trimming dryBypassGain so total volume never jumps or distorts
    tracksRef.current.forEach((t) => {
      const nodes = trackNodesRef.current[t.id];
      const baseSend = Math.min(1, Math.max(0, t.fxSend ?? 0));
      const throwSend = Math.max(0.45, baseSend);
      if (nodes?.fxSendGain) {
        nodes.fxSendGain.gain.cancelScheduledValues(now);
        nodes.fxSendGain.gain.setTargetAtTime(throwSend, now, 0.05);
      }
      if (nodes?.dryBypassGain) {
        nodes.dryBypassGain.gain.cancelScheduledValues(now);
        nodes.dryBypassGain.gain.setTargetAtTime(
          Math.max(0.15, 1 - throwSend * 0.75),
          now,
          0.05
        );
      }
    });

    if (delayWetRef.current) {
      delayWetRef.current.gain.cancelScheduledValues(now);
      delayWetRef.current.gain.setTargetAtTime(
        Math.max(0.52, delayMix),
        now,
        0.05
      );
    }
    if (delayFeedbackRef.current) {
      delayFeedbackRef.current.gain.cancelScheduledValues(now);
      delayFeedbackRef.current.gain.setTargetAtTime(0.78, now, 0.06);
    }
    if (tapeAgeFilterRef.current) {
      tapeAgeFilterRef.current.frequency.cancelScheduledValues(now);
      tapeAgeFilterRef.current.frequency.setTargetAtTime(2200, now, 0.06);
    }
    if (reverbWetRef.current) {
      reverbWetRef.current.gain.cancelScheduledValues(now);
      reverbWetRef.current.gain.setTargetAtTime(
        Math.max(0.54, reverbMix),
        now,
        0.06
      );
    }
  }, [delayMix, ensureAudioEngine, isDubThrowing, reverbMix, stopDubThrow]);

  // 🌊 SPRING: King Tubby / Fisher SpaceXpander 6-Tap Dispersive Allpass Mechanical Spring Tank Crash
  const triggerDubSpringSplash = useCallback(() => {
    const ctx = ensureAudioEngine();
    const now = ctx.currentTime;
    triggerScopePulse("spring", 1100);

    if (delayWetRef.current && delayMix < 0.28) {
      delayWetRef.current.gain.setTargetAtTime(0.48, now, 0.02);
      delayWetRef.current.gain.setTargetAtTime(delayMix, now + 2.6, 0.55);
    }
    if (reverbWetRef.current && reverbMix < 0.38) {
      reverbWetRef.current.gain.setTargetAtTime(0.68, now, 0.02);
      reverbWetRef.current.gain.setTargetAtTime(reverbMix, now + 2.8, 0.6);
    }

    const splashBus = ctx.createGain();
    splashBus.gain.setValueAtTime(0.58, now);
    splashBus.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);

    // 2-stage metallic coil dispersion allpass network
    const ap1 = ctx.createBiquadFilter();
    ap1.type = "allpass";
    ap1.frequency.value = 640;
    ap1.Q.value = 5.8;
    const ap2 = ctx.createBiquadFilter();
    ap2.type = "allpass";
    ap2.frequency.value = 1580;
    ap2.Q.value = 6.2;
    splashBus.connect(ap1);
    ap1.connect(ap2);

    if (dubFxBusRef.current) {
      ap2.connect(dubFxBusRef.current);
    } else {
      if (delayNode1Ref.current) ap2.connect(delayNode1Ref.current);
      if (convolverRef.current) ap2.connect(convolverRef.current);
      if (masterBusTargetRef.current) ap2.connect(masterBusTargetRef.current);
    }

    // 1. 6-Tap Golden-Ratio Spring Dispersion Chirps ("Peeeow-boing" helical coil reflections)
    [0, 0.024, 0.055, 0.094, 0.142, 0.198].forEach((offset, idx) => {
      const chirp = ctx.createOscillator();
      chirp.type = idx % 2 === 0 ? "triangle" : "sine";
      chirp.frequency.setValueAtTime(3100 - idx * 360, now + offset);
      chirp.frequency.exponentialRampToValueAtTime(
        98 + idx * 18,
        now + offset + 0.068
      );
      const cGain = ctx.createGain();
      cGain.gain.setValueAtTime(0.44 * Math.pow(0.76, idx), now + offset);
      cGain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.18);
      chirp.connect(cGain);
      cGain.connect(splashBus);
      chirp.start(now + offset);
      chirp.stop(now + offset + 0.2);
    });

    // 2. Physical 86Hz Spring-Tank Chassis Thump + Metallic Coil Shimmer Wash
    const thumpOsc = ctx.createOscillator();
    thumpOsc.type = "triangle";
    thumpOsc.frequency.setValueAtTime(142, now);
    thumpOsc.frequency.exponentialRampToValueAtTime(48, now + 0.18);
    const thumpGain = ctx.createGain();
    thumpGain.gain.setValueAtTime(0.45, now);
    thumpGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
    thumpOsc.connect(thumpGain);
    thumpGain.connect(splashBus);
    thumpOsc.start(now);
    thumpOsc.stop(now + 0.26);

    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = whiteBufferRef.current || noiseBufferRef.current;
    const tankBp = ctx.createBiquadFilter();
    tankBp.type = "bandpass";
    tankBp.frequency.setValueAtTime(1850, now);
    tankBp.frequency.exponentialRampToValueAtTime(380, now + 0.42);
    tankBp.Q.value = 4.2;
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.68, now);
    nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);
    noiseSrc.connect(tankBp);
    tankBp.connect(nGain);
    nGain.connect(splashBus);
    noiseSrc.start(now);
    noiseSrc.stop(now + 0.7);
  }, [delayMix, ensureAudioEngine, reverbMix, triggerScopePulse]);

  // 🚨 SIREN: Momentary NJD / Jah Shaka Analog LFO Dub Siren into Tape Echo & Reverb
  const stopDubSiren = useCallback(() => {
    setIsDubSirenActive(false);
    const active = dubSirenNodesRef.current;
    if (!active) return;
    dubSirenNodesRef.current = null;
    const ctx = audioCtxRef.current;
    if (!ctx) return;
    const now = ctx.currentTime;
    try {
      active.sirenGain.gain.cancelScheduledValues(now);
      active.sirenGain.gain.setValueAtTime(
        Math.max(0.0001, active.sirenGain.gain.value),
        now
      );
      active.sirenGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
      setTimeout(() => {
        try {
          active.carrier.stop();
          active.lfo.stop();
          active.sirenGain.disconnect();
        } catch {
          // ignore
        }
      }, 180);
    } catch {
      // ignore
    }
  }, []);

  const startDubSiren = useCallback(() => {
    if (dubSirenNodesRef.current) {
      stopDubSiren();
    }
    const ctx = ensureAudioEngine();
    const now = ctx.currentTime;
    setIsDubSirenActive(true);

    const mode = dubSirenStep % 3;
    setDubSirenStep((s) => (s + 1) % 3);

    // Ensure tape delay & reverb receive the dub siren
    if (delayWetRef.current && delayMix < 0.3) {
      delayWetRef.current.gain.setTargetAtTime(0.48, now, 0.02);
    }
    if (reverbWetRef.current && reverbMix < 0.35) {
      reverbWetRef.current.gain.setTargetAtTime(0.58, now, 0.02);
    }

    const carrier = ctx.createOscillator();
    carrier.type = mode === 1 ? "square" : "triangle";
    carrier.frequency.value = mode === 0 ? 587.33 : mode === 1 ? 523.25 : 659.25; // D5 / C5 / E5

    const lfo = ctx.createOscillator();
    lfo.type = mode === 0 ? "sawtooth" : "square";
    lfo.frequency.value = mode === 0 ? 2.4 : mode === 1 ? 4.2 : 7.8;

    const lfoDepth = ctx.createGain();
    lfoDepth.gain.value = mode === 0 ? 210 : mode === 1 ? 165 : 130;
    lfo.connect(lfoDepth);
    lfoDepth.connect(carrier.frequency);

    const warmLp = ctx.createBiquadFilter();
    warmLp.type = "lowpass";
    warmLp.frequency.value = 1850;
    warmLp.Q.value = 1.8;

    const sirenGain = ctx.createGain();
    sirenGain.gain.setValueAtTime(0.0001, now);
    sirenGain.gain.linearRampToValueAtTime(0.24, now + 0.025);

    carrier.connect(warmLp);
    warmLp.connect(sirenGain);
    if (dubFxBusRef.current) {
      sirenGain.connect(dubFxBusRef.current);
    } else {
      if (delayNode1Ref.current) sirenGain.connect(delayNode1Ref.current);
      if (convolverRef.current) sirenGain.connect(convolverRef.current);
      if (masterBusTargetRef.current)
        sirenGain.connect(masterBusTargetRef.current);
    }

    carrier.start(now);
    lfo.start(now);
    dubSirenNodesRef.current = { carrier, lfo, sirenGain };
  }, [delayMix, dubSirenStep, ensureAudioEngine, reverbMix, stopDubSiren]);

  // 🎛️ TUBBY HP: 1-Click Toggle ON/OFF King Tubby Altec Stepped High-Pass Dub Filter (0.0 dB flat Butterworth Q so it never spikes or distorts!)
  const stopTubbyFilter = useCallback(() => {
    setIsTubbyFilterActive(false);
    setTubbyStepFreq(42);
    if (tubbyTimerRef.current) {
      clearInterval(tubbyTimerRef.current);
      tubbyTimerRef.current = null;
    }
    const ctx = audioCtxRef.current;
    if (!ctx) return;
    const now = ctx.currentTime;

    if (subSonicGuardRef.current) {
      subSonicGuardRef.current.frequency.cancelScheduledValues(now);
      subSonicGuardRef.current.frequency.setTargetAtTime(42, now, 0.08);
      subSonicGuardRef.current.Q.cancelScheduledValues(now);
      subSonicGuardRef.current.Q.setTargetAtTime(0.0, now, 0.08);
    }
    if (dubTubbyFilterRef.current) {
      dubTubbyFilterRef.current.frequency.cancelScheduledValues(now);
      dubTubbyFilterRef.current.frequency.setTargetAtTime(45, now, 0.08);
      dubTubbyFilterRef.current.Q.cancelScheduledValues(now);
      dubTubbyFilterRef.current.Q.setTargetAtTime(0.0, now, 0.08);
    }
  }, []);

  const toggleTubbyFilter = useCallback(() => {
    if (isTubbyFilterActive) {
      stopTubbyFilter();
      return;
    }
    const ctx = ensureAudioEngine();
    const now = ctx.currentTime;
    setIsTubbyFilterActive(true);

    // Smooth, passive Altec high-pass steps (110Hz -> 640Hz on Master, 160Hz -> 880Hz on Dub Bus) with 0.0 dB Q (subtractive only — zero resonant spike!)
    const altecSteps = [110, 175, 260, 380, 520, 640, 460, 310, 190, 130];
    const dubBusSteps = [160, 260, 390, 560, 780, 920, 680, 460, 290, 190];
    let stepIdx = 0;
    setTubbyStepFreq(altecSteps[0]);
    if (subSonicGuardRef.current) {
      subSonicGuardRef.current.Q.cancelScheduledValues(now);
      subSonicGuardRef.current.Q.setValueAtTime(0.0, now);
      subSonicGuardRef.current.frequency.cancelScheduledValues(now);
      subSonicGuardRef.current.frequency.setTargetAtTime(
        altecSteps[0],
        now,
        0.08
      );
    }
    if (dubTubbyFilterRef.current) {
      dubTubbyFilterRef.current.Q.cancelScheduledValues(now);
      dubTubbyFilterRef.current.Q.setValueAtTime(0.0, now);
      dubTubbyFilterRef.current.frequency.cancelScheduledValues(now);
      dubTubbyFilterRef.current.frequency.setTargetAtTime(
        dubBusSteps[0],
        now,
        0.06
      );
    }

    if (tubbyTimerRef.current) clearInterval(tubbyTimerRef.current);
    tubbyTimerRef.current = setInterval(() => {
      const c = audioCtxRef.current;
      if (!c) return;
      stepIdx = (stepIdx + 1) % altecSteps.length;
      setTubbyStepFreq(altecSteps[stepIdx]);
      const tNow = c.currentTime;
      if (subSonicGuardRef.current) {
        subSonicGuardRef.current.frequency.cancelScheduledValues(tNow);
        subSonicGuardRef.current.frequency.setTargetAtTime(
          altecSteps[stepIdx],
          tNow,
          0.11
        );
      }
      if (dubTubbyFilterRef.current) {
        dubTubbyFilterRef.current.frequency.cancelScheduledValues(tNow);
        dubTubbyFilterRef.current.frequency.setTargetAtTime(
          dubBusSteps[stepIdx],
          tNow,
          0.09
        );
      }
    }, 420);
  }, [ensureAudioEngine, isTubbyFilterActive, stopTubbyFilter]);

  // 🌀 BI-PHASE: Toggle Lee "Scratch" Perry Black Ark 4-Stage Optical Dub Phaser (Feed-forward, 0.36 wet level)
  const toggleBiPhase = useCallback(() => {
    const ctx = ensureAudioEngine();
    const nextOn = !biPhaseOn;
    setBiPhaseOn(nextOn);
    if (biPhaseWetRef.current) {
      biPhaseWetRef.current.gain.setTargetAtTime(
        nextOn ? 0.36 : 0.0,
        ctx.currentTime,
        0.06
      );
    }
  }, [biPhaseOn, ensureAudioEngine]);

  // 🪐 FLANGE: Toggle Kingston Through-Zero Style Tape Reel Flanger (Modulated 1.4ms..5.8ms Comb Delay Line)
  const toggleDubFlange = useCallback(() => {
    const ctx = ensureAudioEngine();
    const nextOn = !flangeOn;
    setFlangeOn(nextOn);
    if (flangeWetRef.current) {
      flangeWetRef.current.gain.setTargetAtTime(
        nextOn ? 0.34 : 0.0,
        ctx.currentTime,
        0.06
      );
    }
  }, [ensureAudioEngine, flangeOn]);

  // 💍 RING MOD: Toggle Scientist / Jah Shaka Metallic Ring Modulator (110Hz Carrier + 0.28Hz Sci-Fi LFO Drift)
  const toggleRingMod = useCallback(() => {
    const ctx = ensureAudioEngine();
    const nextOn = !ringModOn;
    setRingModOn(nextOn);
    if (ringModWetRef.current) {
      ringModWetRef.current.gain.setTargetAtTime(
        nextOn ? 0.32 : 0.0,
        ctx.currentTime,
        0.06
      );
    }
  }, [ensureAudioEngine, ringModOn]);

  // 💥 SYNDRUM: Scientist / Mad Professor Pollard Syndrum Analog Pitch-Drop Dub Zap
  const triggerDubSyndrum = useCallback(() => {
    const ctx = ensureAudioEngine();
    const now = ctx.currentTime;
    triggerScopePulse("syndrum", 680);
    const mode = dubSyndrumStep % 3;
    setDubSyndrumStep((s) => (s + 1) % 3);

    if (delayWetRef.current && delayMix < 0.32) {
      delayWetRef.current.gain.setTargetAtTime(0.5, now, 0.02);
      delayWetRef.current.gain.setTargetAtTime(delayMix, now + 2.0, 0.45);
    }
    if (reverbWetRef.current && reverbMix < 0.35) {
      reverbWetRef.current.gain.setTargetAtTime(0.55, now, 0.02);
      reverbWetRef.current.gain.setTargetAtTime(reverbMix, now + 2.2, 0.5);
    }

    const zapBus = ctx.createGain();
    zapBus.gain.setValueAtTime(0.52, now);
    zapBus.gain.exponentialRampToValueAtTime(0.0001, now + 0.62);

    if (dubFxBusRef.current) {
      zapBus.connect(dubFxBusRef.current);
    } else {
      if (delayNode1Ref.current) zapBus.connect(delayNode1Ref.current);
      if (convolverRef.current) zapBus.connect(convolverRef.current);
      if (masterBusTargetRef.current)
        zapBus.connect(masterBusTargetRef.current);
    }

    // Main Pollard Syndrum Swept Oscillator (High-to-Sub Exponential Pitch Drop)
    const startFreq = mode === 0 ? 520 : mode === 1 ? 680 : 410;
    const endFreq = mode === 0 ? 62 : mode === 1 ? 78 : 52;
    const osc = ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.36);

    // FM Metallic Ring Modulator for authentic 70s/80s Dub Syndrum "Bwooo-ung" tone
    const fmOsc = ctx.createOscillator();
    fmOsc.type = "sine";
    fmOsc.frequency.setValueAtTime(startFreq * 1.414, now);
    fmOsc.frequency.exponentialRampToValueAtTime(endFreq * 1.414, now + 0.28);
    const fmGain = ctx.createGain();
    fmGain.gain.setValueAtTime(140, now);
    fmGain.gain.exponentialRampToValueAtTime(1, now + 0.22);
    fmOsc.connect(fmGain);
    fmGain.connect(osc.frequency);

    const resFilter = ctx.createBiquadFilter();
    resFilter.type = "lowpass";
    resFilter.frequency.setValueAtTime(2200, now);
    resFilter.frequency.exponentialRampToValueAtTime(260, now + 0.38);
    resFilter.Q.value = 3.2;

    osc.connect(resFilter);
    resFilter.connect(zapBus);
    osc.start(now);
    fmOsc.start(now);
    osc.stop(now + 0.64);
    fmOsc.stop(now + 0.64);
  }, [delayMix, dubSyndrumStep, ensureAudioEngine, reverbMix, triggerScopePulse]);

  // 📯 DUB HORN: 3-Mode UK / Jamaican Sound System Trigger (0: Roots Brass Horn Skank | 1: Jah Shaka Sci-Fi Laser | 2: Seismic Sub Bomb)
  const triggerDubHorn = useCallback(() => {
    const ctx = ensureAudioEngine();
    const now = ctx.currentTime;
    const mode = dubHornStep % 3;
    setDubHornStep((s) => (s + 1) % 3);
    triggerScopePulse("horn", 860);

    if (delayWetRef.current && delayMix < 0.32) {
      delayWetRef.current.gain.setTargetAtTime(0.5, now, 0.02);
      delayWetRef.current.gain.setTargetAtTime(delayMix, now + 2.2, 0.45);
    }
    if (reverbWetRef.current && reverbMix < 0.35) {
      reverbWetRef.current.gain.setTargetAtTime(0.56, now, 0.02);
      reverbWetRef.current.gain.setTargetAtTime(reverbMix, now + 2.4, 0.5);
    }

    const hornBus = ctx.createGain();
    hornBus.gain.setValueAtTime(0.46, now);
    hornBus.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);

    if (dubFxBusRef.current) {
      hornBus.connect(dubFxBusRef.current);
    } else {
      if (delayNode1Ref.current) hornBus.connect(delayNode1Ref.current);
      if (convolverRef.current) hornBus.connect(convolverRef.current);
      if (masterBusTargetRef.current)
        hornBus.connect(masterBusTargetRef.current);
    }

    if (mode === 0) {
      // Mode 0: Channel One / King Tubby Roots Minor-7th Brass Horn Section Skank (D4 - F4 - A4 - C5)
      const hornFilter = ctx.createBiquadFilter();
      hornFilter.type = "lowpass";
      hornFilter.frequency.setValueAtTime(380, now);
      hornFilter.frequency.exponentialRampToValueAtTime(2200, now + 0.06);
      hornFilter.frequency.exponentialRampToValueAtTime(620, now + 0.42);
      hornFilter.Q.value = 2.1;
      hornFilter.connect(hornBus);

      [293.66, 349.23, 440.0, 523.25].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(freq * 0.98, now);
        osc.frequency.exponentialRampToValueAtTime(freq, now + 0.045);
        osc.detune.value = (idx - 1.5) * 7;

        const vGain = ctx.createGain();
        vGain.gain.setValueAtTime(0.0001, now);
        vGain.gain.linearRampToValueAtTime(0.18, now + 0.025);
        vGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.46);

        osc.connect(vGain);
        vGain.connect(hornFilter);
        osc.start(now);
        osc.stop(now + 0.5);
      });
    } else if (mode === 1) {
      // Mode 1: Jah Shaka Sci-Fi Ring-Mod Laser Beam Sweep
      const laserOsc = ctx.createOscillator();
      laserOsc.type = "sawtooth";
      laserOsc.frequency.setValueAtTime(220, now);
      laserOsc.frequency.exponentialRampToValueAtTime(1680, now + 0.09);
      laserOsc.frequency.exponentialRampToValueAtTime(92, now + 0.52);

      const modOsc = ctx.createOscillator();
      modOsc.type = "square";
      modOsc.frequency.setValueAtTime(64, now);
      modOsc.frequency.exponentialRampToValueAtTime(14, now + 0.48);
      const modGain = ctx.createGain();
      modGain.gain.setValueAtTime(280, now);
      modGain.gain.exponentialRampToValueAtTime(8, now + 0.45);
      modOsc.connect(modGain);
      modGain.connect(laserOsc.frequency);

      const laserLp = ctx.createBiquadFilter();
      laserLp.type = "bandpass";
      laserLp.frequency.setValueAtTime(1900, now);
      laserLp.frequency.exponentialRampToValueAtTime(340, now + 0.5);
      laserLp.Q.value = 2.4;

      laserOsc.connect(laserLp);
      laserLp.connect(hornBus);
      laserOsc.start(now);
      modOsc.start(now);
      laserOsc.stop(now + 0.56);
      modOsc.stop(now + 0.56);
    } else {
      // Mode 2: UK Sound System Sub-Sonic Bass Drop Bomb (115Hz -> 38Hz warm sub boom)
      const subOsc = ctx.createOscillator();
      subOsc.type = "sine";
      subOsc.frequency.setValueAtTime(118, now);
      subOsc.frequency.exponentialRampToValueAtTime(38, now + 0.68);

      const overtoneOsc = ctx.createOscillator();
      overtoneOsc.type = "triangle";
      overtoneOsc.frequency.setValueAtTime(236, now);
      overtoneOsc.frequency.exponentialRampToValueAtTime(76, now + 0.52);

      const subLp = ctx.createBiquadFilter();
      subLp.type = "lowpass";
      subLp.frequency.setValueAtTime(260, now);
      subLp.frequency.exponentialRampToValueAtTime(85, now + 0.68);
      subLp.Q.value = 0.7;

      const subGain = ctx.createGain();
      subGain.gain.setValueAtTime(0.55, now);
      subGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.75);

      const ovGain = ctx.createGain();
      ovGain.gain.setValueAtTime(0.2, now);
      ovGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.48);

      subOsc.connect(subGain);
      overtoneOsc.connect(ovGain);
      subGain.connect(subLp);
      ovGain.connect(subLp);
      subLp.connect(hornBus);

      subOsc.start(now);
      overtoneOsc.start(now);
      subOsc.stop(now + 0.78);
      overtoneOsc.stop(now + 0.52);
    }
  }, [delayMix, dubHornStep, ensureAudioEngine, reverbMix, triggerScopePulse]);

  // ⚡ THUNDER: Authentic 3.4s Multi-Stage King Tubby Lightning Crack & Rolling Seismic Thunder Peal
  const triggerDubThunder = useCallback(() => {
    const ctx = ensureAudioEngine();
    const now = ctx.currentTime;
    setDubThunderStep((s) => s + 1);
    triggerScopePulse("thunder", 1350);

    if (delayWetRef.current && delayMix < 0.36) {
      delayWetRef.current.gain.setTargetAtTime(0.54, now, 0.02);
      delayWetRef.current.gain.setTargetAtTime(delayMix, now + 3.4, 0.65);
    }
    if (reverbWetRef.current && reverbMix < 0.42) {
      reverbWetRef.current.gain.setTargetAtTime(0.68, now, 0.02);
      reverbWetRef.current.gain.setTargetAtTime(reverbMix, now + 3.6, 0.7);
    }

    const thunderBus = ctx.createGain();
    thunderBus.gain.setValueAtTime(0.62, now);
    thunderBus.gain.exponentialRampToValueAtTime(0.0001, now + 3.5);

    if (dubFxBusRef.current) {
      thunderBus.connect(dubFxBusRef.current);
    } else {
      if (delayNode1Ref.current) thunderBus.connect(delayNode1Ref.current);
      if (convolverRef.current) thunderBus.connect(convolverRef.current);
      if (masterBusTargetRef.current)
        thunderBus.connect(masterBusTargetRef.current);
    }

    // 1. 2-Stage Metallic Spring-Dispersion Allpass Network for the High-Voltage Whip-Crack
    const dispAp1 = ctx.createBiquadFilter();
    dispAp1.type = "allpass";
    dispAp1.frequency.value = 580;
    dispAp1.Q.value = 6.4;
    const dispAp2 = ctx.createBiquadFilter();
    dispAp2.type = "allpass";
    dispAp2.frequency.value = 1520;
    dispAp2.Q.value = 6.8;
    dispAp1.connect(dispAp2);
    dispAp2.connect(thunderBus);

    // 5 Staggered Electrostatic Leader Snaps (0ms, 19ms, 46ms, 82ms, 128ms)
    [0, 0.019, 0.046, 0.082, 0.128].forEach((offset, idx) => {
      const crackSrc = ctx.createBufferSource();
      crackSrc.buffer = whiteBufferRef.current || noiseBufferRef.current;
      const crackBp = ctx.createBiquadFilter();
      crackBp.type = "bandpass";
      crackBp.frequency.setValueAtTime(3200 - idx * 440, now + offset);
      crackBp.frequency.exponentialRampToValueAtTime(
        340,
        now + offset + 0.11
      );
      crackBp.Q.value = 2.4;
      const cGain = ctx.createGain();
      cGain.gain.setValueAtTime(0.72 * Math.pow(0.82, idx), now + offset);
      cGain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.16);
      crackSrc.connect(crackBp);
      crackBp.connect(cGain);
      cGain.connect(dispAp1);
      crackSrc.start(now + offset);
      crackSrc.stop(now + offset + 0.18);
    });

    // 2. Mid-Frequency Acoustic Shockwave Tear (35ms..580ms + Secondary Sky Reflection at 220ms)
    const tearSrc = ctx.createBufferSource();
    tearSrc.buffer = noiseBufferRef.current || whiteBufferRef.current;
    const tearLp = ctx.createBiquadFilter();
    tearLp.type = "lowpass";
    tearLp.frequency.setValueAtTime(1950, now + 0.03);
    tearLp.frequency.exponentialRampToValueAtTime(150, now + 0.65);
    tearLp.Q.value = 2.2;
    const tearGain = ctx.createGain();
    tearGain.gain.setValueAtTime(0.001, now);
    tearGain.gain.linearRampToValueAtTime(0.58, now + 0.035);
    tearGain.gain.setValueAtTime(0.32, now + 0.16);
    tearGain.gain.linearRampToValueAtTime(0.48, now + 0.22);
    tearGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.72);
    tearSrc.connect(tearLp);
    tearLp.connect(tearGain);
    tearGain.connect(dispAp1);
    tearSrc.start(now);
    tearSrc.stop(now + 0.76);

    // 3. 3.4-Second Rolling Deep Seismic Brown-Noise & Sub-Harmonic Thunder Peal
    const rumbleSrc = ctx.createBufferSource();
    rumbleSrc.buffer = brownBufferRef.current || noiseBufferRef.current;
    const rumbleLp = ctx.createBiquadFilter();
    rumbleLp.type = "lowpass";
    rumbleLp.frequency.setValueAtTime(380, now);
    rumbleLp.frequency.exponentialRampToValueAtTime(125, now + 0.85);
    rumbleLp.frequency.exponentialRampToValueAtTime(48, now + 3.2);
    rumbleLp.Q.value = 1.9;
    const rGain = ctx.createGain();
    rGain.gain.setValueAtTime(0.01, now);
    rGain.gain.linearRampToValueAtTime(0.82, now + 0.09);
    // Dual rolling acoustic sky-reflection swells at 0.55s and 1.18s
    rGain.gain.setValueAtTime(0.46, now + 0.38);
    rGain.gain.linearRampToValueAtTime(0.68, now + 0.55);
    rGain.gain.setValueAtTime(0.34, now + 0.92);
    rGain.gain.linearRampToValueAtTime(0.48, now + 1.18);
    rGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.35);
    rumbleSrc.connect(rumbleLp);
    rumbleLp.connect(rGain);
    rGain.connect(thunderBus);
    rumbleSrc.start(now);
    rumbleSrc.stop(now + 3.4);

    // Seismic Sub-Bass Shockwave (135Hz -> 34Hz over 1.45s)
    const boltSub = ctx.createOscillator();
    boltSub.type = "triangle";
    boltSub.frequency.setValueAtTime(135, now);
    boltSub.frequency.exponentialRampToValueAtTime(44, now + 0.45);
    boltSub.frequency.exponentialRampToValueAtTime(33, now + 1.4);
    const subLp = ctx.createBiquadFilter();
    subLp.type = "lowpass";
    subLp.frequency.value = 130;
    const bSubGain = ctx.createGain();
    bSubGain.gain.setValueAtTime(0.52, now);
    bSubGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);
    boltSub.connect(subLp);
    subLp.connect(bSubGain);
    bSubGain.connect(thunderBus);
    boltSub.start(now);
    boltSub.stop(now + 1.5);
  }, [
    delayMix,
    ensureAudioEngine,
    reverbMix,
    triggerScopePulse,
  ]);

  // 🎛️ CUSTOM DUB TAPE LOOP / 1-SHOT MODULE TRIGGER: Decodes & routes user-dropped audio files (with Loop, Reverse & Varispeed) through the active Dub FX Bus
  const triggerCustomDubSample = useCallback(
    async (rawArrayBuffer, pitchSemitones = 0, options = {}) => {
      if (!rawArrayBuffer) return null;
      const ctx = ensureAudioEngine();
      triggerScopePulse("horn", 850);

      return startCustomTapeVoice({
        ctx,
        connectDestination: (padGain) => {
          if (dubFxBusRef.current) {
            padGain.connect(dubFxBusRef.current);
          } else {
            if (delayNode1Ref.current) padGain.connect(delayNode1Ref.current);
            if (convolverRef.current) padGain.connect(convolverRef.current);
            if (masterBusTargetRef.current)
              padGain.connect(masterBusTargetRef.current);
          }
        },
        rawArrayBuffer,
        pitchSemitones,
        loop: options.loop,
        reverse: options.reverse,
        onEnded: options.onEnded,
      });
    },
    [ensureAudioEngine, triggerScopePulse]
  );

  // Load Preset (INIT resets all Master, FX, Cosmic & Track controls to 100% Neutral / OFF; musical presets V1–V7 engage their signature space)
  const handleSelectPreset = useCallback(
    (preset) => {
      stopAllLoopVoices();
      releaseKeyboardVoices();
      Object.values(tapeReelsRef.current).forEach((reel) => reel.fill(0));
      tapeHeadPosRef.current = { 1: 0, 2: 0, 3: 0, 4: 0 };
      trackChordStepRef.current = { 1: 0, 2: 0, 3: 0, 4: 0 };
      const isInit = preset.id === "blank-tape";
      setActivePresetId(preset.id);
      if (preset.category === "bukem") {
        setPresetCategory("bukem");
      } else if (!isInit) {
        setPresetCategory("vortex");
      }
      setLoopLengthSec(preset.loopLengthSec);
      setTapeSpeed(preset.tapeSpeed ?? 1.0);
      globalReverseRef.current = false;
      setGlobalReverse(false);

      // Reset or apply Top FX & Master Console parameters
      setReverbMix(preset.reverbMix ?? (isInit ? 0 : 0.68));
      setReverbMode(preset.reverbMode || "hall");
      setDelayMix(preset.delayMix ?? (isInit ? 0 : 0.36));
      setDelayMode(preset.delayMode || "warm");
      setTapeSat(preset.tapeSat ?? (isInit ? 0 : 0.28));
      setTapeSatMode(preset.tapeSatMode || "valve");
      setTapeAge(preset.tapeAge ?? (isInit ? 0 : 0.22));
      setFlutterDepth(preset.flutterDepth ?? (isInit ? 0 : 0.18));
      setHaloMode(preset.haloMode || (isInit ? "off" : "oct"));
      setSpatialMode(preset.spatialMode || (isInit ? "off" : "orbit"));
      const nextSos = preset.sosDecay ?? !isInit;
      sosDecayRef.current = nextSos;
      setSosDecay(nextSos);
      const nextErode = preset.erodeDepth ?? (isInit ? 0 : nextSos ? 0.32 : 0);
      erodeDepthRef.current = nextErode;
      setErodeDepth(nextErode);
      setErodeMode(preset.erodeMode || "ero");
      if (isInit) {
        stopFreezeCloud(true);
        stopDubThrow();
        stopTubbyFilter();
        setBiPhaseOn(false);
        setFlangeOn(false);
        setRingModOn(false);
        if (biPhaseWetRef.current && audioCtxRef.current) {
          biPhaseWetRef.current.gain.setTargetAtTime(
            0,
            audioCtxRef.current.currentTime,
            0.03
          );
        }
        if (flangeWetRef.current && audioCtxRef.current) {
          flangeWetRef.current.gain.setTargetAtTime(
            0,
            audioCtxRef.current.currentTime,
            0.03
          );
        }
        if (ringModWetRef.current && audioCtxRef.current) {
          ringModWetRef.current.gain.setTargetAtTime(
            0,
            audioCtxRef.current.currentTime,
            0.03
          );
        }
      }

      setMasterVol(preset.masterVol ?? 0.85);
      setMasterHp(preset.masterHp ?? 20);
      setMasterLp(preset.masterLp ?? 18000);
      setMasterSweep(preset.masterSweep ?? 0);
      setMasterEqLow(preset.masterEqLow ?? 0);
      setMasterEqMid(preset.masterEqMid ?? 0);
      setMasterEqHigh(preset.masterEqHigh ?? 0);

      const nextAsync = Boolean(preset.asyncReels);
      const nextEvolve = Boolean(preset.evolveHarmony);
      asyncReelsRef.current = nextAsync;
      evolveHarmonyRef.current = nextEvolve;
      setAsyncReels(nextAsync);
      setEvolveHarmony(nextEvolve);
      const nextTracks = preset.tracks.map((t) => {
        const prof = SWELL_PROFILES[t.swellProfileId] || SWELL_PROFILES.drone;
        return {
          ...t,
          fxSend: t.fxSend ?? (isInit ? 0 : 0.85),
          pitchSemitones: t.pitchSemitones ?? 0,
          autoSweepMode: t.autoSweepMode ?? "off",
          autoSweepSec: t.autoSweepSec ?? (t.id <= 2 ? 14 : 20),
          decaySec: t.decaySec ?? prof.decaySec,
          sustainLevel: t.sustainLevel ?? prof.sustainLevel,
          releaseSec: t.releaseSec ?? prof.releaseSec,
          taperMode: t.taperMode ?? "lehle",
          showAdsr: false,
          muted: false,
          soloed: false,
          recArmed: Boolean(t.recArmed),
          isMicRecording: false,
          startOffset: t.startOffset ?? 0,
          endOffset: t.endOffset ?? 1,
          sliceGridMode: t.sliceGridMode || "trans",
          transientSens: t.transientSens ?? 0.35,
          customSlices: null,
          selectedSlices: [],
          sliceDrawMode: false,
          samplerDacMode: t.samplerDacMode || "hifi",
          sliceStretchFit: Boolean(t.sliceStretchFit),
          stutterMode: t.stutterMode || "off",
          stutterDensity: t.stutterDensity ?? 0.35,
          sampleTransients: null,
          waveExpanded: false,
          syncLocked: Boolean(t.syncLocked),
          sampleName: t.builtInName || "",
          samplePeaks: null,
          recordedSegments: t.recordedSegments ? [...t.recordedSegments] : [],
          overdubEvents: [],
        };
      });
      tracksRef.current = nextTracks;
      setTracks(nextTracks);
      trackBuffersRef.current = {};
      if (preset.useBuiltInStems) {
        preset.tracks.forEach((t) => {
          if (t.builtInUrl) {
            loadBuiltInWavForTrack(
              t.id,
              t.builtInUrl,
              t.builtInName,
              t.waveform || "wav"
            );
          }
        });
      }
      if (isPlaying) {
        setTimeout(() => triggerTapeCycle(), 50);
      }
    },
    [
      isPlaying,
      loadBuiltInWavForTrack,
      releaseKeyboardVoices,
      stopAllLoopVoices,
      stopDubThrow,
      stopFreezeCloud,
      stopTubbyFilter,
      triggerTapeCycle,
    ]
  );

  // Switch a track's Sound Source (Breakbeat, 808 Sub, Synth, Studio Stem, Noise, or Disk/Mic)
  // Preserves any existing recorded magnetic tape layers (tapeReelsRef & recordedSegments) so you can switch instruments and overdub new layers onto the same track!
  const handleSelectTrackWaveform = useCallback(
    (trackId, nextWave) => {
      ensureAudioEngine();
      releaseKeyboardVoices();
      if (activeLoopSourcesRef.current[trackId]) {
        activeLoopSourcesRef.current[trackId].forEach((v) => {
          try {
            v.sources.forEach((s) => s.stop());
            v.voiceEnv.disconnect();
          } catch {
            // ignore
          }
        });
        delete activeLoopSourcesRef.current[trackId];
      }
      const existingTrk = tracksRef.current.find((t) => t.id === trackId);
      const hasRecordedLayers =
        existingTrk?.recordedSegments &&
        existingTrk.recordedSegments.length > 0;
      if (!hasRecordedLayers) {
        tapeHeadPosRef.current[trackId] = 0;
      }
      selectedTrackIdRef.current = trackId;
      setSelectedTrackId(trackId);

      const builtInSample = BUILT_IN_SAMPLE_MAP[nextWave];
      if (builtInSample) {
        const preBuf = builtIn808BuffersRef.current[nextWave];
        if (preBuf) {
          trackBuffersRef.current[trackId] = {
            forward: preBuf.forward,
            reversed: preBuf.reversed,
          };
        }
        setTracks((prev) => {
          const next = prev.map((t) =>
            t.id === trackId
              ? {
                  ...t,
                  waveform: nextWave,
                  recArmed: true,
                  samplePlayMode: builtInSample.isSub ? "sampler" : "stem",
                  sampleName: builtInSample.name,
                  samplePeaks: preBuf?.peaks || t.samplePeaks,
                  fxSend:
                    builtInSample.isSub || builtInSample.isBreak
                      ? 0
                      : t.fxSend ?? 0,
                  swellEnabled:
                    builtInSample.isSub || builtInSample.isBreak
                      ? false
                      : t.swellEnabled,
                  reverse: builtInSample.isBreak ? false : t.reverse,
                  hp: builtInSample.isBreak ? 20 : t.hp,
                  lp: builtInSample.isBreak ? 16000 : t.lp,
                  startOffset: 0,
                  endOffset: 1,
                  customSlices: null,
                  selectedSlices: [],
                  droneNotes:
                    builtInSample.isSub ||
                    (t.recordedSegments && t.recordedSegments.length > 0)
                      ? []
                      : t.droneNotes,
                  recordedSegments: t.recordedSegments || [],
                }
              : { ...t, recArmed: false }
          );
          tracksRef.current = next;
          return next;
        });
        loadBuiltInWavForTrack(
          trackId,
          builtInSample.url,
          builtInSample.name,
          nextWave
        );
      } else {
        delete trackBuffersRef.current[trackId];
        setTracks((prev) => {
          const next = prev.map((t) =>
            t.id === trackId
              ? {
                  ...t,
                  waveform: nextWave,
                  recArmed: true,
                  samplePlayMode: "stem",
                  sampleName: "",
                  samplePeaks: null,
                  droneNotes:
                    t.recordedSegments && t.recordedSegments.length > 0
                      ? []
                      : t.droneNotes,
                  recordedSegments: t.recordedSegments || [],
                }
              : { ...t, recArmed: false }
          );
          tracksRef.current = next;
          return next;
        });
      }
      if (isPlaying) setTimeout(() => triggerTapeCycle(), 30);
    },
    [
      ensureAudioEngine,
      isPlaying,
      loadBuiltInWavForTrack,
      releaseKeyboardVoices,
      triggerTapeCycle,
    ]
  );

  // Quick-Audition Prev/Next (◀ / ▶) within the track's active sound category (e.g. step through all 6 Breakbeats in 1 click)
  const handleStepTrackWaveform = useCallback(
    (track, dir) => {
      const curGroup =
        WAVEFORM_OPT_GROUPS.find((g) =>
          g.options.some((o) => o.id === track.waveform)
        ) || WAVEFORM_OPT_GROUPS[0];
      const opts = curGroup.options;
      const curIdx = Math.max(
        0,
        opts.findIndex((o) => o.id === track.waveform)
      );
      const nextIdx = (curIdx + dir + opts.length) % opts.length;
      const nextOpt = opts[nextIdx];
      if (nextOpt) {
        handleSelectTrackWaveform(track.id, nextOpt.id);
      }
    },
    [handleSelectTrackWaveform]
  );

  // Close Sound Matrix Popover on outside click or Escape key
  useEffect(() => {
    if (openSoundMenuTrackId === null) return undefined;
    const onPointerDown = (e) => {
      if (!e.target.closest(".av_sound_browser_wrap")) {
        setOpenSoundMenuTrackId(null);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpenSoundMenuTrackId(null);
      }
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [openSoundMenuTrackId]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (recordTimerRef.current) clearInterval(recordTimerRef.current);
      if (micStreamRef.current) {
        micStreamRef.current.getTracks().forEach((tr) => tr.stop());
      }
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        audioCtxRef.current.close();
      }
    };
  }, []);

  // Build 2-octave key list (24 keys starting from baseOctave)
  const startMidi = (baseOctave + 1) * 12; // C3 = 48 when baseOctave = 3
  const keys = Array.from({ length: 24 }, (_, idx) => {
    const midi = startMidi + idx;
    const semitone = midi % 12;
    const oct = Math.floor(midi / 12) - 1;
    const isBlack = BLACK_SEMITONES.has(semitone);
    return {
      midi,
      name: `${NOTE_NAMES[semitone]}${oct}`,
      isBlack,
    };
  });
  const whiteKeys = keys.filter((k) => !k.isBlack);

  // Calculate exact horizontal % positions for black keys across the 14 white keys
  const blackKeyPositions = [];
  let whiteIdx = 0;
  keys.forEach((k) => {
    if (!k.isBlack) {
      whiteIdx++;
    } else {
      const leftPct = (whiteIdx / 14) * 100;
      blackKeyPositions.push({ ...k, leftPct });
    }
  });

  return (
    <div
      className="soundlab_panel av_chassis_panel mb-4"
      id="astral-vortex-fo3"
      data-active-link={hoveredTopInfo?.group || ""}
    >
      {/* Top Recessed Hardware Ventilation Grille */}
      <div className="jx_vent_grille" aria-hidden="true">
        {Array.from({ length: 38 }).map((_, i) => (
          <span key={i} className="jx_vent_slot" />
        ))}
      </div>

      {/* Hardware Synth Title Bar */}
      <div className="soundlab_header jx_header_bar d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3">
        <div>
          <h3 className="soundlab_title jx_model_title mb-0">
            <AstralVortexBrandTitle />
          </h3>
          <span className="flux_sub_title">
            4-Track Ambient Tape Looper, Swell Synthesizer &amp; WAV / Mic Sampler
          </span>
        </div>

        {/* Top Hardware USB MIDI Status Badge & Telemetry Readout */}
        <div className="d-flex align-items-center gap-2">
          {lastMidiMsg && (
            <span className="av_midi_telemetry_tag">{lastMidiMsg}</span>
          )}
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
                    "Play keys, Sustain (CC64), Mod (CC1), Expression (CC11), or Pitch Bend"
                  }`
                : midiSupported
                ? "Click to rescan USB MIDI keyboard & test audio"
                : "Web MIDI requires Chrome, Edge, Brave, or Opera"
            }
          >
            <span className="oled_midi_dot" />
            <span>
              {audioSuspended ? "AUDIO" : sustainActive ? "SUS" : "MIDI"}
            </span>
          </button>
        </div>
      </div>

      {lastExportUrl && !isRecordingMaster && (
        <div className="soundlab_export_banner mb-3 d-flex flex-wrap justify-content-between align-items-center gap-2">
          <span>
            ✓ Bounced Astral Vortex FO-3 Master Tape:{" "}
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

      {micStatusMsg && (
        <div className="soundlab_export_banner mb-3 d-flex justify-content-between align-items-center">
          <span>🎙 {micStatusMsg}</span>
          <button
            type="button"
            className="av_len_toggle_btn"
            onClick={() => setMicStatusMsg("")}
          >
            DISMISS
          </button>
        </div>
      )}

      {/* =====================================================================
          ROW 1: TOP TRANSPORT, 5-BUTTON REEL DECK, PRESETS/LENGTH BAR & 6-POT FX BANK
         ===================================================================== */}
      <div
        className="av_top_transport_deck"
        onMouseLeave={() => setHoveredTopInfo(null)}
      >
        <div className="av_transport_main_row">
          {/* LEFT STACK: COMPACT OP-1 REEL-TO-REEL WINDOW + TAPE LENGTH STRIP (8s–60s) + 5 TRANSPORT BUTTONS (PLAY / STOP / REC / LOOP / REV) */}
          <div className="av_left_tape_deck_stack">
            <VortexTapeReelsDisplay
              isPlaying={isPlaying}
              isOverdubbing={
                isPlaying &&
                masterOverdubEnabled &&
                activeKeyMidis.length > 0 &&
                tracks.some((t) => t.recArmed)
              }
              tapeSpeed={tapeSpeed}
              globalReverse={globalReverse}
              selectedTrackId={selectedTrackId}
              elapsedLoopSec={elapsedLoopSec}
              loopLengthSec={loopLengthSec}
              onMouseEnter={() =>
                setHoveredTopInfo({
                  group: "transport",
                  badge: `OP-1 TAPE DECK (${elapsedLoopSec.toFixed(1)}s / ${loopLengthSec}s)`,
                  desc: "Live dual-reel magnetic tape monitor showing capstan speed, direction, and overdub target track.",
                  links: "LEN (8s–60s) + PLAY/STOP/REV + Track 1–4 Waveforms",
                })
              }
              onMouseLeave={() => setHoveredTopInfo(null)}
            />

            {/* Compact Flush Tape Length Strip (Exact 360px Width Between Reel Window & Transport Keys) */}
            <div
              className="av_deck_length_strip"
              role="group"
              aria-label="Tape Loop Length Toggles"
            >
              <span
                className="av_deck_len_tag"
                data-av-tooltip="Master Tape Loop Duration (8s to 60s) — Sets the reel cycle length for all 4 tracks"
                onMouseEnter={() =>
                  setHoveredTopInfo({
                    group: "transport",
                    badge: `LEN: ${loopLengthSec}s TAPE LOOP`,
                    desc: "Sets the total magnetic tape loop duration (8s–60s) across all 4 tracks.",
                    links: "OP-1 Reel Timer + All 4 Track Waveform Canvases",
                  })
                }
              >
                LEN
              </span>
              {TAPE_LENGTH_OPTIONS.map((sec) => (
                <button
                  key={sec}
                  type="button"
                  className={`av_len_toggle_btn ${
                    loopLengthSec === sec ? "active" : ""
                  }`}
                  onClick={() => setLoopLengthSec(sec)}
                  title={`Set Tape Loop Length to ${sec} Seconds`}
                  data-av-tooltip={`Set Tape Loop Length to ${sec}s${
                    sec >= 45
                      ? " (Extended horizon for non-overlapping swells)"
                      : ""
                  } • Interacts with OP-1 Reel & Track 1–4 Waveforms`}
                  onMouseEnter={() =>
                    setHoveredTopInfo({
                      group: "transport",
                      badge: `LEN ${sec}s${
                        loopLengthSec === sec ? " [ACTIVE]" : ""
                      }`,
                      desc:
                        sec >= 45
                          ? `${sec}-second extended ambient tape loop — gives long 8–30s swells room to breathe without overlapping.`
                          : `${sec}-second magnetic tape loop cycle across all 4 tracks.`,
                      links: "OP-1 Reel Window + Track 1–4 Loop Rulers",
                    })
                  }
                >
                  {sec}s
                </button>
              ))}
            </div>

            <div
              className="av_transport_btns_group"
              role="group"
              aria-label="Master Tape Transport"
            >
              <button
                type="button"
                className={`av_big_transport_btn ${
                  isPlaying ? "is_playing" : ""
                }`}
                onClick={() => {
                  ensureAudioEngine();
                  setIsPlaying(true);
                }}
                title="Start 4-Track Tape Loop Playback"
                data-av-tooltip="PLAY — Starts the 4-track tape reels & playheads across all tracks"
                onMouseEnter={() =>
                  setHoveredTopInfo({
                    group: "transport",
                    badge: isPlaying ? "PLAY [ROLLING]" : "PLAY TRANSPORT",
                    desc: "Starts the 4-track magnetic tape capstan, moving playheads across all tracks.",
                    links: "OP-1 Reels + LEN Strip + Track 1–4 Playheads (▶/◀)",
                  })
                }
              >
                <svg viewBox="0 0 24 24" className="av_transport_icon_svg">
                  <polygon
                    points="6,4 20,12 6,20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>PLAY</span>
              </button>

              <button
                type="button"
                className="av_big_transport_btn"
                onClick={() => {
                  setIsPlaying(false);
                  elapsedRef.current = 0;
                  setElapsedLoopSec(0);
                  tapeHeadPosRef.current = { 1: 0, 2: 0, 3: 0, 4: 0 };
                  stopAllLoopVoices();
                  releaseKeyboardVoices();
                  if (isRecordingMaster) stopAndBounceWav();
                }}
                title="Stop Tape Playback & Rewind Playheads"
                data-av-tooltip="STOP — Halts tape reels, rewinds all 4 track playheads to 0.0s, and finishes any active WAV bounce"
                onMouseEnter={() =>
                  setHoveredTopInfo({
                    group: "transport",
                    badge: "STOP & REWIND",
                    desc: "Stops all 4 tape reels and rewinds every track playhead back to the start (0.0s).",
                    links: "OP-1 Reels + Track 1–4 Playheads + Master Bounce",
                  })
                }
              >
                <svg viewBox="0 0 24 24" className="av_transport_icon_svg">
                  <rect
                    x="5"
                    y="5"
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                  />
                </svg>
                <span>STOP</span>
              </button>

              <button
                type="button"
                className={`av_big_transport_btn btn_rec_master ${
                  masterOverdubEnabled ? "is_recording" : ""
                }`}
                onClick={() => setMasterOverdubEnabled((v) => !v)}
                title={
                  masterOverdubEnabled
                    ? "Tape Overdub Engaged: Holding keys prints onto the armed track's tape reel (Click to disengage and play live without recording)"
                    : "Tape Overdub Disengaged (Practice Mode): Click to engage tape recording"
                }
                data-av-tooltip={
                  masterOverdubEnabled
                    ? "MASTER REC [ON] — Holding keyboard keys prints swells onto any track with REC/OVERDUB armed (Click for Practice Mode)"
                    : "MASTER REC [OFF] — Practice Mode: play keys live without printing onto tape (Click to arm recording)"
                }
                onMouseEnter={() =>
                  setHoveredTopInfo({
                    group: "overdub",
                    badge: masterOverdubEnabled
                      ? "REC ON • MASTER OVERDUB ARMED"
                      : "REC OFF • PRACTICE MODE",
                    desc: masterOverdubEnabled
                      ? "Master write head engaged: holding keyboard keys records directly onto any track with REC/OVERDUB armed."
                      : "Master write head disengaged (Practice Mode): play the keyboard live without overwriting the tape reels.",
                    links: `Track 1–4 REC/OVERDUB (TRK ${selectedTrackId} Armed) + ♻️ SOS + Bottom Keyboard`,
                  })
                }
              >
                <svg viewBox="0 0 24 24" className="av_transport_icon_svg">
                  <circle
                    cx="12"
                    cy="12"
                    r="7"
                    fill={masterOverdubEnabled ? "#ff2a85" : "none"}
                    stroke="currentColor"
                    strokeWidth="2.2"
                  />
                </svg>
                <span>{masterOverdubEnabled ? "REC ON" : "REC"}</span>
              </button>

              <button
                type="button"
                className={`av_big_transport_btn ${
                  loopEnabled ? "is_loop_on" : ""
                }`}
                onClick={() => setLoopEnabled((v) => !v)}
                title="Toggle Continuous Tape Loop (ON / OFF)"
                data-av-tooltip={
                  loopEnabled
                    ? "LOOP [ON] — Continuously wraps tape playback at the end of the LEN cycle (Click for one-shot pass)"
                    : "LOOP [OFF] — One-shot pass: stops automatically when the tape reaches the end of LEN"
                }
                onMouseEnter={() =>
                  setHoveredTopInfo({
                    group: "transport",
                    badge: loopEnabled
                      ? `LOOP ON (∞ ${loopLengthSec}s CYCLE)`
                      : "LOOP OFF (ONE-SHOT PASS)",
                    desc: loopEnabled
                      ? "Endless reel-to-reel loop enabled: wraps seamlessly back to 0.0s at the end of the tape length."
                      : "One-shot tape pass: transport stops automatically when the playhead reaches the end of the loop.",
                    links: "LEN (8s–60s) Strip + OP-1 Reel Window + Track Playheads",
                  })
                }
              >
                <span style={{ fontSize: "0.95rem", lineHeight: 1 }}>∞</span>
                <span>{loopEnabled ? "LOOP ON" : "LOOP"}</span>
              </button>

              <button
                type="button"
                className={`av_big_transport_btn btn_rev_master ${
                  globalReverse ? "is_rev_on" : ""
                }`}
                onClick={() => {
                  const nextRev = !globalReverse;
                  globalReverseRef.current = nextRev;
                  setGlobalReverse(nextRev);
                  if (isPlaying) triggerTapeCycle();
                }}
                title="Reverse Global Tape Reel Direction"
                data-av-tooltip={
                  globalReverse
                    ? "MASTER REV [ON ◀] — Reverses global playhead & audio direction (right-to-left) across all 4 tracks"
                    : "MASTER REV [OFF ▶] — Click to reverse global playhead & audio direction across all 4 tracks"
                }
                onMouseEnter={() =>
                  setHoveredTopInfo({
                    group: "reverse",
                    badge: globalReverse
                      ? "REV ON ◀ • GLOBAL REVERSE"
                      : "REV ▶ • FORWARD DIRECTION",
                    desc: "Flips the master capstan direction so playheads move right-to-left (◀) and play WAVs/reels backward from their current spot.",
                    links: "Per-Track REV Switches (TRACK 1–4) + OP-1 Reels + Track Playheads",
                  })
                }
              >
                <span style={{ fontSize: "0.95rem", lineHeight: 1 }}>←</span>
                <span>{globalReverse ? "REV ON" : "REV"}</span>
              </button>
            </div>
          </div>

          {/* RIGHT STRUCTURED 2-TIER CONTROL DECK:
              1. Single-Line Non-Wrapping Top Bar: PRESETS + COSMIC EAR CANDY (HALO | 3D | SOS)
              2. Symmetrical 6-Pot Bank: SPEED | TAPE SAT | TAPE AGE | FLUTTER | EL CAP DELAY | REVERB */}
          <div className="av_right_control_deck">
            {/* Tier 1: Single-Line Non-Wrapping Presets Bar + Cosmic Ear-Candy Strip (HALO | 3D ORBIT | SOS) */}
            <div className="av_right_top_bar">
              <div
                className="av_preset_bar"
                role="group"
                aria-label="Tape Loop Presets"
              >
                <span
                  className="av_cosmic_lbl"
                  data-av-tooltip="Factory & Blank Tape Patches — Switch between Ambient Vortex (V1–V10, including Beyond The Dunes) and Intelligent Bukem D&B 60s Breakbeat Patches (B1–B5)"
                >
                  PRESETS:
                </span>
                <button
                  type="button"
                  className={`av_preset_pill ${
                    activePresetId === BLANK_TAPE_PRESET.id ? "active" : ""
                  }`}
                  onClick={() => handleSelectPreset(BLANK_TAPE_PRESET)}
                  title={`${BLANK_TAPE_PRESET.code} // ${BLANK_TAPE_PRESET.name}`}
                  data-av-tooltip="INIT // Blank Magnetic Tape — Clears all 4 tracks and resets Master FX to 100% neutral ready for live keyboard overdubs or WAV drops"
                  onMouseEnter={() =>
                    setHoveredTopInfo({
                      group: "presets",
                      badge: `PRESET: ${BLANK_TAPE_PRESET.code} // ${BLANK_TAPE_PRESET.name}`,
                      desc: "Initializes all 4 tracks to blank magnetic tape so you can record from scratch or drop WAV files.",
                      links:
                        "LEN Strip + All 4 Track Waveforms & Swells + SPEED / DELAY / REVERB",
                    })
                  }
                >
                  <span className="av_preset_dot" />
                  <span>{BLANK_TAPE_PRESET.code}</span>
                </button>

                {/* Preset Category Switcher: VORTEX (V1–V10) | BEATS (B1–B5) */}
                <div
                  className="av_preset_cat_switch"
                  role="group"
                  aria-label="Preset Category Selector"
                >
                  <button
                    type="button"
                    className={`av_preset_cat_btn ${
                      presetCategory === "vortex" ? "active_vortex" : ""
                    }`}
                    onClick={() => {
                      setPresetCategory("vortex");
                      const cur = VORTEX_PRESETS.find(
                        (p) => p.id === activePresetId
                      );
                      if (!cur || cur.category === "bukem") {
                        const firstVortex = VORTEX_PRESETS.find(
                          (p) => p.category !== "bukem"
                        );
                        if (firstVortex) handleSelectPreset(firstVortex);
                      }
                    }}
                    data-av-tooltip="VORTEX AMBIENT (V1–V10) — Ambient tape loops, Beyond The Dunes Egyptian desert soundscape, asynchronous guitar swells, Eno airports & harmonic meditation patches"
                    onMouseEnter={() =>
                      setHoveredTopInfo({
                        group: "presets",
                        badge: "CATEGORY: VORTEX AMBIENT (V1–V10)",
                        desc: "Ambient tape loop soundscapes, Beyond The Dunes (V10) Egyptian mystic desert survival score, asynchronous polyrhythmic guitar swells, and harmonic meditation patches.",
                        links: "Presets V1 through V10 (Beyond The Dunes)",
                      })
                    }
                  >
                    <span className="av_preset_cat_led" />
                    <span>VORTEX</span>
                  </button>
                  <button
                    type="button"
                    className={`av_preset_cat_btn bukem_cat ${
                      presetCategory === "bukem" ? "active_bukem" : ""
                    }`}
                    onClick={() => {
                      setPresetCategory("bukem");
                      const cur = VORTEX_PRESETS.find(
                        (p) => p.id === activePresetId
                      );
                      if (!cur || cur.category !== "bukem") {
                        const firstBukem = VORTEX_PRESETS.find(
                          (p) => p.category === "bukem"
                        );
                        if (firstBukem) handleSelectPreset(firstBukem);
                      }
                    }}
                    data-av-tooltip="BEATS 60s (B1–B5) — Intelligent 90s Drum & Bass patches: 175 BPM Breakbeat timekeeper + Lush Super Saw, Dm9/Cm9 Dual Resolve, JV-1080, Rhodes & 808 Sub swells over a 60s tape"
                    onMouseEnter={() =>
                      setHoveredTopInfo({
                        group: "presets",
                        badge: "CATEGORY: BEATS (B1–B5)",
                        desc: "60-second tape patches using Drum & Bass breakbeats as the rhythmic timekeeper under lush evolving Super Saw, Dm9/Cm9 Dual Resolve, JV-1080, Rhodes & 808/Reese sub progressions.",
                        links:
                          "Presets B1 (Horizon 60s), B2 (Super Saw), B3 (GLR Rhodes), B4 (Amen Vortex), B5 (Dm9/Cm9 Resolve)",
                      })
                    }
                  >
                    <span className="av_preset_cat_led" />
                    <span>BEATS</span>
                  </button>
                </div>

                {VORTEX_PRESETS.filter((p) =>
                  presetCategory === "bukem"
                    ? p.category === "bukem"
                    : p.category !== "bukem"
                ).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className={`av_preset_pill ${
                      p.category === "bukem" ? "bukem_pill" : ""
                    } ${activePresetId === p.id ? "active" : ""}`}
                    onClick={() => handleSelectPreset(p)}
                    title={`${p.code} // ${p.name}`}
                    data-av-tooltip={`${p.code} // ${p.name} — ${
                      p.category === "bukem"
                        ? `Loads 60s Intelligent D&B patch: 175 BPM Breakbeat timekeeper + 15s evolving Super Saw / Sub swells (${p.loopLengthSec}s tape, ${p.tapeSpeed}x speed)`
                        : `Loads 4-track ambient patch (${p.loopLengthSec}s loop, ${p.tapeSpeed}x speed)`
                    }`}
                    onMouseEnter={() =>
                      setHoveredTopInfo({
                        group: "presets",
                        badge: `PRESET: ${p.code} // ${p.name}`,
                        desc: `Loads curated 4-track soundscape "${p.name}" (${p.loopLengthSec}s tape loop at ${p.tapeSpeed}x speed).`,
                        links:
                          "LEN Strip + All 4 Track Waveforms & Swells + SPEED / DELAY / REVERB",
                      })
                    }
                  >
                    <span className="av_preset_dot" />
                    <span>
                      {p.category === "bukem" && p.shortLabel
                        ? `${p.code} ${p.shortLabel}`
                        : p.code}
                    </span>
                  </button>
                ))}
              </div>

              {/* Cosmic Ear-Candy Bar: Astral Shimmer Halo + 3D Dimension/Orbit + Frippertronics SOS */}
              <div className="av_cosmic_bar">
                <div
                  className="av_cosmic_group"
                  role="group"
                  aria-label="Astral Harmonic Shimmer and Sub-Octave Halo"
                >
                  <span
                    className="av_cosmic_lbl"
                    data-av-tooltip="Astral Harmonic Shimmer & Sub-Octave Halo — Layers octave/fifth crystal harmonics onto synth voices"
                  >
                    ✨ HALO:
                  </span>
                  {HALO_MODES.map((hm) => (
                    <button
                      key={hm.id}
                      type="button"
                      className={`av_cosmic_pill ${
                        haloMode === hm.id && hm.id !== "off"
                          ? "active_halo"
                          : ""
                      }`}
                      onClick={() => setHaloMode(hm.id)}
                      title={hm.title}
                      data-av-tooltip={`✨ HALO [${hm.label}] — ${hm.title} • Interacts with Track 1–4 Synth Voices & Keyboard`}
                      onMouseEnter={() =>
                        setHoveredTopInfo({
                          group: "halo",
                          badge: `✨ HALO: ${hm.label}${
                            haloMode === hm.id ? " [ACTIVE]" : ""
                          }`,
                          desc: hm.title,
                          links: "Track 1–4 Synth Waveforms + Bottom Keyboard & Ambient Chords",
                        })
                      }
                    >
                      {hm.label}
                    </button>
                  ))}
                </div>

                <div
                  className="av_cosmic_group"
                  role="group"
                  aria-label="Stereo Dimension Chorus and 3D Binaural Orbit"
                >
                  <span
                    className="av_cosmic_lbl"
                    data-av-tooltip="3D Spatial Widener & Binaural Auto-Orbit — Expands stereo width across the master bus"
                  >
                    🌀 3D:
                  </span>
                  {SPATIAL_MODES.map((spm) => (
                    <button
                      key={spm.id}
                      type="button"
                      className={`av_cosmic_pill ${
                        spatialMode === spm.id && spm.id !== "off"
                          ? "active_spatial"
                          : ""
                      }`}
                      onClick={() => setSpatialMode(spm.id)}
                      title={spm.title}
                      data-av-tooltip={`🌀 3D [${spm.label}] — ${spm.title} • Interacts with Track PAN Knobs & Master Stereo Bus`}
                      onMouseEnter={() =>
                        setHoveredTopInfo({
                          group: "spatial",
                          badge: `🌀 3D SPATIAL: ${spm.label}${
                            spatialMode === spm.id ? " [ACTIVE]" : ""
                          }`,
                          desc: spm.title,
                          links: "Track 1–4 PAN Knobs + Master Stereo Bus",
                        })
                      }
                    >
                      {spm.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  className={`av_cosmic_pill btn_sos_master ${
                    sosDecay || erodeDepth > 0.01 ? "active_sos" : ""
                  }`}
                  onClick={() => {
                    const nextOn = !(sosDecay || erodeDepth > 0.01);
                    setSosDecay(nextOn);
                    const nextDepth = nextOn ? 0.38 : 0;
                    erodeDepthRef.current = nextDepth;
                    setErodeDepth(nextDepth);
                  }}
                  title="Frippertronics Sound-on-Sound (SOS) & Generation-Loss Loop Erosion — Ages and fades older reel layers on each pass (Linked with Master ERODE pot)"
                  data-av-tooltip={
                    sosDecay || erodeDepth > 0.01
                      ? `♻️ SOS / ERODE [ON: ${Math.round(
                          Math.max(0.32, erodeDepth) * 100
                        )}% ${erodeMode.toUpperCase()}] — Ages & fades older tape layers on each pass so new notes sit bright in front`
                      : "♻️ SOS [OFF] — Infinite Overdub Retention: older tape layers stay at full volume when recording new swells"
                  }
                  onMouseEnter={() =>
                    setHoveredTopInfo({
                      group: "overdub",
                      badge:
                        sosDecay || erodeDepth > 0.01
                          ? `♻️ SOS / ERODE ON (${Math.round(
                              Math.max(0.32, erodeDepth) * 100
                            )}% ${erodeMode.toUpperCase()})`
                          : "♻️ SOS OFF • FULL OVERDUB RETENTION",
                      desc: "Gently ages, low-passes, and fades older reel layers on each loop pass as new keyboard swells are overdubbed on top (Linked to Master ERODE pot).",
                      links:
                        "Master ERODE Pot (SOS/ERO/DIS) + Track 1–4 REC/OVERDUB Reels",
                    })
                  }
                >
                  ♻️ SOS
                </button>

                <button
                  type="button"
                  className={`av_cosmic_pill btn_freeze_master ${
                    isFrozenCloud ? "active_freeze" : ""
                  }`}
                  onClick={toggleFreezeCloud}
                  title="❄️ FREEZE Infinite Cloud Micro-Looper (EHX Freeze / Chase Bliss Mood Style) — Captures the current harmonic moment into an endless crossfaded stereo drone cloud"
                  data-av-tooltip={
                    isFrozenCloud
                      ? "❄️ FREEZE [HOLDING CLOUD] — Infinite 3.2s stereo spectral cloud is latched in the background! Play solos, clear tracks, or switch presets over it (Click to fade out)"
                      : "❄️ FREEZE [OFF] — Click at any moment to capture & freeze a seamless 3.2s stereo ambient drone cloud in the background"
                  }
                  onMouseEnter={() =>
                    setHoveredTopInfo({
                      group: "halo",
                      badge: isFrozenCloud
                        ? "❄️ FREEZE ON • INFINITE CLOUD LATCHED"
                        : "❄️ FREEZE • INFINITE AMBIENT CLOUD HOLD",
                      desc: "Captures the last 3.2s of master audio into a seamless cosine-crossfaded stereo drone cloud so you can solo or switch presets over an endless pad.",
                      links: "Master Bus + Convolver Reverb Cloud",
                    })
                  }
                >
                  ❄️ {isFrozenCloud ? "FROZEN" : "FREEZE"}
                </button>

                <button
                  type="button"
                  className={`av_cosmic_pill ${
                    asyncReels ? "active_async" : ""
                  }`}
                  onClick={() => {
                    const nextAsync = !asyncReels;
                    asyncReelsRef.current = nextAsync;
                    setAsyncReels(nextAsync);
                    if (isPlaying) setTimeout(() => triggerTapeCycle(), 30);
                  }}
                  title="Asynchronous Polyrhythmic Reels (Eno / Perry Frank Mode) — Runs Tracks 1–4 at prime loop ratios (1.0x, 0.79x, 1.17x, 0.62x) so loops never repeat at the same seam"
                  data-av-tooltip={
                    asyncReels
                      ? `∞ ASYNC [ON] — Tracks 1–4 run at prime loop lengths (${getTrackEffectiveLoopSec(
                          1,
                          loopLengthSec,
                          true
                        )}s / ${getTrackEffectiveLoopSec(
                          2,
                          loopLengthSec,
                          true
                        )}s / ${getTrackEffectiveLoopSec(
                          3,
                          loopLengthSec,
                          true
                        )}s / ${getTrackEffectiveLoopSec(
                          4,
                          loopLengthSec,
                          true
                        )}s) so the soundscape never repeats`
                      : "∞ ASYNC [OFF] — Click to run Tracks 1–4 at asynchronous prime loop ratios (Eno / Perry Frank non-repeating loop technique)"
                  }
                  onMouseEnter={() =>
                    setHoveredTopInfo({
                      group: "transport",
                      badge: asyncReels
                        ? `∞ ASYNC ON • POLYRHYTHMIC REELS (${getTrackEffectiveLoopSec(
                            1,
                            loopLengthSec,
                            true
                          )}s / ${getTrackEffectiveLoopSec(
                            2,
                            loopLengthSec,
                            true
                          )}s / ${getTrackEffectiveLoopSec(
                            3,
                            loopLengthSec,
                            true
                          )}s / ${getTrackEffectiveLoopSec(
                            4,
                            loopLengthSec,
                            true
                          )}s)`
                        : "∞ ASYNC • POLYRHYTHMIC NON-REPEATING REELS",
                      desc: "Sets each track to an incommensurable prime loop ratio (1.00×, 0.79×, 1.17×, 0.62×) so the 4 tracks phase continuously and never repeat the same overlap.",
                      links: "LEN Strip + Track 1–4 Playheads & Swell Cycles",
                    })
                  }
                >
                  ∞ ASYNC
                </button>

                <button
                  type="button"
                  className={`av_cosmic_pill ${
                    evolveHarmony ? "active_evolve" : ""
                  }`}
                  onClick={() => {
                    const nextEv = !evolveHarmony;
                    evolveHarmonyRef.current = nextEv;
                    setEvolveHarmony(nextEv);
                    if (isPlaying) setTimeout(() => triggerTapeCycle(), 30);
                  }}
                  title="Silent Zero-Crossing Chord Evolution — Gently morphs each track's chord voicing at its silent -94 dB loop boundary so the harmony evolves continuously"
                  data-av-tooltip={
                    evolveHarmony
                      ? "✨ EVOLVE [ON] — Advances each track's ambient chord voicing at its silent -94 dB loop wrap so you always hear new harmonic movement"
                      : "✨ EVOLVE [OFF] — Click to enable automatic zero-crossing chord progression drift on each loop pass"
                  }
                  onMouseEnter={() =>
                    setHoveredTopInfo({
                      group: "halo",
                      badge: evolveHarmony
                        ? "✨ EVOLVE ON • GENERATIVE HARMONIC DRIFT"
                        : "✨ EVOLVE • SILENT ZERO-CROSSING CHORD DRIFT",
                      desc: "Automatically advances each track through complimentary ambient chord voicings right at its silent -94 dB loop wrap boundary.",
                      links: "Track 1–4 Waveforms & Swell Cycles + ∞ ASYNC Reels",
                    })
                  }
                >
                  ✨ EVOLVE
                </button>
              </div>
            </div>

            {/* Tier 2: Symmetrical 6-Pot Bank (SPEED | TAPE SAT | TAPE AGE | FLUTTER | EL CAP DELAY | REVERB) */}
            <div className="av_top_fx_cluster">
              {/* Pot 1: SPEED + Quick Varispeed Micro-Switch */}
              <div
                className="av_fx_pot_col pot_speed"
                data-av-tooltip={`SPEED (${tapeSpeed.toFixed(
                  2
                )}x) — Master capstan varispeed (0.25x–2.0x). Scales reel speed, WAV pitch/speed & swell times`}
                onMouseEnter={() =>
                  setHoveredTopInfo({
                    group: "speed",
                    badge: `SPEED: ${tapeSpeed.toFixed(2)}x CAPSTAN VARISPEED`,
                    desc: "Controls master tape capstan speed (0.25x half-speed to 2.0x double-speed), scaling WAV playback & swell duration.",
                    links: "OP-1 Reel RPM + Track 1–4 PITCH & Swell Envelopes",
                  })
                }
              >
                <VortexMiniKnob
                  label="SPEED"
                  subLabel=""
                  value={tapeSpeed}
                  min={0.25}
                  max={2.0}
                  step={0.05}
                  defaultValue={1.0}
                  displayValue={`${tapeSpeed.toFixed(2)}x`}
                  onChange={setTapeSpeed}
                  accentColor="#00ffa3"
                  size={42}
                />
                <div
                  className="av_fx_mode_row"
                  role="group"
                  aria-label="Quick Tape Speed Presets"
                >
                  {[
                    {
                      val: 0.5,
                      label: "0.5x",
                      title:
                        "0.50x Half-Speed Tape (-12st Sub-Octave Cello Harmonic Speed)",
                    },
                    {
                      val: 1.0,
                      label: "1.0x",
                      title: "1.00x Standard Unison Capstan Speed",
                    },
                    {
                      val: 1.5,
                      label: "1.5x",
                      title:
                        "1.50x Pure Fifth Capstan (+7st 3:2 Natural Fifth Harmonic Speed)",
                    },
                    {
                      val: 2.0,
                      label: "2.0x",
                      title:
                        "2.00x Double-Speed Capstan (+12st 2:1 Octave Shimmer Harmonic Speed)",
                    },
                  ].map((sp) => (
                    <button
                      key={sp.label}
                      type="button"
                      className={`av_fx_mode_pill ${
                        Math.abs(tapeSpeed - sp.val) < 0.03
                          ? "active_speed"
                          : ""
                      }`}
                      onClick={() => setTapeSpeed(sp.val)}
                      title={sp.title}
                      data-av-tooltip={`SPEED [${sp.label}] — ${sp.title}`}
                    >
                      {sp.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Pot 2: TAPE SATURATION (Hyperbolic Tangent tanh S-Curve + 4 Warmth Modes) */}
              <div
                className="av_fx_pot_col pot_sat"
                data-av-tooltip={`TAPE SAT (${
                  tapeSat < 0.01 ? "OFF" : `${Math.round(tapeSat * 100)}%`
                }) — Analog tanh S-curve harmonic warmth + high-shelf velvet de-emphasis (Double-click knob to toggle ON/OFF)`}
                onMouseEnter={() =>
                  setHoveredTopInfo({
                    group: "saturation",
                    badge: `TAPE SAT: ${
                      tapeSat < 0.01
                        ? "OFF (BYPASSED)"
                        : `${Math.round(tapeSat * 100)}% (${tapeSatMode.toUpperCase()})`
                    }`,
                    desc: "Studio hyperbolic tangent (tanh) S-curve tape saturation with low-mid analog head-bump and velvet high-frequency smoothing. Double-click to toggle OFF.",
                    links: "Master Bus (MASTER HP / LP) + TAPE AGE Oxide Stage",
                  })
                }
              >
                <VortexMiniKnob
                  label="TAPE SAT"
                  subLabel=""
                  value={tapeSat}
                  min={0}
                  max={1}
                  step={0.01}
                  defaultValue={0}
                  toggleValue={0.32}
                  displayValue={
                    tapeSat < 0.01 ? "OFF" : `${Math.round(tapeSat * 100)}%`
                  }
                  onChange={setTapeSat}
                  accentColor="#fb7185"
                  size={42}
                />
                <div
                  className="av_fx_mode_row"
                  role="group"
                  aria-label="Hyperbolic Tangent S-Curve Warmth Modes"
                >
                  {TAPE_SAT_MODES.map((sm) => (
                    <button
                      key={sm.id}
                      type="button"
                      className={`av_fx_mode_pill ${
                        tapeSat > 0.01 && tapeSatMode === sm.id
                          ? "active_sat"
                          : ""
                      }`}
                      onClick={() => {
                        if (tapeSat > 0.01 && tapeSatMode === sm.id) {
                          setTapeSat(0);
                        } else {
                          setTapeSatMode(sm.id);
                          if (tapeSat < 0.01) setTapeSat(0.32);
                        }
                      }}
                      title={sm.title}
                      data-av-tooltip={`TAPE SAT [${sm.label}] — ${sm.title} (Click active mode to turn OFF)`}
                    >
                      {sm.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Pot 3: TAPE AGE (Oxide High-Cut & Saturation Warmth) */}
              <div
                className="av_fx_pot_col pot_age"
                data-av-tooltip={`TAPE AGE (${
                  tapeAge < 0.01 ? "OFF" : `${Math.round(tapeAge * 100)}%`
                }) — Rolls off harsh highs inside the El Capistan dTape Delay feedback loop (Double-click knob to toggle ON/OFF)`}
                onMouseEnter={() =>
                  setHoveredTopInfo({
                    group: "tape-echo",
                    badge: `TAPE AGE: ${
                      tapeAge < 0.01
                        ? "OFF (CLEAN)"
                        : `${Math.round(tapeAge * 100)}% OXIDE ROLL-OFF`
                    }`,
                    desc: "Simulates vintage magnetic oxide wear by darkening each successive echo inside the El Capistan Delay feedback loop. Double-click to toggle OFF.",
                    links: "Feeds directly into EL CAP DELAY ↔ FLUTTER ↔ REVERB",
                  })
                }
              >
                <VortexMiniKnob
                  label="TAPE AGE"
                  subLabel=""
                  value={tapeAge}
                  min={0}
                  max={1}
                  step={0.01}
                  defaultValue={0}
                  toggleValue={0.25}
                  displayValue={
                    tapeAge < 0.01 ? "OFF" : `${Math.round(tapeAge * 100)}%`
                  }
                  onChange={setTapeAge}
                  accentColor="#f97316"
                  size={42}
                />
                <div
                  className="av_fx_mode_row"
                  role="group"
                  aria-label="Tape Oxide Age Presets"
                >
                  {[
                    { val: 0.1, label: "CLN", title: "Clean Fresh Oxide Tape (Bright 6.2kHz Echoes)" },
                    { val: 0.45, label: "WRM", title: "Warm Broken-In Reel (Smooth 4.2kHz Analog Echoes)" },
                    { val: 0.85, label: "WRN", title: "Worn Vintage Oxide Roll-Off (Dark 1.8kHz Lo-Fi Echoes)" },
                  ].map((ag) => (
                    <button
                      key={ag.label}
                      type="button"
                      className={`av_fx_mode_pill ${
                        tapeAge > 0.01 && Math.abs(tapeAge - ag.val) < 0.12
                          ? "active_age"
                          : ""
                      }`}
                      onClick={() => {
                        if (
                          tapeAge > 0.01 &&
                          Math.abs(tapeAge - ag.val) < 0.12
                        ) {
                          setTapeAge(0);
                        } else {
                          setTapeAge(ag.val);
                        }
                      }}
                      title={ag.title}
                      data-av-tooltip={`TAPE AGE [${ag.label}] — ${ag.title} (Click active preset to turn OFF)`}
                    >
                      {ag.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Pot 4: TAPE FLUTTER (Capstan Wow & Flutter Depth) */}
              <div
                className="av_fx_pot_col pot_flutter"
                data-av-tooltip={`FLUTTER (${
                  flutterDepth < 0.01
                    ? "OFF"
                    : `${Math.round(flutterDepth * 100)}%`
                }) — Modulates mechanical pinch-roller pitch drift on the El Capistan dTape Delay heads (Double-click knob to toggle ON/OFF)`}
                onMouseEnter={() =>
                  setHoveredTopInfo({
                    group: "tape-echo",
                    badge: `FLUTTER: ${
                      flutterDepth < 0.01
                        ? "OFF (STEADY CAPSTAN)"
                        : `${Math.round(flutterDepth * 100)}% CAPSTAN WOW & DRIFT`
                    }`,
                    desc: "Adds organic mechanical capstan pitch modulation (wow & flutter) to the El Capistan dTape Delay repeats. Double-click to toggle OFF.",
                    links: "Modulates EL CAP DELAY ↔ TAPE AGE ↔ REVERB",
                  })
                }
              >
                <VortexMiniKnob
                  label="FLUTTER"
                  subLabel=""
                  value={flutterDepth}
                  min={0}
                  max={1}
                  step={0.01}
                  defaultValue={0}
                  toggleValue={0.22}
                  displayValue={
                    flutterDepth < 0.01
                      ? "OFF"
                      : `${Math.round(flutterDepth * 100)}%`
                  }
                  onChange={setFlutterDepth}
                  accentColor="#38bdf8"
                  size={42}
                />
                <div
                  className="av_fx_mode_row"
                  role="group"
                  aria-label="Capstan Wow and Flutter Presets"
                >
                  {[
                    { val: 0.08, label: "SUB", title: "Subtle Studio Capstan Drift" },
                    { val: 0.35, label: "TPE", title: "Classic Analog Tape Flutter" },
                    { val: 0.78, label: "WRP", title: "Warped Pinch-Roller Pitch Wobble" },
                  ].map((fl) => (
                    <button
                      key={fl.label}
                      type="button"
                      className={`av_fx_mode_pill ${
                        flutterDepth > 0.01 &&
                        Math.abs(flutterDepth - fl.val) < 0.12
                          ? "active_flutter"
                          : ""
                      }`}
                      onClick={() => {
                        if (
                          flutterDepth > 0.01 &&
                          Math.abs(flutterDepth - fl.val) < 0.12
                        ) {
                          setFlutterDepth(0);
                        } else {
                          setFlutterDepth(fl.val);
                        }
                      }}
                      title={fl.title}
                      data-av-tooltip={`FLUTTER [${fl.label}] — ${fl.title} (Click active preset to turn OFF)`}
                    >
                      {fl.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Pot 5: EL CAPISTAN dTAPE DELAY + Horizontal 3-Mode Micro-Switch */}
              <div
                className="av_fx_pot_col pot_delay"
                data-av-tooltip={`EL CAP DELAY (${
                  delayMix < 0.01 ? "OFF" : `${Math.round(delayMix * 100)}%`
                }) — Multi-head dTape echo shaped by TAPE AGE & FLUTTER, cascading into REVERB (Double-click knob to toggle ON/OFF)`}
                onMouseEnter={() =>
                  setHoveredTopInfo({
                    group: "tape-echo",
                    badge: `EL CAP DELAY: ${
                      delayMix < 0.01
                        ? "OFF (BYPASSED)"
                        : `${Math.round(delayMix * 100)}% (${delayMode.toUpperCase()})`
                    }`,
                    desc: "Strymon El Capistan-inspired multi-head dTape echo. Double-click the knob (or click the active mode pill) to toggle OFF.",
                    links: "Shaped by TAPE AGE + FLUTTER → Cascades into REVERB",
                  })
                }
              >
                <VortexMiniKnob
                  label="EL CAP DELAY"
                  subLabel=""
                  value={delayMix}
                  min={0}
                  max={0.95}
                  step={0.01}
                  defaultValue={0}
                  toggleValue={0.38}
                  displayValue={
                    delayMix < 0.01 ? "OFF" : `${Math.round(delayMix * 100)}%`
                  }
                  onChange={setDelayMix}
                  accentColor="#ffb800"
                  size={42}
                />
                <div
                  className="av_fx_mode_row"
                  role="group"
                  aria-label="El Capistan Tape Delay Mode"
                >
                  {[
                    {
                      id: "warm",
                      label: "WRM",
                      title: "Single-Head Warm dTape Echo (420ms, 50% feedback)",
                    },
                    {
                      id: "multi",
                      label: "MLT",
                      title: "Dual-Head Dotted-8th + Quarter dTape Cascade (380ms + 315ms)",
                    },
                    {
                      id: "drift",
                      label: "DRF",
                      title: "Long Ambient Tape Feedback Wash (580ms, 74% self-oscillating feedback)",
                    },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      className={`av_fx_mode_pill ${
                        delayMix > 0.01 && delayMode === m.id
                          ? "active_delay"
                          : ""
                      }`}
                      onClick={() => {
                        if (delayMix > 0.01 && delayMode === m.id) {
                          setDelayMix(0);
                        } else {
                          setDelayMode(m.id);
                          if (delayMix < 0.01) setDelayMix(0.38);
                        }
                      }}
                      title={m.title}
                      data-av-tooltip={`EL CAP DELAY [${m.label}] — ${m.title} (Click active mode to turn OFF)`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Pot 6: 4-MODE REVERB + Horizontal 4-Mode Micro-Switch */}
              <div
                className="av_fx_pot_col pot_reverb"
                data-av-tooltip={`REVERB (${
                  reverbMix < 0.01 ? "OFF" : `${Math.round(reverbMix * 100)}%`
                }) — 4-mode stereo convolution space (Plate, Spring, Hall, Mirage) (Double-click knob to toggle ON/OFF)`}
                onMouseEnter={() =>
                  setHoveredTopInfo({
                    group: "tape-echo",
                    badge: `REVERB: ${
                      reverbMix < 0.01
                        ? "OFF (DRY)"
                        : `${Math.round(reverbMix * 100)}% (${reverbMode.toUpperCase()})`
                    }`,
                    desc: "Stereo ambient space tank receiving both the 4 tape tracks and the El Capistan dTape Delay echoes. Double-click to toggle OFF.",
                    links: "Receives EL CAP DELAY + 🌀 3D Spatial + Track 1–4 Mix",
                  })
                }
              >
                <VortexMiniKnob
                  label="REVERB"
                  subLabel=""
                  value={reverbMix}
                  min={0}
                  max={1}
                  step={0.01}
                  defaultValue={0}
                  toggleValue={0.68}
                  displayValue={
                    reverbMix < 0.01 ? "OFF" : `${Math.round(reverbMix * 100)}%`
                  }
                  onChange={setReverbMix}
                  accentColor="#c084fc"
                  size={42}
                />
                <div
                  className="av_fx_mode_row"
                  role="group"
                  aria-label="Reverb Algorithm Selector"
                >
                  {[
                    {
                      id: "plate",
                      label: "PLT",
                      title: "EMT-140 Studio Gold-Foil Plate Reverb (2.4s dense studio decay)",
                    },
                    {
                      id: "spring",
                      label: "SPR",
                      title: "Vintage Dual-Spring Tank Reverb (1.9s resonant dispersion)",
                    },
                    {
                      id: "hall",
                      label: "HAL",
                      title: "Wide Horizon Concert Hall Reverb (3.6s lush stereo bloom)",
                    },
                    {
                      id: "mirage",
                      label: "MRG",
                      title: "Endless Shimmering Mirage Cloud Reverb (4.6s modulated cathedral)",
                    },
                  ].map((rm) => (
                    <button
                      key={rm.id}
                      type="button"
                      className={`av_fx_mode_pill ${
                        reverbMix > 0.01 && reverbMode === rm.id
                          ? "active_reverb"
                          : ""
                      }`}
                      onClick={() => {
                        if (reverbMix > 0.01 && reverbMode === rm.id) {
                          setReverbMix(0);
                        } else {
                          setReverbMode(rm.id);
                          if (reverbMix < 0.01) setReverbMix(0.68);
                        }
                      }}
                      title={rm.title}
                      data-av-tooltip={`REVERB [${rm.label}] — ${rm.title} (Click active mode to turn OFF)`}
                    >
                      {rm.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* LIVE INTERACTIVE TOOLTIP & SIGNAL LINK HUD BAR */}
        <div
          className={`av_top_tooltip_hud ${
            hoveredTopInfo ? "is_active_hud" : ""
          }`}
          role="status"
          aria-live="polite"
        >
          {hoveredTopInfo ? (
            <>
              <span className="av_hud_badge">{hoveredTopInfo.badge}</span>
              <span className="av_hud_desc">{hoveredTopInfo.desc}</span>
              <span className="av_hud_link_pill">
                🔗 INTERACTS WITH: <strong>{hoveredTopInfo.links}</strong>
              </span>
            </>
          ) : (
            <>
              <span className="av_hud_badge av_hud_badge_idle">
                💡 SIGNAL &amp; CONTROL GUIDE
              </span>
              <span className="av_hud_desc">
                Hover any top tape button, mode pill, or knob to see what it
                does and highlight the controls it interacts with.
              </span>
              <span className="av_hud_link_pill">
                🔗 ACTIVE LINKS:{" "}
                <strong>
                  {masterOverdubEnabled
                    ? `REC ON → TRK ${selectedTrackId}${
                        sosDecay ? " + ♻️ SOS" : ""
                      }`
                    : "PRACTICE MODE"}{" "}
                  • {globalReverse ? "◀ MASTER REV ON" : "▶ FORWARD"} • AGE+FLTR
                  → DELAY → REVERB
                </strong>
              </span>
            </>
          )}
        </div>
      </div>

      {/* =====================================================================
          ROW 2: 4 INDEPENDENT TAPE TRACKS (WITH COLLAPSIBLE DECK REAL ESTATE BAR)
         ===================================================================== */}
      <div
        className="av_tracks_view_bar"
        role="toolbar"
        aria-label="Track Deck Layout & Visibility Manager"
      >
        <div className="av_tracks_view_left">
          <span className="av_tracks_view_lbl">TRACK DECK:</span>
          <button
            type="button"
            className={`av_deck_view_btn ${
              trackDeckViewMode === "all" ? "is_active" : ""
            }`}
            onClick={() => handleSetTrackDeckViewMode("all")}
            title="⊞ ALL 4 EXPANDED — Show all 4 tracks with full waveform, ADSR & filter controls"
            data-av-tooltip="⊞ ALL 4 — Expands all 4 tape tracks for full parameter editing"
          >
            ⊞ ALL 4
          </button>
          <button
            type="button"
            className={`av_deck_view_btn is_focus_mode ${
              trackDeckViewMode === "focus" ? "is_active" : ""
            }`}
            onClick={() => handleSetTrackDeckViewMode("focus")}
            title="🎯 FOCUS ARMED — Automatically expands ONLY the currently selected/armed track and collapses the other 3 into slim 34px live strips (Pulls Keyboard & Master Bus right up to the top!)"
            data-av-tooltip="🎯 FOCUS ARMED — Auto-expands only the active track & collapses the other 3 into slim 34px strips so Keyboard & Master Bus sit near the top!"
          >
            🎯 FOCUS ARMED (TRK {selectedTrackId})
          </button>
          <button
            type="button"
            className={`av_deck_view_btn ${
              trackDeckViewMode === "compact" ? "is_active" : ""
            }`}
            onClick={() => handleSetTrackDeckViewMode("compact")}
            title="⊟ COMPACT ALL — Collapses all 4 tracks into sleek 34px live mixer strips so Transport, Tracks, Keyboard & Dub Chamber all fit in one view"
            data-av-tooltip="⊟ COMPACT ALL — Collapses all 4 tracks into 34px live channel strips for maximum Keyboard & Dub Chamber real estate"
          >
            ⊟ COMPACT ALL
          </button>
        </div>

        <div className="av_tracks_view_right">
          <span className="av_tracks_view_hint">
            CLICK TO SHOW/HIDE • SHIFT+CLICK TO SOLO-FOCUS:
          </span>
          <div className="av_track_vis_pills">
            {tracks.map((t) => {
              const isCol = Boolean(collapsedTracks[t.id]);
              const isSel = selectedTrackId === t.id;
              const hasAudio =
                Boolean(t.sampleName) ||
                (t.recordedSegments && t.recordedSegments.length > 0) ||
                (t.droneNotes && t.droneNotes.length > 0);
              return (
                <button
                  key={`vis-pill-${t.id}`}
                  type="button"
                  className={`av_track_vis_pill ${!isCol ? "is_expanded" : "is_collapsed"} ${
                    isSel ? "is_selected" : ""
                  } ${hasAudio ? "has_audio" : ""}`}
                  onClick={(e) => toggleTrackCollapsed(t.id, e.shiftKey)}
                  title={`Track ${t.id}: Currently ${
                    isCol ? "Collapsed (34px strip)" : "Expanded"
                  } • Click to ${
                    isCol ? "expand" : "collapse"
                  } • Shift+Click to Focus only Track ${t.id}`}
                  data-av-tooltip={`TRK ${t.id} [${
                    isCol ? "SLIM STRIP" : "EXPANDED"
                  }] — Click to ${
                    isCol ? "expand" : "collapse"
                  } • Shift+Click to Focus ONLY Track ${t.id}`}
                >
                  <span className="av_vis_pill_dot" />
                  <span>TRK {t.id}</span>
                  <span className="av_vis_pill_chevron">
                    {isCol ? "▸" : "▾"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="av_tracks_stack">
        {tracks.map((track) => {
          const isSelected = selectedTrackId === track.id;
          const isCollapsed = Boolean(collapsedTracks[track.id]);
          const profile =
            SWELL_PROFILES[track.swellProfileId] || SWELL_PROFILES.drone;
          const isSamplerKeyMode =
            track.samplePlayMode === "sampler" ||
            is808WavInstrument(track.waveform);
          const totalWaveSec =
            !isSamplerKeyMode &&
            isStemWaveform(track.waveform) &&
            track.sampleDurationSec
              ? Math.max(0.25, track.sampleDurationSec)
              : getTrackEffectiveLoopSec(track.id, loopLengthSec, asyncReels);
          const activeOpt =
            WAVEFORM_OPTIONS.find((w) => w.id === track.waveform) ||
            WAVEFORM_OPTIONS[0];
          const activeGrp =
            WAVEFORM_OPT_GROUPS.find((g) =>
              g.options.some((o) => o.id === track.waveform)
            ) || WAVEFORM_OPT_GROUPS[0];
          const waveLabel = activeOpt.label;
          const startFrac = Math.min(
            0.9,
            Math.max(0, track.startOffset || 0)
          );
          const endFrac = Math.max(
            startFrac + 0.05,
            Math.min(1, track.endOffset ?? 1)
          );
          const startSec = startFrac * totalWaveSec;
          const endSec = endFrac * totalWaveSec;
          const activeWinSec = Math.max(0.05, endSec - startSec);
          const activeSliceBounds = getActiveLoopSlices(track);
          const activeSliceCount = Math.max(1, activeSliceBounds.length - 1);

          // If this track is collapsed, render the sleek 34px Single-Row Hardware Channel Strip
          if (isCollapsed) {
            const layerCount = track.recordedSegments?.length || 0;
            const hasDrone = track.droneNotes && track.droneNotes.length > 0;
            const statusText = track.isMicRecording
              ? "● REC MIC"
              : layerCount > 0
              ? `📼 ${layerCount} LAYER${layerCount > 1 ? "S" : ""}`
              : track.sampleName && track.samplePlayMode !== "sampler"
              ? `🔁 ${track.sampleName}`
              : hasDrone
              ? `✨ ${evolveHarmony ? "EVOLVING" : "LOOPING"} (${getTrackEffectiveLoopSec(
                  track.id,
                  loopLengthSec,
                  asyncReels
                )}s)`
              : "BLANK TAPE";
            const loopProgPct = isPlaying
              ? Math.min(
                  100,
                  Math.max(
                    0,
                    ((elapsedLoopSec %
                      Math.max(
                        0.5,
                        getTrackEffectiveLoopSec(
                          track.id,
                          loopLengthSec,
                          asyncReels
                        )
                      )) /
                      Math.max(
                        0.5,
                        getTrackEffectiveLoopSec(
                          track.id,
                          loopLengthSec,
                          asyncReels
                        )
                      )) *
                      100
                  )
                )
              : 0;

            return (
              <div
                key={track.id}
                className={`av_track_row is_collapsed_track ${
                  isSelected ? "is_selected_track" : ""
                } ${
                  track.recArmed || track.isMicRecording
                    ? "is_recording_track"
                    : ""
                }`}
                onClick={() => selectAndArmTrack(track.id)}
              >
                <div className="av_collapsed_left_group">
                  <button
                    type="button"
                    className="av_track_collapse_btn is_collapsed"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleTrackCollapsed(track.id, e.shiftKey);
                    }}
                    title={`Expand Track ${track.id} (Shift+Click to Focus ONLY Track ${track.id})`}
                  >
                    ▸
                  </button>

                  <button
                    type="button"
                    className="av_collapsed_trk_btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      selectAndArmTrack(track.id);
                    }}
                    title={`Select & arm TRACK ${track.id}`}
                  >
                    <span className="av_track_led" />
                    <span className="av_collapsed_trk_name">
                      TRK {track.id}
                    </span>
                  </button>

                  <div
                    className="av_ms_row av_collapsed_ms"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      className={`av_ms_btn ${
                        track.muted ? "mute_active" : ""
                      }`}
                      onClick={() =>
                        updateTrack(track.id, { muted: !track.muted })
                      }
                      title={`Mute Track ${track.id}`}
                    >
                      M
                    </button>
                    <button
                      type="button"
                      className={`av_ms_btn ${
                        track.soloed ? "solo_active" : ""
                      }`}
                      onClick={() =>
                        updateTrack(track.id, { soloed: !track.soloed })
                      }
                      title={`Solo Track ${track.id}`}
                    >
                      S
                    </button>
                  </div>
                </div>

                {/* Compact Sound Stepper (◀ + Sound Name + ▶) */}
                <div
                  className={`av_collapsed_sound_pill ${activeGrp.accent}`}
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    className="av_sound_step_btn"
                    onClick={() => handleStepTrackWaveform(track, -1)}
                    title={`Previous ${activeGrp.shortTab}`}
                  >
                    ◀
                  </button>
                  <button
                    type="button"
                    className="av_collapsed_sound_name"
                    onClick={() => {
                      selectAndArmTrack(track.id);
                      toggleTrackCollapsed(track.id, false);
                    }}
                    title={`Active Sound: ${activeOpt.label} — Click to expand Track ${track.id}`}
                  >
                    <span>{activeOpt.icon || "🎛️"}</span>
                    <span>{activeOpt.shortLabel || activeOpt.label}</span>
                  </button>
                  <button
                    type="button"
                    className="av_sound_step_btn"
                    onClick={() => handleStepTrackWaveform(track, 1)}
                    title={`Next ${activeGrp.shortTab}`}
                  >
                    ▶
                  </button>
                </div>

                {/* Live Mini Playhead Progress Bar & Layer / Stem Telemetry */}
                <div
                  className="av_collapsed_telemetry_bar"
                  onClick={() => {
                    selectAndArmTrack(track.id);
                    toggleTrackCollapsed(track.id, false);
                  }}
                  title="Click to expand full Track Waveform & Controls"
                >
                  <div
                    className="av_collapsed_progress_fill"
                    style={{ width: `${loopProgPct}%` }}
                  />
                  <span className="av_collapsed_status_txt">{statusText}</span>
                  {track.stutterMode && track.stutterMode !== "off" && (
                    <span className="av_collapsed_fx_tag">
                      ⚡ {track.stutterMode.toUpperCase()}
                    </span>
                  )}
                </div>

                {/* Inline Mini Volume Fader + FX Send Pill + Expand Button */}
                <div
                  className="av_collapsed_right_group"
                  onClick={(e) => e.stopPropagation()}
                >
                  <label
                    className="av_collapsed_vol_wrap"
                    title={`Track ${track.id} Volume: ${Math.round(
                      track.volume * 100
                    )}%`}
                  >
                    <span className="av_collapsed_vol_lbl">
                      VOL {Math.round(track.volume * 100)}%
                    </span>
                    <input
                      type="range"
                      className="av_collapsed_vol_slider"
                      min={0}
                      max={1}
                      step={0.01}
                      value={track.volume}
                      onDoubleClick={() =>
                        updateTrack(track.id, { volume: 0.8 })
                      }
                      onChange={(e) =>
                        updateTrack(track.id, {
                          volume: parseFloat(e.target.value),
                        })
                      }
                    />
                  </label>

                  <button
                    type="button"
                    className={`av_collapsed_fx_btn ${
                      (track.fxSend ?? 0) > 0.01 ? "is_fx_on" : ""
                    }`}
                    onClick={() =>
                      updateTrack(track.id, {
                        fxSend: (track.fxSend ?? 0) > 0.01 ? 0 : 0.85,
                      })
                    }
                    title={`Toggle Track ${track.id} Master FX Send (${
                      (track.fxSend ?? 0) > 0.01
                        ? `${Math.round((track.fxSend ?? 0) * 100)}% Wet`
                        : "0% Dry"
                    })`}
                  >
                    {(track.fxSend ?? 0) > 0.01
                      ? `FX ${Math.round((track.fxSend ?? 0) * 100)}%`
                      : "DRY"}
                  </button>

                  <button
                    type="button"
                    className="av_collapsed_expand_pill"
                    onClick={() => toggleTrackCollapsed(track.id, false)}
                    title={`Expand Track ${track.id}`}
                  >
                    EXPAND ▾
                  </button>
                </div>
              </div>
            );
          }

          return (
            <div
              key={track.id}
              className={`av_track_row ${
                isSelected ? "is_selected_track" : ""
              } ${
                track.recArmed || track.isMicRecording
                  ? "is_recording_track"
                  : ""
              } ${dragOverTrackId === track.id ? "is_drag_over" : ""} ${
                openSoundMenuTrackId === track.id ? "is_menu_open_track" : ""
              }`}
              onClick={() => selectAndArmTrack(track.id)}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOverTrackId(track.id);
              }}
              onDragLeave={() => setDragOverTrackId(null)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOverTrackId(null);
                const file = e.dataTransfer?.files?.[0];
                if (file) handleTrackFileLoad(track.id, file);
              }}
            >
              {/* 1. TRACK ID, COLLAPSE TOGGLE & MUTE / SOLO */}
              <div className="av_track_id_col">
                <div className="av_track_id_top_row">
                  <button
                    type="button"
                    className="av_track_select_btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      selectAndArmTrack(track.id);
                    }}
                    title={`Select & arm TRACK ${track.id} for keyboard recording`}
                  >
                    <span className="av_track_led" />
                    <div>
                      <span className="av_track_name">TRK {track.id}</span>
                      <span className="av_track_role_sub">
                        {profile.shortLabel.replace(/^\d\.\s*/, "")}
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    className="av_track_collapse_btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleTrackCollapsed(track.id, e.shiftKey);
                    }}
                    title={`Collapse Track ${track.id} into a 34px slim strip (Shift+Click to Focus ONLY Track ${track.id})`}
                    data-av-tooltip={`COLLAPSE TRK ${track.id} — Folds this track into a 34px slim strip so Keyboard & Master Bus move closer to the top (Shift+Click to Focus ONLY Track ${track.id})`}
                  >
                    ▾
                  </button>
                </div>

                <div className="av_ms_row">
                  <button
                    type="button"
                    className={`av_ms_btn ${track.muted ? "mute_active" : ""}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      updateTrack(track.id, { muted: !track.muted });
                    }}
                    title={`Mute Track ${track.id}`}
                  >
                    M
                  </button>
                  <button
                    type="button"
                    className={`av_ms_btn ${track.soloed ? "solo_active" : ""}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      updateTrack(track.id, { soloed: !track.soloed });
                    }}
                    title={`Solo Track ${track.id}`}
                  >
                    S
                  </button>
                </div>
              </div>

              {/* 2. WAVEFORM SELECTOR + PITCH / TONE CONTROL + DRAG & DROP .WAV + LIVE MIC RECORDING */}
              <div className="av_track_wave_col">
                <div className="av_wave_toolbar">
                  {(() => {
                    const activeOpt =
                      WAVEFORM_OPTIONS.find((w) => w.id === track.waveform) ||
                      WAVEFORM_OPTIONS[0];
                    const activeGrp =
                      WAVEFORM_OPT_GROUPS.find((g) =>
                        g.options.some((o) => o.id === track.waveform)
                      ) || WAVEFORM_OPT_GROUPS[0];
                    const isMenuOpen = openSoundMenuTrackId === track.id;
                    const currentTabGroup =
                      WAVEFORM_OPT_GROUPS.find((g) => g.id === soundMenuTab) ||
                      activeGrp;

                    return (
                      <div
                        className={`av_sound_browser_wrap ${
                          isMenuOpen ? "menu_open" : ""
                        }`}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div
                          className={`av_sound_trigger_strip ${activeGrp.accent}`}
                        >
                          <button
                            type="button"
                            className="av_sound_step_btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleStepTrackWaveform(track, -1);
                            }}
                            title={`Previous sound in ${activeGrp.shortTab}`}
                            data-av-tooltip={`◀ PREV ${activeGrp.shortTab} — Instant 1-click audition of the previous sound in this category`}
                          >
                            ◀
                          </button>

                          <button
                            type="button"
                            className={`av_sound_trigger_btn ${
                              isMenuOpen ? "is_open" : ""
                            }`}
                            aria-label={`Track ${track.id} Sound Source Browser`}
                            aria-expanded={isMenuOpen}
                            onClick={(e) => {
                              e.stopPropagation();
                              selectAndArmTrack(track.id);
                              if (isMenuOpen) {
                                setOpenSoundMenuTrackId(null);
                              } else {
                                setSoundMenuTab(activeGrp.id);
                                setOpenSoundMenuTrackId(track.id);
                              }
                            }}
                            data-av-tooltip={`SOUND MATRIX [${activeOpt.label}] — Click to open categorized sound browser (Breaks, 808 Subs, Synths, Stems, Noise) or use ◀ ▶ to step`}
                          >
                            <span className="av_sound_trig_icon">
                              {activeOpt.icon || "🎛️"}
                            </span>
                            <span className="av_sound_trig_name">
                              {activeOpt.shortLabel || activeOpt.label}
                            </span>
                            {activeOpt.tag && (
                              <span className="av_sound_trig_tag">
                                {activeOpt.tag.split("•")[0].trim()}
                              </span>
                            )}
                            <span className="av_sound_trig_caret">
                              {isMenuOpen ? "▴" : "▾"}
                            </span>
                          </button>

                          <button
                            type="button"
                            className="av_sound_step_btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleStepTrackWaveform(track, 1);
                            }}
                            title={`Next sound in ${activeGrp.shortTab}`}
                            data-av-tooltip={`NEXT ${activeGrp.shortTab} ▶ — Instant 1-click audition of the next sound in this category`}
                          >
                            ▶
                          </button>
                        </div>

                        {isMenuOpen && (
                          <div
                            className="av_sound_matrix_popover"
                            role="dialog"
                            aria-label={`Track ${track.id} Sound Source Matrix`}
                          >
                            <div className="av_sound_popover_hdr">
                              <span className="av_sound_popover_title">
                                TRK {track.id} // SOUND SOURCE MATRIX
                              </span>
                              <div className="av_sound_popover_hdr_right">
                                <span className="av_sound_popover_active_badge">
                                  {activeOpt.icon} {activeOpt.shortLabel}
                                </span>
                                <button
                                  type="button"
                                  className="av_sound_popover_close"
                                  onClick={() => setOpenSoundMenuTrackId(null)}
                                  title="Close Sound Matrix (Esc)"
                                >
                                  ✕
                                </button>
                              </div>
                            </div>

                            {/* Category Filter Tabs */}
                            <div
                              className="av_sound_cat_tabs"
                              role="tablist"
                              aria-label="Sound Categories"
                            >
                              {WAVEFORM_OPT_GROUPS.map((grp) => {
                                const isTabActive =
                                  currentTabGroup.id === grp.id;
                                const hasActiveSound = grp.options.some(
                                  (o) => o.id === track.waveform
                                );
                                return (
                                  <button
                                    key={grp.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={isTabActive}
                                    className={`av_sound_cat_tab ${grp.accent} ${
                                      isTabActive ? "active" : ""
                                    } ${hasActiveSound ? "has_loaded" : ""}`}
                                    onClick={() => setSoundMenuTab(grp.id)}
                                  >
                                    <span>{grp.shortTab}</span>
                                    <span className="av_sound_cat_count">
                                      {grp.options.length}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>

                            {/* Category Section Subheader */}
                            <div className="av_sound_cat_subhdr">
                              <span>{currentTabGroup.label}</span>
                              <span className="av_sound_cat_hint">
                                Click pad to audition live • Double-click to
                                lock & close
                              </span>
                            </div>

                            {/* 2-Column Tactile Sound Cards Grid */}
                            <div className="av_sound_cards_grid">
                              {currentTabGroup.options.map((opt) => {
                                const isCurrent = track.waveform === opt.id;
                                return (
                                  <button
                                    key={opt.id}
                                    type="button"
                                    className={`av_sound_card ${
                                      currentTabGroup.accent
                                    } ${isCurrent ? "active" : ""}`}
                                    onClick={() =>
                                      handleSelectTrackWaveform(
                                        track.id,
                                        opt.id
                                      )
                                    }
                                    onDoubleClick={() => {
                                      handleSelectTrackWaveform(
                                        track.id,
                                        opt.id
                                      );
                                      setOpenSoundMenuTrackId(null);
                                    }}
                                  >
                                    <div className="av_sound_card_main">
                                      <span className="av_sound_card_led" />
                                      <span className="av_sound_card_icon">
                                        {opt.icon}
                                      </span>
                                      <span className="av_sound_card_name">
                                        {opt.shortLabel || opt.label}
                                      </span>
                                    </div>
                                    {opt.tag && (
                                      <span className="av_sound_card_tag">
                                        {opt.tag}
                                      </span>
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })()}

                  <div className="av_source_action_btns">
                    <input
                      ref={(el) => {
                        fileInputsRef.current[track.id] = el;
                      }}
                      type="file"
                      accept="audio/*,.wav,.mp3,.ogg,.flac"
                      style={{ display: "none" }}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleTrackFileLoad(track.id, file);
                      }}
                    />
                    <button
                      type="button"
                      className={`av_mini_src_btn ${
                        track.waveform === "wav" ? "active_wav" : ""
                      }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        fileInputsRef.current[track.id]?.click();
                      }}
                      title="Load a .WAV / audio file from hard disk onto this track (or drag & drop onto the waveform below)"
                    >
                      📁 .WAV
                    </button>

                    <button
                      type="button"
                      className={`av_mini_src_btn ${
                        track.isMicRecording ? "active_mic" : ""
                      }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggleMicRecordOnTrack(track.id);
                      }}
                      title="Record live audio from your computer's microphone directly into this track"
                    >
                      🎙 {track.isMicRecording ? "STOP MIC" : "MIC"}
                    </button>
                  </div>
                </div>

                <div
                  className="av_waveform_box"
                  onClick={(e) => {
                    ensureAudioEngine();
                    if (e.shiftKey) {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const curEnd = track.endOffset ?? 1;
                      const clickFrac = Math.max(
                        0,
                        Math.min(
                          Math.min(0.9, curEnd - 0.05),
                          (e.clientX - rect.left) / Math.max(1, rect.width)
                        )
                      );
                      const roundedOffset = Math.round(clickFrac * 200) / 200;
                      updateTrack(track.id, { startOffset: roundedOffset });
                      const buf = trackBuffersRef.current[track.id]?.forward;
                      if (buf) {
                        tapeHeadPosRef.current[track.id] = Math.floor(
                          roundedOffset * buf.length
                        );
                      } else if (tapeReelsRef.current[track.id]) {
                        tapeHeadPosRef.current[track.id] = Math.floor(
                          roundedOffset * tapeReelsRef.current[track.id].length
                        );
                      }
                      if (track.syncLocked) {
                        alignTrackPlayheadToAnchor(
                          track.id,
                          roundedOffset,
                          curEnd
                        );
                      }
                      return;
                    }
                    const isSampleSource =
                      isStemWaveform(track.waveform) &&
                      track.samplePlayMode !== "sampler";
                    if (isPlaying && isSampleSource) return;
                    const notes =
                      track.droneNotes && track.droneNotes.length > 0
                        ? track.droneNotes
                        : is808WavInstrument(track.waveform)
                        ? [60]
                        : [60, 64, 67];
                    triggerTrackVoice(track, notes, 3.5);
                  }}
                  title="Click waveform to audition track • Drag |▶ Start (left) or ◀| End (right) lines to trim loop • Click ⤢ (top-right) to expand full-width Loop Region Editor"
                >
                  <div
                    className="av_wave_top_badges"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {isStemWaveform(track.waveform) && (
                      <button
                        type="button"
                        className={`av_sample_mode_badge ${
                          track.samplePlayMode === "sampler"
                            ? "is_key_mode"
                            : "is_stem_mode"
                        }`}
                        onClick={(e) => {
                          e.stopPropagation();
                          const nextMode =
                            track.samplePlayMode === "sampler"
                              ? "stem"
                              : "sampler";
                          tapeHeadPosRef.current[track.id] = 0;
                          if (
                            nextMode === "sampler" &&
                            tapeReelsRef.current[track.id]
                          ) {
                            tapeReelsRef.current[track.id].fill(0);
                            setSelectedTrackId(track.id);
                            setMasterOverdubEnabled(true);
                          }
                          updateTrack(track.id, {
                            samplePlayMode: nextMode,
                            recArmed:
                              nextMode === "sampler" ? true : track.recArmed,
                            droneNotes: nextMode === "sampler" ? [] : [60],
                            recordedSegments:
                              nextMode === "sampler"
                                ? []
                                : track.recordedSegments,
                          });
                        }}
                        title={
                          track.samplePlayMode === "sampler"
                            ? "🎹 KEY SAMPLER MODE (Active) — Click to switch back to 🔁 LOOP STEM Mode"
                            : "🔁 LOOP STEM MODE (Active) — Click to switch to 🎹 KEY SAMPLER Mode (erases stem, keeps sample for keyboard recording)"
                        }
                      >
                        {track.samplePlayMode === "sampler"
                          ? "🎹 KEY"
                          : "🔁 STEM"}
                      </button>
                    )}

                    <button
                      type="button"
                      className={`av_wave_micro_btn ${
                        track.syncLocked ? "is_sync_on" : ""
                      }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        const nextSync = !track.syncLocked;
                        updateTrack(track.id, { syncLocked: nextSync });
                        if (nextSync) {
                          alignTrackPlayheadToAnchor(track.id);
                        }
                      }}
                      title={
                        track.syncLocked
                          ? "🔗 BEAT-MATCH & PHASE LOCK (ON) — Automatically scales this loop's speed to beat-match Track 1 / Master LEN and locks playhead phase. Click to unlock free speed."
                          : "🔗 BEAT-MATCH & PHASE LOCK (OFF) — Click to beat-match this track's loop length & lock its playhead phase in time with Track 1 / Master LEN."
                      }
                    >
                      🔗 SYNC
                    </button>

                    {track.recordedSegments &&
                      track.recordedSegments.length > 0 && (
                        <span
                          className="av_tape_layers_badge"
                          title={`📼 ${
                            track.recordedSegments.length
                          } OVERDUB LAYER${
                            track.recordedSegments.length > 1 ? "S" : ""
                          } ON TRACK ${track.id}: ${track.recordedSegments
                            .map((s, idx) => {
                              const wOpt = WAVEFORM_OPTIONS.find(
                                (w) => w.id === (s.waveform || track.waveform)
                              );
                              return `L${idx + 1}: ${
                                wOpt?.shortLabel || wOpt?.label || track.waveform
                              }`;
                            })
                            .join(" • ")} — Switch instruments & hold keys to stack more layers, or click CLR to erase`}
                          data-av-tooltip={`📼 ${
                            track.recordedSegments.length
                          } RECORDED LAYER${
                            track.recordedSegments.length > 1 ? "S" : ""
                          } — ${track.recordedSegments
                            .map((s, idx) => {
                              const wOpt = WAVEFORM_OPTIONS.find(
                                (w) => w.id === (s.waveform || track.waveform)
                              );
                              return `L${idx + 1}: ${
                                wOpt?.shortLabel || wOpt?.label || track.waveform
                              }`;
                            })
                            .join(" + ")} • Switch instruments & hold keys to overdub`}
                        >
                          📼 {track.recordedSegments.length} LAYER
                          {track.recordedSegments.length > 1 ? "S" : ""}
                        </span>
                      )}

                    <button
                      type="button"
                      className={`av_wave_micro_btn ${
                        (track.stutterMode || "off") !== "off"
                          ? "is_stutter_on"
                          : ""
                      }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        cycleTrackStutterMode(track.id);
                      }}
                      onDoubleClick={(e) => {
                        e.stopPropagation();
                        updateTrack(track.id, { stutterMode: "off" });
                      }}
                      title={
                        (track.stutterMode || "off") === "off"
                          ? "⚡ BREAK TURNAROUND STUTTER (OFF) — Click to cycle end-of-loop turnaround chop (OFF → 1/8 → 1/16 → 1/32 → ROLL) for Amen / drum breaks"
                          : `⚡ BREAK TURNAROUND STUTTER (${track.stutterMode.toUpperCase()}) — Automatically stutters the final 12.5% turnaround before Beat 1 • Click to cycle mode, Double-click to turn OFF`
                      }
                    >
                      {
                        (
                          TRACK_STUTTER_MODES.find(
                            (m) => m.id === (track.stutterMode || "off")
                          ) || TRACK_STUTTER_MODES[0]
                        ).shortBadge
                      }
                    </button>

                    <button
                      type="button"
                      className="av_wave_micro_btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        nudgeTrackLoopStart(
                          track.id,
                          e.shiftKey ? -0.05 : -0.01
                        );
                      }}
                      onDoubleClick={(e) => {
                        e.stopPropagation();
                        updateTrack(track.id, { startOffset: 0, endOffset: 1 });
                        if (track.syncLocked) {
                          alignTrackPlayheadToAnchor(track.id, 0, 1);
                        } else {
                          tapeHeadPosRef.current[track.id] = 0;
                        }
                      }}
                      title="◀ NUDGE LOOP START EARLIER (-1%, Shift+Click -5%) — Shifts the |▶ Loop Start cue point & slips playhead timing (Double-click to reset loop to 0%–100%)"
                    >
                      ◀
                    </button>

                    <button
                      type="button"
                      className="av_wave_micro_btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        nudgeTrackLoopStart(
                          track.id,
                          e.shiftKey ? 0.05 : 0.01
                        );
                      }}
                      onDoubleClick={(e) => {
                        e.stopPropagation();
                        updateTrack(track.id, { startOffset: 0, endOffset: 1 });
                        if (track.syncLocked) {
                          alignTrackPlayheadToAnchor(track.id, 0, 1);
                        } else {
                          tapeHeadPosRef.current[track.id] = 0;
                        }
                      }}
                      title="▶ NUDGE LOOP START LATER (+1%, Shift+Click +5%) — Trims leading silence / shifts beat 1 start & slips playhead timing (Double-click to reset loop to 0%–100%)"
                    >
                      ▶
                    </button>

                    {((track.startOffset || 0) > 0.002 ||
                      (track.endOffset ?? 1) < 0.998) && (
                      <button
                        type="button"
                        className="av_wave_micro_btn is_offset_active"
                        onClick={(e) => {
                          e.stopPropagation();
                          updateTrack(track.id, {
                            startOffset: 0,
                            endOffset: 1,
                          });
                          if (track.syncLocked) {
                            alignTrackPlayheadToAnchor(track.id, 0, 1);
                          } else {
                            tapeHeadPosRef.current[track.id] = 0;
                          }
                        }}
                        title="|▶ LOOP REGION TRIM ACTIVE — Click to reset Loop Start & End back to 0%–100% (or click ⤢ to open the full-width Loop Region Editor)"
                      >
                        |▶ {Math.round((track.startOffset || 0) * 100)}%–
                        {Math.round((track.endOffset ?? 1) * 100)}% ◀|
                      </button>
                    )}
                  </div>

                  {/* Top-Right Expand / Collapse Full-Width Waveform Loop Editor Button */}
                  <button
                    type="button"
                    className={`av_wave_expand_btn ${
                      track.waveExpanded ? "is_expanded" : ""
                    }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      updateTrack(track.id, {
                        waveExpanded: !track.waveExpanded,
                      });
                    }}
                    title={
                      track.waveExpanded
                        ? "⤡ COLLAPSE WAVEFORM EDITOR — Close the expanded full-width loop editor"
                        : "⤢ EXPAND WAVEFORM & LOOP EDITOR — Open large full-width waveform view to drag |▶ Start and ◀| End loop lines with precision"
                    }
                  >
                    {track.waveExpanded ? "⤡" : "⤢"}
                  </button>

                  {/* Draggable |▶ Start and ◀| End Loop Marker Lines on Compact Waveform */}
                  <div
                    className="av_wave_marker_handle is_start"
                    style={{
                      left: `${Math.min(
                        90,
                        Math.max(0, (track.startOffset || 0) * 100)
                      )}%`,
                    }}
                    onPointerDown={(e) =>
                      startLoopMarkerDrag(e, track.id, "start")
                    }
                    onClick={(e) => e.stopPropagation()}
                    onDoubleClick={(e) => {
                      e.stopPropagation();
                      updateTrack(track.id, { startOffset: 0 });
                      if (track.syncLocked) {
                        alignTrackPlayheadToAnchor(
                          track.id,
                          0,
                          track.endOffset ?? 1
                        );
                      } else {
                        tapeHeadPosRef.current[track.id] = 0;
                      }
                    }}
                    title={`|▶ LOOP START (${Math.round(
                      (track.startOffset || 0) * 100
                    )}%) — Drag left/right to set loop start point • Double-click to reset to 0%`}
                  />

                  <div
                    className="av_wave_marker_handle is_end"
                    style={{
                      left: `${Math.min(
                        100,
                        Math.max(5, (track.endOffset ?? 1) * 100)
                      )}%`,
                    }}
                    onPointerDown={(e) =>
                      startLoopMarkerDrag(e, track.id, "end")
                    }
                    onClick={(e) => e.stopPropagation()}
                    onDoubleClick={(e) => {
                      e.stopPropagation();
                      updateTrack(track.id, { endOffset: 1 });
                      if (track.syncLocked) {
                        alignTrackPlayheadToAnchor(
                          track.id,
                          track.startOffset || 0,
                          1
                        );
                      }
                    }}
                    title={`◀| LOOP END (${Math.round(
                      (track.endOffset ?? 1) * 100
                    )}%) — Drag left/right to trim loop end point • Double-click to reset to 100%`}
                  />

                  <TrackWaveformCanvas
                    track={track}
                    isPlaying={isPlaying}
                    isAuditioning={
                      activeKeyMidis.length > 0 &&
                      (track.recArmed ||
                        (!tracks.some((t) => t.recArmed) &&
                          selectedTrackId === track.id))
                    }
                    tapeLoopSec={getTrackEffectiveLoopSec(
                      track.id,
                      loopLengthSec,
                      asyncReels
                    )}
                    globalReverse={globalReverse}
                    tapeHeadPosRef={tapeHeadPosRef}
                    stutterDisplayPosRef={stutterDisplayPosRef}
                    activeSliceDisplayRef={activeSliceDisplayRef}
                    trackBuffersRef={trackBuffersRef}
                    audioCtxRef={audioCtxRef}
                  />
                  <span className="av_waveform_overlay_tag">
                    {track.isMicRecording
                      ? "● RECORDING LIVE MICROPHONE..."
                      : track.sampleName && track.samplePlayMode === "sampler"
                      ? track.recordedSegments &&
                        track.recordedSegments.length > 0
                        ? `🎹 SAMPLER TAPE (${
                            track.recordedSegments.length
                          } LAYER${
                            track.recordedSegments.length > 1 ? "S" : ""
                          } • ${track.sampleName}) • HOLD KEYS TO OVERDUB`
                        : `🎹 KEY SAMPLER (${track.sampleName}) — HOLD KEYS BELOW TO RECORD`
                      : track.sampleName
                      ? `🔁 STEM: ${track.sampleName}`
                      : (track.recordedSegments &&
                          track.recordedSegments.length > 0) ||
                        (track.droneNotes && track.droneNotes.length > 0)
                      ? `RECORDED TAPE (${
                          track.recordedSegments?.length || 1
                        } LAYER${
                          (track.recordedSegments?.length || 1) > 1 ? "S" : ""
                        } • ${getTrackEffectiveLoopSec(
                          track.id,
                          loopLengthSec,
                          asyncReels
                        )}s${asyncReels ? " ASYNC" : ""}${
                          evolveHarmony ? " • ✨ EVOLVING" : ""
                        }) • HOLD KEYS TO OVERDUB`
                      : track.recArmed
                      ? "BLANK TAPE (ARMED) — HOLD KEYS BELOW TO RECORD"
                      : "BLANK TAPE — ARM REC/OVERDUB & HOLD KEYS, OR DROP .WAV"}
                  </span>
                </div>
              </div>

              {/* 3. SWELL TOGGLE, 5 ENVELOPE PROFILES (INCL. MEGA SWELL) & TOGGLEABLE LIVE ADSR VIEW */}
              <div className="av_track_swell_col">
                <div className="av_swell_top_row">
                  <button
                    type="button"
                    className={`av_swell_toggle_btn ${
                      track.swellEnabled ? "active" : ""
                    }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      updateTrack(track.id, {
                        swellEnabled: !track.swellEnabled,
                      });
                    }}
                    title="Toggle Envelope Swell for this track"
                  >
                    <span className="av_swell_dot" />
                    <span>SWELL {track.swellEnabled ? "ON" : "OFF"}</span>
                  </button>

                  <button
                    type="button"
                    className={`av_adsr_toggle_btn ${
                      track.showAdsr ? "active" : ""
                    }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      updateTrack(track.id, {
                        showAdsr: !track.showAdsr,
                      });
                    }}
                    title="Toggle Live ADSR Envelope Graph & Full A/D/S/R Control for this track"
                  >
                    <span>📈 ADSR</span>
                  </button>
                </div>

                <select
                  className="av_swell_profile_select"
                  value={track.swellProfileId}
                  aria-label={`Track ${track.id} Swell Profile`}
                  onClick={(e) => e.stopPropagation()}
                  onChange={(e) => {
                    const nextProfile =
                      SWELL_PROFILES[e.target.value] || SWELL_PROFILES.drone;
                    updateTrack(track.id, {
                      swellProfileId: nextProfile.id,
                      attackSec: nextProfile.defaultAttack,
                      decaySec: nextProfile.decaySec,
                      sustainLevel: nextProfile.sustainLevel,
                      releaseSec: nextProfile.releaseSec,
                      swellEnabled: true,
                    });
                  }}
                >
                  {Object.values(SWELL_PROFILES).map((sp) => (
                    <option key={sp.id} value={sp.id}>
                      {sp.shortLabel} ({sp.minAttack}–{sp.maxAttack}s)
                    </option>
                  ))}
                </select>

                {track.showAdsr ? (
                  <div
                    className="av_adsr_panel"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <TrackAdsrGraph
                      attackSec={track.attackSec ?? profile.defaultAttack}
                      decaySec={track.decaySec ?? profile.decaySec}
                      sustainLevel={track.sustainLevel ?? profile.sustainLevel}
                      releaseSec={track.releaseSec ?? profile.releaseSec}
                      taperMode={track.taperMode || "lehle"}
                    />
                    <div
                      className="av_taper_pill_row"
                      role="group"
                      aria-label="Swell VCA Taper Curve"
                    >
                      <span className="av_taper_lbl">TAPER:</span>
                      {SWELL_TAPER_MODES.map((tm) => (
                        <button
                          key={tm.id}
                          type="button"
                          className={`av_taper_pill ${
                            (track.taperMode || "lehle") === tm.id
                              ? "active"
                              : ""
                          }`}
                          onClick={() =>
                            updateTrack(track.id, {
                              taperMode: tm.id,
                              swellEnabled: true,
                            })
                          }
                          title={tm.title}
                        >
                          {tm.label}
                        </button>
                      ))}
                    </div>
                    <div className="av_adsr_sliders_grid">
                      <label className="av_adsr_cell" title="Attack Time (0.1s – 30.0s)">
                        <span className="av_adsr_lbl">
                          A:{(track.attackSec ?? profile.defaultAttack).toFixed(1)}s
                        </span>
                        <input
                          type="range"
                          className="av_adsr_range"
                          min={0.1}
                          max={30.0}
                          step={0.1}
                          value={track.attackSec ?? profile.defaultAttack}
                          onChange={(e) =>
                            updateTrack(track.id, {
                              attackSec: parseFloat(e.target.value),
                              swellEnabled: true,
                            })
                          }
                        />
                      </label>

                      <label className="av_adsr_cell" title="Decay Time (0.1s – 10.0s)">
                        <span className="av_adsr_lbl">
                          D:{(track.decaySec ?? profile.decaySec).toFixed(1)}s
                        </span>
                        <input
                          type="range"
                          className="av_adsr_range"
                          min={0.1}
                          max={10.0}
                          step={0.1}
                          value={track.decaySec ?? profile.decaySec}
                          onChange={(e) =>
                            updateTrack(track.id, {
                              decaySec: parseFloat(e.target.value),
                              swellEnabled: true,
                            })
                          }
                        />
                      </label>

                      <label className="av_adsr_cell" title="Sustain Level (5% – 100%)">
                        <span className="av_adsr_lbl">
                          S:{Math.round((track.sustainLevel ?? profile.sustainLevel) * 100)}%
                        </span>
                        <input
                          type="range"
                          className="av_adsr_range"
                          min={0.05}
                          max={1.0}
                          step={0.01}
                          value={track.sustainLevel ?? profile.sustainLevel}
                          onChange={(e) =>
                            updateTrack(track.id, {
                              sustainLevel: parseFloat(e.target.value),
                              swellEnabled: true,
                            })
                          }
                        />
                      </label>

                      <label className="av_adsr_cell" title="Release Time (0.2s – 15.0s)">
                        <span className="av_adsr_lbl">
                          R:{(track.releaseSec ?? profile.releaseSec).toFixed(1)}s
                        </span>
                        <input
                          type="range"
                          className="av_adsr_range"
                          min={0.2}
                          max={15.0}
                          step={0.1}
                          value={track.releaseSec ?? profile.releaseSec}
                          onChange={(e) =>
                            updateTrack(track.id, {
                              releaseSec: parseFloat(e.target.value),
                              swellEnabled: true,
                            })
                          }
                        />
                      </label>
                    </div>
                  </div>
                ) : (
                  <>
                    <div
                      className="av_swell_atk_row"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span className="av_swell_atk_val">
                        ATK {track.attackSec.toFixed(1)}s
                      </span>
                      <input
                        type="range"
                        className="av_swell_atk_slider"
                        min={profile.minAttack}
                        max={profile.maxAttack}
                        step={0.1}
                        value={Math.min(
                          profile.maxAttack,
                          Math.max(profile.minAttack, track.attackSec)
                        )}
                        aria-label={`Track ${track.id} Swell Attack Time`}
                        onChange={(e) =>
                          updateTrack(track.id, {
                            attackSec: parseFloat(e.target.value),
                            swellEnabled: true,
                          })
                        }
                      />
                      <span
                        className="av_swell_atk_val"
                        style={{ opacity: 0.65, fontSize: "0.46rem" }}
                      >
                        R:{(track.releaseSec ?? profile.releaseSec).toFixed(1)}s
                      </span>
                    </div>
                    <div
                      className="av_taper_pill_row"
                      role="group"
                      aria-label="Swell VCA Taper Curve"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span className="av_taper_lbl">VCA:</span>
                      {SWELL_TAPER_MODES.map((tm) => (
                        <button
                          key={tm.id}
                          type="button"
                          className={`av_taper_pill ${
                            (track.taperMode || "lehle") === tm.id
                              ? "active"
                              : ""
                          }`}
                          onClick={() =>
                            updateTrack(track.id, {
                              taperMode: tm.id,
                              swellEnabled: true,
                            })
                          }
                          title={tm.title}
                        >
                          {tm.label}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* 4. DUAL VERTICAL FADERS: TRACK VOLUME + MASTER FX SEND */}
              <div
                className="av_track_vol_col"
                onClick={(e) => e.stopPropagation()}
              >
                <div
                  className="av_single_fader_strip"
                  title={`Track ${track.id} Output Volume: ${Math.round(
                    track.volume * 100
                  )}% (Double-click to reset to 80%)`}
                  data-av-tooltip={`TRK ${track.id} VOL (${Math.round(
                    track.volume * 100
                  )}%) — Track output level (Double-click to reset to 80%)`}
                >
                  <span className="av_col_mini_label">VOL</span>
                  <div className="av_vol_fader_wrap">
                    <div className="av_vol_ticks" aria-hidden="true">
                      {Array.from({ length: 6 }).map((_, i) => (
                        <span key={i} className="av_vol_tick" />
                      ))}
                    </div>
                    <input
                      type="range"
                      className="av_vol_vertical_input"
                      min={0}
                      max={1}
                      step={0.01}
                      value={track.volume}
                      aria-label={`Track ${track.id} Volume`}
                      onDoubleClick={() =>
                        updateTrack(track.id, { volume: 0.8 })
                      }
                      onChange={(e) =>
                        updateTrack(track.id, {
                          volume: parseFloat(e.target.value),
                        })
                      }
                    />
                  </div>
                  <span className="av_col_mini_val">
                    {Math.round(track.volume * 100)}%
                  </span>
                </div>

                <div
                  className={`av_single_fader_strip is_fx_fader ${
                    (track.fxSend ?? 0) === 0 ? "is_fx_off" : ""
                  }`}
                  title={
                    (track.fxSend ?? 0) === 0
                      ? `Track ${track.id} Master FX Send: OFF (0% — Track plays 100% dry without Master Delay/Reverb/Saturation • Drag up or double-click to send to Master FX)`
                      : `Track ${track.id} Master FX Send: ${Math.round(
                          (track.fxSend ?? 0) * 100
                        )}% routed to Master FX (Double-click to turn OFF)`
                  }
                  data-av-tooltip={
                    (track.fxSend ?? 0) === 0
                      ? `TRK ${track.id} FX SEND [OFF] — Track plays 100% dry (bypasses Master Delay, Reverb, Halo & Saturation). Drag up or double-click to send to Master FX`
                      : `TRK ${track.id} FX SEND [${Math.round(
                          (track.fxSend ?? 0) * 100
                        )}%] — Sends track to Master Delay, Reverb, Halo & Saturation (Double-click to turn OFF)`
                  }
                >
                  <span className="av_col_mini_label fx_label">FX</span>
                  <div className="av_vol_fader_wrap">
                    <div className="av_vol_ticks" aria-hidden="true">
                      {Array.from({ length: 6 }).map((_, i) => (
                        <span key={i} className="av_vol_tick" />
                      ))}
                    </div>
                    <input
                      type="range"
                      className="av_vol_vertical_input fx_vertical_input"
                      min={0}
                      max={1}
                      step={0.01}
                      value={track.fxSend ?? 0}
                      aria-label={`Track ${track.id} Master FX Send Volume`}
                      onDoubleClick={() =>
                        updateTrack(track.id, {
                          fxSend: (track.fxSend ?? 0) > 0 ? 0 : 0.85,
                        })
                      }
                      onChange={(e) =>
                        updateTrack(track.id, {
                          fxSend: parseFloat(e.target.value),
                        })
                      }
                    />
                  </div>
                  <span className="av_col_mini_val fx_val">
                    {(track.fxSend ?? 0) === 0
                      ? "OFF"
                      : `${Math.round((track.fxSend ?? 0) * 100)}%`}
                  </span>
                </div>
              </div>

              {/* 5. GRANULAR PITCH, HP, LP & PAN ROTARY KNOBS + AMIGO SAMPLER & AUTO-SWEEP STRIP */}
              <div
                className="av_track_pots_group"
                onClick={(e) => e.stopPropagation()}
              >
                {(() => {
                  const isSweeping =
                    track.autoSweepMode && track.autoSweepMode !== "off";
                  const shownHp =
                    isSweeping && liveTrackFilters[track.id]?.hp !== undefined
                      ? liveTrackFilters[track.id].hp
                      : track.hp;
                  const shownLp =
                    isSweeping && liveTrackFilters[track.id]?.lp !== undefined
                      ? liveTrackFilters[track.id].lp
                      : track.lp;
                  const pitchVal = Number(track.pitchSemitones || 0);
                  return (
                    <div className="av_track_pots_knobs">
                      <VortexMiniKnob
                        label="PITCH"
                        subLabel=""
                        value={pitchVal}
                        min={-24}
                        max={24}
                        step={0.1}
                        defaultValue={0}
                        displayValue={`${
                          pitchVal > 0 ? "+" : ""
                        }${pitchVal.toFixed(1)}st`}
                        onChange={(val) => {
                          updateTrack(track.id, { pitchSemitones: val });
                          if (isPlaying) {
                            setTimeout(() => triggerTapeCycle(), 30);
                          }
                        }}
                        accentColor="#fbbf24"
                        size={38}
                      />
                      <VortexMiniKnob
                        label="HP"
                        subLabel=""
                        value={shownHp}
                        min={20}
                        max={2000}
                        step={10}
                        defaultValue={20}
                        toggleValue={120}
                        displayValue={
                          shownHp <= 20 ? "OFF" : `${Math.round(shownHp)}Hz`
                        }
                        onChange={(val) => updateTrack(track.id, { hp: val })}
                        accentColor="#38bdf8"
                        size={38}
                      />
                      <VortexMiniKnob
                        label="LP"
                        subLabel=""
                        value={shownLp}
                        min={200}
                        max={16000}
                        step={50}
                        defaultValue={16000}
                        toggleValue={4200}
                        displayValue={
                          shownLp >= 15950
                            ? "OFF"
                            : shownLp >= 1000
                            ? `${(shownLp / 1000).toFixed(1)}k`
                            : `${Math.round(shownLp)}Hz`
                        }
                        onChange={(val) => updateTrack(track.id, { lp: val })}
                        accentColor="#00ffa3"
                        size={38}
                      />
                      <VortexMiniKnob
                        label="PAN"
                        subLabel=""
                        value={track.pan}
                        min={-1}
                        max={1}
                        step={0.05}
                        defaultValue={0}
                        displayValue={
                          Math.abs(track.pan) < 0.04
                            ? "C"
                            : track.pan < 0
                            ? `L${Math.round(Math.abs(track.pan) * 50)}`
                            : `R${Math.round(track.pan * 50)}`
                        }
                        onChange={(val) => updateTrack(track.id, { pan: val })}
                        accentColor="#c084fc"
                        size={38}
                      />
                    </div>
                  );
                })()}

                {/* Per-Track Auto-Sweep Mode & Cycle Time Selector (Defaults to OFF unless preset or user enables it) */}
                <div
                  className="av_track_sweep_row"
                  role="group"
                  aria-label={`Track ${track.id} Auto Filter Sweep`}
                  onClick={(e) => e.stopPropagation()}
                >
                  {TRACK_SWEEP_MODES.map((swm) => (
                    <button
                      key={swm.id}
                      type="button"
                      className={`av_track_sweep_btn ${
                        (track.autoSweepMode || "off") === swm.id
                          ? swm.id === "xfade"
                            ? "active_xfade"
                            : swm.id === "harm"
                            ? "active_harm"
                            : swm.id !== "off"
                            ? "active"
                            : ""
                          : ""
                      }`}
                      onClick={() =>
                        updateTrack(track.id, { autoSweepMode: swm.id })
                      }
                      title={swm.title}
                      data-av-tooltip={`TRK ${track.id} SWEEP [${swm.label}] — ${swm.title}`}
                    >
                      {swm.label}
                    </button>
                  ))}

                  <button
                    type="button"
                    className="av_track_sweep_time_btn"
                    onClick={() => {
                      const curSec = track.autoSweepSec || 14;
                      const idx = TRACK_SWEEP_TIMES.indexOf(curSec);
                      const nextSec =
                        TRACK_SWEEP_TIMES[(idx + 1) % TRACK_SWEEP_TIMES.length];
                      updateTrack(track.id, {
                        autoSweepSec: nextSec,
                        autoSweepMode:
                          !track.autoSweepMode || track.autoSweepMode === "off"
                            ? "slow"
                            : track.autoSweepMode,
                      });
                    }}
                    title="Click to cycle this track's Auto-Sweep Speed (8s -> 14s -> 20s -> 28s)"
                    data-av-tooltip={`TRK ${track.id} SWEEP CYCLE (${
                      track.autoSweepSec || 14
                    }s) — Click to cycle sweep speed (8s → 14s → 20s → 28s)`}
                  >
                    {track.autoSweepSec || 14}s
                  </button>
                </div>
              </div>

              {/* 6. TRACK REVERSE SWITCH */}
              <div className="av_track_rev_col">
                <span className="av_col_mini_label">REV</span>
                <button
                  type="button"
                  className={`av_switch_pill ${
                    Boolean(track.reverse) !== Boolean(globalReverse)
                      ? "active"
                      : ""
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    updateTrack(track.id, { reverse: !track.reverse });
                    const isSampleSource = isSampleWaveform(track.waveform);
                    if (
                      isPlaying &&
                      !isSampleSource &&
                      track.droneNotes &&
                      track.droneNotes.length > 0
                    ) {
                      setTimeout(() => triggerTapeCycle(), 30);
                    }
                  }}
                  title={`Reverse Track ${track.id} Playhead & Audio Direction`}
                  data-av-tooltip={`Track ${track.id} REV — Flips this track's playhead & audio direction (${
                    Boolean(track.reverse) !== Boolean(globalReverse)
                      ? "Currently ◀ Reversed"
                      : "Currently ▶ Forward"
                  })`}
                >
                  <span className="av_switch_thumb" />
                </button>
                <span
                  className="av_col_mini_label"
                  style={{
                    fontSize: "0.48rem",
                    opacity: globalReverse ? 0.9 : 0.55,
                    color: globalReverse ? "#ffb800" : undefined,
                  }}
                >
                  {globalReverse ? "◀ MSTR" : "REVERSE"}
                </span>
              </div>

              {/* 7. REC / OVERDUB BUTTON */}
              <div className="av_track_rec_col">
                <span className="av_col_mini_label">REC / OVERDUB</span>
                <button
                  type="button"
                  className={`av_rec_overdub_btn ${
                    track.recArmed ? "active" : ""
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedTrackId(track.id);
                    const nextArmed = !track.recArmed;
                    if (nextArmed) setMasterOverdubEnabled(true);
                    updateTrack(track.id, { recArmed: nextArmed });
                  }}
                  title="Arm Track for Keyboard Overdubbing onto the Tape Loop"
                  data-av-tooltip={`Track ${track.id} REC/OVERDUB — ${
                    track.recArmed
                      ? masterOverdubEnabled
                        ? "ARMED & LINKED TO MASTER REC: Hold keyboard keys below to record onto this track"
                        : "ARMED (Master REC is in Practice Mode — click top REC button to record)"
                      : "Click to arm this track for keyboard overdubbing"
                  }`}
                >
                  <span className="av_rec_circle_icon" />
                  <span>
                    REC /
                    <br />
                    OVERDUB
                  </span>
                </button>
              </div>

              {/* 8. CLEAR TRACK BUTTON (Aligned Flush with REC / OVERDUB) */}
              <div className="av_track_rec_col">
                <span className="av_col_mini_label">CLEAR</span>
                <button
                  type="button"
                  className="av_clear_track_btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleClearTrack(track.id);
                  }}
                  title={`Clear Track ${track.id} Tape Loop & Sample`}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M3 6h18M8 6V4h8v2m-9 0v14h10V6M10 10v6m4-6v6"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>CLEAR</span>
                </button>
              </div>

              {/* FULL-WIDTH EXPANDED WAVEFORM & PRECISION LOOP REGION EDITOR (⤢) */}
              {track.waveExpanded && (
                <div
                  className="av_expanded_wave_drawer"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="av_expanded_wave_header">
                    <div className="av_expanded_wave_title">
                      <span className="av_exp_trk_badge">
                        TRK {track.id} LOOP EDITOR
                      </span>
                      <span className="av_exp_src_name">
                        {track.sampleName || waveLabel} (
                        {totalWaveSec.toFixed(2)}s total)
                      </span>
                    </div>

                    <div className="av_expanded_wave_controls">
                      {/* START (|▶) Precision Controls */}
                      <div className="av_exp_marker_ctrl is_start_ctrl">
                        <span className="av_exp_ctrl_lbl">|▶ START</span>
                        <button
                          type="button"
                          className="av_exp_nudge_btn"
                          onClick={() => nudgeTrackLoopStart(track.id, -0.005)}
                          title="Nudge |▶ Start earlier (-0.5%)"
                        >
                          ◀
                        </button>
                        <span className="av_exp_ctrl_val">
                          {startSec.toFixed(2)}s ({Math.round(startFrac * 100)}
                          %)
                        </span>
                        <button
                          type="button"
                          className="av_exp_nudge_btn"
                          onClick={() => nudgeTrackLoopStart(track.id, 0.005)}
                          title="Nudge |▶ Start later (+0.5%)"
                        >
                          ▶
                        </button>
                      </div>

                      {/* END (◀|) Precision Controls */}
                      <div className="av_exp_marker_ctrl is_end_ctrl">
                        <span className="av_exp_ctrl_lbl">END ◀|</span>
                        <button
                          type="button"
                          className="av_exp_nudge_btn"
                          onClick={() => nudgeTrackLoopEnd(track.id, -0.005)}
                          title="Nudge ◀| End earlier (-0.5%)"
                        >
                          ◀
                        </button>
                        <span className="av_exp_ctrl_val">
                          {endSec.toFixed(2)}s ({Math.round(endFrac * 100)}%)
                        </span>
                        <button
                          type="button"
                          className="av_exp_nudge_btn"
                          onClick={() => nudgeTrackLoopEnd(track.id, 0.005)}
                          title="Nudge ◀| End later (+0.5%)"
                        >
                          ▶
                        </button>
                      </div>

                      {/* ACTIVE LOOP WINDOW DURATION */}
                      <div className="av_exp_loop_summary">
                        LOOP: <strong>{activeWinSec.toFixed(2)}s</strong> (
                        {Math.round((endFrac - startFrac) * 100)}%)
                      </div>

                      {/* AMIGO / JUNGLE BREAK SLICER: SLICE GRID (⚡ TRANS / 16 / 32) + SENS% + STRETCH FIT + VARIATION MODES + DENSITY */}
                      <div
                        className="av_exp_stutter_group"
                        role="group"
                        aria-label="Breakbeat Slicer and Transient Stutter Controls"
                      >
                        <span className="av_exp_sttr_lbl">
                          SLICES ({activeSliceCount}):
                        </span>
                        { TRACK_SLICE_GRID_MODES.map((sgm) => (
                          <button
                            key={sgm.id}
                            type="button"
                            className={`av_exp_sttr_pill ${
                              (track.sliceGridMode || "trans") === sgm.id
                                ? "active_grid"
                                : ""
                            }`}
                            onClick={() =>
                              updateTrack(track.id, {
                                sliceGridMode: sgm.id,
                                customSlices: null,
                                selectedSlices: [],
                              })
                            }
                            title={sgm.title}
                          >
                            {sgm.label}
                          </button>
                        ))}

                        {(track.sliceGridMode || "trans") === "trans" && (
                          <label
                            className="av_exp_var_ctrl is_sens_ctrl"
                            title="Transient Chop Sensitivity (10%–100%, 35% sweet spot) — Lower values slice only the loudest Kicks & Snares; higher values slice ghost snares & hi-hats (Double-click to reset to 35%)."
                            onDoubleClick={() =>
                              updateTrack(track.id, {
                                transientSens: 0.35,
                                customSlices: null,
                                selectedSlices: [],
                              })
                            }
                          >
                            <span className="av_exp_var_lbl">
                              SENS{" "}
                              {Math.round((track.transientSens ?? 0.35) * 100)}%
                            </span>
                            <input
                              type="range"
                              className="av_exp_var_slider"
                              min={0.1}
                              max={1.0}
                              step={0.05}
                              value={track.transientSens ?? 0.35}
                              onChange={(e) =>
                                updateTrack(track.id, {
                                  transientSens: parseFloat(e.target.value),
                                  customSlices: null,
                                  selectedSlices: [],
                                })
                              }
                            />
                          </label>
                        )}

                        <button
                          type="button"
                          className={`av_exp_sttr_pill ${
                            track.sliceDrawMode ? "active_draw" : ""
                          }`}
                          onClick={() =>
                            updateTrack(track.id, {
                              sliceDrawMode: !track.sliceDrawMode,
                            })
                          }
                          title="➕ DRAW SLICE MODE — Toggle ON to draw new slice markers anywhere on the waveform with a single click! (Or Double-Click / Shift+Click on the waveform anytime)"
                        >
                          ➕ SLICE
                        </button>

                        <button
                          type="button"
                          className={`av_exp_sttr_pill ${
                            track.sliceStretchFit ? "active_fit" : ""
                          }`}
                          onClick={() =>
                            updateTrack(track.id, {
                              sliceStretchFit: !track.sliceStretchFit,
                            })
                          }
                          title="⇄ STRETCH / FIT SLICES TO GRID — Automatically time-stretches or compresses each slice so uneven or manually aligned drum hits lock dead onto the beat grid!"
                        >
                          ⇄ FIT
                        </button>

                        {Array.isArray(track.selectedSlices) &&
                          track.selectedSlices.length > 0 && (
                            <>
                              {TRACK_SLICE_SELECT_MODES.map((ssm) => (
                                <button
                                  key={ssm.id}
                                  type="button"
                                  className={`av_exp_sttr_pill ${
                                    (track.sliceSelectMode || "fx") === ssm.id
                                      ? "active_on"
                                      : ""
                                  }`}
                                  onClick={() =>
                                    updateTrack(track.id, {
                                      sliceSelectMode: ssm.id,
                                    })
                                  }
                                  title={ssm.title}
                                >
                                  {ssm.label}
                                </button>
                              ))}

                              <button
                                type="button"
                                className="av_exp_sttr_pill"
                                onClick={() =>
                                  updateTrack(track.id, { selectedSlices: [] })
                                }
                                title={`Selected Slices (${track.selectedSlices.length}/${activeSliceCount}) — Click to clear slice selection and play ALL slices`}
                              >
                                ALL ({track.selectedSlices.length}/
                                {activeSliceCount})
                              </button>
                            </>
                          )}

                        {Array.isArray(track.customSlices) && (
                          <button
                            type="button"
                            className="av_exp_sttr_pill"
                            onClick={() =>
                              updateTrack(track.id, {
                                customSlices: null,
                                selectedSlices: [],
                              })
                            }
                            title="↺ RESTORE SLICES — Reset any deleted, moved, or added slice markers back to the clean grid/transient detection"
                          >
                            ↺ SLICES
                          </button>
                        )}

                        <span className="av_exp_sttr_sep">|</span>
                        <span className="av_exp_sttr_lbl">DAC:</span>
                        {TRACK_DAC_MODES.map((dm) => (
                          <button
                            key={dm.id}
                            type="button"
                            className={`av_exp_sttr_pill ${
                              (track.samplerDacMode || "hifi") === dm.id
                                ? dm.id === "hifi"
                                  ? "active_off"
                                  : "active_dac"
                                : ""
                            }`}
                            onClick={() =>
                              updateTrack(track.id, { samplerDacMode: dm.id })
                            }
                            title={dm.title}
                          >
                            {dm.label}
                          </button>
                        ))}

                        <span className="av_exp_sttr_sep">|</span>
                        <span className="av_exp_sttr_lbl">8-BAR BREAK:</span>
                        {TRACK_STUTTER_MODES.map((stm) => (
                          <button
                            key={stm.id}
                            type="button"
                            className={`av_exp_sttr_pill ${
                              (track.stutterMode || "off") === stm.id
                                ? stm.id === "off"
                                  ? "active_off"
                                  : "active_on"
                                : ""
                            }`}
                            onClick={() =>
                              updateTrack(track.id, { stutterMode: stm.id })
                            }
                            title={stm.title}
                          >
                            {stm.label}
                          </button>
                        ))}

                        <label
                          className="av_exp_var_ctrl"
                          title="Variation & Stutter Density (10%–100%, 35% D&B sweet spot) — Controls how often the 8-bar slicer switches between drum slices, micro-stutters, rolls & reverse chops (Double-click to reset to 35%)"
                          onDoubleClick={() =>
                            updateTrack(track.id, { stutterDensity: 0.35 })
                          }
                        >
                          <span className="av_exp_var_lbl">
                            VAR {Math.round((track.stutterDensity ?? 0.35) * 100)}%
                          </span>
                          <input
                            type="range"
                            className="av_exp_var_slider"
                            min={0.1}
                            max={1.0}
                            step={0.05}
                            value={track.stutterDensity ?? 0.35}
                            onChange={(e) =>
                              updateTrack(track.id, {
                                stutterDensity: parseFloat(e.target.value),
                              })
                            }
                          />
                        </label>

                        <button
                          type="button"
                          className={`av_exp_hold_chop_btn ${
                            stutterHoldingTrackId === track.id
                              ? "is_holding"
                              : ""
                          }`}
                          onPointerDown={(e) => {
                            e.stopPropagation();
                            e.currentTarget.setPointerCapture(e.pointerId);
                            setTrackStutterHold(track.id, true);
                          }}
                          onPointerUp={(e) => {
                            e.stopPropagation();
                            try {
                              e.currentTarget.releasePointerCapture(
                                e.pointerId
                              );
                            } catch {
                              // ignore
                            }
                            setTrackStutterHold(track.id, false);
                          }}
                          onPointerCancel={() =>
                            setTrackStutterHold(track.id, false)
                          }
                          title="⚡ HOLD TO CHOP — Press and hold to freeze-stutter the current break slice on demand; release to drop back into the synced loop phase!"
                        >
                          ⚡ HOLD CHOP
                        </button>
                      </div>

                      <button
                        type="button"
                        className={`av_wave_micro_btn ${
                          track.syncLocked ? "is_sync_on" : ""
                        }`}
                        onClick={() => {
                          const nextSync = !track.syncLocked;
                          updateTrack(track.id, { syncLocked: nextSync });
                          if (nextSync) {
                            alignTrackPlayheadToAnchor(track.id);
                          }
                        }}
                        title="🔗 Beat-Match & Lock Phase of this trimmed [Start → End] loop region to Track 1 / Master LEN"
                      >
                        🔗 SYNC
                      </button>

                      <button
                        type="button"
                        className="av_wave_micro_btn"
                        onClick={() => {
                          updateTrack(track.id, {
                            startOffset: 0,
                            endOffset: 1,
                          });
                          if (track.syncLocked) {
                            alignTrackPlayheadToAnchor(track.id, 0, 1);
                          } else {
                            tapeHeadPosRef.current[track.id] = 0;
                          }
                        }}
                        title="Reset Loop Start to 0% and Loop End to 100%"
                      >
                        ↺ RESET 0–100%
                      </button>

                      <button
                        type="button"
                        className="av_wave_micro_btn is_close_exp"
                        onClick={() =>
                          updateTrack(track.id, { waveExpanded: false })
                        }
                        title="Collapse Expanded Waveform Loop Editor"
                      >
                        ⤡ CLOSE
                      </button>
                    </div>
                  </div>

                  <div
                    className={`av_expanded_wave_stage ${
                      track.sliceDrawMode ? "is_draw_slice_mode" : ""
                    }`}
                    onPointerDown={(e) => {
                      if (e.altKey) {
                        startLoopMarkerDrag(e, track.id, "window");
                        return;
                      }
                      const rect = e.currentTarget.getBoundingClientRect();
                      const clickXFrac =
                        (e.clientX - rect.left) / Math.max(1, rect.width);
                      if (clickXFrac >= startFrac && clickXFrac <= endFrac) {
                        const relNorm =
                          (clickXFrac - startFrac) /
                          Math.max(0.05, endFrac - startFrac);
                        // In ➕ SLICE Draw Mode (or Shift+Click), clicking inserts a new slice marker at that spot!
                        if (track.sliceDrawMode || e.shiftKey) {
                          addTrackSliceMarker(track.id, relNorm);
                          return;
                        }
                        // Normal click & hold freeze-stutters that specific drum slice!
                        e.currentTarget.setPointerCapture(e.pointerId);
                        setTrackStutterHold(track.id, true, relNorm);
                      }
                    }}
                    onDoubleClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const clickXFrac =
                        (e.clientX - rect.left) / Math.max(1, rect.width);
                      if (clickXFrac >= startFrac && clickXFrac <= endFrac) {
                        const relNorm =
                          (clickXFrac - startFrac) /
                          Math.max(0.05, endFrac - startFrac);
                        addTrackSliceMarker(track.id, relNorm);
                      }
                    }}
                    onPointerUp={(e) => {
                      if (stutterHoldingTrackId === track.id) {
                        try {
                          e.currentTarget.releasePointerCapture(e.pointerId);
                        } catch {
                          // ignore
                        }
                        setTrackStutterHold(track.id, false);
                      }
                    }}
                    onPointerCancel={() => {
                      if (stutterHoldingTrackId === track.id) {
                        setTrackStutterHold(track.id, false);
                      }
                    }}
                    title={
                      track.sliceDrawMode
                        ? "➕ DRAW SLICE MODE ACTIVE — Click anywhere on the waveform to draw a new slice marker! (Click ➕ SLICE again to exit draw mode)"
                        : "Click top numbered Slice Pads (1..N) to select which slices get Break FX • Drag ▼ markers to align • Double-click/Right-click ▼ to delete • Click & hold waveform to freeze-chop live"
                    }
                  >
                    {/* Top Draggable Loop Region Bridge Bar */}
                    <div
                      className="av_exp_region_bridge"
                      style={{
                        left: `${startFrac * 100}%`,
                        width: `${Math.max(5, (endFrac - startFrac) * 100)}%`,
                      }}
                      onPointerDown={(e) =>
                        startLoopMarkerDrag(e, track.id, "window")
                      }
                      title="⇄ DRAG ACTIVE LOOP WINDOW — Slides both |▶ Start and ◀| End together while keeping the loop length fixed"
                    >
                      <span>
                        ⇄ SLIP LOOP ({activeWinSec.toFixed(2)}s) • CLICK PADS
                        BELOW TO TARGET SLICES FOR BREAK FX
                      </span>
                    </div>

                    {/* Interactive Numbered Slice Selection Pads (1..N) — Click to select which slices receive Break FX! */}
                    {activeSliceBounds.slice(0, -1).map((s0, sIdx) => {
                      const s1 = activeSliceBounds[sIdx + 1] ?? 1;
                      const padLeftPct =
                        (startFrac + s0 * (endFrac - startFrac)) * 100;
                      const padWidthPct = Math.max(
                        1.2,
                        (s1 - s0) * (endFrac - startFrac) * 100
                      );
                      const selList = Array.isArray(track.selectedSlices)
                        ? track.selectedSlices
                        : [];
                      const isTargeted = selList.includes(sIdx);
                      const isDimmed = selList.length > 0 && !isTargeted;
                      return (
                        <button
                          key={`slice-pad-${sIdx}`}
                          type="button"
                          className={`av_exp_slice_pad_btn ${
                            isTargeted
                              ? "is_targeted"
                              : isDimmed
                              ? "is_dimmed"
                              : ""
                          }`}
                          style={{
                            left: `${padLeftPct}%`,
                            width: `${padWidthPct}%`,
                          }}
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleTrackSelectedSlice(track.id, sIdx);
                          }}
                          title={`Slice Pad #${sIdx + 1} — Click to ${
                            isTargeted
                              ? "deselect this slice"
                              : "select/target ONLY this slice (and other selected slices) for Break FX while leaving unselected slices untouched!"
                          }`}
                        >
                          {sIdx + 1}
                        </button>
                      );
                    })}

                    {/* Interactive Editable Slice Marker Handles (Drag to Move/Stretch, Double-Click or Right-Click to Delete) */}
                    {activeSliceBounds.slice(1, -1).map((bNorm, idx) => {
                      const markerIndex = idx + 1;
                      const stageLeftPct =
                        (startFrac + bNorm * (endFrac - startFrac)) * 100;
                      return (
                        <div
                          key={`slice-mk-${markerIndex}`}
                          className="av_exp_slice_handle"
                          style={{ left: `${stageLeftPct}%` }}
                          onPointerDown={(e) => {
                            if (e.button === 2) return;
                            startSliceMarkerDrag(e, track.id, markerIndex);
                          }}
                          onDoubleClick={(e) => {
                            e.stopPropagation();
                            deleteTrackSliceMarker(track.id, markerIndex);
                          }}
                          onContextMenu={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            deleteTrackSliceMarker(track.id, markerIndex);
                          }}
                          title={`Slice #${markerIndex} (${(
                            (startFrac + bNorm * (endFrac - startFrac)) *
                            totalWaveSec
                          ).toFixed(
                            2
                          )}s) — Drag left/right to align slice (or stretch with ⇄ FIT) • Double-click or Right-click to DELETE this slice`}
                        >
                          <span className="av_exp_slice_diamond">▼</span>
                        </div>
                      );
                    })}

                    {/* Draggable |▶ START Line + Flag */}
                    <div
                      className="av_exp_marker_line is_start"
                      style={{ left: `${startFrac * 100}%` }}
                      onPointerDown={(e) =>
                        startLoopMarkerDrag(e, track.id, "start")
                      }
                      onDoubleClick={() => {
                        updateTrack(track.id, { startOffset: 0 });
                        if (track.syncLocked) {
                          alignTrackPlayheadToAnchor(track.id, 0, endFrac);
                        } else {
                          tapeHeadPosRef.current[track.id] = 0;
                        }
                      }}
                      title="Drag |▶ START Line left or right to set loop start point (Double-click to reset to 0%)"
                    >
                      <span className="av_exp_marker_flag is_start_flag">
                        |▶ {startSec.toFixed(2)}s
                      </span>
                    </div>

                    {/* Draggable ◀| END Line + Flag */}
                    <div
                      className="av_exp_marker_line is_end"
                      style={{ left: `${endFrac * 100}%` }}
                      onPointerDown={(e) =>
                        startLoopMarkerDrag(e, track.id, "end")
                      }
                      onDoubleClick={() => {
                        updateTrack(track.id, { endOffset: 1 });
                        if (track.syncLocked) {
                          alignTrackPlayheadToAnchor(track.id, startFrac, 1);
                        }
                      }}
                      title="Drag ◀| END Line left or right to set loop end point (Double-click to reset to 100%)"
                    >
                      <span className="av_exp_marker_flag is_end_flag">
                        {endSec.toFixed(2)}s ◀|
                      </span>
                    </div>

                    <TrackWaveformCanvas
                      track={track}
                      isPlaying={isPlaying}
                      isAuditioning={
                        activeKeyMidis.length > 0 &&
                        (track.recArmed ||
                          (!tracks.some((t) => t.recArmed) &&
                            selectedTrackId === track.id))
                      }
                      tapeLoopSec={getTrackEffectiveLoopSec(
                        track.id,
                        loopLengthSec,
                        asyncReels
                      )}
                      globalReverse={globalReverse}
                      tapeHeadPosRef={tapeHeadPosRef}
                      stutterDisplayPosRef={stutterDisplayPosRef}
                      activeSliceDisplayRef={activeSliceDisplayRef}
                      trackBuffersRef={trackBuffersRef}
                      audioCtxRef={audioCtxRef}
                      canvasWidth={960}
                      canvasHeight={136}
                      showTimeRuler={true}
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* =====================================================================
          ROW 3: POLYPHONIC SYNTH KEYBOARD + CHORD CHEAT MODE (LEFT) & MASTER (RIGHT)
         ===================================================================== */}
      <div className="av_bottom_deck">
        {/* LEFT: CHORD BAR + OCTAVE BUTTONS + 2-OCTAVE KEYBOARD */}
        <div className="av_keyboard_console">
          <div className="av_chord_bar">
            <div
              className="av_chord_btns_wrap"
              role="group"
              aria-label="Chord and Ambient Voicing Selector"
            >
              {/* Toggle between Standard Polyphonic Chords and 1–2 Note Ambient Mode (Hides Standard Chords for Real Estate) */}
              <button
                type="button"
                className={`av_ambient_mode_btn ${
                  ambientChordMode ? "active" : ""
                }`}
                onClick={() => setAmbientChordMode((v) => !v)}
                title={
                  ambientChordMode
                    ? "Ambient 1–2 Note Mode Active: Standard chords are hidden to save space. Click to return to Standard Chords."
                    : "Switch to 1–2 Note Ambient Mode (Shows two-note ambient dyads & progressions while hiding standard chords)"
                }
              >
                <span>🌌 {ambientChordMode ? "AMBIENT ON" : "AMBIENT MODE"}</span>
              </button>

              {!ambientChordMode ? (
                <>
                  {CHORD_TYPES.map((ch) => (
                    <button
                      key={ch.id}
                      type="button"
                      className={`av_chord_btn ${
                        !dimCheatMode && activeChordType === ch.id ? "active" : ""
                      }`}
                      onClick={() => {
                        setDimCheatMode(false);
                        setActiveChordType(ch.id);
                      }}
                    >
                      {ch.label}
                    </button>
                  ))}

                  <button
                    type="button"
                    className={`av_dim_cheat_btn ${dimCheatMode ? "active" : ""}`}
                    onClick={() => setDimCheatMode((v) => !v)}
                    title="Toggle Diminished / Ambient Tension Chord Cheat Mode"
                  >
                    <span className="av_cheat_checkbox">
                      {dimCheatMode ? "✓" : ""}
                    </span>
                    <span>Dim (cheat mode)</span>
                  </button>
                </>
              ) : (
                <div className="av_ambient_bar_group">
                  {AMBIENT_DYADS.map((dyad) => (
                    <button
                      key={dyad.id}
                      type="button"
                      className={`av_ambient_dyad_btn ${
                        activeAmbientDyad === dyad.id ? "active" : ""
                      }`}
                      onClick={() => setActiveAmbientDyad(dyad.id)}
                      title={dyad.desc}
                    >
                      {dyad.label}
                    </button>
                  ))}

                  <span className="av_ambient_prog_divider" aria-hidden="true" />

                  <select
                    className="av_ambient_prog_select"
                    value={activeAmbientProgId}
                    aria-label="2-Note Ambient Progression Selector"
                    onChange={(e) => {
                      setActiveAmbientProgId(e.target.value);
                      setActiveAmbientStepId(null);
                    }}
                    title="Select a 1–2 Note Ambient Progression"
                  >
                    {AMBIENT_PROGRESSIONS.map((prog) => (
                      <option key={prog.id} value={prog.id}>
                        {prog.name}
                      </option>
                    ))}
                  </select>

                  {(
                    AMBIENT_PROGRESSIONS.find(
                      (p) => p.id === activeAmbientProgId
                    ) || AMBIENT_PROGRESSIONS[0]
                  ).steps.map((step) => (
                    <button
                      key={step.id}
                      type="button"
                      className={`av_ambient_step_pad ${
                        activeAmbientStepId === step.id ? "active" : ""
                      }`}
                      onPointerDown={(e) => {
                        e.preventDefault();
                        setActiveAmbientDyad(step.dyadId);
                        setActiveAmbientStepId(step.id);
                        const stepRootMidi =
                          (baseOctave + 1) * 12 + step.rootOffset;
                        handleKeyDownNote(stepRootMidi, step.intervals);
                      }}
                      onPointerUp={handleKeyUpNote}
                      onPointerLeave={() => {
                        if (activeAmbientStepId === step.id && !droneHold) {
                          handleKeyUpNote();
                        }
                      }}
                      title={`Hold to play/record 2-note ambient step ${step.label} (also sets keyboard dyad to ${step.dyadId})`}
                    >
                      {step.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Target Track, Drone Hold & USB MIDI Status Strip */}
            <div className="av_kbd_target_strip">
              {[1, 2, 3, 4].map((tid) => (
                <button
                  key={tid}
                  type="button"
                  className={`av_target_pill ${
                    selectedTrackId === tid ? "active" : ""
                  }`}
                  onClick={() => selectAndArmTrack(tid)}
                  title={`Select & arm TRACK ${tid} for keyboard / USB MIDI overdubbing`}
                >
                  → TRK {tid}
                </button>
              ))}
              <button
                type="button"
                className={`av_target_pill ${droneHold ? "hold_active" : ""}`}
                onClick={() => {
                  if (droneHold) releaseKeyboardVoices();
                  setDroneHold((v) => !v);
                }}
                title="Latch / Hold triggered keyboard swell hands-free"
              >
                {droneHold ? "● HOLD ON" : "HOLD"}
              </button>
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
                        "Play keys, Sustain (CC64), Mod (CC1), Expression (CC11), or Pitch Bend"
                      }`
                    : midiSupported
                    ? "Click to rescan USB MIDI keyboard & test audio"
                    : "Web MIDI requires Chrome, Edge, Brave, or Opera"
                }
              >
                <span className="oled_midi_dot" />
                <span>
                  {audioSuspended ? "AUDIO" : sustainActive ? "SUS" : "MIDI"}
                </span>
              </button>
            </div>
          </div>

          <div className="av_keybed_assembly">
            {/* Left Octave Up / Octave Down */}
            <div className="av_octave_col_left">
              <button
                type="button"
                className="av_octave_btn"
                onClick={() => setBaseOctave((o) => Math.min(5, o + 1))}
              >
                <span className="av_octave_arrow">^</span>
                <span>OCTAVE</span>
                <span>UP</span>
              </button>
              <button
                type="button"
                className="av_octave_btn"
                onClick={() => setBaseOctave((o) => Math.max(1, o - 1))}
              >
                <span className="av_octave_arrow">v</span>
                <span>OCTAVE</span>
                <span>DOWN</span>
              </button>
            </div>

            {/* 2-Octave (24-Key) Interactive Piano Keybed */}
            <div
              className="av_piano_keys_stage"
              onPointerLeave={() => {
                if (!droneHold) releaseKeyboardVoices();
              }}
            >
              <div className="av_white_keys_row">
                {whiteKeys.map((wk) => {
                  const isActive = activeKeyMidis.includes(wk.midi);
                  return (
                    <button
                      key={wk.midi}
                      type="button"
                      className={`av_white_key ${
                        isActive ? "is_active_key" : ""
                      }`}
                      onPointerDown={(e) => {
                        e.preventDefault();
                        handleKeyDownNote(wk.midi);
                      }}
                      onPointerEnter={(e) => {
                        if (e.buttons === 1) handleKeyDownNote(wk.midi);
                      }}
                      onPointerUp={handleKeyUpNote}
                    >
                      <span className="av_key_note_lbl">{wk.name}</span>
                    </button>
                  );
                })}
              </div>

              {blackKeyPositions.map((bk) => {
                const isActive = activeKeyMidis.includes(bk.midi);
                return (
                  <button
                    key={bk.midi}
                    type="button"
                    className={`av_black_key ${
                      isActive ? "is_active_key" : ""
                    }`}
                    style={{ left: `${bk.leftPct}%` }}
                    onPointerDown={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleKeyDownNote(bk.midi);
                    }}
                    onPointerEnter={(e) => {
                      if (e.buttons === 1) handleKeyDownNote(bk.midi);
                    }}
                    onPointerUp={handleKeyUpNote}
                    aria-label={bk.name}
                  />
                );
              })}
            </div>

            {/* Right Octave Up Button (Matches Reference Diagram) */}
            <div className="av_octave_col_right">
              <button
                type="button"
                className="av_octave_btn"
                onClick={() => setBaseOctave((o) => Math.min(5, o + 1))}
              >
                <span className="av_octave_arrow">^</span>
                <span>OCTAVE</span>
                <span>UP</span>
                <span
                  style={{
                    fontSize: "0.5rem",
                    color: "#c084fc",
                    marginTop: "4px",
                  }}
                >
                  C{baseOctave}–B{baseOctave + 1}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT: COMPACT MASTER VOLUME, MASTER HP/LP & .WAV BOUNCE MIXDOWN */}
        <div className="av_master_console">
          <span className="av_master_header_tag">
            MASTER BUS &amp; MIXDOWN BOUNCE
          </span>

          <div className="av_master_pots_row">
            <VortexMiniKnob
              label="VOL"
              subLabel="MASTER"
              value={masterVol}
              min={0}
              max={1}
              step={0.01}
              defaultValue={0.85}
              toggleValue={0}
              displayValue={
                masterVol < 0.01 ? "MUTE" : `${Math.round(masterVol * 100)}%`
              }
              onChange={setMasterVol}
              accentColor="#f8fafc"
              size={42}
            />
            <VortexMiniKnob
              label="HP"
              subLabel="MASTER HP"
              value={masterHp}
              min={20}
              max={1200}
              step={10}
              defaultValue={20}
              toggleValue={120}
              displayValue={
                masterHp <= 20 ? "OFF" : `${Math.round(masterHp)}Hz`
              }
              onChange={setMasterHp}
              accentColor="#38bdf8"
              size={42}
            />
            <VortexMiniKnob
              label="LP"
              subLabel="MASTER LP"
              value={masterLp}
              min={400}
              max={18000}
              step={100}
              defaultValue={18000}
              toggleValue={4500}
              displayValue={
                masterLp >= 17900 ? "OFF" : `${(masterLp / 1000).toFixed(1)}k`
              }
              onChange={setMasterLp}
              accentColor="#00ffa3"
              size={42}
            />
            <VortexMiniKnob
              label="SWEEP"
              subLabel={masterSweepMode.toUpperCase()}
              value={masterSweep}
              min={0}
              max={1}
              step={0.01}
              defaultValue={0}
              toggleValue={0.42}
              displayValue={
                masterSweep < 0.01
                  ? "OFF"
                  : `${Math.round(masterSweep * 100)}%`
              }
              onChange={setMasterSweep}
              accentColor="#2dd4bf"
              size={42}
            />
            <VortexMiniKnob
              label="ERODE"
              subLabel={erodeMode.toUpperCase()}
              value={erodeDepth}
              min={0}
              max={1}
              step={0.01}
              defaultValue={0}
              toggleValue={0.38}
              displayValue={
                erodeDepth < 0.01
                  ? "INF"
                  : `${Math.round(erodeDepth * 100)}%`
              }
              onChange={(val) => {
                erodeDepthRef.current = val;
                setErodeDepth(val);
                const isOn = val > 0.01;
                sosDecayRef.current = isOn;
                setSosDecay(isOn);
              }}
              accentColor="#f59e0b"
              size={42}
            />
          </div>

          {/* Full-Width 2-Bank Mode Selector Strip (SWEEP: TDL/VTX/HRM | ERODE: SOS/ERO/DIS) — Zero Cramping */}
          <div className="av_master_mode_banks">
            <div
              className="av_master_mode_bank"
              role="group"
              aria-label="Master Auto-Sweep Mode"
            >
              <span className="av_master_bank_lbl">SWEEP:</span>
              <div className="av_master_bank_pills">
                {SWEEP_MODES.map((sw) => (
                  <button
                    key={sw.id}
                    type="button"
                    className={`av_fx_mode_pill ${
                      masterSweep > 0.01 && masterSweepMode === sw.id
                        ? "active_sweep"
                        : ""
                    }`}
                    onClick={() => {
                      if (masterSweep > 0.01 && masterSweepMode === sw.id) {
                        setMasterSweep(0);
                      } else {
                        setMasterSweepMode(sw.id);
                        if (masterSweep < 0.05) setMasterSweep(0.42);
                      }
                    }}
                    title={sw.title}
                    data-av-tooltip={`SWEEP [${sw.label}] — ${sw.title}`}
                  >
                    {sw.label}
                  </button>
                ))}
              </div>
            </div>

            <div
              className="av_master_mode_bank"
              role="group"
              aria-label="Tape Loop Erosion Mode"
            >
              <span className="av_master_bank_lbl">ERODE:</span>
              <div className="av_master_bank_pills">
                {ERODE_MODES.map((em) => (
                  <button
                    key={em.id}
                    type="button"
                    className={`av_fx_mode_pill ${
                      erodeDepth > 0.01 && erodeMode === em.id
                        ? "active_erode"
                        : ""
                    }`}
                    onClick={() => {
                      if (erodeDepth > 0.01 && erodeMode === em.id) {
                        erodeDepthRef.current = 0;
                        setErodeDepth(0);
                        sosDecayRef.current = false;
                        setSosDecay(false);
                      } else {
                        erodeModeRef.current = em.id;
                        setErodeMode(em.id);
                        if (erodeDepth < 0.05) {
                          erodeDepthRef.current = 0.38;
                          setErodeDepth(0.38);
                          sosDecayRef.current = true;
                          setSosDecay(true);
                        }
                      }
                    }}
                    title={em.title}
                    data-av-tooltip={`ERODE [${em.label}] — ${em.title}`}
                  >
                    {em.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Modular FX Insert Slot inside Master Bus (Starts Unpatched on Init; Patches Hilton Sound Dub Chamber into Signal Chain) */}
          <HiltonDubChamberLauncher
            hostVariant="sidebar"
            hostName="ASTRAL VORTEX FO-3"
            isPatched={isDubChamberPatched}
            onPatch={() => {
              setIsDubChamberPatched(true);
              setIsDubChamberExpanded(true);
            }}
            onUnpatch={() => {
              if (isDubThrowing) toggleDubThrow();
              if (isTubbyFilterActive) toggleTubbyFilter();
              if (biPhaseOn) toggleBiPhase();
              if (flangeOn) toggleDubFlange();
              if (ringModOn) toggleRingMod();
              if (isDubSirenActive) stopDubSiren();
              setActivePulseFx(null);
              setIsDubChamberPatched(false);
              setIsDubChamberExpanded(false);
            }}
            isExpanded={isDubChamberExpanded}
            onToggleExpand={() => setIsDubChamberExpanded((v) => !v)}
            isDubThrowing={isDubThrowing}
            isTubbyFilterActive={isTubbyFilterActive}
            biPhaseOn={biPhaseOn}
            flangeOn={flangeOn}
            ringModOn={ringModOn}
            isDubSirenActive={isDubSirenActive}
            activePulseFx={activePulseFx}
          />

          {/* 3-Band Master Sculpting Equalizer (LOW 95Hz | MID 650Hz | AIR 4.2kHz) */}
          <div
            className="av_master_eq_strip"
            role="group"
            aria-label="Master 3-Band Equalizer"
          >
            <div className="av_master_eq_top">
              <span className="av_master_eq_title">MASTER 3-BAND EQ</span>
              <button
                type="button"
                className={`av_master_eq_flat_btn ${
                  Math.abs(masterEqLow) < 0.1 &&
                  Math.abs(masterEqMid) < 0.1 &&
                  Math.abs(masterEqHigh) < 0.1
                    ? "is_flat"
                    : ""
                }`}
                onClick={() => {
                  setMasterEqLow(0);
                  setMasterEqMid(0);
                  setMasterEqHigh(0);
                }}
                title="Reset all 3 Master EQ bands (LOW, MID, AIR) to 0.0 dB Flat"
                data-av-tooltip="EQ FLAT — Resets LOW (95Hz), MID (650Hz), and AIR (4.2kHz) to 0.0 dB neutral"
              >
                FLAT 0dB
              </button>
            </div>

            <div className="av_master_eq_bands">
              <label
                className="av_master_eq_band"
                title={`Master LOW Shelf (95Hz): ${
                  masterEqLow > 0 ? "+" : ""
                }${masterEqLow.toFixed(
                  1
                )} dB — Tames rising sub/bass buildup or boosts warmth (Double-click to reset to 0dB)`}
                data-av-tooltip={`MASTER EQ LOW (95Hz): ${
                  masterEqLow > 0 ? "+" : ""
                }${masterEqLow.toFixed(
                  1
                )} dB — Controls sub & bass weight (Double-click to reset to 0dB)`}
              >
                <div className="av_master_eq_lbl_row">
                  <span className="av_master_eq_lbl">LOW</span>
                  <span className="av_master_eq_val">
                    {Math.abs(masterEqLow) < 0.1
                      ? "0dB"
                      : `${masterEqLow > 0 ? "+" : ""}${masterEqLow.toFixed(1)}dB`}
                  </span>
                </div>
                <input
                  type="range"
                  className="av_master_eq_slider eq_low"
                  min={-12}
                  max={6}
                  step={0.5}
                  value={masterEqLow}
                  onDoubleClick={() => setMasterEqLow(0)}
                  onChange={(e) => setMasterEqLow(parseFloat(e.target.value))}
                />
              </label>

              <label
                className="av_master_eq_band"
                title={`Master MID Bell (650Hz): ${
                  masterEqMid > 0 ? "+" : ""
                }${masterEqMid.toFixed(
                  1
                )} dB — Scoops boxy low-mids or adds warm body (Double-click to reset to 0dB)`}
                data-av-tooltip={`MASTER EQ MID (650Hz): ${
                  masterEqMid > 0 ? "+" : ""
                }${masterEqMid.toFixed(
                  1
                )} dB — Shapes midrange warmth & clarity (Double-click to reset to 0dB)`}
              >
                <div className="av_master_eq_lbl_row">
                  <span className="av_master_eq_lbl">MID</span>
                  <span className="av_master_eq_val">
                    {Math.abs(masterEqMid) < 0.1
                      ? "0dB"
                      : `${masterEqMid > 0 ? "+" : ""}${masterEqMid.toFixed(1)}dB`}
                  </span>
                </div>
                <input
                  type="range"
                  className="av_master_eq_slider eq_mid"
                  min={-12}
                  max={6}
                  step={0.5}
                  value={masterEqMid}
                  onDoubleClick={() => setMasterEqMid(0)}
                  onChange={(e) => setMasterEqMid(parseFloat(e.target.value))}
                />
              </label>

              <label
                className="av_master_eq_band"
                title={`Master AIR High-Shelf (4.2kHz): ${
                  masterEqHigh > 0 ? "+" : ""
                }${masterEqHigh.toFixed(
                  1
                )} dB — Softens sharp highs or adds silky air (Double-click to reset to 0dB)`}
                data-av-tooltip={`MASTER EQ AIR (4.2kHz): ${
                  masterEqHigh > 0 ? "+" : ""
                }${masterEqHigh.toFixed(
                  1
                )} dB — Softens high frequencies or adds shimmer (Double-click to reset to 0dB)`}
              >
                <div className="av_master_eq_lbl_row">
                  <span className="av_master_eq_lbl">AIR</span>
                  <span className="av_master_eq_val">
                    {Math.abs(masterEqHigh) < 0.1
                      ? "0dB"
                      : `${masterEqHigh > 0 ? "+" : ""}${masterEqHigh.toFixed(
                          1
                        )}dB`}
                  </span>
                </div>
                <input
                  type="range"
                  className="av_master_eq_slider eq_air"
                  min={-12}
                  max={6}
                  step={0.5}
                  value={masterEqHigh}
                  onDoubleClick={() => setMasterEqHigh(0)}
                  onChange={(e) => setMasterEqHigh(parseFloat(e.target.value))}
                />
              </label>
            </div>
          </div>

          <button
            type="button"
            className={`av_bounce_btn ${
              isRecordingMaster ? "is_bouncing" : ""
            }`}
            onClick={() =>
              isRecordingMaster ? stopAndBounceWav() : startMasterWavRecord()
            }
            title={
              isRecordingMaster
                ? "Click to finish bounce and download 16-bit .WAV master mix"
                : "Capture the 4-track master mix (including Delay, Reverb & Master Filters) to a downloadable 16-bit .WAV file"
            }
          >
            <span>⌜↗⌟</span>
            <span>
              {isRecordingMaster
                ? `FINISH BOUNCE (${recordSeconds}s)`
                : "BOUNCE .WAV"}
            </span>
          </button>
        </div>
      </div>

      {/* EXPANDED FULL-WIDTH HILTON SOUND DUB CHAMBER CONSOLE */}
      <HiltonDubChamberRack
        isOpen={isDubChamberPatched && isDubChamberExpanded}
        onClose={() => setIsDubChamberExpanded(false)}
        onUnpatch={() => {
          if (isDubThrowing) toggleDubThrow();
          if (isTubbyFilterActive) toggleTubbyFilter();
          if (biPhaseOn) toggleBiPhase();
          if (flangeOn) toggleDubFlange();
          if (ringModOn) toggleRingMod();
          if (isDubSirenActive) stopDubSiren();
          setActivePulseFx(null);
          setIsDubChamberPatched(false);
          setIsDubChamberExpanded(false);
        }}
        hostName="ASTRAL VORTEX FO-3"
        isPlaying={isPlaying}
        isDubThrowing={isDubThrowing}
        onToggleThrow={toggleDubThrow}
        isTubbyFilterActive={isTubbyFilterActive}
        onToggleTubby={toggleTubbyFilter}
        tubbyStepFreq={tubbyStepFreq}
        biPhaseOn={biPhaseOn}
        onToggleBiPhase={toggleBiPhase}
        flangeOn={flangeOn}
        onToggleFlange={toggleDubFlange}
        ringModOn={ringModOn}
        onToggleRingMod={toggleRingMod}
        isDubSirenActive={isDubSirenActive}
        onStartSiren={startDubSiren}
        onStopSiren={stopDubSiren}
        activePulseFx={activePulseFx}
        onTriggerSpring={triggerDubSpringSplash}
        onTriggerSyndrum={triggerDubSyndrum}
        dubHornStep={dubHornStep}
        onTriggerHorn={triggerDubHorn}
        dubThunderStep={dubThunderStep}
        onTriggerThunder={triggerDubThunder}
        onTriggerCustomSample={triggerCustomDubSample}
        echoTimeLabel="EL CAP DELAY MIX"
        echoValDisplay={
          delayMix < 0.01 ? "OFF" : `${Math.round(delayMix * 100)}%`
        }
        echoVal={delayMix}
        echoMin={0}
        echoMax={0.95}
        echoStep={0.01}
        onChangeEcho={setDelayMix}
        springLabel="REVERB / SPRING"
        springValDisplay={
          reverbMix < 0.01 ? "OFF" : `${Math.round(reverbMix * 100)}%`
        }
        springVal={reverbMix}
        springMin={0}
        springMax={1}
        springStep={0.01}
        onChangeSpring={setReverbMix}
        ageLabel="TAPE AGE OXIDE"
        ageValDisplay={
          tapeAge < 0.01 ? "OFF" : `${Math.round(tapeAge * 100)}%`
        }
        ageVal={tapeAge}
        ageMin={0}
        ageMax={1}
        ageStep={0.01}
        onChangeAge={setTapeAge}
        subLabel="SUB WEIGHT (95Hz)"
        subValDisplay={
          Math.abs(masterEqLow) < 0.1
            ? "0dB"
            : `${masterEqLow > 0 ? "+" : ""}${masterEqLow.toFixed(1)}dB`
        }
        subVal={masterEqLow}
        subMin={-12}
        subMax={6}
        subStep={0.5}
        onChangeSub={setMasterEqLow}
      />

      {/* Hardware Silkscreen Signature Bar */}
      <div className="chassis_signature_bar mt-3 d-flex flex-wrap justify-content-between align-items-center gap-2">
        <span>
          ASTRAL VORTEX FO-3 — 4-TRACK AMBIENT TAPE LOOPER, SWELL SYNTHESIZER
          &amp; SAMPLER • BUILT BY FIN O&apos;KEEFFE
        </span>
        <span>
          8s–60s ∞ ASYNC REELS • VCA SWELLS • HARMONIC OVERTONES • WAV / MIC
          SAMPLER &amp; USB MIDI
        </span>
      </div>
    </div>
  );
};
