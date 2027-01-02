import React, { useState, useEffect, useRef, useCallback } from "react";
import "../eventHorizon/style.css";
import "./style.css";
import {
  DubPadVectorIcon,
  HiltonDubScopeCanvas,
  PredatorFrontSilhouetteCrestSvg,
} from "../astralVortex";
import egyptBrkWav from "../../assets/sounds/egypt-172.wav";
import photekBrkWav from "../../assets/sounds/photek break.wav";
import bukem808Wav from "../../assets/sounds/LTJ_Bukem_808_Sub_Boom_C.wav";
import jv1080Wav from "../../assets/sounds/JV1080 Marrie Anne Wox D Minor.wav";

/**
 * Custom Wireframe Predator Dub FO-4 Emblem SVG (Predator Tri-Laser Reticle + Echo Orbit & Spring Wave)
 */
export function PredatorDubEmblem({ size = 58 }) {
  return (
    <svg
      viewBox="0 0 56 56"
      width={size}
      height={size}
      className="flux_osc_emblem pd_emblem"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="52" height="52" rx="8" className="emblem_frame" />
      <path
        d="M 7 8.5 H 49"
        stroke="#00ffa3"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <ellipse
        cx="28"
        cy="30"
        rx="19"
        ry="11.5"
        fill="none"
        stroke="rgba(56, 189, 248, 0.55)"
        strokeWidth="1.4"
        strokeDasharray="4 2"
      />
      <polygon
        points="28,17 17,36 39,36"
        fill="rgba(255, 30, 66, 0.08)"
        stroke="#ff1e42"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <circle cx="28" cy="17" r="2.3" fill="#ff1e42" />
      <circle cx="17" cy="36" r="2.3" fill="#ff1e42" />
      <circle cx="39" cy="36" r="2.3" fill="#ff1e42" />
      <path
        d="M 9 31 C 15 21, 22 41, 28 30 C 34 19, 41 39, 47 29"
        fill="none"
        stroke="#00ffa3"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Reusable ATLANTIS + PREDATOR DUB FO-4 Aligned Wordmark
 * Stretches "A T L A N T I S" in glowing cyan caps flush across "PREDATOR DUB" with "FO-4" at the side.
 */
export function PredatorDubBrandTitle({ className = "" }) {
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
        <span className="jx_eh_wordmark">PREDATOR DUB</span>
      </span>
      <span className="jx_fo4_hero_badge">FO-4</span>
    </span>
  );
}

export const PREDATOR_DUB_STEMS = [
  {
    id: "roots-skank",
    code: "D1",
    name: "King Tubby Roots Skank",
    type: "synth",
  },
  {
    id: "egypt-172",
    code: "D2",
    name: "Egypt 172 Breakbeat",
    type: "wav",
    url: egyptBrkWav,
  },
  {
    id: "photek-brk",
    code: "D3",
    name: "Photek Dubwise Break",
    type: "wav",
    url: photekBrkWav,
  },
  {
    id: "bukem-sub",
    code: "D4",
    name: "808 Sub Pressure",
    type: "wav",
    url: bukem808Wav,
  },
  {
    id: "jv1080-pad",
    code: "D5",
    name: "JV-1080 Dub Pad",
    type: "wav",
    url: jv1080Wav,
  },
];

/**
 * Create a 2.1s Dual-Spring Reverb Impulse Buffer for Standalone Dub Chamber instances
 */
function createStandaloneSpringImpulse(ctx) {
  const duration = 2.1;
  const length = Math.floor(ctx.sampleRate * duration);
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
  const springTaps = [0.034, 0.072, 0.112, 0.156, 0.202, 0.248];

  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    let lp1 = 0;
    let lp2 = 0;
    for (let i = 0; i < length; i++) {
      const t = i / length;
      const timeSec = i / ctx.sampleRate;
      const env =
        Math.sin(Math.min(1, t * 22) * (Math.PI / 2)) * Math.pow(1 - t, 2.15);
      let mod = 1.0;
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
      const raw = (Math.random() * 2 - 1) * env * mod;
      lp1 = lp1 * 0.84 + raw * 0.16;
      lp2 = lp2 * 0.82 + lp1 * 0.18;
      data[i] = lp2 * 0.055;
    }
  }
  return impulse;
}

function createStandaloneNoiseBuffer(ctx, mode = "white") {
  const len = Math.floor(ctx.sampleRate * 3);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const out = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) {
    const w = Math.random() * 2 - 1;
    if (mode === "brown") {
      last = (last + 0.02 * w) / 1.02;
      out[i] = last * 0.85;
    } else {
      out[i] = w * 0.4;
    }
  }
  return buf;
}

/**
 * Extensible Registry of Independent External FX Units for the Atlantis Signal Chain
 */
export const AVAILABLE_FX_UNITS = [
  {
    id: "none",
    label: "NONE (DRY SIGNAL BYPASS)",
    shortLabel: "DRY BYPASS",
  },
  {
    id: "hilton-dub",
    label: "ATLANTIS — PREDATOR DUB FO-4",
    shortLabel: "PREDATOR DUB FO-4",
  },
];

// WeakMap cache of decoded { forward, reversed } AudioBuffers keyed by raw ArrayBuffer
const DECODED_TAPE_BUFFER_CACHE = new WeakMap();

function getOrDecodeTapeBuffers(ctx, rawArrayBuffer) {
  const cached = DECODED_TAPE_BUFFER_CACHE.get(rawArrayBuffer);
  if (cached) return Promise.resolve(cached);
  const bufferCopy = rawArrayBuffer.slice(0);
  return ctx.decodeAudioData(bufferCopy).then((forward) => {
    const reversed = ctx.createBuffer(
      forward.numberOfChannels,
      forward.length,
      forward.sampleRate
    );
    for (let ch = 0; ch < forward.numberOfChannels; ch++) {
      const srcData = forward.getChannelData(ch);
      const dstData = reversed.getChannelData(ch);
      const len = srcData.length;
      for (let i = 0; i < len; i++) {
        dstData[i] = srcData[len - 1 - i];
      }
    }
    const pair = { forward, reversed };
    DECODED_TAPE_BUFFER_CACHE.set(rawArrayBuffer, pair);
    return pair;
  });
}

/**
 * Shared Web Audio Mini Tape Loop / 1-Shot Voice Spawner
 * Supports live varispeed (`setPitchSemitones`), live `LOOP / 1-SHOT` toggling (`setLoop`),
 * live `FWD / REV` buffer swapping (`setReverse`), and click-free `stop()`.
 */
export async function startCustomTapeVoice({
  ctx,
  connectDestination,
  rawArrayBuffer,
  pitchSemitones = 0,
  loop = false,
  reverse = false,
  onEnded,
}) {
  if (!ctx || !rawArrayBuffer) return null;
  try {
    const pair = await getOrDecodeTapeBuffers(ctx, rawArrayBuffer);
    let stopped = false;
    let currentLoop = Boolean(loop);
    let currentRev = Boolean(reverse);
    let currentPitchSt = Number(pitchSemitones) || 0;
    let currentSrc = null;

    const padGain = ctx.createGain();
    padGain.gain.setValueAtTime(0.82, ctx.currentTime);
    connectDestination(padGain);

    const calcRate = (st) =>
      Math.max(0.25, Math.min(4.0, Math.pow(2, (Number(st) || 0) / 12)));

    const spawnSource = () => {
      if (stopped) return;
      const src = ctx.createBufferSource();
      src.buffer = currentRev ? pair.reversed : pair.forward;
      src.loop = currentLoop;
      src.playbackRate.setValueAtTime(
        calcRate(currentPitchSt),
        ctx.currentTime
      );
      src.connect(padGain);
      currentSrc = src;
      src.onended = () => {
        if (!stopped && currentSrc === src) {
          stopped = true;
          onEnded?.();
        }
      };
      src.start(ctx.currentTime);
    };

    spawnSource();

    return {
      stop: () => {
        if (stopped) return;
        stopped = true;
        const now = ctx.currentTime;
        try {
          padGain.gain.cancelScheduledValues(now);
          padGain.gain.setValueAtTime(padGain.gain.value, now);
          padGain.gain.linearRampToValueAtTime(0.0001, now + 0.025);
          const s = currentSrc;
          setTimeout(() => {
            try {
              s?.stop();
              padGain.disconnect();
            } catch {
              // ignore
            }
          }, 32);
        } catch {
          // ignore
        }
        onEnded?.();
      },
      setPitchSemitones: (nextSt) => {
        currentPitchSt = Number(nextSt) || 0;
        if (currentSrc && !stopped) {
          currentSrc.playbackRate.setTargetAtTime(
            calcRate(currentPitchSt),
            ctx.currentTime,
            0.018
          );
        }
      },
      setLoop: (nextLoop) => {
        currentLoop = Boolean(nextLoop);
        if (currentSrc && !stopped) {
          currentSrc.loop = currentLoop;
        }
      },
      setReverse: (nextRev) => {
        const boolRev = Boolean(nextRev);
        if (boolRev === currentRev || stopped) return;
        currentRev = boolRev;
        const oldSrc = currentSrc;
        currentSrc = null;
        try {
          oldSrc?.stop();
        } catch {
          // ignore
        }
        spawnSource();
      },
    };
  } catch {
    onEnded?.();
    return null;
  }
}

/**
 * Reusable Standalone Web Audio DSP Hook for the Hilton Sound Dub Chamber
 * Can be plugged into ANY Web Audio instrument (Astral Vortex FO-3, Event Horizon FO-2, Flux Centauri FO-1)
 * by passing `getAudioContext` and `getDestinationNode` (plus optional `getInputTapNode`).
 * Starts unpatched (`isPatched = false`) on initialization until selected into the signal chain.
 */
export function useStandaloneHiltonDubEngine({
  getAudioContext,
  getDestinationNode,
  getInputTapNode,
}) {
  const [isChamberEnabled, setIsChamberEnabled] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isDubThrowing, setIsDubThrowing] = useState(false);
  const [isTubbyFilterActive, setIsTubbyFilterActive] = useState(false);
  const [tubbyStepFreq, setTubbyStepFreq] = useState(42);
  const [biPhaseOn, setBiPhaseOn] = useState(false);
  const [flangeOn, setFlangeOn] = useState(false);
  const [ringModOn, setRingModOn] = useState(false);
  const [isDubSirenActive, setIsDubSirenActive] = useState(false);
  const [dubSirenStep, setDubSirenStep] = useState(0);
  const [dubSyndrumStep, setDubSyndrumStep] = useState(0);
  const [dubHornStep, setDubHornStep] = useState(0);
  const [dubThunderStep, setDubThunderStep] = useState(0);
  const [activePulseFx, setActivePulseFx] = useState(null);

  // Dedicated Rotary Controls
  const [echoTimeMs, setEchoTimeMs] = useState(380);
  const [echoFeedback, setEchoFeedback] = useState(0.68);
  const [springMix, setSpringMix] = useState(0.54);
  const [subWeightDb, setSubWeightDb] = useState(2.5);

  const graphRef = useRef(null);
  const sirenRef = useRef(null);
  const tubbyTimerRef = useRef(null);
  const pulseTimerRef = useRef(null);

  const triggerScopePulse = useCallback((fxName, durationMs = 800) => {
    setActivePulseFx(fxName);
    if (pulseTimerRef.current) clearTimeout(pulseTimerRef.current);
    pulseTimerRef.current = setTimeout(() => {
      setActivePulseFx(null);
    }, durationMs);
  }, []);

  const ensureDubGraph = useCallback(() => {
    const ctx = getAudioContext?.();
    if (!ctx) return null;
    if (graphRef.current && graphRef.current.ctx === ctx) {
      return graphRef.current;
    }

    const dest = getDestinationNode?.() || ctx.destination;
    const tap = getInputTapNode?.();

    const dubFxBus = ctx.createGain();
    dubFxBus.gain.value = 1.0;

    // 1. King Tubby Stepped High-Pass Filter
    const tubbyHp = ctx.createBiquadFilter();
    tubbyHp.type = "highpass";
    tubbyHp.frequency.value = 42;
    tubbyHp.Q.value = 0.0;

    // 2. RE-201 Space Echo Delay Loop
    const delayNode = ctx.createDelay(2.0);
    delayNode.delayTime.value = echoTimeMs / 1000;
    const delayFb = ctx.createGain();
    delayFb.gain.value = echoFeedback;
    const echoLp = ctx.createBiquadFilter();
    echoLp.type = "lowpass";
    echoLp.frequency.value = 2400;
    delayNode.connect(echoLp);
    echoLp.connect(delayFb);
    delayFb.connect(delayNode);

    const delayWet = ctx.createGain();
    delayWet.gain.value = 0.52;
    echoLp.connect(delayWet);

    // 3. Dual-Spring Convolution Tank
    const convolver = ctx.createConvolver();
    convolver.buffer = createStandaloneSpringImpulse(ctx);
    const springWet = ctx.createGain();
    springWet.gain.value = springMix;
    convolver.connect(springWet);

    // 4. Black Ark 4-Stage Optical Bi-Phase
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
    biPhaseLfo.frequency.value = 0.22;
    const biPhaseDepth = ctx.createGain();
    biPhaseDepth.gain.value = 950;
    biPhaseLfo.connect(biPhaseDepth);
    phaserStages.forEach((ap) => biPhaseDepth.connect(ap.detune));
    biPhaseLfo.start();
    const biPhaseWet = ctx.createGain();
    biPhaseWet.gain.value = 0.0;
    phaserStages[phaserStages.length - 1].connect(biPhaseWet);

    // 5. Kingston Through-Zero Tape Flanger
    const flangeDelay = ctx.createDelay(0.05);
    flangeDelay.delayTime.value = 0.0036;
    const flangeLfo = ctx.createOscillator();
    flangeLfo.type = "triangle";
    flangeLfo.frequency.value = 0.16;
    const flangeDepth = ctx.createGain();
    flangeDepth.gain.value = 0.0022;
    flangeLfo.connect(flangeDepth);
    flangeDepth.connect(flangeDelay.delayTime);
    flangeLfo.start();
    const flangeWet = ctx.createGain();
    flangeWet.gain.value = 0.0;
    flangeDelay.connect(flangeWet);

    // 6. Scientist / Shaka 110Hz Ring Modulator
    const ringModNode = ctx.createGain();
    ringModNode.gain.value = 0.0;
    const ringCarrier = ctx.createOscillator();
    ringCarrier.type = "sine";
    ringCarrier.frequency.value = 110.0;
    ringCarrier.connect(ringModNode.gain);
    ringCarrier.start();
    const ringModWet = ctx.createGain();
    ringModWet.gain.value = 0.0;
    ringModNode.connect(ringModWet);

    // 7. 55Hz Sound System Sub-Weight Shelf + Master Output Bus
    const subShelf = ctx.createBiquadFilter();
    subShelf.type = "lowshelf";
    subShelf.frequency.value = 65;
    subShelf.gain.value = subWeightDb;

    const chamberOut = ctx.createGain();
    chamberOut.gain.value = 0.88;

    // Input tap from host synth (for THROW / TUBBY / BI-PHASE / FLANGE / RING MOD on live host audio)
    const hostTapSend = ctx.createGain();
    hostTapSend.gain.value = 0.0;
    if (tap) {
      try {
        tap.connect(hostTapSend);
      } catch {
        // ignore
      }
    }
    hostTapSend.connect(dubFxBus);

    dubFxBus.connect(tubbyHp);
    tubbyHp.connect(subShelf);
    tubbyHp.connect(delayNode);
    tubbyHp.connect(convolver);
    tubbyHp.connect(phaserStages[0]);
    tubbyHp.connect(flangeDelay);
    tubbyHp.connect(ringModNode);

    delayWet.connect(convolver);
    delayWet.connect(subShelf);
    springWet.connect(subShelf);
    biPhaseWet.connect(delayNode);
    biPhaseWet.connect(subShelf);
    flangeWet.connect(delayNode);
    flangeWet.connect(subShelf);
    ringModWet.connect(delayNode);
    ringModWet.connect(subShelf);

    subShelf.connect(chamberOut);
    chamberOut.connect(dest);

    const whiteBuf = createStandaloneNoiseBuffer(ctx, "white");
    const brownBuf = createStandaloneNoiseBuffer(ctx, "brown");

    graphRef.current = {
      ctx,
      dubFxBus,
      hostTapSend,
      tubbyHp,
      delayNode,
      delayFb,
      delayWet,
      convolver,
      springWet,
      biPhaseWet,
      flangeWet,
      ringModWet,
      subShelf,
      chamberOut,
      whiteBuf,
      brownBuf,
    };
    return graphRef.current;
  }, [
    echoFeedback,
    echoTimeMs,
    getAudioContext,
    getDestinationNode,
    getInputTapNode,
    springMix,
    subWeightDb,
  ]);

  // Sync Rack Rotary Knobs with Web Audio Nodes
  useEffect(() => {
    const g = graphRef.current;
    if (!g || !g.ctx) return;
    const now = g.ctx.currentTime;
    g.delayNode.delayTime.setTargetAtTime(echoTimeMs / 1000, now, 0.04);
    g.delayFb.gain.setTargetAtTime(
      isDubThrowing ? Math.max(0.8, echoFeedback) : echoFeedback,
      now,
      0.04
    );
    g.springWet.gain.setTargetAtTime(springMix, now, 0.04);
    g.subShelf.gain.setTargetAtTime(subWeightDb, now, 0.04);
  }, [echoFeedback, echoTimeMs, isDubThrowing, springMix, subWeightDb]);

  // Sync Host Tap Send when any Row-1 processor is active AND Chamber is patched into the signal chain
  useEffect(() => {
    const g = graphRef.current;
    if (!g || !g.ctx) return;
    if (!isChamberEnabled) {
      g.hostTapSend.gain.setTargetAtTime(0.0, g.ctx.currentTime, 0.03);
      g.chamberOut.gain.setTargetAtTime(0.0, g.ctx.currentTime, 0.03);
      return;
    }
    g.chamberOut.gain.setTargetAtTime(0.88, g.ctx.currentTime, 0.03);
    const anyProc =
      isDubThrowing ||
      isTubbyFilterActive ||
      biPhaseOn ||
      flangeOn ||
      ringModOn;
    g.hostTapSend.gain.setTargetAtTime(
      anyProc ? (isDubThrowing ? 0.65 : 0.42) : 0.0,
      g.ctx.currentTime,
      0.05
    );
  }, [
    biPhaseOn,
    flangeOn,
    isChamberEnabled,
    isDubThrowing,
    isTubbyFilterActive,
    ringModOn,
  ]);

  const toggleDubThrow = useCallback(() => {
    const g = ensureDubGraph();
    if (!g) return;
    setIsChamberEnabled(true);
    const next = !isDubThrowing;
    setIsDubThrowing(next);
    const now = g.ctx.currentTime;
    g.delayFb.gain.setTargetAtTime(next ? 0.82 : echoFeedback, now, 0.05);
    g.delayWet.gain.setTargetAtTime(next ? 0.68 : 0.48, now, 0.05);
  }, [echoFeedback, ensureDubGraph, isDubThrowing]);

  const toggleTubbyFilter = useCallback(() => {
    const g = ensureDubGraph();
    if (!g) return;
    setIsChamberEnabled(true);
    if (isTubbyFilterActive) {
      setIsTubbyFilterActive(false);
      setTubbyStepFreq(42);
      if (tubbyTimerRef.current) clearInterval(tubbyTimerRef.current);
      g.tubbyHp.frequency.setTargetAtTime(42, g.ctx.currentTime, 0.08);
      return;
    }
    setIsTubbyFilterActive(true);
    const steps = [110, 175, 260, 380, 520, 640, 460, 310, 190, 130];
    let idx = 0;
    setTubbyStepFreq(steps[0]);
    g.tubbyHp.frequency.setTargetAtTime(steps[0], g.ctx.currentTime, 0.06);
    if (tubbyTimerRef.current) clearInterval(tubbyTimerRef.current);
    tubbyTimerRef.current = setInterval(() => {
      idx = (idx + 1) % steps.length;
      setTubbyStepFreq(steps[idx]);
      if (graphRef.current?.ctx) {
        graphRef.current.tubbyHp.frequency.setTargetAtTime(
          steps[idx],
          graphRef.current.ctx.currentTime,
          0.08
        );
      }
    }, 420);
  }, [ensureDubGraph, isTubbyFilterActive]);

  const toggleBiPhase = useCallback(() => {
    const g = ensureDubGraph();
    if (!g) return;
    setIsChamberEnabled(true);
    const next = !biPhaseOn;
    setBiPhaseOn(next);
    g.biPhaseWet.gain.setTargetAtTime(
      next ? 0.42 : 0.0,
      g.ctx.currentTime,
      0.05
    );
  }, [biPhaseOn, ensureDubGraph]);

  const toggleDubFlange = useCallback(() => {
    const g = ensureDubGraph();
    if (!g) return;
    setIsChamberEnabled(true);
    const next = !flangeOn;
    setFlangeOn(next);
    g.flangeWet.gain.setTargetAtTime(
      next ? 0.38 : 0.0,
      g.ctx.currentTime,
      0.05
    );
  }, [ensureDubGraph, flangeOn]);

  const toggleRingMod = useCallback(() => {
    const g = ensureDubGraph();
    if (!g) return;
    setIsChamberEnabled(true);
    const next = !ringModOn;
    setRingModOn(next);
    g.ringModWet.gain.setTargetAtTime(
      next ? 0.36 : 0.0,
      g.ctx.currentTime,
      0.05
    );
  }, [ensureDubGraph, ringModOn]);

  const triggerDubSpringSplash = useCallback(() => {
    const g = ensureDubGraph();
    if (!g) return;
    setIsChamberEnabled(true);
    const { ctx, dubFxBus, whiteBuf } = g;
    const now = ctx.currentTime;
    triggerScopePulse("spring", 1100);

    const splashBus = ctx.createGain();
    splashBus.gain.setValueAtTime(0.58, now);
    splashBus.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);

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
    ap2.connect(dubFxBus);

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
    noiseSrc.buffer = whiteBuf;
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
  }, [ensureDubGraph, triggerScopePulse]);

  const stopDubSiren = useCallback(() => {
    setIsDubSirenActive(false);
    const active = sirenRef.current;
    if (!active) return;
    sirenRef.current = null;
    const g = graphRef.current;
    if (!g?.ctx) return;
    const now = g.ctx.currentTime;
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
    if (sirenRef.current) stopDubSiren();
    const g = ensureDubGraph();
    if (!g) return;
    setIsChamberEnabled(true);
    setIsDubSirenActive(true);
    const { ctx, dubFxBus } = g;
    const now = ctx.currentTime;
    const mode = dubSirenStep % 3;
    setDubSirenStep((s) => (s + 1) % 3);

    const carrier = ctx.createOscillator();
    carrier.type = mode === 1 ? "square" : "triangle";
    carrier.frequency.value = mode === 0 ? 587.33 : mode === 1 ? 523.25 : 659.25;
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
    sirenGain.connect(dubFxBus);
    carrier.start(now);
    lfo.start(now);
    sirenRef.current = { carrier, lfo, sirenGain };
  }, [dubSirenStep, ensureDubGraph, stopDubSiren]);

  const triggerDubSyndrum = useCallback(() => {
    const g = ensureDubGraph();
    if (!g) return;
    setIsChamberEnabled(true);
    const { ctx, dubFxBus } = g;
    const now = ctx.currentTime;
    triggerScopePulse("syndrum", 680);
    const mode = dubSyndrumStep % 3;
    setDubSyndrumStep((s) => (s + 1) % 3);

    const zapBus = ctx.createGain();
    zapBus.gain.setValueAtTime(0.52, now);
    zapBus.gain.exponentialRampToValueAtTime(0.0001, now + 0.62);
    zapBus.connect(dubFxBus);

    const startFreq = mode === 0 ? 520 : mode === 1 ? 680 : 410;
    const endFreq = mode === 0 ? 62 : mode === 1 ? 78 : 52;
    const osc = ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.36);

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
  }, [dubSyndrumStep, ensureDubGraph, triggerScopePulse]);

  const triggerDubHorn = useCallback(() => {
    const g = ensureDubGraph();
    if (!g) return;
    setIsChamberEnabled(true);
    const { ctx, dubFxBus } = g;
    const now = ctx.currentTime;
    const mode = dubHornStep % 3;
    setDubHornStep((s) => (s + 1) % 3);
    triggerScopePulse("horn", 860);

    const hornBus = ctx.createGain();
    hornBus.gain.setValueAtTime(0.46, now);
    hornBus.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);
    hornBus.connect(dubFxBus);

    if (mode === 0) {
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
      const subOsc = ctx.createOscillator();
      subOsc.type = "sine";
      subOsc.frequency.setValueAtTime(118, now);
      subOsc.frequency.exponentialRampToValueAtTime(38, now + 0.68);
      const subGain = ctx.createGain();
      subGain.gain.setValueAtTime(0.55, now);
      subGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.75);
      subOsc.connect(subGain);
      subGain.connect(hornBus);
      subOsc.start(now);
      subOsc.stop(now + 0.78);
    }
  }, [dubHornStep, ensureDubGraph, triggerScopePulse]);

  const triggerDubThunder = useCallback(() => {
    const g = ensureDubGraph();
    if (!g) return;
    setIsChamberEnabled(true);
    const { ctx, dubFxBus, whiteBuf, brownBuf } = g;
    const now = ctx.currentTime;
    setDubThunderStep((s) => s + 1);
    triggerScopePulse("thunder", 1350);

    const thunderBus = ctx.createGain();
    thunderBus.gain.setValueAtTime(0.62, now);
    thunderBus.gain.exponentialRampToValueAtTime(0.0001, now + 3.5);
    thunderBus.connect(dubFxBus);

    // 1. 2-Stage Metallic Spring-Dispersion Allpass Network for High-Voltage Whip-Crack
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
      crackSrc.buffer = whiteBuf;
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

    // 2. Mid-Frequency Acoustic Shockwave Tear (35ms..650ms + Secondary Sky Reflection at 220ms)
    const tearSrc = ctx.createBufferSource();
    tearSrc.buffer = whiteBuf;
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
    rumbleSrc.buffer = brownBuf;
    const rumbleLp = ctx.createBiquadFilter();
    rumbleLp.type = "lowpass";
    rumbleLp.frequency.setValueAtTime(380, now);
    rumbleLp.frequency.exponentialRampToValueAtTime(125, now + 0.85);
    rumbleLp.frequency.exponentialRampToValueAtTime(48, now + 3.2);
    rumbleLp.Q.value = 1.9;
    const rGain = ctx.createGain();
    rGain.gain.setValueAtTime(0.01, now);
    rGain.gain.linearRampToValueAtTime(0.82, now + 0.09);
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
  }, [ensureDubGraph, triggerScopePulse]);

  const triggerCustomDubSample = useCallback(
    async (rawArrayBuffer, pitchSemitones = 0, options = {}) => {
      if (!rawArrayBuffer) return null;
      const g = ensureDubGraph();
      if (!g) return null;
      setIsChamberEnabled(true);
      const { ctx, dubFxBus } = g;
      triggerScopePulse("horn", 850);

      return startCustomTapeVoice({
        ctx,
        connectDestination: (padGain) => padGain.connect(dubFxBus),
        rawArrayBuffer,
        pitchSemitones,
        loop: options.loop,
        reverse: options.reverse,
        onEnded: options.onEnded,
      });
    },
    [ensureDubGraph, triggerScopePulse]
  );

  const patchSignalChain = useCallback(() => {
    const g = ensureDubGraph();
    if (g?.ctx) {
      const tap = getInputTapNode?.();
      if (tap && !g.tapConnected) {
        try {
          tap.connect(g.hostTapSend);
          g.tapConnected = true;
        } catch {
          // ignore
        }
      }
      g.chamberOut.gain.setTargetAtTime(0.88, g.ctx.currentTime, 0.03);
    }
    setIsChamberEnabled(true);
    setIsExpanded(true);
  }, [ensureDubGraph, getInputTapNode]);

  const unpatchSignalChain = useCallback(() => {
    stopDubSiren();
    if (tubbyTimerRef.current) clearInterval(tubbyTimerRef.current);
    setIsDubThrowing(false);
    setIsTubbyFilterActive(false);
    setTubbyStepFreq(42);
    setBiPhaseOn(false);
    setFlangeOn(false);
    setRingModOn(false);
    setActivePulseFx(null);
    setIsChamberEnabled(false);
    setIsExpanded(false);
    const g = graphRef.current;
    if (g?.ctx) {
      const now = g.ctx.currentTime;
      g.hostTapSend.gain.setTargetAtTime(0.0, now, 0.03);
      g.chamberOut.gain.setTargetAtTime(0.0, now, 0.03);
      g.biPhaseWet.gain.setTargetAtTime(0.0, now, 0.03);
      g.flangeWet.gain.setTargetAtTime(0.0, now, 0.03);
      g.ringModWet.gain.setTargetAtTime(0.0, now, 0.03);
      g.tubbyHp.frequency.setTargetAtTime(42, now, 0.04);
    }
  }, [stopDubSiren]);

  return {
    isChamberEnabled,
    setIsChamberEnabled,
    patchSignalChain,
    unpatchSignalChain,
    isExpanded,
    setIsExpanded,
    isDubThrowing,
    toggleDubThrow,
    isTubbyFilterActive,
    toggleTubbyFilter,
    tubbyStepFreq,
    biPhaseOn,
    toggleBiPhase,
    flangeOn,
    toggleDubFlange,
    ringModOn,
    toggleRingMod,
    isDubSirenActive,
    startDubSiren,
    stopDubSiren,
    dubHornStep,
    triggerDubHorn,
    dubThunderStep,
    triggerDubThunder,
    triggerCustomDubSample,
    triggerDubSpringSplash,
    triggerDubSyndrum,
    activePulseFx,
    echoTimeMs,
    setEchoTimeMs,
    echoFeedback,
    setEchoFeedback,
    springMix,
    setSpringMix,
    subWeightDb,
    setSubWeightDb,
  };
}

/**
 * Host-Aware Modular FX Insert Signal Chain Slot
 * - Starts unpatched (`isPatched = false`) on init so no external FX unit is connected until selected.
 * - Adapts automatically via `hostVariant="sidebar" | "fullwidth"` and CSS `@container` queries
 *   so it fits cleanly on a single line in both narrow Master Bus columns (Astral Vortex FO-3)
 *   and full-width synth decks (Event Horizon FO-2 & Flux Centauri FO-1).
 */
export function HiltonDubChamberLauncher({
  hostVariant = "fullwidth",
  hostName = "ASTRAL VORTEX FO-3",
  isPatched = false,
  onPatch,
  onUnpatch,
  isExpanded = false,
  onToggleExpand,
  isDubThrowing = false,
  isTubbyFilterActive = false,
  biPhaseOn = false,
  flangeOn = false,
  ringModOn = false,
  isDubSirenActive = false,
  activePulseFx = null,
  onTogglePower,
}) {
  const activeCount =
    (isDubThrowing ? 1 : 0) +
    (isTubbyFilterActive ? 1 : 0) +
    (biPhaseOn ? 1 : 0) +
    (flangeOn ? 1 : 0) +
    (ringModOn ? 1 : 0) +
    (isDubSirenActive ? 1 : 0) +
    (activePulseFx ? 1 : 0);

  const handlePatchActivate = () => {
    if (onPatch) onPatch();
    else if (onTogglePower) onTogglePower();
    else if (onToggleExpand) onToggleExpand();
  };

  if (!isPatched) {
    return (
      <div
        className={`hdc_launcher_bar is_unpatched variant_${hostVariant}`}
        role="region"
        aria-label={`External FX Insert Slot for ${hostName}`}
      >
        <div className="hdc_launcher_left">
          <span className="hdc_insert_jack_dot" aria-hidden="true" />
          <span className="hdc_insert_slot_tag">FX INSERT</span>
          <select
            className="hdc_fx_unit_select"
            value="none"
            onChange={(e) => {
              if (e.target.value === "hilton-dub") {
                handlePatchActivate();
              }
            }}
            aria-label="Select External Effect Unit for Signal Chain"
            title={`Select an independent FX unit to patch into the ${hostName} signal chain`}
          >
            {AVAILABLE_FX_UNITS.map((unit) => (
              <option key={unit.id} value={unit.id}>
                {hostVariant === "sidebar" ? unit.shortLabel : unit.label}
              </option>
            ))}
          </select>
        </div>

        <div className="hdc_launcher_actions">
          <button
            type="button"
            className="hdc_patch_connect_btn"
            onClick={handlePatchActivate}
            title={`Patch Hilton Sound Dub Chamber into ${hostName} Signal Chain & Open Console`}
          >
            <span className="hdc_power_led" />
            <span className="hdc_patch_btn_full">PATCH DUB CHAMBER</span>
            <span className="hdc_patch_btn_short">PATCH DUB</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`hdc_launcher_bar is_engaged variant_${hostVariant}`}
      role="region"
      aria-label="Hilton Sound Dub Chamber Patched in Signal Chain"
    >
      <div className="hdc_launcher_left">
        <span className="hdc_brand_title_group">
          <span className="av_hilton_text_stack">
            <span className="av_hilton_justified" aria-label="ATLANTIS">
              {"ATLANTIS".split("").map((ch, idx) => (
                <span key={idx}>{ch === " " ? "\u00A0" : ch}</span>
              ))}
            </span>
            <span className="av_dub_matrix_wordmark">PREDATOR DUB</span>
          </span>
          <span className="jx_fo4_badge">FO-4</span>
        </span>
        <span
          className={`hdc_chain_status_pill ${
            activeCount > 0 ? "has_active_fx" : ""
          }`}
          title={`Signal Chain Confirmed: ${hostName} ➔ Hilton Sound Dub Chamber ➔ Master Out`}
        >
          <span className="hdc_power_led" />
          <span>
            {activeCount > 0 ? `${activeCount} FX ON` : "PATCHED"}
          </span>
        </span>
      </div>

      <div className="hdc_launcher_actions">
        <button
          type="button"
          className={`hdc_expand_btn ${isExpanded ? "is_expanded" : ""}`}
          onClick={onToggleExpand}
          title={
            isExpanded
              ? "Hide Hilton Sound Dub Chamber Panel (keeps audio patched)"
              : "Show Hilton Sound Dub Chamber Panel (All 10 FX Buttons & Scope)"
          }
        >
          <span>{isExpanded ? "HIDE" : "PANEL"}</span>
        </button>

        {onUnpatch && (
          <button
            type="button"
            className="hdc_unpatch_btn"
            onClick={onUnpatch}
            title={`Unpatch Hilton Sound Dub Chamber from ${hostName} Signal Chain (Return to Dry Bypass)`}
          >
            BYPASS
          </button>
        )}
      </div>
    </div>
  );
}

/**
 * Full-Width Adaptive Hilton Sound Dub Chamber Console
 * Displays the confirmed Signal Chain routing, Widescreen Retina Scope,
 * 4 dedicated Dub Parameter Pots, and ALL 10 Backlit Dub FX Buttons in a clean,
 * non-wrapping responsive grid that adapts to any host instrument!
 */
export function HiltonDubChamberRack({
  isOpen = false,
  onClose,
  onUnpatch,
  hostName = "ASTRAL VORTEX FO-3",
  isPlaying = false,
  isDubThrowing = false,
  onToggleThrow,
  isTubbyFilterActive = false,
  onToggleTubby,
  tubbyStepFreq = 42,
  biPhaseOn = false,
  onToggleBiPhase,
  flangeOn = false,
  onToggleFlange,
  ringModOn = false,
  onToggleRingMod,
  isDubSirenActive = false,
  onStartSiren,
  onStopSiren,
  activePulseFx = null,
  onTriggerSpring,
  onTriggerSyndrum,
  dubHornStep = 0,
  onTriggerHorn,
  dubThunderStep = 0,
  onTriggerThunder,
  onTriggerCustomSample,
  // Optional Dedicated Dub Knobs (connected to host Delay/Reverb/EQ or standalone engine)
  echoTimeLabel = "ECHO MIX / FEED",
  echoValDisplay = "38%",
  echoVal = 0.38,
  echoMin = 0,
  echoMax = 0.95,
  echoStep = 0.01,
  onChangeEcho,
  springLabel = "SPRING / SPACE",
  springValDisplay = "68%",
  springVal = 0.68,
  springMin = 0,
  springMax = 1,
  springStep = 0.01,
  onChangeSpring,
  ageLabel = "OXIDE / FLUTTER",
  ageValDisplay = "22%",
  ageVal = 0.22,
  ageMin = 0,
  ageMax = 1,
  ageStep = 0.01,
  onChangeAge,
  subLabel = "SUB WEIGHT (95Hz)",
  subValDisplay = "+0.0dB",
  subVal = 0,
  subMin = -12,
  subMax = 6,
  subStep = 0.5,
  onChangeSub,
}) {
  // Layout modes: "split" (Scope Left + Controls Right) | "compact" (Sleek All-Buttons Deck) | "theater" (Large Scope Top + 10-Col Controls Bottom)
  const [viewMode, setViewMode] = useState("split");
  const [isSamplerDeckOpen, setIsSamplerDeckOpen] = useState(true);

  // Expandable Drag-and-Drop Mini Tape Loop Sound Modules (with 1-SHOT/LOOP, FWD/REV, & Varispeed/Pitch)
  const [customPads, setCustomPads] = useState([
    {
      id: "custom-1",
      title: "TAPE 1",
      fileName: "",
      rawBuffer: null,
      pitchSt: 0,
      loopEnabled: false,
      reverseEnabled: false,
      isPlaying: false,
    },
  ]);
  const [dragOverPadId, setDragOverPadId] = useState(null);
  const fileInputRef = useRef(null);
  const pendingPadIdRef = useRef(null);
  const nextPadSeqRef = useRef(2);
  const activeVoicesRef = useRef({});

  useEffect(() => {
    const voicesMap = activeVoicesRef.current;
    return () => {
      Object.values(voicesMap).forEach((v) => v?.stop?.());
    };
  }, []);

  const formatSampleLabel = (name) => {
    const base = String(name || "")
      .replace(/\.[^/.]+$/, "")
      .replace(/[_-]+/g, " ")
      .trim()
      .toUpperCase();
    return base.length > 13 ? `${base.slice(0, 12)}…` : base || "SAMPLE";
  };

  const stopPadVoice = useCallback((padId) => {
    const existing = activeVoicesRef.current[padId];
    if (existing) {
      delete activeVoicesRef.current[padId];
      existing.stop?.();
    }
    setCustomPads((prev) =>
      prev.map((p) => (p.id === padId ? { ...p, isPlaying: false } : p))
    );
  }, []);

  const startPadVoice = useCallback(
    async (padId, rawBuffer, pitchSt, loopEnabled, reverseEnabled) => {
      if (!rawBuffer || !onTriggerCustomSample) return;
      const existing = activeVoicesRef.current[padId];
      if (existing) {
        delete activeVoicesRef.current[padId];
        existing.stop?.();
      }
      setCustomPads((prev) =>
        prev.map((p) => (p.id === padId ? { ...p, isPlaying: true } : p))
      );

      let voiceHandle = null;
      voiceHandle = await onTriggerCustomSample(rawBuffer, pitchSt, {
        loop: loopEnabled,
        reverse: reverseEnabled,
        onEnded: () => {
          if (
            !voiceHandle ||
            activeVoicesRef.current[padId] === voiceHandle
          ) {
            delete activeVoicesRef.current[padId];
            setCustomPads((prev) =>
              prev.map((p) =>
                p.id === padId ? { ...p, isPlaying: false } : p
              )
            );
          }
        },
      });

      if (voiceHandle) {
        activeVoicesRef.current[padId] = voiceHandle;
      } else {
        // Fallback if host returned undefined (1-shot fire-and-forget)
        setTimeout(() => {
          setCustomPads((prev) =>
            prev.map((p) => (p.id === padId ? { ...p, isPlaying: false } : p))
          );
        }, 650);
      }
    },
    [onTriggerCustomSample]
  );

  const loadAudioFileOntoPad = async (file, targetPadId) => {
    if (!file) return;
    try {
      const arrayBuf = await file.arrayBuffer();
      const shortName = formatSampleLabel(file.name);
      let padPitch = 0;
      let padLoop = false;
      let padRev = false;
      setCustomPads((prev) =>
        prev.map((p) => {
          if (p.id === targetPadId) {
            padPitch = p.pitchSt || 0;
            padLoop = Boolean(p.loopEnabled);
            padRev = Boolean(p.reverseEnabled);
            return { ...p, fileName: shortName, rawBuffer: arrayBuf };
          }
          return p;
        })
      );
      startPadVoice(targetPadId, arrayBuf, padPitch, padLoop, padRev);
    } catch {
      // Ignore file read errors
    }
  };

  const handleAddCustomPad = () => {
    setIsSamplerDeckOpen(true);
    const seq = nextPadSeqRef.current++;
    setCustomPads((prev) => [
      ...prev,
      {
        id: `custom-${seq}`,
        title: `TAPE ${seq}`,
        fileName: "",
        rawBuffer: null,
        pitchSt: 0,
        loopEnabled: false,
        reverseEnabled: false,
        isPlaying: false,
      },
    ]);
  };

  const handleDropOnAddBtn = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOverPadId(null);
    const file = e.dataTransfer?.files?.[0];
    if (!file) return;
    try {
      const arrayBuf = await file.arrayBuffer();
      const seq = nextPadSeqRef.current++;
      const newId = `custom-${seq}`;
      const shortName = formatSampleLabel(file.name);
      setCustomPads((prev) => [
        ...prev,
        {
          id: newId,
          title: `TAPE ${seq}`,
          fileName: shortName,
          rawBuffer: arrayBuf,
          pitchSt: 0,
          loopEnabled: false,
          reverseEnabled: false,
          isPlaying: true,
        },
      ]);
      startPadVoice(newId, arrayBuf, 0, false, false);
    } catch {
      // Ignore
    }
  };

  const handlePadPitchChange = (padId, nextSt) => {
    setCustomPads((prev) =>
      prev.map((p) => (p.id === padId ? { ...p, pitchSt: nextSt } : p))
    );
    activeVoicesRef.current[padId]?.setPitchSemitones?.(nextSt);
  };

  const handleTogglePadLoop = (pad) => {
    const nextLoop = !pad.loopEnabled;
    setCustomPads((prev) =>
      prev.map((p) =>
        p.id === pad.id ? { ...p, loopEnabled: nextLoop } : p
      )
    );
    const activeVoice = activeVoicesRef.current[pad.id];
    if (activeVoice) {
      if (!nextLoop) {
        // Switching from LOOP back to 1-SHOT while looping stops the latched loop cleanly
        stopPadVoice(pad.id);
      } else {
        activeVoice.setLoop?.(true);
      }
    }
  };

  const handleTogglePadReverse = (pad) => {
    const nextRev = !pad.reverseEnabled;
    setCustomPads((prev) =>
      prev.map((p) =>
        p.id === pad.id ? { ...p, reverseEnabled: nextRev } : p
      )
    );
    activeVoicesRef.current[pad.id]?.setReverse?.(nextRev);
  };

  const handleClearOrRemovePad = (e, pad) => {
    e.stopPropagation();
    stopPadVoice(pad.id);
    if (pad.rawBuffer) {
      setCustomPads((prev) =>
        prev.map((p) =>
          p.id === pad.id
            ? {
                ...p,
                fileName: "",
                rawBuffer: null,
                pitchSt: 0,
                loopEnabled: false,
                reverseEnabled: false,
                isPlaying: false,
              }
            : p
        )
      );
    } else if (customPads.length > 1) {
      setCustomPads((prev) => prev.filter((p) => p.id !== pad.id));
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className={`hdc_rack_drawer layout_${viewMode}`}
      role="region"
      aria-label="Atlantis Predator Dub FO-4"
    >
      <div className="hdc_rack_header">
        <div className="hdc_rack_brand">
          <span className="hdc_brand_title_group">
            <span className="av_hilton_text_stack">
              <span className="av_hilton_justified" aria-label="ATLANTIS">
                {"ATLANTIS".split("").map((ch, idx) => (
                  <span key={idx}>{ch === " " ? "\u00A0" : ch}</span>
                ))}
              </span>
              <span className="av_dub_matrix_wordmark">PREDATOR DUB</span>
            </span>
            <span className="jx_fo4_badge">FO-4</span>
          </span>

          {/* Signal Chain Routing Confirmation Badge */}
          <div
            className="hdc_signal_chain_badge"
            title={`Active Signal Chain: ${hostName} routed through Atlantis Predator Dub FO-4 to Master Output`}
          >
            <span className="hdc_chain_led" />
            <span className="hdc_chain_lbl">SIGNAL CHAIN:</span>
            <span className="hdc_chain_host">{hostName}</span>
            <span className="hdc_chain_arrow">➔</span>
            <span className="hdc_chain_unit">PREDATOR DUB FO-4</span>
            <span className="hdc_chain_arrow">➔</span>
            <span className="hdc_chain_out">OUT</span>
          </div>
        </div>

        <div className="hdc_rack_hdr_controls">
          <div
            className="hdc_layout_mode_group"
            role="group"
            aria-label="Dub Chamber Layout Mode"
          >
            <button
              type="button"
              className={`hdc_view_mode_btn ${
                viewMode === "split" ? "is_active" : ""
              }`}
              onClick={() => setViewMode("split")}
              title="Split View: Retina Scope on Left + 4 Pots & All 10 Dub FX Buttons on Right"
            >
              SPLIT
            </button>
            <button
              type="button"
              className={`hdc_view_mode_btn ${
                viewMode === "compact" ? "is_active" : ""
              }`}
              onClick={() => setViewMode("compact")}
              title="Compact Deck View: Low-profile strip showing 4 Pots & All 10 Dub FX Buttons"
            >
              COMPACT
            </button>
            <button
              type="button"
              className={`hdc_view_mode_btn ${
                viewMode === "theater" ? "is_active" : ""
              }`}
              onClick={() => setViewMode("theater")}
              title="Theater Scope View: Extra-large Widescreen Scope above a 10-column Dub Pad strip"
            >
              THEATER
            </button>
          </div>

          <button
            type="button"
            className={`hdc_sampler_toggle_btn ${
              isSamplerDeckOpen ? "is_active" : ""
            }`}
            onClick={() => setIsSamplerDeckOpen((v) => !v)}
            title="Toggle User Dub Sampler Deck (Drag & drop custom sounds with per-pad Pitch / Varispeed control)"
          >
            <span>SAMPLER ({customPads.length})</span>
          </button>

          {onClose && (
            <button
              type="button"
              className="hdc_expand_btn is_expanded"
              onClick={onClose}
              title="Hide Hilton Sound Dub Chamber Panel (keeps signal chain patched)"
            >
              HIDE
            </button>
          )}

          {onUnpatch && (
            <button
              type="button"
              className="hdc_unpatch_btn"
              onClick={onUnpatch}
              title={`Unpatch Hilton Sound Dub Chamber from ${hostName} Signal Chain`}
            >
              BYPASS
            </button>
          )}
        </div>
      </div>

      <div
        className={`hdc_rack_body ${
          viewMode === "theater"
            ? "is_theater_scope"
            : viewMode === "compact"
            ? "is_compact_deck"
            : ""
        }`}
      >
        {/* LEFT / TOP: WIDESCREEN HIGH-RES VECTOR OLED SCOPE (Hidden in Compact Deck mode) */}
        {viewMode !== "compact" && (
          <div className="hdc_widescreen_scope_stage">
            <HiltonDubScopeCanvas
              isDubThrowing={isDubThrowing}
              isTubbyFilterActive={isTubbyFilterActive}
              tubbyStepFreq={tubbyStepFreq}
              biPhaseOn={biPhaseOn}
              flangeOn={flangeOn}
              ringModOn={ringModOn}
              isDubSirenActive={isDubSirenActive}
              activePulseFx={activePulseFx}
              dubHornMode={(dubHornStep + 2) % 3}
              dubThunderMode={(dubThunderStep + 2) % 3}
              isPlaying={isPlaying}
              isWidescreen
            />
          </div>
        )}

        {/* RIGHT / BOTTOM: 4 DEDICATED DUB POTS + ALL 10 BACKLIT HARDWARE PADS */}
        <div className="hdc_controls_column">
          <div className="hdc_pots_strip">
            <label className="hdc_pot_cell">
              <span className="hdc_pot_lbl">{echoTimeLabel}</span>
              <span className="hdc_pot_val">{echoValDisplay}</span>
              <input
                type="range"
                className="hdc_pot_slider"
                min={echoMin}
                max={echoMax}
                step={echoStep}
                value={echoVal}
                onChange={(e) => onChangeEcho?.(parseFloat(e.target.value))}
              />
            </label>

            <label className="hdc_pot_cell">
              <span className="hdc_pot_lbl">{springLabel}</span>
              <span className="hdc_pot_val">{springValDisplay}</span>
              <input
                type="range"
                className="hdc_pot_slider"
                min={springMin}
                max={springMax}
                step={springStep}
                value={springVal}
                onChange={(e) => onChangeSpring?.(parseFloat(e.target.value))}
              />
            </label>

            <label className="hdc_pot_cell">
              <span className="hdc_pot_lbl">{ageLabel}</span>
              <span className="hdc_pot_val">{ageValDisplay}</span>
              <input
                type="range"
                className="hdc_pot_slider"
                min={ageMin}
                max={ageMax}
                step={ageStep}
                value={ageVal}
                onChange={(e) => onChangeAge?.(parseFloat(e.target.value))}
              />
            </label>

            <label className="hdc_pot_cell">
              <span className="hdc_pot_lbl">{subLabel}</span>
              <span className="hdc_pot_val">{subValDisplay}</span>
              <input
                type="range"
                className="hdc_pot_slider"
                min={subMin}
                max={subMax}
                step={subStep}
                value={subVal}
                onChange={(e) => onChangeSub?.(parseFloat(e.target.value))}
              />
            </label>
          </div>

          <div className="hdc_rack_pad_grid">
            {/* ROW 1: 5 LATCHING DUB PROCESSORS */}
            <button
              type="button"
              className={`av_dub_fx_pad pad_throw ${
                isDubThrowing ? "is_active" : ""
              }`}
              onClick={onToggleThrow}
              title="⚡ DUB THROW (Toggle ON/OFF) — Smoothly routes audio into a warm 78% RE-201 Space Echo feedback swell without clipping."
            >
              <span className="av_dub_pad_led" />
              <div className="av_dub_pad_top">
                <DubPadVectorIcon type="throw" />
                <span className="av_dub_pad_title">
                  {isDubThrowing ? "THROW ON" : "THROW"}
                </span>
              </div>
              <span className="av_dub_pad_sub">RE-201 ECHO</span>
            </button>

            <button
              type="button"
              className={`av_dub_fx_pad pad_tubby ${
                isTubbyFilterActive ? "is_active" : ""
              }`}
              onClick={onToggleTubby}
              title="🎛️ TUBBY HP (Toggle ON/OFF) — King Tubby's Altec passive stepped high-pass dub sweep (110Hz–640Hz)."
            >
              <span className="av_dub_pad_led" />
              <div className="av_dub_pad_top">
                <DubPadVectorIcon type="tubby" />
                <span className="av_dub_pad_title">
                  {isTubbyFilterActive ? "TUBBY ON" : "TUBBY HP"}
                </span>
              </div>
              <span className="av_dub_pad_sub">
                {isTubbyFilterActive ? `${tubbyStepFreq}Hz STEP` : "ALTEC HP"}
              </span>
            </button>

            <button
              type="button"
              className={`av_dub_fx_pad pad_biphase ${
                biPhaseOn ? "is_active" : ""
              }`}
              onClick={onToggleBiPhase}
              title="🌀 BI-PHASE (Toggle ON/OFF) — Lee 'Scratch' Perry Black Ark 4-stage optical dub phaser + Thermal Vision scope."
            >
              <span className="av_dub_pad_led" />
              <div className="av_dub_pad_top">
                <DubPadVectorIcon type="biphase" />
                <span className="av_dub_pad_title">
                  {biPhaseOn ? "PHASE ON" : "BI-PHASE"}
                </span>
              </div>
              <span className="av_dub_pad_sub">OPTICAL 4-STG</span>
            </button>

            <button
              type="button"
              className={`av_dub_fx_pad pad_flange ${
                flangeOn ? "is_active" : ""
              }`}
              onClick={onToggleFlange}
              title="🪐 TAPE FLANGE (Toggle ON/OFF) — Kingston through-zero style tape reel flanger."
            >
              <span className="av_dub_pad_led" />
              <div className="av_dub_pad_top">
                <DubPadVectorIcon type="flange" />
                <span className="av_dub_pad_title">
                  {flangeOn ? "FLANGE ON" : "FLANGE"}
                </span>
              </div>
              <span className="av_dub_pad_sub">REEL JET</span>
            </button>

            <button
              type="button"
              className={`av_dub_fx_pad pad_ringmod ${
                ringModOn ? "is_active" : ""
              }`}
              onClick={onToggleRingMod}
              title="💍 RING MOD (Toggle ON/OFF) — Scientist / Jah Shaka 110Hz metallic ring modulator."
            >
              <span className="av_dub_pad_led" />
              <div className="av_dub_pad_top">
                <DubPadVectorIcon type="ringmod" />
                <span className="av_dub_pad_title">
                  {ringModOn ? "RING ON" : "RING MOD"}
                </span>
              </div>
              <span className="av_dub_pad_sub">SHAKA 110Hz</span>
            </button>

            {/* ROW 2: 5 DUB SOUND-SYSTEM TRIGGERS */}
            <button
              type="button"
              className={`av_dub_fx_pad pad_spring ${
                activePulseFx === "spring" ? "is_active" : ""
              }`}
              onClick={onTriggerSpring}
              title="🌊 SPRING SPLASH (Click) — King Tubby / Fisher SpaceXpander mechanical dual-spring tank coil crash."
            >
              <span className="av_dub_pad_led" />
              <div className="av_dub_pad_top">
                <DubPadVectorIcon type="spring" />
                <span className="av_dub_pad_title">SPRING</span>
              </div>
              <span className="av_dub_pad_sub">TANK CRASH</span>
            </button>

            <button
              type="button"
              className={`av_dub_fx_pad pad_siren ${
                isDubSirenActive ? "is_active" : ""
              }`}
              onPointerDown={(e) => {
                e.preventDefault();
                e.currentTarget.setPointerCapture(e.pointerId);
                onStartSiren?.();
              }}
              onPointerUp={(e) => {
                try {
                  e.currentTarget.releasePointerCapture(e.pointerId);
                } catch {
                  // ignore
                }
                onStopSiren?.();
              }}
              onPointerCancel={onStopSiren}
              title="🚨 DUB SIREN (Hold) — NJD / Jah Shaka LFO-modulated analog dub siren."
            >
              <span className="av_dub_pad_led" />
              <div className="av_dub_pad_top">
                <DubPadVectorIcon type="siren" />
                <span className="av_dub_pad_title">SIREN</span>
              </div>
              <span className="av_dub_pad_sub">HOLD N.J.D.</span>
            </button>

            <button
              type="button"
              className={`av_dub_fx_pad pad_syndrum ${
                activePulseFx === "syndrum" ? "is_active" : ""
              }`}
              onClick={onTriggerSyndrum}
              title="💥 SYNDRUM ZAP (Click) — Scientist / Mad Professor Pollard Syndrum exponential pitch-drop zap."
            >
              <span className="av_dub_pad_led" />
              <div className="av_dub_pad_top">
                <DubPadVectorIcon type="syndrum" />
                <span className="av_dub_pad_title">SYNDRUM</span>
              </div>
              <span className="av_dub_pad_sub">PITCH ZAP</span>
            </button>

            <button
              type="button"
              className={`av_dub_fx_pad pad_horn ${
                activePulseFx === "horn" ? "is_active" : ""
              }`}
              onClick={onTriggerHorn}
              title="📯 DUB HORN / LASER / SUB (Click) — Cycles Roots Brass Horn Skank, Jah Shaka Sci-Fi Laser & Sub-Sonic Bass Bomb."
            >
              <span className="av_dub_pad_led" />
              <div className="av_dub_pad_top">
                <DubPadVectorIcon type="horn" />
                <span className="av_dub_pad_title">DUB HORN</span>
              </div>
              <span className="av_dub_pad_sub">
                {dubHornStep % 3 === 0
                  ? "BRASS SKANK"
                  : dubHornStep % 3 === 1
                  ? "LASER BEAM"
                  : "SUB BOMB"}
              </span>
            </button>

            <button
              type="button"
              className={`av_dub_fx_pad pad_thunder ${
                activePulseFx === "thunder" ? "is_active" : ""
              }`}
              onClick={onTriggerThunder}
              title="⚡ THUNDER (Click) — Authentic 3.4s King Tubby High-Voltage Lightning Crack & Rolling Seismic Thunder Peal."
            >
              <span className="av_dub_pad_led" />
              <div className="av_dub_pad_top">
                <DubPadVectorIcon type="thunder" />
                <span className="av_dub_pad_title">THUNDER</span>
              </div>
              <span className="av_dub_pad_sub">BOLT CLAP</span>
            </button>
          </div>
        </div>
      </div>

      {/* FULL-WIDTH USER DUB SAMPLER DECK (OUTSIDE .hdc_rack_body SO PREDATOR SCOPE IS NEVER SQUISHED!) */}
      {isSamplerDeckOpen && (
        <div className="hdc_sampler_deck">
          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*,.wav,.mp3,.ogg,.flac,.m4a"
            style={{ display: "none" }}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file && pendingPadIdRef.current) {
                loadAudioFileOntoPad(file, pendingPadIdRef.current);
              }
              e.target.value = "";
            }}
          />

          <div className="hdc_sampler_deck_hdr">
            <div className="hdc_sampler_deck_title_wrap">
              <span className="hdc_sampler_deck_dot" />
              <span className="hdc_sampler_deck_title">
                MINI DUB TAPE LOOP &amp; 1-SHOT DECK
              </span>
              <span className="hdc_sampler_deck_hint">
                DRAG &amp; DROP .WAV / .MP3 • TOGGLE 1-SHOT OR ∞ LOOP • FWD / REV • LIVE SPEED CAPSTAN
              </span>
            </div>

            <button
              type="button"
              className={`hdc_add_custom_pad_btn ${
                dragOverPadId === "add-btn" ? "is_drag_over" : ""
              }`}
              onClick={handleAddCustomPad}
              onDragOver={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (dragOverPadId !== "add-btn") setDragOverPadId("add-btn");
              }}
              onDragLeave={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (dragOverPadId === "add-btn") setDragOverPadId(null);
              }}
              onDrop={handleDropOnAddBtn}
              title="Click to add another Mini Tape Loop Module — or drag & drop an audio file directly here to create & load a new tape module!"
            >
              <span className="hdc_add_pad_plus">+</span>
              <span>ADD TAPE MODULE</span>
            </button>
          </div>

          <div className="hdc_sampler_cards_grid">
            {customPads.map((pad) => {
              const isLoaded = Boolean(pad.rawBuffer);
              const isDragging = dragOverPadId === pad.id;
              const isPadPlaying = Boolean(pad.isPlaying);
              const isLoop = Boolean(pad.loopEnabled);
              const isRev = Boolean(pad.reverseEnabled);
              const pitchSt = pad.pitchSt || 0;
              const speedRatio = Math.pow(2, pitchSt / 12);
              const spinDurationSec = Math.max(
                0.65,
                Math.min(4.8, 2.2 / speedRatio)
              ).toFixed(2);
              const pitchLabel =
                pitchSt === 0
                  ? "1.00× (0st)"
                  : `${speedRatio.toFixed(2)}× (${
                      pitchSt > 0 ? "+" : ""
                    }${pitchSt}st)`;

              return (
                <div
                  key={pad.id}
                  className={`hdc_sampler_card hdc_tape_module_card ${
                    isLoaded ? "is_loaded" : "is_empty"
                  } ${isDragging ? "is_drag_over" : ""} ${
                    isPadPlaying ? "is_active" : ""
                  } ${isLoop ? "is_loop_mode" : "is_oneshot_mode"} ${
                    isRev ? "is_reverse_mode" : ""
                  }`}
                  style={{ "--reel-spin-dur": `${spinDurationSec}s` }}
                  onDragOver={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (dragOverPadId !== pad.id) setDragOverPadId(pad.id);
                  }}
                  onDragLeave={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (dragOverPadId === pad.id) setDragOverPadId(null);
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setDragOverPadId(null);
                    const file = e.dataTransfer?.files?.[0];
                    if (file) {
                      loadAudioFileOntoPad(file, pad.id);
                    }
                  }}
                >
                  {/* TOP ROW: MINI REEL-TO-REEL TAPE WINDOW + PLAY/STOP TRANSPORT + CLEAR */}
                  <div className="hdc_sampler_card_top">
                    <button
                      type="button"
                      className="hdc_sampler_trigger_btn hdc_mini_tape_window"
                      onClick={() => {
                        if (isLoaded) {
                          if (isPadPlaying && isLoop) {
                            stopPadVoice(pad.id);
                          } else {
                            startPadVoice(
                              pad.id,
                              pad.rawBuffer,
                              pitchSt,
                              isLoop,
                              isRev
                            );
                          }
                        } else {
                          pendingPadIdRef.current = pad.id;
                          fileInputRef.current?.click();
                        }
                      }}
                      title={
                        isLoaded
                          ? isPadPlaying && isLoop
                            ? `■ Stop "${pad.fileName}" Tape Loop`
                            : `▶ ${
                                isLoop ? "Start Continuous Tape Loop" : "Fire 1-Shot"
                              }: "${pad.fileName}" (${pitchLabel}, ${
                                isRev ? "REVERSE" : "FORWARD"
                              }) • Drag & drop a new audio file to replace`
                          : `📼 ${pad.title} — Drag & drop any .WAV / .MP3 / .OGG file onto this Mini Tape Loop, or click to browse from disk`
                      }
                    >
                      {/* Miniature Dual-Spool Magnetic Tape Cassette / Reel SVG */}
                      <svg
                        viewBox="0 0 68 30"
                        className="hdc_mini_reels_svg"
                        aria-hidden="true"
                      >
                        <rect
                          x="1"
                          y="1"
                          width="66"
                          height="28"
                          rx="4"
                          className="hdc_cassette_housing"
                        />
                        {/* Oxide Magnetic Tape Path Across Lower Capstan */}
                        <path
                          d="M 19 8.5 H 49 M 12 22.5 L 22 25.5 H 46 L 56 22.5"
                          className="hdc_tape_ribbon"
                        />
                        {/* Capstan Playhead Guide */}
                        <rect
                          x="31.5"
                          y="22.5"
                          width="5"
                          height="4"
                          rx="1"
                          className="hdc_tape_head_block"
                        />
                        {/* Left Supply Spool */}
                        <g className="hdc_reel_spool spool_left">
                          <circle
                            cx="19"
                            cy="15"
                            r="9.2"
                            className="hdc_reel_flange"
                          />
                          <circle
                            cx="19"
                            cy="15"
                            r="6.2"
                            className="hdc_reel_oxide"
                          />
                          <circle
                            cx="19"
                            cy="15"
                            r="2.4"
                            className="hdc_reel_hub"
                          />
                          <path
                            d="M 19 6.2 V 11.8 M 11.4 19.4 L 16.2 16.6 M 26.6 19.4 L 21.8 16.6"
                            className="hdc_reel_spokes"
                          />
                        </g>
                        {/* Right Take-Up Spool */}
                        <g className="hdc_reel_spool spool_right">
                          <circle
                            cx="49"
                            cy="15"
                            r="9.2"
                            className="hdc_reel_flange"
                          />
                          <circle
                            cx="49"
                            cy="15"
                            r="6.2"
                            className="hdc_reel_oxide"
                          />
                          <circle
                            cx="49"
                            cy="15"
                            r="2.4"
                            className="hdc_reel_hub"
                          />
                          <path
                            d="M 49 6.2 V 11.8 M 41.4 19.4 L 46.2 16.6 M 56.6 19.4 L 51.8 16.6"
                            className="hdc_reel_spokes"
                          />
                        </g>
                      </svg>

                      <div className="hdc_sampler_btn_text">
                        <div className="hdc_tape_title_line">
                          <span className="hdc_sampler_led" />
                          <span className="hdc_sampler_main_lbl">
                            {isDragging
                              ? "DROP AUDIO"
                              : isLoaded
                              ? pad.fileName
                              : pad.title}
                          </span>
                        </div>
                        <span className="hdc_sampler_sub_lbl">
                          {!isLoaded
                            ? "⤓ DROP OR LOAD .WAV"
                            : isPadPlaying && isLoop
                            ? `■ STOP LOOP (${isRev ? "◀ REV" : "▶ FWD"})`
                            : isPadPlaying
                            ? `● PLAYING 1-SHOT (${isRev ? "◀" : "▶"})`
                            : isLoop
                            ? `▶ START LOOP (${isRev ? "◀ REV" : "▶ FWD"})`
                            : `▶ FIRE 1-SHOT (${isRev ? "◀ REV" : "▶ FWD"})`}
                        </span>
                      </div>
                    </button>

                    {(isLoaded || customPads.length > 1) && (
                      <button
                        type="button"
                        className="hdc_sampler_clear_btn"
                        onClick={(e) => handleClearOrRemovePad(e, pad)}
                        title={
                          isLoaded
                            ? "Stop & eject loaded sound from this Mini Tape Module"
                            : "Remove this Mini Tape Module"
                        }
                      >
                        ×
                      </button>
                    )}
                  </div>

                  {/* MIDDLE ROW: PERMANENT ■ STOP + 1-SHOT / ∞ LOOP TOGGLE + ▶ FWD / ◀ REV DIRECTION TOGGLE */}
                  <div className="hdc_tape_mode_bar">
                    <button
                      type="button"
                      className={`hdc_tape_mode_btn mode_stop ${
                        isPadPlaying ? "is_active" : ""
                      }`}
                      onClick={() => stopPadVoice(pad.id)}
                      title="■ STOP — Immediately stops active tape loop or one-shot playback on this module"
                    >
                      <span>■ STOP</span>
                    </button>

                    <button
                      type="button"
                      className={`hdc_tape_mode_btn mode_loop ${
                        isLoop ? "is_active" : ""
                      }`}
                      onClick={() => handleTogglePadLoop(pad)}
                      title={
                        isLoop
                          ? "∞ LOOP ON — Sample loops continuously like a magnetic tape loop until stopped (Click to switch to 1-SHOT mode)"
                          : "1-SHOT MODE — Sample plays once per trigger (Click to switch to continuous ∞ LOOP mode)"
                      }
                    >
                      <span>{isLoop ? "∞ LOOP ON" : "1-SHOT"}</span>
                    </button>

                    <button
                      type="button"
                      className={`hdc_tape_mode_btn mode_rev ${
                        isRev ? "is_active" : ""
                      }`}
                      onClick={() => handleTogglePadReverse(pad)}
                      title={
                        isRev
                          ? "◀ REVERSE ON — Plays the sample backwards & spins tape reels in reverse (Click for Forward)"
                          : "▶ FORWARD — Standard forward tape playback (Click to reverse sample)"
                      }
                    >
                      <span>{isRev ? "◀ REV ON" : "▶ FWD"}</span>
                    </button>
                  </div>

                  {/* BOTTOM ROW: LIVE TAPE CAPSTAN SPEED / PITCH SLIDER (-12st / 0.50× .. +12st / 2.00×) */}
                  <div
                    className="hdc_sampler_pitch_row"
                    title="Tape Capstan Speed & Pitch (-12st / 0.50× to +12st / 2.00× • Bends live during loop playback • Double-click to reset to 1.00×)"
                  >
                    <div className="hdc_sampler_pitch_hdr">
                      <span className="hdc_sampler_pitch_lbl">TAPE SPEED</span>
                      <span className="hdc_sampler_pitch_val">{pitchLabel}</span>
                    </div>
                    <input
                      type="range"
                      className="hdc_sampler_pitch_slider"
                      min={-12}
                      max={12}
                      step={1}
                      value={pitchSt}
                      onDoubleClick={() => handlePadPitchChange(pad.id, 0)}
                      onChange={(e) =>
                        handlePadPitchChange(
                          pad.id,
                          parseInt(e.target.value, 10)
                        )
                      }
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Encode stereo Float32 PCM buffers into a downloadable 16-bit .WAV Blob
 */
function encodeStandaloneWavBlob(leftChunks, rightChunks, sampleRate) {
  const totalSamples = leftChunks.reduce((acc, c) => acc + c.length, 0);
  const buffer = new ArrayBuffer(44 + totalSamples * 4);
  const view = new DataView(buffer);
  const writeStr = (off, str) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(off + i, str.charCodeAt(i));
    }
  };
  writeStr(0, "RIFF");
  view.setUint32(4, 36 + totalSamples * 4, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 2, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 4, true);
  view.setUint16(32, 4, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, totalSamples * 4, true);

  let offset = 44;
  for (let b = 0; b < leftChunks.length; b++) {
    const l = leftChunks[b];
    const r = rightChunks[b];
    for (let i = 0; i < l.length; i++) {
      const sl = Math.max(-1, Math.min(1, l[i]));
      const sr = Math.max(-1, Math.min(1, r[i]));
      view.setInt16(offset, sl < 0 ? sl * 0x8000 : sl * 0x7fff, true);
      view.setInt16(offset + 2, sr < 0 ? sr * 0x8000 : sr * 0x7fff, true);
      offset += 4;
    }
  }
  return new Blob([buffer], { type: "audio/wav" });
}

/**
 * Standalone Full-Chassis Console for ATLANTIS PREDATOR DUB FO-4 (/sound-lab/predator-dub)
 * Includes a built-in Dub Skank / Breakbeat / Sub-Bass Test Feeder, 16-Bit .WAV Master Recorder,
 * Widescreen Predator Vector Scope, 4 Dub Pots, 10 Dub FX Pads, and the Mini Tape Loop Deck.
 */
export function PredatorDubStandaloneConsole({ initialStemId = null }) {
  const audioCtxRef = useRef(null);
  const masterBusRef = useRef(null);
  const stemFeedTapRef = useRef(null);
  const stemSourceRef = useRef(null);
  const skankTimerRef = useRef(null);
  const wavCacheRef = useRef({});
  const recProcessorRef = useRef(null);
  const recLeftRef = useRef([]);
  const recRightRef = useRef([]);
  const recTimerRef = useRef(null);

  const [activeStemId, setActiveStemId] = useState(
    () =>
      PREDATOR_DUB_STEMS.find((s) => s.id === initialStemId)?.id ||
      "roots-skank"
  );
  const [isPlayingStem, setIsPlayingStem] = useState(false);
  const [isRecordingWav, setIsRecordingWav] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [lastExportUrl, setLastExportUrl] = useState(null);
  const [lastExportName, setLastExportName] = useState("");

  const ensureStandaloneAudio = useCallback(() => {
    if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
      if (audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume();
      }
      return audioCtxRef.current;
    }
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioContext();
    audioCtxRef.current = ctx;

    const masterBus = ctx.createGain();
    masterBus.gain.value = 0.88;
    masterBus.connect(ctx.destination);
    masterBusRef.current = masterBus;

    const stemFeedTap = ctx.createGain();
    stemFeedTap.gain.value = 0.78;
    // Also route dry stem at a balanced level into masterBus so dry + wet blend naturally
    const dryStemGain = ctx.createGain();
    dryStemGain.gain.value = 0.62;
    stemFeedTap.connect(dryStemGain);
    dryStemGain.connect(masterBus);
    stemFeedTapRef.current = stemFeedTap;

    return ctx;
  }, []);

  const dubEngine = useStandaloneHiltonDubEngine({
    getAudioContext: ensureStandaloneAudio,
    getDestinationNode: () => masterBusRef.current,
    getInputTapNode: () => stemFeedTapRef.current,
  });

  // Automatically patch the standalone console on mount so it's ready to play immediately
  const { patchSignalChain } = dubEngine;
  useEffect(() => {
    patchSignalChain();
  }, [patchSignalChain]);

  const stopStemPlayback = useCallback(() => {
    if (skankTimerRef.current) {
      clearInterval(skankTimerRef.current);
      skankTimerRef.current = null;
    }
    if (stemSourceRef.current) {
      try {
        stemSourceRef.current.stop();
      } catch {
        // ignore
      }
      stemSourceRef.current = null;
    }
    setIsPlayingStem(false);
  }, []);

  const startStemPlayback = useCallback(
    async (stemId = activeStemId) => {
      stopStemPlayback();
      const ctx = ensureStandaloneAudio();
      patchSignalChain();
      const stem =
        PREDATOR_DUB_STEMS.find((s) => s.id === stemId) ||
        PREDATOR_DUB_STEMS[0];
      setActiveStemId(stem.id);
      setIsPlayingStem(true);

      if (stem.type === "synth") {
        // Authentic King Tubby Minor Dub Organ Skank + Sub-Bass Riddim Loop
        let step = 0;
        const playSkankStep = () => {
          if (!audioCtxRef.current || !stemFeedTapRef.current) return;
          const now = ctx.currentTime;
          // Sub bass pulse on steps 0, 3, 4, 6
          const subNotes = [55, 0, 0, 55, 65.41, 0, 49, 0];
          const subHz = subNotes[step % 8];
          if (subHz > 0) {
            const subOsc = ctx.createOscillator();
            subOsc.type = "triangle";
            subOsc.frequency.setValueAtTime(subHz, now);
            const subLp = ctx.createBiquadFilter();
            subLp.type = "lowpass";
            subLp.frequency.value = 140;
            const subGain = ctx.createGain();
            subGain.gain.setValueAtTime(0.42, now);
            subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
            subOsc.connect(subLp);
            subLp.connect(subGain);
            subGain.connect(stemFeedTapRef.current);
            subOsc.start(now);
            subOsc.stop(now + 0.4);
          }
          // Offbeat Dub Organ Skank Chord on odd steps (1, 3, 5, 7)
          if (step % 2 === 1) {
            const chordHz =
              step % 4 === 1 ? [220, 261.63, 329.63, 392] : [196, 246.94, 293.66, 392];
            const skankBp = ctx.createBiquadFilter();
            skankBp.type = "bandpass";
            skankBp.frequency.value = 1150;
            skankBp.Q.value = 2.2;
            const skankGain = ctx.createGain();
            skankGain.gain.setValueAtTime(0.24, now);
            skankGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.14);
            skankBp.connect(skankGain);
            skankGain.connect(stemFeedTapRef.current);
            chordHz.forEach((hz) => {
              const o = ctx.createOscillator();
              o.type = "sawtooth";
              o.frequency.setValueAtTime(hz, now);
              o.connect(skankBp);
              o.start(now);
              o.stop(now + 0.15);
            });
          }
          step++;
        };
        playSkankStep();
        skankTimerRef.current = setInterval(playSkankStep, 410);
      } else if (stem.url) {
        try {
          let audioBuf = wavCacheRef.current[stem.url];
          if (!audioBuf) {
            const resp = await fetch(stem.url);
            const arr = await resp.arrayBuffer();
            audioBuf = await ctx.decodeAudioData(arr);
            wavCacheRef.current[stem.url] = audioBuf;
          }
          const src = ctx.createBufferSource();
          src.buffer = audioBuf;
          src.loop = true;
          src.connect(stemFeedTapRef.current);
          stemSourceRef.current = src;
          src.start(ctx.currentTime);
        } catch {
          setIsPlayingStem(false);
        }
      }
    },
    [activeStemId, ensureStandaloneAudio, patchSignalChain, stopStemPlayback]
  );

  const startWavRecord = () => {
    const ctx = ensureStandaloneAudio();
    patchSignalChain();
    recLeftRef.current = [];
    recRightRef.current = [];
    const proc = ctx.createScriptProcessor(4096, 2, 2);
    proc.onaudioprocess = (e) => {
      recLeftRef.current.push(new Float32Array(e.inputBuffer.getChannelData(0)));
      recRightRef.current.push(
        new Float32Array(
          e.inputBuffer.numberOfChannels > 1
            ? e.inputBuffer.getChannelData(1)
            : e.inputBuffer.getChannelData(0)
        )
      );
    };
    masterBusRef.current.connect(proc);
    proc.connect(ctx.destination);
    recProcessorRef.current = proc;
    setRecordSeconds(0);
    setIsRecordingWav(true);
    recTimerRef.current = setInterval(() => {
      setRecordSeconds((s) => s + 1);
    }, 1000);
  };

  const stopWavRecord = () => {
    if (recTimerRef.current) {
      clearInterval(recTimerRef.current);
      recTimerRef.current = null;
    }
    if (recProcessorRef.current) {
      try {
        recProcessorRef.current.disconnect();
      } catch {
        // ignore
      }
      recProcessorRef.current = null;
    }
    setIsRecordingWav(false);
    if (recLeftRef.current.length > 0 && audioCtxRef.current) {
      const blob = encodeStandaloneWavBlob(
        recLeftRef.current,
        recRightRef.current,
        audioCtxRef.current.sampleRate
      );
      const url = URL.createObjectURL(blob);
      const stamp = new Date().toISOString().slice(11, 19).replace(/:/g, "");
      setLastExportName(`Predator_Dub_FO4_${stamp}.wav`);
      setLastExportUrl(url);
    }
  };

  useEffect(() => {
    return () => {
      stopStemPlayback();
      if (recTimerRef.current) clearInterval(recTimerRef.current);
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        audioCtxRef.current.close();
      }
    };
  }, [stopStemPlayback]);

  return (
    <div className="soundlab_panel pd_standalone_chassis mb-4" id="predator-dub-fo4">
      {/* Top Recessed Hardware Ventilation Grille */}
      <div className="jx_vent_grille" aria-hidden="true">
        {Array.from({ length: 38 }).map((_, i) => (
          <span key={i} className="jx_vent_slot" />
        ))}
      </div>

      {/* Standalone Hardware Header Bar + Built-in Dub Source Feeder & 16-Bit .WAV Recorder */}
      <div className="soundlab_header jx_header_bar d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3">
        <div className="d-flex align-items-center gap-3">
          <PredatorFrontSilhouetteCrestSvg size={44} />
          <div>
            <h3 className="soundlab_title jx_model_title mb-0">
              <PredatorDubBrandTitle />
            </h3>
            <span className="flux_sub_title">
              Hilton Sound Dub Effects Chamber, OP-1 Vector Scope &amp; Mini Tape Looper
            </span>
          </div>
        </div>

        {/* Built-in Test Stem Feeder + Play/Stop + .WAV Bounce */}
        <div className="pd_standalone_transport_bar">
          <span className="pd_feeder_lbl">DUB INPUT FEEDER:</span>
          <div className="pd_stem_chips_row" role="group" aria-label="Dub Test Stems">
            {PREDATOR_DUB_STEMS.map((stem) => (
              <button
                key={stem.id}
                type="button"
                className={`pd_stem_chip ${
                  activeStemId === stem.id ? "is_active" : ""
                } ${isPlayingStem && activeStemId === stem.id ? "is_playing" : ""}`}
                onClick={() => startStemPlayback(stem.id)}
                title={`Feed "${stem.name}" through Predator Dub FO-4`}
              >
                <span className="pd_stem_code">{stem.code}</span>
                <span>{stem.name}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            className={`pd_transport_btn ${isPlayingStem ? "is_playing" : ""}`}
            onClick={() =>
              isPlayingStem ? stopStemPlayback() : startStemPlayback(activeStemId)
            }
            title={
              isPlayingStem
                ? "Stop Dub Input Feeder Loop"
                : "Start Dub Input Feeder Loop through Predator Dub FO-4"
            }
          >
            <span>{isPlayingStem ? "■ STOP FEED" : "▶ PLAY FEED"}</span>
          </button>

          <button
            type="button"
            className={`pd_transport_btn mode_rec ${
              isRecordingWav ? "is_recording" : ""
            }`}
            onClick={() => (isRecordingWav ? stopWavRecord() : startWavRecord())}
            title="Record live Predator Dub FO-4 output to a 16-bit PCM .WAV file"
          >
            <span>
              {isRecordingWav
                ? `● FINISH .WAV (${recordSeconds}s)`
                : "● REC .WAV"}
            </span>
          </button>
        </div>
      </div>

      {lastExportUrl && !isRecordingWav && (
        <div className="soundlab_export_banner mb-3 d-flex flex-wrap justify-content-between align-items-center gap-2">
          <span>
            ✓ Bounced Predator Dub FO-4 Master Session:{" "}
            <strong>{lastExportName}</strong>
          </span>
          <a
            href={lastExportUrl}
            download={lastExportName}
            className="export_dl_link"
          >
            Download {lastExportName} ↓
          </a>
        </div>
      )}

      <HiltonDubChamberRack
        isOpen
        hostName="STANDALONE DUB FEEDER"
        isPlaying={isPlayingStem}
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

      {/* Hardware Silkscreen Signature Bar */}
      <div className="chassis_signature_bar mt-3 d-flex flex-wrap justify-content-between align-items-center gap-2">
        <span>
          PREDATOR DUB FO-4 — HILTON SOUND DUB EFFECTS CHAMBER &amp; MINI TAPE
          LOOPER • BUILT BY FIN O&apos;KEEFFE
        </span>
        <span>
          RE-201 SPACE ECHO • ALTEC HP • BI-PHASE • KING TUBBY THUNDER • MINI
          TAPE LOOPS • 16-BIT .WAV EXPORT
        </span>
      </div>
    </div>
  );
}

