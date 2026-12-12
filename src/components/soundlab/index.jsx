import React, { useState } from "react";
import "./style.css";
import pedalboardImg from "../../assets/images/pedalboard.jpg";
import livenEvokeImg from "../../assets/images/liven-evoke.jpg";
export {
  FluxCentauriSynth,
  SoundLab,
  FluxOscEmblem,
  FluxOscBrandTitle,
  SOUND_PRESETS,
} from "../fluxCentauri";
export {
  EventHorizonSynth,
  EventHorizonEmblem,
  EventHorizonBrandTitle,
  CHORD_PROGRESSION_PRESETS,
} from "../eventHorizon";
export {
  AstralVortexSynth,
  AstralVortexEmblem,
  AstralVortexBrandTitle,
  VORTEX_PRESETS,
} from "../astralVortex";

const SIGNAL_NODES = {
  guitar: {
    id: "guitar",
    step: "IN A",
    name: "Electric Guitar",
    type: "Instrument Input",
    zone: "input-guitar",
    role: "Primary instrument input—feeds directly into the Lehle volume pedal for expressive dynamics and ambient swells.",
  },
  lehle: {
    id: "lehle",
    step: "01",
    name: "Lehle Volume",
    type: "Volume Swells",
    zone: "input-guitar",
    role: "Precision magnetic-sensor volume pedal placed first in the guitar chain to remove pick attack and create violin/pad-like volume swells.",
  },
  bd2: {
    id: "bd2",
    step: "02",
    name: "Boss BD-2",
    type: "Blues Driver",
    zone: "input-guitar",
    role: "Adds warm, tube-like harmonic overdrive and touch-sensitive grit to the guitar signal before entering Channel 1 of the mixer.",
  },
  evoke: {
    id: "evoke",
    step: "IN B",
    name: "Liven Evoke Synth",
    type: "Acoustronic Synth",
    zone: "input-synth",
    role: "Hardware Acoustronic Flux Oscillator & Granular synthesizer running into Channel 2 of the MX400 mixer so synth and guitar share the downstream pedalboard & amp.",
  },
  mx400: {
    id: "mx400",
    step: "03",
    name: "Behringer MX400",
    type: "4-Ch Line Mixer",
    zone: "preamp",
    role: "Sums the Guitar chain (Ch 1) and the Sonicware Liven Evoke synthesizer (Ch 2) into a unified signal feeding the rest of the board.",
  },
  mxr: {
    id: "mxr",
    step: "04",
    name: "MXR 6-Band EQ",
    type: "Tone Sculpting",
    zone: "preamp",
    role: "Shapes midrange clarity and balances the combined guitar/synth frequencies after the mixer and before the pre-amp ambient stage.",
  },
  walrus: {
    id: "walrus",
    step: "05",
    name: "Walrus Ambient",
    type: "Pre-Amp Wash",
    zone: "preamp",
    role: "Deep, lush, and haze atmospheric algorithms placed in front of the looper and tube preamp to smear chords into evolving textures.",
  },
  ditto: {
    id: "ditto",
    step: "06",
    name: "Ditto Looper",
    type: "Phrase Looper",
    zone: "preamp",
    role: "Captures layered guitar and Liven Evoke synth loops (including EQ and Walrus Ambient textures) right before hitting the front of the tube amp.",
  },
  amp: {
    id: "amp",
    step: "AMP",
    name: "Harley Benton Tube Amp",
    type: "Tube Preamp & Celestion",
    zone: "fxloop",
    role: "All-tube amplifier with a Celestion speaker. Receives the Ditto Looper at the front input and routes time-based effects through its dedicated Effects Loop.",
  },
  elcap: {
    id: "elcap",
    step: "FX 01",
    name: "Strymon El Capistan",
    type: "dTape Echo (FX Loop)",
    zone: "fxloop",
    role: "Sits inside the Harley Benton tube amp's FX Loop after the preamp tubes—delivering warm multi-head tape delay with wow, flutter, and tape age modulation.",
  },
  dunlop: {
    id: "dunlop",
    step: "EXP",
    name: "Dunlop Volume (X)8",
    type: "Repeats Expression",
    zone: "fxloop",
    isExp: true,
    role: "Connected to the El Capistan's expression jack to dynamically sweep tape delay repeats with the foot—from subtle echoes up to runaway self-oscillation.",
  },
  empress: {
    id: "empress",
    step: "FX 02",
    name: "Empress Reverb",
    type: "Studio Reverb (FX Loop)",
    zone: "fxloop",
    role: "Final stage in the tube amp's FX Loop before returning to the power amp—adding cinematic ambient swell, ghost, lo-fi, and sparkle spaces.",
  },
};

/**
 * Custom Precision CAD / Roland-Style Hardware Vector Glyphs for Each Rig Element
 */
function HardwareGlyph({ id }) {
  switch (id) {
    case "guitar":
      return (
        <svg viewBox="0 0 64 56" className="blueprint_glyph">
          {/* Guitar body contour & neck */}
          <path
            d="M18 38 C10 38 8 28 15 24 C20 21 22 16 27 17 C31 18 33 22 30 26 C35 28 36 35 30 40 C26 43 22 38 18 38 Z"
            className="glyph_body"
          />
          <line x1="29" y1="22" x2="54" y2="8" className="glyph_neck" />
          <polygon points="54,8 59,5 60,9 55,11" className="glyph_accent" />
          {/* Pickups & Volume Pot */}
          <line x1="21" y1="27" x2="25" y2="32" className="glyph_detail" />
          <line x1="18" y1="30" x2="22" y2="35" className="glyph_detail" />
          <circle cx="25" cy="37" r="2.2" className="glyph_pot" />
        </svg>
      );

    case "lehle":
    case "dunlop": {
      const isExp = id === "dunlop";
      return (
        <svg viewBox="0 0 64 56" className="blueprint_glyph">
          {/* Rocker Expression / Volume Treadle Chassis */}
          <rect
            x="19"
            y="6"
            width="26"
            height="44"
            rx="5"
            className="glyph_body"
          />
          <rect
            x="23"
            y="10"
            width="18"
            height="36"
            rx="3"
            className={isExp ? "glyph_detail_pink" : "glyph_detail"}
          />
          {/* Treadle grip ribs / X pattern */}
          {isExp ? (
            <>
              <line x1="26" y1="15" x2="38" y2="27" className="glyph_accent_pink" />
              <line x1="38" y1="15" x2="26" y2="27" className="glyph_accent_pink" />
              <line x1="26" y1="29" x2="38" y2="41" className="glyph_accent_pink" />
              <line x1="38" y1="29" x2="26" y2="41" className="glyph_accent_pink" />
            </>
          ) : (
            <>
              <line x1="26" y1="15" x2="38" y2="15" className="glyph_accent" />
              <line x1="26" y1="20" x2="38" y2="20" className="glyph_accent" />
              <line x1="26" y1="25" x2="38" y2="25" className="glyph_accent" />
              <circle cx="32" cy="36" r="4" className="glyph_pot" />
            </>
          )}
        </svg>
      );
    }

    case "bd2":
      return (
        <svg viewBox="0 0 64 56" className="blueprint_glyph">
          {/* Boss Compact Pedal Enclosure */}
          <rect x="15" y="5" width="34" height="46" rx="4" className="glyph_body" />
          {/* 3 Mini Roland-Style Pots (Level, Tone, Gain) */}
          <circle cx="23" cy="14" r="4" className="glyph_pot" />
          <line x1="23" y1="14" x2="21" y2="11" className="glyph_needle" />
          <circle cx="32" cy="16" r="3.5" className="glyph_pot" />
          <line x1="32" y1="16" x2="32" y2="13" className="glyph_needle" />
          <circle cx="41" cy="14" r="4" className="glyph_pot" />
          <line x1="41" y1="14" x2="43" y2="11" className="glyph_needle" />
          {/* Boss rubber footswitch pad */}
          <rect x="19" y="26" width="26" height="21" rx="2" className="glyph_detail" />
          <circle cx="32" cy="22" r="1.4" className="glyph_led_pink" />
        </svg>
      );

    case "evoke":
      return (
        <svg viewBox="0 0 64 56" className="blueprint_glyph">
          {/* Sonicware Liven Evoke Wide Synth Chassis */}
          <rect x="4" y="9" width="56" height="38" rx="4" className="glyph_body" />
          {/* Top Acoustronic Flux Oscillator Pots */}
          {[14, 24, 34, 44, 52].map((cx, i) => (
            <g key={i}>
              <circle cx={cx} cy="18" r="3.5" className="glyph_pot_pink" />
              <line
                x1={cx}
                y1="18"
                x2={cx + (i % 2 === 0 ? 2 : -2)}
                y2="15"
                className="glyph_needle_pink"
              />
            </g>
          ))}
          {/* 16-Step Sequencer & Mini Keybed */}
          <line x1="9" y1="27" x2="55" y2="27" className="glyph_detail_pink" />
          {[10, 16, 22, 28, 34, 40, 46, 52].map((x) => (
            <rect
              key={x}
              x={x}
              y="32"
              width="3.8"
              height="10"
              rx="1"
              className="glyph_detail"
            />
          ))}
        </svg>
      );

    case "mx400":
      return (
        <svg viewBox="0 0 64 56" className="blueprint_glyph">
          {/* Behringer MicroMIX MX400 4-Channel Line Mixer */}
          <rect x="8" y="13" width="48" height="30" rx="4" className="glyph_body" />
          <line x1="8" y1="22" x2="56" y2="22" className="glyph_detail" />
          {/* 4 Rotary Level Pots */}
          {[17, 27, 37, 47].map((cx, i) => (
            <g key={i}>
              <circle cx={cx} cy="32" r="4" className="glyph_pot" />
              <line
                x1={cx}
                y1="32"
                x2={cx + (i === 1 ? -2 : 2)}
                y2="29"
                className={i === 1 ? "glyph_needle_pink" : "glyph_needle"}
              />
            </g>
          ))}
        </svg>
      );

    case "mxr":
      return (
        <svg viewBox="0 0 64 56" className="blueprint_glyph">
          {/* MXR 6-Band Graphic EQ */}
          <rect x="14" y="5" width="36" height="46" rx="4" className="glyph_body" />
          {/* 6 Vertical EQ Sliders */}
          {[20, 25, 30, 35, 40, 45].map((x, idx) => {
            const yCap = [18, 15, 13, 14, 17, 19][idx];
            return (
              <g key={x}>
                <line x1={x} y1="11" x2={x} y2="27" className="glyph_detail" />
                <rect
                  x={x - 1.8}
                  y={yCap}
                  width="3.6"
                  height="2.6"
                  className="glyph_accent"
                />
              </g>
            );
          })}
          <circle cx="32" cy="41" r="4" className="glyph_pot" />
        </svg>
      );

    case "walrus":
      return (
        <svg viewBox="0 0 64 56" className="blueprint_glyph">
          {/* Walrus Fundamental Ambient (3 Horizontal Sliders) */}
          <rect x="15" y="5" width="34" height="46" rx="4" className="glyph_body" />
          {[14, 21, 28].map((y, idx) => {
            const xCap = [34, 28, 37][idx];
            return (
              <g key={y}>
                <line x1="21" y1={y} x2="43" y2={y} className="glyph_detail" />
                <rect
                  x={xCap}
                  y={y - 2}
                  width="3"
                  height="4"
                  className="glyph_accent"
                />
              </g>
            );
          })}
          <circle cx="32" cy="41" r="4" className="glyph_pot" />
        </svg>
      );

    case "ditto":
      return (
        <svg viewBox="0 0 64 56" className="blueprint_glyph">
          {/* TC Electronic Ditto Mini Looper */}
          <rect x="20" y="8" width="24" height="40" rx="4" className="glyph_body" />
          <circle cx="32" cy="20" r="5.5" className="glyph_pot" />
          <line x1="32" y1="20" x2="35" y2="16" className="glyph_needle" />
          <circle cx="32" cy="30" r="1.4" className="glyph_led_pink" />
          <circle cx="32" cy="39" r="3.8" className="glyph_pot" />
        </svg>
      );

    case "amp":
      return (
        <svg viewBox="0 0 64 56" className="blueprint_glyph">
          {/* Harley Benton Tube Amp Cabinet & Celestion Speaker Cone */}
          <rect x="8" y="5" width="48" height="46" rx="4" className="glyph_body" />
          <line x1="8" y1="15" x2="56" y2="15" className="glyph_detail" />
          {/* Top Preamp Knobs */}
          {[15, 22, 29, 36, 43].map((x) => (
            <circle key={x} cx={x} cy="10" r="2.2" className="glyph_pot" />
          ))}
          <circle cx="50" cy="10" r="1.8" className="glyph_led_pink" />
          {/* Celestion 12" Speaker Wireframe Cone */}
          <circle cx="32" cy="33" r="13" className="glyph_detail" />
          <circle cx="32" cy="33" r="5" className="glyph_pot" />
          <line x1="19" y1="33" x2="45" y2="33" className="glyph_grid_line" />
          <line x1="32" y1="20" x2="32" y2="46" className="glyph_grid_line" />
        </svg>
      );

    case "elcap":
      return (
        <svg viewBox="0 0 64 56" className="blueprint_glyph">
          {/* Strymon El Capistan dTape Echo (5 Staggered Pots + 2 Footswitches) */}
          <rect x="9" y="6" width="46" height="44" rx="4" className="glyph_body" />
          {/* Top Row: Time, Mix, Tape Age */}
          {[19, 32, 45].map((cx, i) => (
            <g key={cx}>
              <circle cx={cx} cy="15" r="4.2" className="glyph_pot" />
              <line
                x1={cx}
                y1="15"
                x2={cx + (i === 1 ? 0 : 2.5)}
                y2="11.5"
                className="glyph_needle"
              />
            </g>
          ))}
          {/* Mid Row: Repeats (Pink Exp Linked!) & Wow/Flutter */}
          <circle cx="25" cy="26" r="4.2" className="glyph_pot_pink" />
          <line x1="25" y1="26" x2="28" y2="23" className="glyph_needle_pink" />
          <circle cx="39" cy="26" r="4.2" className="glyph_pot" />
          <line x1="39" y1="26" x2="41" y2="23" className="glyph_needle" />
          {/* Tap & Bypass Footswitches */}
          <circle cx="21" cy="41" r="3.5" className="glyph_detail" />
          <circle cx="43" cy="41" r="3.5" className="glyph_detail" />
        </svg>
      );

    case "empress":
    default:
      return (
        <svg viewBox="0 0 64 56" className="blueprint_glyph">
          {/* Empress Reverb Wide Enclosure (6 Pots + 3 Footswitches) */}
          <rect x="6" y="7" width="52" height="42" rx="4" className="glyph_body" />
          {[16, 26, 36, 46].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy="16" r="3.5" className="glyph_pot" />
              <line x1={cx} y1="16" x2={cx + 2} y2="13" className="glyph_needle" />
            </g>
          ))}
          {[21, 41].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy="26" r="3.5" className="glyph_pot" />
              <line x1={cx} y1="26" x2={cx - 2} y2="23" className="glyph_needle" />
            </g>
          ))}
          {/* 3 Footswitches: Select, Scroll, Bypass */}
          <circle cx="16" cy="40" r="3.2" className="glyph_detail" />
          <circle cx="32" cy="40" r="3.2" className="glyph_detail" />
          <circle cx="48" cy="40" r="3.2" className="glyph_detail" />
        </svg>
      );
  }
}

export const PedalboardSignalFlow = () => {
  const [activePedal, setActivePedal] = useState(SIGNAL_NODES.elcap);
  const [activePathFilter, setActivePathFilter] = useState("all");

  return (
    <div className="soundlab_panel mb-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
        <div className="hover_preview_anchor">
          <span className="chain_eyebrow">
            HYBRID GUITAR, SYNTH &amp; TUBE AMP FX LOOP ARCHITECTURE
          </span>
          <h3 className="soundlab_title mb-0 d-inline-flex align-items-center gap-2 title_with_hover_card">
            <span>Custom Pedalboard Signal Flow</span>
            <span className="hover_photo_pill">📷 Hover for Photo</span>
          </h3>

          {/* Floating Hover Photo Popup for Custom Pedalboard */}
          <div className="hover_photo_popover popover_pedalboard">
            <img
              src={pedalboardImg}
              alt="Custom Guitar & Synth Pedalboard"
              className="hover_popover_img"
            />
            <div className="hover_popover_body">
              <span className="hover_popover_tag">
                DUAL-INPUT MIXER &amp; TUBE AMP FX LOOP RIG
              </span>
              <strong className="hover_popover_title">
                Custom Guitar &amp; Synth Pedalboard
              </strong>
              <p className="hover_popover_desc mb-0">
                Sums Guitar (Lehle Volume → Boss BD-2) and the Liven Evoke synth via
                a Behringer MX400 mixer into an MXR 6-Band EQ, Walrus Ambient, and
                Ditto Looper at the front of the tube amp—with Strymon El Capistan
                (Dunlop Exp repeats) and Empress Reverb in the amp&apos;s FX loop.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3">
        {/* Path Filter Pills */}
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3 pb-2 schematic_toolbar">
          <span className="knob_bank_hint">
            Click any pedal, synth, or amp stage below to inspect its routing
          </span>
          <div className="d-flex flex-wrap gap-2">
            {[
              { id: "all", label: "Full Rig" },
              { id: "guitar", label: "Guitar Path" },
              { id: "synth", label: "Liven Evoke Path" },
              { id: "fxloop", label: "Amp FX Loop & Exp" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`schematic_filter_btn ${
                  activePathFilter === tab.id ? "active" : ""
                }`}
                onClick={() => setActivePathFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className={`schematic_board blueprint_canvas filter_${activePathFilter}`}>
          <div className="blueprint_meta_bar d-flex justify-content-between align-items-center mb-3">
            <span>CAD SCHEMATIC // FO-RIG-REV.5 — SINGLE-VIEW SIGNAL FLOW</span>
            <span>GREEN: AUDIO PATH • PINK: SYNTH &amp; FX LOOP</span>
          </div>

          {/* ROW 1: Dual Inputs -> Mixer -> Front-of-Amp Chain -> Tube Amp */}
          <div className="bp_flow_main">
            {/* Dual Input Fork (Guitar Chain + Synth) */}
            <div className="bp_input_fork">
              <div className="bp_fork_row">
                {["guitar", "lehle", "bd2"].map((id, i, arr) => {
                  const node = SIGNAL_NODES[id];
                  return (
                    <React.Fragment key={id}>
                      <button
                        type="button"
                        className={`bp_node node_zone_${node.zone} ${
                          activePedal.id === id ? "active" : ""
                        }`}
                        onClick={() => setActivePedal(node)}
                      >
                        <HardwareGlyph id={id} />
                        <span className="bp_node_title">{node.name}</span>
                        <span className="bp_node_sub">{node.type}</span>
                      </button>
                      {i < arr.length - 1 && (
                        <span className="bp_wire" aria-hidden="true" />
                      )}
                    </React.Fragment>
                  );
                })}
              </div>

              <div className="bp_fork_row bp_fork_synth">
                <span className="bp_synth_tag">CH 2 SYNTH IN</span>
                <div className="hover_preview_anchor">
                  <button
                    type="button"
                    className={`bp_node node_synth node_zone_input-synth ${
                      activePedal.id === "evoke" ? "active" : ""
                    }`}
                    onClick={() => setActivePedal(SIGNAL_NODES.evoke)}
                  >
                    <HardwareGlyph id="evoke" />
                    <span className="bp_node_title">
                      {SIGNAL_NODES.evoke.name}
                    </span>
                    <span className="bp_node_sub">
                      {SIGNAL_NODES.evoke.type} • 📷
                    </span>
                  </button>

                  {/* Floating Hover Photo Popup for Sonicware Liven Evoke */}
                  <div className="hover_photo_popover popover_evoke">
                    <img
                      src={livenEvokeImg}
                      alt="Sonicware Liven Evoke Synthesizer"
                      className="hover_popover_img"
                    />
                    <div className="hover_popover_body">
                      <span className="hover_popover_tag tag_pink">
                        CH 2 // ACOUSTRONIC &amp; GRANULAR SYNTH
                      </span>
                      <strong className="hover_popover_title">
                        Sonicware Liven Evoke
                      </strong>
                      <p className="hover_popover_desc mb-0">
                        Hardware Acoustronic Flux Oscillator &amp; real-time Grain FX
                        routed into Channel 2 of the MX400 mixer so synth pads share
                        the pedalboard and tube amp FX loop.
                      </p>
                    </div>
                  </div>
                </div>
                <span className="bp_wire bp_wire_pink bp_wire_stretch" aria-hidden="true" />
              </div>
            </div>

            {/* Y-Merge Bracket into Mixer */}
            <div className="bp_y_merge" aria-hidden="true">
              <span className="y_top" />
              <span className="y_bot" />
              <span className="y_out" />
            </div>

            {/* Main Spine: MX400 -> MXR EQ -> Walrus Ambient -> Ditto Looper -> Tube Amp */}
            <div className="bp_spine_row">
              {["mx400", "mxr", "walrus", "ditto", "amp"].map((id, i, arr) => {
                const node = SIGNAL_NODES[id];
                return (
                  <React.Fragment key={id}>
                    <button
                      type="button"
                      className={`bp_node ${
                        id === "amp" ? "bp_node_amp" : ""
                      } node_zone_${node.zone} ${
                        activePedal.id === id ? "active" : ""
                      }`}
                      onClick={() => setActivePedal(node)}
                    >
                      <HardwareGlyph id={id} />
                      <span className="bp_node_title">{node.name}</span>
                      <span className="bp_node_sub">{node.type}</span>
                    </button>
                    {i < arr.length - 1 && (
                      <span className="bp_wire" aria-hidden="true" />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* ROW 2: Tube Amp Effects Loop Branch Directly Connected to Harley Benton Amp */}
          <div className="bp_fxloop_branch">
            <div className="bp_amp_fx_assembly">
              {/* SVG Send & Return Arrows Directly Connecting the Harley Benton Amp Above to the FX Loop Below */}
              <svg
                className="bp_amp_loop_svg"
                viewBox="0 0 380 46"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <marker
                    id="arrowSend"
                    markerWidth="6"
                    markerHeight="6"
                    refX="5"
                    refY="3"
                    orient="auto"
                  >
                    <path d="M0,0 L6,3 L0,6 Z" fill="#00ffa3" />
                  </marker>
                  <marker
                    id="arrowReturn"
                    markerWidth="6"
                    markerHeight="6"
                    refX="5"
                    refY="3"
                    orient="auto"
                  >
                    <path d="M0,0 L6,3 L0,6 Z" fill="#ff2a85" />
                  </marker>
                </defs>

                {/* FX SEND: Comes out of Harley Benton Amp (top right) -> routes down into El Capistan */}
                <path
                  d="M 305 2 L 305 18 L 210 18 L 210 42"
                  className="svg_loop_send_path"
                  markerEnd="url(#arrowSend)"
                />
                <text x="216" y="14" className="svg_loop_label_send">
                  AMP FX SEND ↴
                </text>

                {/* FX RETURN: Comes out of Empress Reverb (bottom right) -> routes straight up into Harley Benton Amp */}
                <path
                  d="M 342 44 L 342 6"
                  className="svg_loop_return_path"
                  markerEnd="url(#arrowReturn)"
                />
                <text x="348" y="28" className="svg_loop_label_return">
                  ↑ FX RETURN
                </text>
              </svg>

              <div className="bp_fxloop_box">
                <span className="fxloop_box_badge">
                  HARLEY BENTON TUBE AMP — INTERNAL EFFECTS LOOP
                </span>

                <div className="bp_fxloop_nodes">
                  {/* Dunlop Exp -> El Capistan */}
                  <button
                    type="button"
                    className={`bp_node node_exp node_zone_fxloop ${
                      activePedal.id === "dunlop" ? "active" : ""
                    }`}
                    onClick={() => setActivePedal(SIGNAL_NODES.dunlop)}
                  >
                    <HardwareGlyph id="dunlop" />
                    <span className="bp_node_title">
                      {SIGNAL_NODES.dunlop.name}
                    </span>
                    <span className="bp_node_sub">Repeats Exp</span>
                  </button>

                  <span
                    className="bp_exp_wire"
                    title="Controls El Capistan Repeats"
                  >
                    <span>EXP ▸</span>
                  </span>

                  <button
                    type="button"
                    className={`bp_node node_zone_fxloop ${
                      activePedal.id === "elcap" ? "active" : ""
                    }`}
                    onClick={() => setActivePedal(SIGNAL_NODES.elcap)}
                  >
                    <HardwareGlyph id="elcap" />
                    <span className="bp_node_title">
                      {SIGNAL_NODES.elcap.name}
                    </span>
                    <span className="bp_node_sub">dTape Echo</span>
                  </button>

                  <span className="bp_wire bp_wire_pink" aria-hidden="true" />

                  <button
                    type="button"
                    className={`bp_node node_zone_fxloop ${
                      activePedal.id === "empress" ? "active" : ""
                    }`}
                    onClick={() => setActivePedal(SIGNAL_NODES.empress)}
                  >
                    <HardwareGlyph id="empress" />
                    <span className="bp_node_title">
                      {SIGNAL_NODES.empress.name}
                    </span>
                    <span className="bp_node_sub">Studio Reverb</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="chain_inspector mt-3">
          <div className="d-flex justify-content-between align-items-center mb-1">
            <strong className="inspector_title">{activePedal.name}</strong>
            <span className="inspector_badge">{activePedal.type}</span>
          </div>
          <p className="inspector_desc mb-0">{activePedal.role}</p>
        </div>
      </div>
    </div>
  );
};
