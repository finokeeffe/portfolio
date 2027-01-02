import React from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col } from "react-bootstrap";
import { useSearchParams, Link, useLocation } from "react-router-dom";
import { meta } from "../../content_option";
import {
  FluxCentauriSynth,
  FluxOscEmblem,
  FluxOscBrandTitle,
  SOUND_PRESETS,
} from "../../components/fluxCentauri";
import {
  EventHorizonSynth,
  EventHorizonEmblem,
  EventHorizonBrandTitle,
  CHORD_PROGRESSION_PRESETS,
} from "../../components/eventHorizon";
import {
  AstralVortexSynth,
  AstralVortexEmblem,
  AstralVortexBrandTitle,
  VORTEX_PRESETS,
} from "../../components/astralVortex";
import {
  PredatorDubStandaloneConsole,
  PredatorDubEmblem,
  PredatorDubBrandTitle,
  PREDATOR_DUB_STEMS,
} from "../../components/hiltonDubChamber";
import { PedalboardSignalFlow } from "../../components/soundlab";
import { ToolkitMatrix } from "../../components/toolkit";
import pedalboardImg from "../../assets/images/pedalboard.jpg";
import livenEvokeImg from "../../assets/images/liven-evoke.jpg";
import "../home/style.css";

const SOUNDLAB_TABS = [
  {
    path: "/sound-lab",
    code: "HUB",
    label: "Sound Lab",
    exact: true,
  },
  {
    path: "/sound-lab/flux-centauri",
    code: "01",
    label: "FLUX CENTAURI FO-1",
  },
  {
    path: "/sound-lab/event-horizon",
    code: "02",
    label: "EVENT HORIZON FO-2",
  },
  {
    path: "/sound-lab/astral-vortex",
    code: "03",
    label: "ASTRAL VORTEX FO-3",
  },
  {
    path: "/sound-lab/predator-dub",
    code: "04",
    label: "PREDATOR DUB FO-4",
  },
  {
    path: "/sound-lab/signal-flow",
    code: "05",
    label: "Pedalboard Signal Flow",
  },
  {
    path: "/sound-lab/toolkit",
    code: "06",
    label: "Studio Rack & Toolkit",
  },
];

function SoundLabSubNav({ backOnly = false }) {
  const location = useLocation();

  if (backOnly) {
    return (
      <nav className="soundlab_subnav mb-4" aria-label="Sound Lab Breadcrumb">
        <div className="d-flex align-items-center">
          <Link to="/sound-lab" className="soundlab_subnav_key">
            <span className="subnav_key_code">←</span>
            <span className="subnav_key_label">Back to Sound Lab</span>
            <span className="subnav_key_led" />
          </Link>
        </div>
      </nav>
    );
  }

  return (
    <nav className="soundlab_subnav mb-4" aria-label="Sound Lab Sections">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
        <div className="d-flex flex-wrap gap-2">
          {SOUNDLAB_TABS.map((tab) => {
            const isActive = tab.exact
              ? location.pathname === tab.path
              : location.pathname.startsWith(tab.path);
            return (
              <Link
                key={tab.path}
                to={tab.path}
                className={`soundlab_subnav_key ${isActive ? "active" : ""}`}
              >
                <span className="subnav_key_code">{tab.code}</span>
                <span className="subnav_key_label">{tab.label}</span>
                <span className="subnav_key_led" />
              </Link>
            );
          })}
        </div>

        <Link to="/portfolio" className="showcase_repo_btn d-inline-block">
          ← Back to Portfolio
        </Link>
      </div>
    </nav>
  );
}

/**
 * SOUND LAB HUB PAGE: /sound-lab
 * Overview page introducing Fin's Sound Lab instruments, hardware routing, and toolkit.
 */
export const SoundLabPage = () => {
  return (
    <HelmetProvider>
      <Container className="About-header">
        <Helmet>
          <meta charSet="utf-8" />
          <title> Sound Lab | {meta.title} </title>
          <meta name="description" content={meta.description} />
        </Helmet>

        <Row className="mb-3 mt-3 pt-md-3 align-items-end">
          <Col lg="9">
            <span className="soundlab_eyebrow">
              AUDIO ENGINEERING, WEB DSP PRODUCTS &amp; HARDWARE SYNTHESIS
            </span>
            <h1 className="display-4 mb-2">Sound Lab</h1>
            <p className="portfolio_lead mb-0">
              My dedicated audio and signal design workspace—bringing together{" "}
              <strong>FLUX CENTAURI FO-1</strong> (a browser-based Sonic Sound Sculptor
              and WAV recorder), <strong>EVENT HORIZON FO-2</strong> (a
              multi-voice polyphonic pad synthesizer and 32-bar Piano Roll chord
              sequencer), <strong>ASTRAL VORTEX FO-3</strong> (a 4-track ambient
              tape looper, swell synthesizer, and WAV/microphone sampler), the{" "}
              <strong>CAD signal flow schematic</strong> for my custom guitar
              &amp; synth pedalboard, and my{" "}
              <strong>Studio Rack &amp; Technical Toolkit</strong>.
            </p>
          </Col>
        </Row>

        <hr className="t_border my-3 ml-0 text-left" />
        <SoundLabSubNav />

        <Row className="g-4 mb-5">
          {/* MODULE 01: FLUX CENTAURI FO-1 (Full-Width Hero Product Card) */}
          <Col lg="12">
            <div className="soundlab_hub_card hub_card_flux">
              <Row className="align-items-center g-4">
                <Col lg="8">
                  <span className="hub_module_code d-block mb-2">
                    01 // CUSTOM WEB AUDIO DSP PRODUCT
                  </span>
                  <div className="d-flex align-items-center gap-3 mb-2">
                    <FluxOscEmblem size={58} />
                    <div>
                      <h2 className="soundlab_title jx_model_title mb-0">
                        <FluxOscBrandTitle />
                      </h2>
                      <span className="flux_sub_title">
                        Sonic Sound Sculptor • Built by Fin O&apos;Keeffe
                      </span>
                    </div>
                  </div>
                  <p className="hub_card_desc mt-3 mb-3">
                    An interactive browser synthesizer and audio processor inspired
                    by the <strong>Acoustronic Flux Oscillator</strong> on my
                    Sonicware Liven Evoke and my guitar pedalboard. Drag and drop
                    any audio file from your computer—or audition my built-in game
                    audio banks—sculpt it across{" "}
                    <strong>8 color-coded rotary pots</strong> (Pitch/Rate,
                    White/Pink/Brown Noise Gen, Resonant VCF Filter, Boss BD-2
                    Overdrive, dTape Flutter, Strymon Tape Delay &amp; Empress
                    Ambient Reverb), and record live to a{" "}
                    <strong>16-bit PCM .WAV</strong> file.
                  </p>

                  <div className="d-flex flex-wrap align-items-center gap-2">
                    <Link
                      to="/sound-lab/flux-centauri"
                      className="hub_launch_btn btn_mint"
                    >
                      Launch FLUX CENTAURI FO-1 →
                    </Link>
                    {SOUND_PRESETS.map((preset, i) => (
                      <Link
                        key={preset.id}
                        to={`/sound-lab/flux-centauri?preset=${preset.id}`}
                        className="hub_preset_chip"
                      >
                        <span className="chip_mem">M{i + 1}</span>
                        <span>{preset.gameTitle}</span>
                      </Link>
                    ))}
                  </div>
                </Col>

                <Col lg="4">
                  <div className="hub_spec_box">
                    <span className="spec_box_title">
                      HARDWARE &amp; DSP SPECIFICATIONS
                    </span>
                    <ul className="spec_list mb-0">
                      <li>
                        <span>SOURCE &amp; NOISE</span>
                        <strong>Pitch + White / Pink / Brown</strong>
                      </li>
                      <li>
                        <span>FILTER STAGE</span>
                        <strong>Resonant 12dB Low-Pass VCF</strong>
                      </li>
                      <li>
                        <span>DRIVE &amp; MOD</span>
                        <strong>BD-2 Waveshaper + Tape LFO</strong>
                      </li>
                      <li>
                        <span>SPACE &amp; EXPORT</span>
                        <strong>dTape Delay + 16-Bit .WAV Rec</strong>
                      </li>
                    </ul>
                  </div>
                </Col>
              </Row>
            </div>
          </Col>

          {/* MODULE 02: EVENT HORIZON FO-2 (Full-Width Hero Product Card) */}
          <Col lg="12">
            <div className="soundlab_hub_card hub_card_horizon">
              <Row className="align-items-center g-4">
                <Col lg="8">
                  <span className="hub_module_code d-block mb-2">
                    02 // POLYPHONIC PAD SYNTHESIZER &amp; 32-BAR CHORD SEQUENCER
                  </span>
                  <div className="d-flex align-items-center gap-3 mb-2">
                    <EventHorizonEmblem size={58} />
                    <div>
                      <h2 className="soundlab_title jx_model_title mb-0">
                        <EventHorizonBrandTitle />
                      </h2>
                      <span className="flux_sub_title">
                        Polyphonic Synthesizer &amp; Sequencer • Built by Fin
                        O&apos;Keeffe
                      </span>
                    </div>
                  </div>
                  <p className="hub_card_desc mt-3 mb-3">
                    A browser-based <strong>multi-voice polyphonic synthesizer</strong>{" "}
                    and <strong>32-bar Piano Roll Chord Sequencer</strong>{" "}
                    featuring Super-Saw &amp; Sub oscillators, a 24dB low-pass
                    VCF, ADSR envelope faders, stereo chorus,{" "}
                    <strong>4 × 8-bar sections</strong> (Bars 1–8 to 25–32),
                    three built-in progressions (<strong>Lush 1–3</strong>), and
                    live <strong>16-bit PCM .WAV</strong> recording.
                  </p>

                  <div className="d-flex flex-wrap align-items-center gap-2">
                    <Link
                      to="/sound-lab/event-horizon"
                      className="hub_launch_btn btn_orange"
                    >
                      Launch EVENT HORIZON FO-2 →
                    </Link>
                    {CHORD_PROGRESSION_PRESETS.map((preset, i) => (
                      <Link
                        key={preset.id}
                        to={`/sound-lab/event-horizon?preset=${preset.id}`}
                        className="hub_preset_chip chip_orange"
                      >
                        <span className="chip_mem">P{i + 1}</span>
                        <span>{preset.name}</span>
                      </Link>
                    ))}
                  </div>
                </Col>

                <Col lg="4">
                  <div className="hub_spec_box">
                    <span className="spec_box_title">
                      POLY-SYNTH &amp; SEQUENCER SPECS
                    </span>
                    <ul className="spec_list spec_list_orange mb-0">
                      <li>
                        <span>POLY ENGINE</span>
                        <strong>Super-Saw + Sub + 24dB VCF</strong>
                      </li>
                      <li>
                        <span>ENVELOPE &amp; FX</span>
                        <strong>ADSR Faders + Stereo Chorus</strong>
                      </li>
                      <li>
                        <span>PIANO ROLL</span>
                        <strong>4 × 8-Bar Sections (32 Bars)</strong>
                      </li>
                      <li>
                        <span>PRESETS &amp; WAV</span>
                        <strong>Lush 1–3 + 16-Bit .WAV Rec</strong>
                      </li>
                    </ul>
                  </div>
                </Col>
              </Row>
            </div>
          </Col>

          {/* MODULE 03: ASTRAL VORTEX FO-3 (Full-Width Hero Product Card) */}
          <Col lg="12">
            <div className="soundlab_hub_card hub_card_vortex">
              <Row className="align-items-center g-4">
                <Col lg="8">
                  <span className="hub_module_code d-block mb-2">
                    03 // 4-TRACK AMBIENT TAPE LOOPER, SWELL SYNTH &amp; WAV/MIC SAMPLER
                  </span>
                  <div className="d-flex align-items-center gap-3 mb-2">
                    <AstralVortexEmblem size={58} />
                    <div>
                      <h2 className="soundlab_title jx_model_title mb-0">
                        <AstralVortexBrandTitle />
                      </h2>
                      <span className="flux_sub_title">
                        4-Track Ambient Tape Looper &amp; Swell Synthesizer • Built
                        by Fin O&apos;Keeffe
                      </span>
                    </div>
                  </div>
                  <p className="hub_card_desc mt-3 mb-3">
                    4-track ambient tape looper, harmonic swell synthesizer, and{" "}
                    <strong>.WAV / Mic sampler</strong> featuring{" "}
                    <strong>8s–60s asynchronous polyrhythmic reels</strong>,{" "}
                    <strong>smooth VCA volume swells &amp; live ADSR</strong>,
                    evolving harmonic overtones,{" "}
                    <strong>multi-head tape delay &amp; 4-mode reverb</strong>,{" "}
                    <strong>USB MIDI</strong>, and{" "}
                    <strong>16-bit .WAV master bounce</strong>.
                  </p>

                  <div className="d-flex flex-wrap align-items-center gap-2">
                    <Link
                      to="/sound-lab/astral-vortex"
                      className="hub_launch_btn btn_purple"
                    >
                      Launch ASTRAL VORTEX FO-3 →
                    </Link>
                    {VORTEX_PRESETS.map((preset) => (
                      <Link
                        key={preset.id}
                        to={`/sound-lab/astral-vortex?preset=${preset.id}`}
                        className="hub_preset_chip chip_purple"
                      >
                        <span className="chip_mem">{preset.code}</span>
                        <span>{preset.name}</span>
                      </Link>
                    ))}
                  </div>
                </Col>

                <Col lg="4">
                  <div className="hub_spec_box">
                    <span className="spec_box_title">
                      TAPE LOOPER &amp; SWELL SPECS
                    </span>
                    <ul className="spec_list spec_list_purple mb-0">
                      <li>
                        <span>TAPE REELS</span>
                        <strong>8s–60s + ∞ Async Polyrhythm</strong>
                      </li>
                      <li>
                        <span>SWELL &amp; HARMONICS</span>
                        <strong>VCA Swells • ADSR • Overtone Scan</strong>
                      </li>
                      <li>
                        <span>TRACK SOURCES</span>
                        <strong>Synth • Guitar/Bowls • .WAV • Mic</strong>
                      </li>
                      <li>
                        <span>STUDIO FX &amp; I/O</span>
                        <strong>Tape Delay • Reverb • MIDI • .WAV</strong>
                      </li>
                    </ul>
                  </div>
                </Col>
              </Row>
            </div>
          </Col>

          {/* MODULE 04: PREDATOR DUB FO-4 (Full-Width Hero Product Card) */}
          <Col lg="12">
            <div className="soundlab_hub_card hub_card_flux">
              <Row className="align-items-center g-4">
                <Col lg="8">
                  <span className="hub_module_code d-block mb-2">
                    04 // HILTON SOUND DUB EFFECTS CHAMBER &amp; MINI TAPE LOOPER
                  </span>
                  <div className="d-flex align-items-center gap-3 mb-2">
                    <PredatorDubEmblem size={58} />
                    <div>
                      <h2 className="soundlab_title jx_model_title mb-0">
                        <PredatorDubBrandTitle />
                      </h2>
                      <span className="flux_sub_title">
                        Hilton Sound Dub Effects Chamber &amp; Mini Tape Looper •
                        Built by Fin O&apos;Keeffe
                      </span>
                    </div>
                  </div>
                  <p className="hub_card_desc mt-3 mb-3">
                    An independent dub sound-system processor and modular FX
                    insert unit (patchable into <strong>FO-1</strong>,{" "}
                    <strong>FO-2</strong>, and <strong>FO-3</strong> or played
                    standalone) featuring an{" "}
                    <strong>OP-1 Predator Vector OLED Scope</strong> with an{" "}
                    <em>Apocalypse Now</em> Huey helicopter startup sequence,{" "}
                    <strong>10 backlit dub FX triggers</strong> (RE-201 Space
                    Echo Throw, King Tubby Altec HP, Bi-Phase, Tape Flange, Ring
                    Mod, Spring Tank Crash, NJD Siren, Syndrum Zap, Dub Horn &amp;
                    3.4s Lightning Thunder), and an expandable{" "}
                    <strong>Mini Tape Loop &amp; 1-Shot Deck</strong> with live
                    speed/pitch and reverse controls.
                  </p>

                  <div className="d-flex flex-wrap align-items-center gap-2">
                    <Link
                      to="/sound-lab/predator-dub"
                      className="hub_launch_btn btn_mint"
                    >
                      Launch PREDATOR DUB FO-4 →
                    </Link>
                    {PREDATOR_DUB_STEMS.map((stem) => (
                      <Link
                        key={stem.id}
                        to={`/sound-lab/predator-dub?stem=${stem.id}`}
                        className="hub_preset_chip"
                      >
                        <span className="chip_mem">{stem.code}</span>
                        <span>{stem.name}</span>
                      </Link>
                    ))}
                  </div>
                </Col>

                <Col lg="4">
                  <div className="hub_spec_box">
                    <span className="spec_box_title">
                      DUB CHAMBER &amp; TAPE DECK SPECS
                    </span>
                    <ul className="spec_list mb-0">
                      <li>
                        <span>LATCHING DUB FX</span>
                        <strong>RE-201 Throw • Tubby HP • Bi-Phase</strong>
                      </li>
                      <li>
                        <span>SOUND SYSTEM</span>
                        <strong>Spring • Siren • Syndrum • Thunder</strong>
                      </li>
                      <li>
                        <span>MINI TAPE DECK</span>
                        <strong>1-Shot / ∞ Loop • Rev • Speed Capstan</strong>
                      </li>
                      <li>
                        <span>SCOPE &amp; ROUTING</span>
                        <strong>OP-1 Vector OLED + Modular Insert</strong>
                      </li>
                    </ul>
                  </div>
                </Col>
              </Row>
            </div>
          </Col>

          {/* MODULE 04: CUSTOM PEDALBOARD SIGNAL FLOW */}
          <Col lg="6" className="d-flex">
            <div className="soundlab_hub_card hub_card_rig w-100 d-flex flex-column justify-content-between">
              <div>
                <div className="hub_media_strip mb-3">
                  <img
                    src={pedalboardImg}
                    alt="Custom Guitar & Synth Pedalboard"
                    className="hub_media_img"
                  />
                  <img
                    src={livenEvokeImg}
                    alt="Sonicware Liven Evoke Synthesizer"
                    className="hub_media_img"
                  />
                </div>
                <span className="hub_module_code">
                  03 // CAD BLUEPRINT ARCHITECTURE (FO-RIG-REV.5)
                </span>
                <h3 className="hub_card_title mt-1 mb-2">
                  Custom Pedalboard Signal Flow
                </h3>
                <p className="hub_card_desc mb-3">
                  Interactive single-view CAD schematic mapping how my electric
                  guitar (Lehle Volume → Boss BD-2) and{" "}
                  <strong>Sonicware Liven Evoke</strong> synth merge through a
                  Behringer MX400 mixer into an MXR 6-Band EQ, Walrus Ambient, and
                  Ditto Looper—with a <strong>Strymon El Capistan</strong> (Dunlop
                  Exp repeats) and <strong>Empress Reverb</strong> wired inside my
                  Harley Benton tube amp&apos;s FX loop.
                </p>
              </div>
              <div>
                <Link
                  to="/sound-lab/signal-flow"
                  className="hub_launch_btn btn_pink"
                >
                  Open Pedalboard Signal Flow →
                </Link>
              </div>
            </div>
          </Col>

          {/* MODULE 04: STUDIO RACK & TECHNICAL TOOLKIT */}
          <Col lg="6" className="d-flex">
            <div className="soundlab_hub_card hub_card_toolkit w-100 d-flex flex-column justify-content-between">
              <div>
                <div className="hub_toolkit_badges mb-3">
                  {[
                    "Logic Pro",
                    "Alchemy",
                    "Valhalla Supermassive",
                    "Vital",
                    "Universal Audio",
                    "Amigo Sampler",
                    "Esse",
                    "Strudel",
                    "Roland 50 Studio",
                    "Unreal & Unity",
                  ].map((t) => (
                    <span key={t} className="hub_tool_pill">
                      {t}
                    </span>
                  ))}
                </div>
                <span className="hub_module_code">
                  04 // DAW, SYNTHS, SPATIAL FX &amp; LIVE CODING
                </span>
                <h3 className="hub_card_title mt-1 mb-2">
                  Studio Rack &amp; Technical Toolkit
                </h3>
                <p className="hub_card_desc mb-3">
                  Explore the complete software and hardware production stack
                  behind my game audio, ambient compositions, and interactive
                  systems—from spectral &amp; granular synthesis in{" "}
                  <strong>Alchemy</strong> and <strong>Vital</strong> to massive
                  reverbs in <strong>Valhalla Supermassive</strong>, algorithmic
                  live-coding in <strong>Strudel</strong>, and{" "}
                  <strong>Roland 50 Studio</strong>.
                </p>
              </div>
              <div>
                <Link
                  to="/sound-lab/toolkit"
                  className="hub_launch_btn btn_cyan"
                >
                  Open Studio Rack &amp; Toolkit →
                </Link>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </HelmetProvider>
  );
};

/**
 * DEDICATED PAGE 01: /sound-lab/flux-centauri
 * Standalone product page for Fin's FLUX CENTAURI FO-1 Sonic Sound Sculptor.
 */
export const FluxOscPage = () => {
  const [searchParams] = useSearchParams();
  const presetParam = searchParams.get("preset");

  return (
    <HelmetProvider>
      <Container className="About-header">
        <Helmet>
          <meta charSet="utf-8" />
          <title> FLUX CENTAURI FO-1 — Sonic Sound Sculptor | {meta.title} </title>
          <meta name="description" content={meta.description} />
        </Helmet>

        <Row className="mb-3 mt-3 pt-md-3 align-items-end">
          <Col lg="9">
            <div className="d-flex align-items-center gap-3 mb-2">
              <FluxOscEmblem size={58} />
              <div>
                <h1 className="soundlab_title jx_model_title mb-0">
                  <FluxOscBrandTitle />
                </h1>
                <span className="flux_sub_title">
                  Sonic Sound Sculptor • Built by Fin O&apos;Keeffe
                </span>
              </div>
            </div>
            <p className="portfolio_lead mb-0">
              A browser-based sound design instrument I built using the{" "}
              <strong>Web Audio API</strong>—inspired by the{" "}
              <strong>Acoustronic Flux Oscillator</strong> on my Sonicware Liven
              Evoke and my <strong>custom guitar pedalboard</strong>. Drop any audio
              file from your computer into the unit below to sculpt it in real time
              and export the processed result as a <strong>.WAV</strong> file.
            </p>
          </Col>
        </Row>

        <hr className="t_border my-3 ml-0 text-left" />
        <SoundLabSubNav backOnly />

        <div className="mb-5">
          <FluxCentauriSynth initialPresetId={presetParam} />
        </div>
      </Container>
    </HelmetProvider>
  );
};

/**
 * DEDICATED PAGE 02: /sound-lab/event-horizon
 * Standalone product page for Fin's EVENT HORIZON FO-2 (Polyphonic Pad Synth & 32-Bar Chord Sequencer).
 */
export const EventHorizonPage = () => {
  const [searchParams] = useSearchParams();
  const presetParam = searchParams.get("preset");

  return (
    <HelmetProvider>
      <Container className="About-header">
        <Helmet>
          <meta charSet="utf-8" />
          <title>
            {" "}
            EVENT HORIZON FO-2 — Polyphonic Pad Synth &amp; Chord Sequencer |{" "}
            {meta.title}{" "}
          </title>
          <meta name="description" content={meta.description} />
        </Helmet>

        <Row className="mb-3 mt-3 pt-md-3 align-items-end">
          <Col lg="9">
            <div className="d-flex align-items-center gap-3 mb-2">
              <EventHorizonEmblem size={58} />
              <div>
                <h1 className="soundlab_title jx_model_title mb-0">
                  <EventHorizonBrandTitle />
                </h1>
                <span className="flux_sub_title">
                  Polyphonic Synthesizer &amp; Sequencer • Built by Fin
                  O&apos;Keeffe
                </span>
              </div>
            </div>
            <p className="portfolio_lead mb-0">
              Multi-voice polyphonic pad synth with a{" "}
              <strong>4 × 8-bar Piano Roll sequencer</strong>. Toggle between{" "}
              <strong>Lush 1</strong>, <strong>Lush 2</strong>, and{" "}
              <strong>Lush 3</strong> to paint 32-bar chord progressions—or stamp
              custom voicings on the grid—and record live to a{" "}
              <strong>.WAV</strong> file.
            </p>
          </Col>
        </Row>

        <hr className="t_border my-3 ml-0 text-left" />
        <SoundLabSubNav backOnly />

        <div className="mb-5">
          <EventHorizonSynth key={presetParam || "default"} initialPresetId={presetParam} />
        </div>
      </Container>
    </HelmetProvider>
  );
};

/**
 * DEDICATED PAGE 03: /sound-lab/astral-vortex
 * Standalone product page for Fin's ASTRAL VORTEX FO-3 (4-Track Ambient Tape Looper, Swell Synth & Sampler).
 */
export const AstralVortexPage = () => {
  const [searchParams] = useSearchParams();
  const presetParam = searchParams.get("preset");

  return (
    <HelmetProvider>
      <Container className="About-header">
        <Helmet>
          <meta charSet="utf-8" />
          <title>
            {" "}
            ASTRAL VORTEX FO-3 — 4-Track Ambient Tape Looper &amp; Swell
            Synthesizer | {meta.title}{" "}
          </title>
          <meta name="description" content={meta.description} />
        </Helmet>

        <Row className="mb-3 mt-3 pt-md-3 align-items-end">
          <Col lg="9">
            <div className="d-flex align-items-center gap-3 mb-2">
              <AstralVortexEmblem size={58} />
              <div>
                <h1 className="soundlab_title jx_model_title mb-0">
                  <AstralVortexBrandTitle />
                </h1>
                <span className="flux_sub_title">
                  4-Track Ambient Tape Looper &amp; Swell Synthesizer • Built by
                  Fin O&apos;Keeffe
                </span>
              </div>
            </div>
            <p className="portfolio_lead mb-0">
              4-track ambient tape looper, harmonic swell synthesizer, and{" "}
              <strong>.WAV / Mic sampler</strong> with{" "}
              <strong>8s–60s asynchronous polyrhythmic loops</strong>,{" "}
              <strong>smooth VCA volume swells &amp; live ADSR</strong>, evolving
              harmonic overtones,{" "}
              <strong>multi-head tape delay &amp; 4-mode reverb</strong>,{" "}
              <strong>USB MIDI</strong>, and{" "}
              <strong>16-bit .WAV master bounce</strong>.
            </p>
          </Col>
        </Row>

        <hr className="t_border my-3 ml-0 text-left" />
        <SoundLabSubNav backOnly />

        <div className="mb-5">
          <AstralVortexSynth
            key={presetParam || "default"}
            initialPresetId={presetParam}
          />
        </div>
      </Container>
    </HelmetProvider>
  );
};

/**
 * DEDICATED PAGE 04: /sound-lab/predator-dub
 * Standalone product page for Fin's ATLANTIS PREDATOR DUB FO-4 (Hilton Sound Dub Effects Chamber & Mini Tape Looper).
 */
export const PredatorDubPage = () => {
  const [searchParams] = useSearchParams();
  const stemParam = searchParams.get("stem");

  return (
    <HelmetProvider>
      <Container className="About-header">
        <Helmet>
          <meta charSet="utf-8" />
          <title>
            {" "}
            PREDATOR DUB FO-4 — Hilton Sound Dub Effects Chamber &amp; Mini Tape
            Looper | {meta.title}{" "}
          </title>
          <meta name="description" content={meta.description} />
        </Helmet>

        <Row className="mb-3 mt-3 pt-md-3 align-items-end">
          <Col lg="9">
            <div className="d-flex align-items-center gap-3 mb-2">
              <PredatorDubEmblem size={58} />
              <div>
                <h1 className="soundlab_title jx_model_title mb-0">
                  <PredatorDubBrandTitle />
                </h1>
                <span className="flux_sub_title">
                  Hilton Sound Dub Effects Chamber &amp; Mini Tape Looper • Built
                  by Fin O&apos;Keeffe
                </span>
              </div>
            </div>
            <p className="portfolio_lead mb-0">
              Standalone dub sound-system console and modular FX insert unit
              combining <strong>RE-201 Space Echo throws</strong>,{" "}
              <strong>King Tubby stepped high-pass sweeps</strong>,{" "}
              <strong>Black Ark Bi-Phase</strong>,{" "}
              <strong>3.4s high-voltage lightning thunder</strong>, an{" "}
              <strong>OP-1 Predator Vector OLED Scope</strong>, and an expandable{" "}
              <strong>Mini Tape Loop &amp; 1-Shot Deck</strong> with live
              capstan speed, reverse, and <strong>16-bit .WAV recording</strong>.
            </p>
          </Col>
        </Row>

        <hr className="t_border my-3 ml-0 text-left" />
        <SoundLabSubNav backOnly />

        <div className="mb-5">
          <PredatorDubStandaloneConsole
            key={stemParam || "default"}
            initialStemId={stemParam}
          />
        </div>
      </Container>
    </HelmetProvider>
  );
};

/**
 * DEDICATED PAGE 03: /sound-lab/signal-flow
 * Standalone page for Fin's Custom Pedalboard & Hybrid Synth Signal Flow.
 */
export const SignalFlowPage = () => {
  return (
    <HelmetProvider>
      <Container className="About-header">
        <Helmet>
          <meta charSet="utf-8" />
          <title> Custom Pedalboard Signal Flow | {meta.title} </title>
          <meta name="description" content={meta.description} />
        </Helmet>

        <Row className="mb-3 mt-3 pt-md-3 align-items-end">
          <Col lg="9">
            <span className="soundlab_eyebrow">
              03 // HARDWARE SIGNAL ROUTING &amp; TUBE AMP FX LOOP
            </span>
            <h1 className="display-5 mb-2">Custom Pedalboard Signal Flow</h1>
            <p className="portfolio_lead mb-0">
              Interactive CAD blueprint schematic of my dual-input guitar and{" "}
              <strong>Sonicware Liven Evoke</strong> synthesizer rig—showing how
              both instruments sum into the front of my{" "}
              <strong>Harley Benton tube amp</strong> while{" "}
              <strong>Strymon El Capistan</strong> (with Dunlop expression control)
              and <strong>Empress Reverb</strong> run inside the amp&apos;s effects
              loop.
            </p>
          </Col>
        </Row>

        <hr className="t_border my-3 ml-0 text-left" />
        <SoundLabSubNav />

        <div className="mb-5">
          <PedalboardSignalFlow />
        </div>
      </Container>
    </HelmetProvider>
  );
};

/**
 * DEDICATED PAGE 04: /sound-lab/toolkit
 * Standalone page for Fin's Studio Rack & Technical Toolkit.
 */
export const SoundToolkitPage = () => {
  return (
    <HelmetProvider>
      <Container className="About-header">
        <Helmet>
          <meta charSet="utf-8" />
          <title> Studio Rack &amp; Technical Toolkit | {meta.title} </title>
          <meta name="description" content={meta.description} />
        </Helmet>

        <Row className="mb-3 mt-3 pt-md-3 align-items-end">
          <Col lg="9">
            <span className="soundlab_eyebrow">
              04 // DAW, SYNTHESIZERS, SPATIAL FX PLUGINS &amp; LIVE CODING
            </span>
            <h1 className="display-5 mb-2">
              Studio Rack &amp; Technical Toolkit
            </h1>
            <p className="portfolio_lead mb-0">
              The software instruments, spatial FX processors, live-coding
              environments, and game engines I use to compose music, sculpt game
              audio stems, and build interactive worlds.
            </p>
          </Col>
        </Row>

        <hr className="t_border my-3 ml-0 text-left" />
        <SoundLabSubNav />

        <div className="soundlab_panel mb-5">
          <ToolkitMatrix />
        </div>
      </Container>
    </HelmetProvider>
  );
};
