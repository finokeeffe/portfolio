import React, { useState, useEffect, useRef, useCallback } from "react";
import "./style.css";
import {
  TrojanDubEmblem,
  DubPadVectorIcon,
  HiltonDubScopeCanvas,
} from "../astralVortex";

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
 * Reusable Standalone Web Audio DSP Hook for the Hilton Sound // Dub Chamber
 * Can be plugged into ANY Web Audio instrument (Flux Centauri FO-1, Event Horizon FO-2, etc.)
 * by passing `getAudioContext` and `getDestinationNode` (plus optional `getInputTapNode`).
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

  // Dedicated Rack Rotary Controls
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

  // Sync Host Tap Send when any Row-1 processor is active
  useEffect(() => {
    const g = graphRef.current;
    if (!g || !g.ctx) return;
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
  }, [biPhaseOn, flangeOn, isDubThrowing, isTubbyFilterActive, ringModOn]);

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
    triggerScopePulse("spring", 850);

    const splashBus = ctx.createGain();
    splashBus.gain.setValueAtTime(0.55, now);
    splashBus.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);
    splashBus.connect(dubFxBus);

    [0, 0.028, 0.062].forEach((offset, idx) => {
      const chirp = ctx.createOscillator();
      chirp.type = "triangle";
      chirp.frequency.setValueAtTime(2600 - idx * 380, now + offset);
      chirp.frequency.exponentialRampToValueAtTime(
        115 + idx * 24,
        now + offset + 0.055
      );
      const cGain = ctx.createGain();
      cGain.gain.setValueAtTime(0.42 / (idx + 1), now + offset);
      cGain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.14);
      chirp.connect(cGain);
      cGain.connect(splashBus);
      chirp.start(now + offset);
      chirp.stop(now + offset + 0.16);
    });

    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = whiteBuf;
    const tankBp = ctx.createBiquadFilter();
    tankBp.type = "bandpass";
    tankBp.frequency.setValueAtTime(1450, now);
    tankBp.frequency.exponentialRampToValueAtTime(420, now + 0.28);
    tankBp.Q.value = 3.8;
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.65, now);
    nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);
    noiseSrc.connect(tankBp);
    tankBp.connect(nGain);
    nGain.connect(splashBus);
    noiseSrc.start(now);
    noiseSrc.stop(now + 0.42);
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
    const mode = dubThunderStep % 3;
    setDubThunderStep((s) => (s + 1) % 3);
    triggerScopePulse("thunder", 950);

    const thunderBus = ctx.createGain();
    thunderBus.gain.setValueAtTime(0.52, now);
    thunderBus.gain.exponentialRampToValueAtTime(0.0001, now + 1.35);
    thunderBus.connect(dubFxBus);

    if (mode === 0) {
      [0, 0.032, 0.075].forEach((offset, idx) => {
        const crackSrc = ctx.createBufferSource();
        crackSrc.buffer = whiteBuf;
        const crackBp = ctx.createBiquadFilter();
        crackBp.type = "bandpass";
        crackBp.frequency.setValueAtTime(2800 - idx * 550, now + offset);
        crackBp.frequency.exponentialRampToValueAtTime(
          420,
          now + offset + 0.09
        );
        crackBp.Q.value = 2.6;
        const cGain = ctx.createGain();
        cGain.gain.setValueAtTime(0.68 / (idx + 1), now + offset);
        cGain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.14);
        crackSrc.connect(crackBp);
        crackBp.connect(cGain);
        cGain.connect(thunderBus);
        crackSrc.start(now + offset);
        crackSrc.stop(now + offset + 0.16);
      });

      const rumbleSrc = ctx.createBufferSource();
      rumbleSrc.buffer = brownBuf;
      const rumbleLp = ctx.createBiquadFilter();
      rumbleLp.type = "lowpass";
      rumbleLp.frequency.setValueAtTime(340, now);
      rumbleLp.frequency.exponentialRampToValueAtTime(68, now + 1.1);
      rumbleLp.Q.value = 1.8;
      const rGain = ctx.createGain();
      rGain.gain.setValueAtTime(0.75, now);
      rGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.25);
      rumbleSrc.connect(rumbleLp);
      rumbleLp.connect(rGain);
      rGain.connect(thunderBus);
      rumbleSrc.start(now);
      rumbleSrc.stop(now + 1.3);
    } else if (mode === 1) {
      const reedFilter = ctx.createBiquadFilter();
      reedFilter.type = "bandpass";
      reedFilter.frequency.setValueAtTime(1350, now);
      reedFilter.Q.value = 1.4;
      reedFilter.connect(thunderBus);

      [587.33, 698.46, 880.0].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = idx === 1 ? "square" : "sawtooth";
        osc.frequency.setValueAtTime(freq, now);
        osc.detune.value = (idx - 1) * 5;
        const mGain = ctx.createGain();
        mGain.gain.setValueAtTime(0.0001, now);
        mGain.gain.linearRampToValueAtTime(0.22, now + 0.022);
        mGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.48);
        osc.connect(mGain);
        mGain.connect(reedFilter);
        osc.start(now);
        osc.stop(now + 0.52);
      });
    } else {
      [820, 1680].forEach((freq, idx) => {
        const rimOsc = ctx.createOscillator();
        rimOsc.type = "triangle";
        rimOsc.frequency.setValueAtTime(freq, now);
        rimOsc.frequency.exponentialRampToValueAtTime(
          freq * 0.62,
          now + 0.045
        );
        const rGain = ctx.createGain();
        rGain.gain.setValueAtTime(0.48 / (idx + 1), now);
        rGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);
        rimOsc.connect(rGain);
        rGain.connect(thunderBus);
        rimOsc.start(now);
        rimOsc.stop(now + 0.075);
      });
    }
  }, [dubThunderStep, ensureDubGraph, triggerScopePulse]);

  return {
    isChamberEnabled,
    setIsChamberEnabled,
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
 * Compact 1-Line Hardware Launcher Bar for Hilton Sound // Dub Chamber
 * Saves vertical space inside any synth's master section while giving 1-click ON/OFF,
 * quick dub triggers (THROW, SIREN, THUNDER), and an "EXPAND RACK" toggle!
 */
export function HiltonDubChamberLauncher({
  isExpanded = false,
  onToggleExpand,
  isDubThrowing = false,
  onToggleThrow,
  isTubbyFilterActive = false,
  biPhaseOn = false,
  flangeOn = false,
  ringModOn = false,
  isDubSirenActive = false,
  onStartSiren,
  onStopSiren,
  activePulseFx = null,
  onTriggerThunder,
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
  const isEngaged = isExpanded || activeCount > 0;

  return (
    <div
      className={`hdc_launcher_bar ${isEngaged ? "is_engaged" : ""}`}
      role="region"
      aria-label="Hilton Sound Dub Chamber Launcher"
    >
      <div className="hdc_launcher_left">
        <TrojanDubEmblem size={22} />
        <div className="av_hilton_text_stack">
          <span className="av_hilton_justified" aria-label="HILTON SOUND">
            {"HILTON SOUND".split("").map((ch, idx) => (
              <span key={idx}>{ch === " " ? "\u00A0" : ch}</span>
            ))}
          </span>
          <div className="av_dub_matrix_title_row">
            <span className="av_dub_matrix_wordmark">DUB CHAMBER</span>
          </div>
        </div>
      </div>

      <div className="hdc_launcher_actions">
        <button
          type="button"
          className={`hdc_power_btn ${isEngaged ? "is_on" : ""}`}
          onClick={() => {
            if (onTogglePower) onTogglePower();
            else if (onToggleExpand) onToggleExpand();
          }}
          title={
            activeCount > 0
              ? `${activeCount} Dub FX Active — Click to open or toggle Hilton Sound Dub Chamber`
              : "Click to engage & open Hilton Sound Dub Chamber"
          }
        >
          <span className="hdc_power_led" />
          <span>
            {activeCount > 0
              ? `ON (${activeCount} FX)`
              : isExpanded
              ? "CHAMBER ON"
              : "DUB ON"}
          </span>
        </button>

        {onToggleThrow && (
          <button
            type="button"
            className={`hdc_quick_pill ${isDubThrowing ? "active_throw" : ""}`}
            onClick={onToggleThrow}
            title="Quick Toggle: ⚡ RE-201 Dub Echo Throw"
          >
            ⚡ {isDubThrowing ? "ECHO ON" : "THROW"}
          </button>
        )}

        {onStartSiren && (
          <button
            type="button"
            className={`hdc_quick_pill ${isDubSirenActive ? "active_siren" : ""}`}
            onPointerDown={(e) => {
              e.preventDefault();
              e.currentTarget.setPointerCapture(e.pointerId);
              onStartSiren();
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
            title="Quick Hold: 🚨 NJD Analog Dub Siren"
          >
            🚨 SIREN
          </button>
        )}

        {onTriggerThunder && (
          <button
            type="button"
            className={`hdc_quick_pill ${
              activePulseFx === "thunder" ? "active_thunder" : ""
            }`}
            onClick={onTriggerThunder}
            title="Quick Trigger: ⚡ King Tubby Lightning Crack / Pablo Melodica / Rimshot"
          >
            ⚡ THUNDER
          </button>
        )}

        <button
          type="button"
          className={`hdc_expand_btn ${isExpanded ? "is_expanded" : ""}`}
          onClick={onToggleExpand}
          title={
            isExpanded
              ? "Collapse Hilton Sound Dub Chamber"
              : "Expand Hilton Sound Dub Chamber & Widescreen Scope"
          }
        >
          <span>{isExpanded ? "▾ HIDE" : "⤢ EXPAND"}</span>
        </button>
      </div>
    </div>
  );
}

/**
 * Full-Width Expanded Hilton Sound Dub Chamber
 * Gives the Dub Chamber its own dedicated space with a 2.5x larger Widescreen OLED Scope
 * (Predator vs Viet Cong Jungle + Helicopter | Trojan vs Zulu Impi Warriors | Pharaoh Mandelbrot Pyramids),
 * 4 dedicated Dub Parameter Pots, and the 2x5 Backlit Hardware Pad Matrix!
 */
export function HiltonDubChamberRack({
  isOpen = false,
  onClose,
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
  const [theaterScope, setTheaterScope] = useState(false);

  if (!isOpen) return null;

  return (
    <div
      className="hdc_rack_drawer"
      role="region"
      aria-label="Hilton Sound Dub Chamber"
    >
      <div className="hdc_rack_header">
        <div className="hdc_rack_brand">
          <TrojanDubEmblem size={28} />
          <div className="av_hilton_text_stack">
            <span className="av_hilton_justified" aria-label="HILTON SOUND">
              {"HILTON SOUND".split("").map((ch, idx) => (
                <span key={idx}>{ch === " " ? "\u00A0" : ch}</span>
              ))}
            </span>
            <div className="av_dub_matrix_title_row">
              <span className="av_dub_matrix_wordmark">DUB CHAMBER</span>
            </div>
          </div>
          <span className="hdc_rack_sub_badge">
            CONNECTED TO: {hostName}
          </span>
        </div>

        <div className="hdc_rack_hdr_controls">
          <button
            type="button"
            className={`hdc_scene_pill ${theaterScope ? "is_active" : ""}`}
            onClick={() => setTheaterScope((v) => !v)}
            title="Toggle Extra-Large Theater Scope View"
          >
            {theaterScope ? "⊟ SPLIT VIEW" : "⤢ MAXIMIZE SCOPE"}
          </button>
          {onClose && (
            <button
              type="button"
              className="hdc_expand_btn is_expanded"
              onClick={onClose}
              title="Collapse Hilton Sound Dub Chamber"
            >
              ▾ COLLAPSE
            </button>
          )}
        </div>
      </div>

      <div
        className={`hdc_rack_body ${
          theaterScope ? "is_theater_scope" : ""
        }`}
      >
        {/* LEFT / TOP: WIDESCREEN HIGH-RES OP-1 VECTOR OLED SCOPE */}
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
          <div className="hdc_scope_footer_hint">
            <span>
              🎯 JNG: Predator vs Village &amp; Huey • ⚡ TRJ: Greek Gods vs
              Trojans &amp; Centurions • 🌀 MND: Pharaoh Mandelbrot Pyramids
            </span>
            <span>CLICK SCOPE TO FIRE</span>
          </div>
        </div>

        {/* RIGHT / BOTTOM: 4 DEDICATED DUB POTS + 2x5 BACKLIT HARDWARE PAD MATRIX */}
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
              title="⚡ THUNDER / MELODICA / RIMSHOT (Click) — Cycles King Tubby Lightning Crack, Augustus Pablo Melodica Skank & Channel One Spring Rimshot."
            >
              <span className="av_dub_pad_led" />
              <div className="av_dub_pad_top">
                <DubPadVectorIcon type="thunder" />
                <span className="av_dub_pad_title">THUNDER</span>
              </div>
              <span className="av_dub_pad_sub">
                {dubThunderStep % 3 === 0
                  ? "BOLT CLAP"
                  : dubThunderStep % 3 === 1
                  ? "MELODICA"
                  : "RIM SKANK"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
