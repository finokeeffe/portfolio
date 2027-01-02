import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useImperativeHandle,
} from "react";
import "./style.css";
import {
  useStandaloneHiltonDubEngine,
  HiltonDubChamberLauncher,
  HiltonDubChamberRack,
} from "../hiltonDubChamber";
import spaceShipWav from "../../assets/sounds/Space Ship.wav";
import jv1080Wav from "../../assets/sounds/JV1080 Marrie Anne Wox D Minor.wav";
import droidWav from "../../assets/sounds/Droid.wav";

export const SOUND_PRESETS = [
  {
    id: "dunes",
    gameTitle: "Beyond The Dunes",
    name: "Beyond The Dunes — JV-1080 Vox",
    fileName: "JV1080 Marrie Anne Wox D Minor.wav",
    subtitle: "D Minor Atmospheric Pad (14.3s Sample)",
    audioUrl: jv1080Wav,
    defaultCutoff: 2800,
    defaultResonance: 2.2,
    defaultPitch: 1.0,
    defaultDrive: 0.1,
    defaultDelay: 0.45,
    defaultSpace: 0.65,
    loopGapSec: 0,
  },
  {
    id: "astral",
    gameTitle: "Astral Anomalies",
    name: "Astral Anomalies — Space Ship",
    fileName: "Space Ship.wav",
    subtitle: "Sci-Fi FX • Short Impulse + Tape Echo Trails",
    audioUrl: spaceShipWav,
    defaultCutoff: 2400,
    defaultResonance: 3.5,
    defaultPitch: 1.0,
    defaultDrive: 0.18,
    defaultDelay: 0.68,
    defaultSpace: 0.75,
    loopGapSec: 1.4,
  },
  {
    id: "arcade",
    gameTitle: "Climate Impact Arcade",
    name: "Climate Impact Arcade — Droid",
    fileName: "Droid.wav",
    subtitle: "Arcade Sci-Fi Droid Audio (5.0s Sample)",
    audioUrl: droidWav,
    defaultCutoff: 2600,
    defaultResonance: 4.0,
    defaultPitch: 1.0,
    defaultDrive: 0.25,
    defaultDelay: 0.52,
    defaultSpace: 0.5,
    loopGapSec: 0.4,
  },
];

/**
 * Custom Wireframe Flux-Oscillator Emblem SVG (matches Signal Flow Blueprint Glyphs)
 */
export function FluxOscEmblem({ size = 58 }) {
  return (
    <svg
      viewBox="0 0 56 56"
      width={size}
      height={size}
      className="flux_osc_emblem"
      aria-hidden="true"
    >
      {/* Outer precision chassis frame & corner ticks */}
      <rect x="2" y="2" width="52" height="52" rx="8" className="emblem_frame" />
      {/* Inner oscillator dial ring */}
      <circle cx="28" cy="28" r="18.5" className="emblem_ring" />
      <line x1="9.5" y1="28" x2="46.5" y2="28" className="emblem_grid" />
      <line x1="28" y1="9.5" x2="28" y2="46.5" className="emblem_grid" />
      {/* Primary Mint Sine / Flux Wave */}
      <path
        d="M 11 28 C 16.5 13, 22.5 13, 28 28 C 33.5 43, 39.5 43, 45 28"
        className="emblem_wave_mint"
      />
      {/* Secondary Pink Harmonic Flux Wave */}
      <path
        d="M 11 28 C 15.5 38, 20 18, 28 28 C 36 38, 40.5 18, 45 28"
        className="emblem_wave_pink"
      />
      {/* Center oscillator node */}
      <circle cx="28" cy="28" r="2.8" className="emblem_core" />
    </svg>
  );
}

/**
 * Reusable ATLANTIS + FLUX CENTAURI FO-1 Aligned Wordmark
 * Stretches "A T L A N T I S" in glowing cyan caps flush across the exact width of "FLUX CENTAURI".
 */
export function FluxOscBrandTitle({ className = "" }) {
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
        <span className="jx_eh_wordmark">FLUX CENTAURI</span>
      </span>
      <span className="jx_fo1_badge">FO-1</span>
    </span>
  );
}

// Generate 4-second looping White, Pink (Paul Kellet DSP filter), or Brown noise AudioBuffer
function createNoiseBuffer(ctx, type = "pink") {
  const bufferSize = ctx.sampleRate * 4;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const output = buffer.getChannelData(0);

  if (type === "white") {
    for (let i = 0; i < bufferSize; i++) {
      output[i] = (Math.random() * 2 - 1) * 0.45;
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
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.09;
      b6 = white * 0.115926;
    }
  } else {
    // Brown noise (-6dB/oct leaky integrator)
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = output[i];
      output[i] *= 1.8;
    }
  }
  return buffer;
}

// Soft-clipping overdrive curve for Boss BD-2 simulation
function makeDistortionCurve(amount = 0.2) {
  const k = amount * 80;
  const nSamples = 44100;
  const curve = new Float32Array(nSamples);
  const deg = Math.PI / 180;
  for (let i = 0; i < nSamples; ++i) {
    const x = (i * 2) / nSamples - 1;
    curve[i] = ((3 + k) * x * 20 * deg) / (Math.PI + k * Math.abs(x));
  }
  return curve;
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
  view.setUint32(16, 16, true); // PCM chunk size
  view.setUint16(20, 1, true); // PCM format = 1
  view.setUint16(22, 1, true); // Mono (1 channel)
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true); // Byte rate
  view.setUint16(32, 2, true); // Block align
  view.setUint16(34, 16, true); // 16-bit PCM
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

// Fallback 24-bit PCM WAV decoder
function decodeWav24Fallback(ctx, arrayBuffer) {
  const view = new DataView(arrayBuffer);
  const sampleRate = view.getUint32(24, true) || 44100;
  const numChannels = view.getUint16(22, true) || 1;
  const bitsPerSample = view.getUint16(34, true) || 24;

  let offset = 12;
  let dataOffset = 44;
  let dataSize = arrayBuffer.byteLength - 44;
  while (offset + 8 <= arrayBuffer.byteLength) {
    const chunkId =
      String.fromCharCode(view.getUint8(offset)) +
      String.fromCharCode(view.getUint8(offset + 1)) +
      String.fromCharCode(view.getUint8(offset + 2)) +
      String.fromCharCode(view.getUint8(offset + 3));
    const chunkSize = view.getUint32(offset + 4, true);
    if (chunkId === "data") {
      dataOffset = offset + 8;
      dataSize = Math.min(chunkSize, arrayBuffer.byteLength - dataOffset);
      break;
    }
    offset += 8 + chunkSize + (chunkSize % 2);
  }

  const bytesPerSample = bitsPerSample / 8;
  const totalFrames = Math.floor(dataSize / (bytesPerSample * numChannels));
  const audioBuffer = ctx.createBuffer(numChannels, totalFrames, sampleRate);

  for (let ch = 0; ch < numChannels; ch++) {
    const channelData = audioBuffer.getChannelData(ch);
    let ptr = dataOffset + ch * bytesPerSample;
    const stride = bytesPerSample * numChannels;
    for (let i = 0; i < totalFrames; i++) {
      if (bitsPerSample === 24) {
        const b0 = view.getUint8(ptr);
        const b1 = view.getUint8(ptr + 1);
        const b2 = view.getInt8(ptr + 2);
        const sample = (b2 << 16) | (b1 << 8) | b0;
        channelData[i] = sample / 8388608;
      } else if (bitsPerSample === 16) {
        channelData[i] = view.getInt16(ptr, true) / 32768;
      }
      ptr += stride;
    }
  }
  return audioBuffer;
}

/**
 * Tactile Roland-Style Hardware Synth Rotary Knob
 * Supports vertical pointer drag, mouse wheel fine adjustment, and double-click reset.
 */
function RolandKnob({
  label,
  subLabel,
  value,
  min,
  max,
  step = 1,
  defaultValue,
  displayValue,
  onChange,
}) {
  const dragRef = useRef({ active: false, startY: 0, startVal: value });
  const normalized = Math.min(1, Math.max(0, (value - min) / (max - min)));
  const angleDeg = -135 + normalized * 270; // -135deg (7 o'clock) to +135deg (5 o'clock)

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
    dragRef.current = {
      active: true,
      startY: e.clientY,
      startVal: value,
    };
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const deltaY = dragRef.current.startY - e.clientY;
    const sensitivity = 150; // 150px drag = full sweep
    const deltaVal = (deltaY / sensitivity) * (max - min);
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
    const direction = e.deltaY < 0 ? 1 : -1;
    const delta = ((max - min) / 45) * direction;
    onChange(clampAndStep(value + delta));
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowUp" || e.key === "ArrowRight") {
      e.preventDefault();
      onChange(clampAndStep(value + (max - min) / 30));
    } else if (e.key === "ArrowDown" || e.key === "ArrowLeft") {
      e.preventDefault();
      onChange(clampAndStep(value - (max - min) / 30));
    }
  };

  // SVG arc calculation for the surrounding LED / scale ring
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const arcLength = circumference * 0.75; // 270 degrees
  const activeArc = arcLength * normalized;

  return (
    <div className="roland_knob_unit">
      <div
        className="roland_knob_dial_wrap"
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onWheel={handleWheel}
        onKeyDown={handleKeyDown}
        onDoubleClick={() => defaultValue !== undefined && onChange(defaultValue)}
        title="Drag up/down or scroll to adjust • Double-click to reset"
      >
        <svg className="roland_knob_svg" viewBox="0 0 88 88">
          {/* Outer tick marks around 270 deg sweep */}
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

          {/* Track arc */}
          <circle
            cx="44"
            cy="44"
            r={radius}
            className="knob_arc_bg"
            strokeDasharray={`${arcLength} ${circumference}`}
            transform="rotate(135 44 44)"
          />

          {/* Active #009966 value arc */}
          <circle
            cx="44"
            cy="44"
            r={radius}
            className="knob_arc_active"
            strokeDasharray={`${activeArc} ${circumference}`}
            transform="rotate(135 44 44)"
          />
        </svg>

        {/* Knurled Roland rotary cap */}
        <div
          className="roland_knob_cap"
          style={{ transform: `rotate(${angleDeg.toFixed(1)}deg)` }}
        >
          <div className="roland_knob_inner_cap">
            <span className="roland_knob_pointer" />
          </div>
        </div>
      </div>

      <span className="roland_knob_val">{displayValue}</span>
      <span className="roland_knob_label">{label}</span>
      {subLabel && <span className="roland_knob_sub">{subLabel}</span>}
    </div>
  );
}

export const FluxCentauriSynth = ({ ref, initialPresetId }) => {
  const initialPreset =
    SOUND_PRESETS.find((p) => p.id === initialPresetId) || SOUND_PRESETS[0];

  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activePreset, setActivePreset] = useState(initialPreset);
  const [loopEnabled, setLoopEnabled] = useState(true);

  const [cutoff, setCutoff] = useState(initialPreset.defaultCutoff);
  const [resonance, setResonance] = useState(initialPreset.defaultResonance);
  const [pitch, setPitch] = useState(initialPreset.defaultPitch);
  const [drive, setDrive] = useState(initialPreset.defaultDrive);
  const [delayFeedback, setDelayFeedback] = useState(initialPreset.defaultDelay);
  const [spaceMix, setSpaceMix] = useState(initialPreset.defaultSpace);
  const [noiseLevel, setNoiseLevel] = useState(0.0);
  const [noiseType, setNoiseType] = useState("pink");
  const [flutterDepth, setFlutterDepth] = useState(0.25);
  const [customPreset, setCustomPreset] = useState(null);
  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [lastExportUrl, setLastExportUrl] = useState(null);
  const [lastExportName, setLastExportName] = useState("");
  const fileInputRef = useRef(null);
  const isRecordingRef = useRef(false);
  const recordedChunksRef = useRef([]);
  const recordTimerRef = useRef(null);
  const recorderNodeRef = useRef(null);

  const audioCtxRef = useRef(null);
  const masterGainNodeRef = useRef(null);
  const bufferCacheRef = useRef({});
  const sourceNodeRef = useRef(null);
  const loopTimerRef = useRef(null);
  const filterNodeRef = useRef(null);
  const shaperNodeRef = useRef(null);
  const delayFeedbackNodeRef = useRef(null);
  const wetGainNodeRef = useRef(null);
  const wowGainNodeRef = useRef(null);
  const noiseGainNodeRef = useRef(null);
  const noiseSourceRef = useRef(null);
  const noiseBuffersRef = useRef({});
  const analyserRef = useRef(null);
  const animFrameRef = useRef(null);
  const canvasRef = useRef(null);

  const stopAudio = useCallback(() => {
    if (loopTimerRef.current) {
      clearTimeout(loopTimerRef.current);
      loopTimerRef.current = null;
    }
    if (sourceNodeRef.current) {
      try {
        sourceNodeRef.current.onended = null;
        sourceNodeRef.current.stop();
        sourceNodeRef.current.disconnect();
      } catch {
        // ignore
      }
      sourceNodeRef.current = null;
    }
    if (noiseGainNodeRef.current && audioCtxRef.current) {
      noiseGainNodeRef.current.gain.setTargetAtTime(
        0,
        audioCtxRef.current.currentTime,
        0.02
      );
    }
    setIsPlaying(false);
  }, []);

  const ensureAudioGraph = useCallback(() => {
    if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
      if (audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume();
      }
      return audioCtxRef.current;
    }

    const AudioContext = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioContext();
    audioCtxRef.current = ctx;

    const masterGain = ctx.createGain();
    masterGain.gain.value = 0.82;
    masterGainNodeRef.current = masterGain;

    const analyser = ctx.createAnalyser();
    analyser.fftSize = 1024;
    analyserRef.current = analyser;

    // Boss BD-2 Overdrive WaveShaper
    const shaper = ctx.createWaveShaper();
    shaper.curve = makeDistortionCurve(drive);
    shaper.oversample = "2x";
    shaperNodeRef.current = shaper;

    // Roland-style Resonant Low-Pass VCF
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = cutoff;
    filter.Q.value = resonance;
    filterNodeRef.current = filter;

    // Strymon El Capistan dTape Echo simulation
    const delay = ctx.createDelay(2.0);
    delay.delayTime.value = 0.36;

    const feedback = ctx.createGain();
    feedback.gain.value = delayFeedback;
    delayFeedbackNodeRef.current = feedback;

    const wowLfo = ctx.createOscillator();
    const wowGain = ctx.createGain();
    wowLfo.frequency.value = 1.6;
    wowGain.gain.value = flutterDepth * 0.008;
    wowGainNodeRef.current = wowGain;
    wowLfo.connect(wowGain);
    wowGain.connect(delay.delayTime);
    wowLfo.start();

    // Analog Noise Generator (White / Pink / Brown) feeding into VCF Filter
    noiseBuffersRef.current = {
      white: createNoiseBuffer(ctx, "white"),
      pink: createNoiseBuffer(ctx, "pink"),
      brown: createNoiseBuffer(ctx, "brown"),
    };
    const noiseGain = ctx.createGain();
    noiseGain.gain.value = noiseLevel * 0.55;
    noiseGainNodeRef.current = noiseGain;
    noiseGain.connect(filter);

    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = noiseBuffersRef.current[noiseType] || noiseBuffersRef.current.pink;
    noiseSrc.loop = true;
    noiseSrc.connect(noiseGain);
    noiseSrc.start();
    noiseSourceRef.current = noiseSrc;

    // Empress / Walrus multi-tap ambient wash
    const ambientDelay2 = ctx.createDelay(2.0);
    ambientDelay2.delayTime.value = 0.53;
    const ambientFeedback2 = ctx.createGain();
    ambientFeedback2.gain.value = 0.45;
    ambientDelay2.connect(ambientFeedback2);
    ambientFeedback2.connect(ambientDelay2);

    const wetGain = ctx.createGain();
    wetGain.gain.value = spaceMix;
    wetGainNodeRef.current = wetGain;

    // Signal Routing: Source -> Shaper (BD-2) -> VCF Filter -> Dry + Parallel Delay/Ambient -> Master -> Analyser
    shaper.connect(filter);
    filter.connect(masterGain);
    filter.connect(delay);
    delay.connect(feedback);
    feedback.connect(delay);

    delay.connect(wetGain);
    delay.connect(ambientDelay2);
    ambientDelay2.connect(wetGain);
    wetGain.connect(masterGain);

    masterGain.connect(analyser);
    analyser.connect(ctx.destination);

    // Live PCM WAV Recorder tap off masterGain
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
    recorderNodeRef.current = recorder;

    return ctx;
  }, [cutoff, delayFeedback, drive, flutterDepth, noiseLevel, noiseType, resonance, spaceMix]);

  const dubEngine = useStandaloneHiltonDubEngine({
    getAudioContext: ensureAudioGraph,
    getDestinationNode: () => masterGainNodeRef.current,
    getInputTapNode: () => filterNodeRef.current,
  });

  const loadSampleBuffer = useCallback(async (ctx, preset) => {
    if (bufferCacheRef.current[preset.id]) {
      return bufferCacheRef.current[preset.id];
    }
    const response = await fetch(preset.audioUrl);
    const arrayBuffer = await response.arrayBuffer();
    let decoded;
    try {
      decoded = await ctx.decodeAudioData(arrayBuffer.slice(0));
    } catch {
      decoded = decodeWav24Fallback(ctx, arrayBuffer);
    }
    bufferCacheRef.current[preset.id] = decoded;
    return decoded;
  }, []);

  const playSample = useCallback(
    async (preset, shouldLoop = loopEnabled) => {
      stopAudio();
      setIsLoading(true);
      try {
        const ctx = ensureAudioGraph();
        const buffer = await loadSampleBuffer(ctx, preset);

        if (filterNodeRef.current) {
          filterNodeRef.current.frequency.setValueAtTime(cutoff, ctx.currentTime);
          filterNodeRef.current.Q.setValueAtTime(resonance, ctx.currentTime);
        }
        if (shaperNodeRef.current) {
          shaperNodeRef.current.curve = makeDistortionCurve(drive);
        }
        if (delayFeedbackNodeRef.current) {
          delayFeedbackNodeRef.current.gain.setValueAtTime(
            delayFeedback,
            ctx.currentTime
          );
        }
        if (wetGainNodeRef.current) {
          wetGainNodeRef.current.gain.setValueAtTime(spaceMix, ctx.currentTime);
        }
        if (noiseGainNodeRef.current) {
          noiseGainNodeRef.current.gain.setValueAtTime(
            noiseLevel * 0.55,
            ctx.currentTime
          );
        }
        if (wowGainNodeRef.current) {
          wowGainNodeRef.current.gain.setValueAtTime(
            flutterDepth * 0.008,
            ctx.currentTime
          );
        }

        const triggerOnce = () => {
          if (!audioCtxRef.current || audioCtxRef.current.state === "closed") return;
          const src = ctx.createBufferSource();
          src.buffer = buffer;
          src.playbackRate.value = pitch;

          if (shouldLoop && !preset.loopGapSec) {
            src.loop = true;
          }

          src.connect(shaperNodeRef.current);
          sourceNodeRef.current = src;

          src.onended = () => {
            if (shouldLoop && preset.loopGapSec > 0) {
              loopTimerRef.current = setTimeout(() => {
                triggerOnce();
              }, preset.loopGapSec * 1000);
            } else if (!shouldLoop) {
              setIsPlaying(false);
            }
          };

          src.start(0);
          setIsPlaying(true);
        };

        triggerOnce();
      } catch (err) {
        console.error("Error playing audio sample:", err);
      } finally {
        setIsLoading(false);
      }
    },
    [
      cutoff,
      delayFeedback,
      drive,
      ensureAudioGraph,
      flutterDepth,
      loadSampleBuffer,
      loopEnabled,
      noiseLevel,
      pitch,
      resonance,
      spaceMix,
      stopAudio,
    ]
  );

  // Live rotary pot parameter updates
  useEffect(() => {
    if (filterNodeRef.current && audioCtxRef.current) {
      filterNodeRef.current.frequency.setTargetAtTime(
        cutoff,
        audioCtxRef.current.currentTime,
        0.03
      );
    }
  }, [cutoff]);

  useEffect(() => {
    if (filterNodeRef.current && audioCtxRef.current) {
      filterNodeRef.current.Q.setTargetAtTime(
        resonance,
        audioCtxRef.current.currentTime,
        0.03
      );
    }
  }, [resonance]);

  useEffect(() => {
    if (sourceNodeRef.current && audioCtxRef.current) {
      sourceNodeRef.current.playbackRate.setTargetAtTime(
        pitch,
        audioCtxRef.current.currentTime,
        0.03
      );
    }
  }, [pitch]);

  useEffect(() => {
    if (shaperNodeRef.current) {
      shaperNodeRef.current.curve = makeDistortionCurve(drive);
    }
  }, [drive]);

  useEffect(() => {
    if (delayFeedbackNodeRef.current && audioCtxRef.current) {
      delayFeedbackNodeRef.current.gain.setTargetAtTime(
        delayFeedback,
        audioCtxRef.current.currentTime,
        0.03
      );
    }
  }, [delayFeedback]);

  useEffect(() => {
    if (wetGainNodeRef.current && audioCtxRef.current) {
      wetGainNodeRef.current.gain.setTargetAtTime(
        spaceMix,
        audioCtxRef.current.currentTime,
        0.03
      );
    }
  }, [spaceMix]);

  useEffect(() => {
    if (noiseGainNodeRef.current && audioCtxRef.current && isPlaying) {
      noiseGainNodeRef.current.gain.setTargetAtTime(
        noiseLevel * 0.55,
        audioCtxRef.current.currentTime,
        0.03
      );
    }
  }, [isPlaying, noiseLevel]);

  useEffect(() => {
    if (
      noiseSourceRef.current &&
      noiseGainNodeRef.current &&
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
      nextNoise.connect(noiseGainNodeRef.current);
      nextNoise.start();
      noiseSourceRef.current = nextNoise;
    }
  }, [noiseType]);

  useEffect(() => {
    if (wowGainNodeRef.current && audioCtxRef.current) {
      wowGainNodeRef.current.gain.setTargetAtTime(
        flutterDepth * 0.008,
        audioCtxRef.current.currentTime,
        0.03
      );
    }
  }, [flutterDepth]);

  const applyPresetDefaults = useCallback((preset) => {
    setActivePreset(preset);
    setCutoff(preset.defaultCutoff);
    setResonance(preset.defaultResonance);
    setPitch(preset.defaultPitch);
    setDrive(preset.defaultDrive);
    setDelayFeedback(preset.defaultDelay);
    setSpaceMix(preset.defaultSpace);
    setNoiseLevel(0);
    setFlutterDepth(0.25);
  }, []);

  useImperativeHandle(
    ref,
    () => ({
      auditionPreset: (presetId) => {
        const found = SOUND_PRESETS.find((p) => p.id === presetId);
        if (found) {
          applyPresetDefaults(found);
          playSample(found, loopEnabled);
        }
      },
    }),
    [applyPresetDefaults, loopEnabled, playSample]
  );

  // 60fps Canvas Oscilloscope Visualizer
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const c = canvas.getContext("2d");
    let phase = 0;

    const render = () => {
      const width = canvas.width;
      const height = canvas.height;
      c.clearRect(0, 0, width, height);

      // Authentic oscilloscope phosphor graticule grid
      c.shadowBlur = 0;
      c.strokeStyle = "rgba(0, 255, 163, 0.07)";
      c.lineWidth = 1;
      for (let x = 0; x < width; x += 32) {
        c.beginPath();
        c.moveTo(x, 0);
        c.lineTo(x, height);
        c.stroke();
      }
      for (let y = 0; y < height; y += 28) {
        c.beginPath();
        c.moveTo(0, y);
        c.lineTo(width, y);
        c.stroke();
      }

      // Center zero-crossing reference line
      c.strokeStyle = "rgba(0, 255, 163, 0.14)";
      c.beginPath();
      c.moveTo(0, height / 2);
      c.lineTo(width, height / 2);
      c.stroke();

      // Horizontal gradient bridging Phosphor Mint (#00ffa3), Electric Cyan (#00e5ff), and Fluorescent Pink (#ff2a85)
      const strokeGrad = c.createLinearGradient(0, 0, width, 0);
      strokeGrad.addColorStop(0, "#00ffa3");
      strokeGrad.addColorStop(0.5, "#00e5ff");
      strokeGrad.addColorStop(1, "#ff2a85");

      c.beginPath();
      c.lineWidth = isPlaying ? 2.4 : 1.6;
      c.strokeStyle = isPlaying ? strokeGrad : "rgba(0, 255, 163, 0.45)";
      c.shadowBlur = isPlaying ? 12 : 6;
      c.shadowColor = isPlaying ? "rgba(0, 255, 163, 0.65)" : "rgba(0, 255, 163, 0.25)";

      if (isPlaying && analyserRef.current) {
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
        phase += 0.03;
        for (let x = 0; x < width; x++) {
          const y =
            height / 2 +
            Math.sin(x * 0.025 + phase) * 8 * Math.sin(x * 0.008 - phase * 0.5);
          if (x === 0) c.moveTo(x, y);
          else c.lineTo(x, y);
        }
      }
      c.stroke();
      c.shadowBlur = 0;
      animFrameRef.current = requestAnimationFrame(render);
    };

    render();
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying]);

  useEffect(() => {
    return () => {
      stopAudio();
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        audioCtxRef.current.close();
      }
    };
  }, [stopAudio]);

  const handlePresetSelect = (preset) => {
    applyPresetDefaults(preset);
    playSample(preset, loopEnabled);
  };

  const handleToggleLoop = () => {
    const nextLoop = !loopEnabled;
    setLoopEnabled(nextLoop);
    if (isPlaying) {
      playSample(activePreset, nextLoop);
    }
  };

  const startRecording = async () => {
    if (!isPlaying) {
      await playSample(activePreset, loopEnabled);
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

    const baseName = (activePreset.fileName || "sample")
      .replace(/\.[^/.]+$/, "")
      .replace(/\s+/g, "-")
      .toLowerCase();
    const exportFileName = `flux-centauri-fo1-${baseName}.wav`;

    setLastExportUrl((prevUrl) => {
      if (prevUrl) URL.revokeObjectURL(prevUrl);
      return url;
    });
    setLastExportName(exportFileName);

    // Trigger instant browser download
    const a = document.createElement("a");
    a.href = url;
    a.download = exportFileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }, [activePreset.fileName]);

  const handleCustomAudioFile = useCallback(
    async (file) => {
      if (!file) return;
      stopAudio();
      setIsLoading(true);
      try {
        const ctx = ensureAudioGraph();
        const arrayBuffer = await file.arrayBuffer();
        let decoded;
        try {
          decoded = await ctx.decodeAudioData(arrayBuffer.slice(0));
        } catch {
          decoded = decodeWav24Fallback(ctx, arrayBuffer);
        }

        const customId = `custom-${file.name}`;
        bufferCacheRef.current[customId] = decoded;

        const newPreset = {
          id: customId,
          gameTitle: "Custom User Audio",
          name: `Custom — ${file.name}`,
          fileName: file.name,
          subtitle: `Dropped Audio (${decoded.duration.toFixed(1)}s) • Live DSP`,
          audioUrl: null,
          defaultCutoff: 3200,
          defaultResonance: 2.5,
          defaultPitch: 1.0,
          defaultDrive: 0.15,
          defaultDelay: 0.48,
          defaultSpace: 0.55,
          loopGapSec: 0,
        };

        setCustomPreset(newPreset);
        applyPresetDefaults(newPreset);
        playSample(newPreset, loopEnabled);
      } catch (err) {
        console.error("Failed to decode dropped audio file:", err);
      } finally {
        setIsLoading(false);
      }
    },
    [applyPresetDefaults, ensureAudioGraph, loopEnabled, playSample, stopAudio]
  );

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isDraggingFile) setIsDraggingFile(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDraggingFile(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDraggingFile(false);
    const file = e.dataTransfer?.files?.[0];
    if (file) {
      handleCustomAudioFile(file);
    }
  };

  return (
    <>
      <div
        className={`soundlab_panel mb-3 ${
          isDraggingFile ? "dragging_audio_file" : ""
        }`}
        id="sound-lab"
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="audio/*,.wav,.mp3,.ogg,.flac,.m4a"
          className="d-none"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleCustomAudioFile(file);
            e.target.value = "";
          }}
        />

        {/* Hardware Synth Faceplate Bar with Teenage Engineering Style Transport Keys */}
        <div className="soundlab_header d-flex flex-wrap justify-content-between align-items-center gap-3">
          <div>
            <h3 className="soundlab_title jx_model_title mb-0">
              <FluxOscBrandTitle />
            </h3>
            <span className="flux_sub_title">Sonic Sound Sculptor</span>
          </div>

          {/* Teenage Engineering Style Recessed Mechanical Key Cluster */}
          <div className="te_transport_well" role="group" aria-label="Transport Controls">
            <button
              type="button"
              className="te_key"
              onClick={() => applyPresetDefaults(activePreset)}
              title="Reset all rotary pots to default"
            >
              <span className="te_key_top">
                <span className="te_symbol">↺</span>
                <span className="te_led" />
              </span>
              <span className="te_label">RESET</span>
            </button>

            <button
              type="button"
              className={`te_key ${loopEnabled ? "is_active" : ""}`}
              onClick={handleToggleLoop}
              title="Toggle Loop / One-Shot mode"
            >
              <span className="te_key_top">
                <span className="te_symbol">∞</span>
                <span className="te_led led_mint" />
              </span>
              <span className="te_label">{loopEnabled ? "LOOP" : "1-SHOT"}</span>
            </button>

            <button
              type="button"
              className={`te_key te_key_play ${isPlaying ? "is_active" : ""}`}
              onClick={() => {
                if (isPlaying) {
                  if (isRecording) stopAndExportWav();
                  stopAudio();
                } else {
                  playSample(activePreset, loopEnabled);
                }
              }}
              title={isPlaying ? "Stop playback" : `Play ${activePreset.fileName}`}
            >
              <span className="te_key_top">
                <span className="te_symbol">{isPlaying ? "■" : "▶"}</span>
                <span className="te_led led_mint" />
              </span>
              <span className="te_label">
                {isLoading ? "LOAD" : isPlaying ? "STOP" : "PLAY"}
              </span>
            </button>

            <button
              type="button"
              className={`te_key te_key_rec ${isRecording ? "is_recording" : ""}`}
              onClick={() =>
                isRecording ? stopAndExportWav() : startRecording()
              }
              title={
                isRecording
                  ? "Stop recording and export .WAV file"
                  : "Record live sculpted output and export as .WAV"
              }
            >
              <span className="te_key_top">
                <span className="te_rec_circle" />
                <span className="te_led led_pink" />
              </span>
              <span className="te_label">
                {isRecording ? `00:${String(recordSeconds).padStart(2, "0")}` : "REC .WAV"}
              </span>
            </button>
          </div>
        </div>

        {lastExportUrl && !isRecording && (
          <div className="soundlab_export_banner mt-3 d-flex flex-wrap justify-content-between align-items-center gap-2">
            <span>
              ✓ Exported sculpted audio: <strong>{lastExportName}</strong>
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

        {/* PRIMARY FEATURE: Hero Drag & Drop Audio Sculptor Deck */}
        <div className="soundlab_top_deck mt-4">
          <div
            className={`soundlab_primary_dropzone ${
              customPreset && activePreset.id === customPreset.id
                ? "has_custom_active"
                : ""
            } ${isDraggingFile ? "drag_over" : ""}`}
            onClick={() => fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
          >
            <div className="dropzone_icon_wrap" aria-hidden="true">
              <svg viewBox="0 0 48 48" className="dropzone_svg">
                <circle cx="24" cy="24" r="20" className="drop_ring" />
                <path
                  d="M24 31 V16 M24 16 L18 22 M24 16 L30 22"
                  className="drop_arrow"
                />
                <path d="M15 34 H33" className="drop_base" />
              </svg>
            </div>

            <div className="dropzone_copy flex-grow-1">
              <span className="dropzone_badge">
                PRIMARY INPUT // DRAG &amp; DROP YOUR OWN AUDIO TO SCULPT
              </span>
              <h4 className="dropzone_headline mb-1">
                {customPreset
                  ? `Loaded Custom File: ${customPreset.fileName}`
                  : "Drag & Drop Any Sound File Here from Your Computer"}
              </h4>
              <p className="dropzone_sub mb-0">
                {customPreset
                  ? `${customPreset.subtitle} — Drop another file or click to swap`
                  : "Supports .WAV, .MP3, .OGG, .FLAC & .M4A — Run your own sounds through the 6 rotary pots, overdrive, tape delay & ambient wash"}
              </p>
            </div>

            <div className="dropzone_actions d-flex align-items-center gap-2">
              {customPreset && activePreset.id !== customPreset.id && (
                <button
                  type="button"
                  className="soundlab_play_btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePresetSelect(customPreset);
                  }}
                >
                  Activate {customPreset.fileName}
                </button>
              )}
              <span className="dropzone_browse_btn">
                {customPreset ? "Choose Another File…" : "Browse Files…"}
              </span>
            </div>
          </div>

          {/* SECONDARY: Teenage Engineering Style Memory Preset Keys (M1 / M2 / M3) */}
          <div className="demo_samples_strip mt-3 d-flex flex-wrap align-items-center justify-content-between gap-2">
            <span className="demo_strip_label">
              M1–M3 // BUILT-IN GAME AUDIO PRESET BANKS:
            </span>
            <div className="demo_pills_wrap d-flex flex-wrap gap-2">
              {SOUND_PRESETS.map((preset, idx) => (
                <button
                  key={preset.id}
                  type="button"
                  className={`demo_sample_pill ${
                    activePreset.id === preset.id ? "active" : ""
                  }`}
                  onClick={() => handlePresetSelect(preset)}
                >
                  <span className="te_mem_index">M{idx + 1}</span>
                  <span className="pill_file">{preset.fileName}</span>
                  <span className="pill_game">{preset.gameTitle}</span>
                  <span className="te_pill_led" />
                </button>
              ))}
            </div>
          </div>

          <div className="soundlab_scope_wrap mt-3">
            <canvas
              ref={canvasRef}
              width={760}
              height={110}
              className="soundlab_canvas"
            />
            <span className="scope_status">
              {isPlaying
                ? `ACTIVE SIGNAL // ${activePreset.fileName.toUpperCase()} (${activePreset.gameTitle.toUpperCase()})`
                : `STANDBY // SELECT A GAME SAMPLE ABOVE OR CLICK AUDITION (${activePreset.fileName})`}
            </span>
          </div>
        </div>

        {/* Integrated Roland-Style Rotary Potentiometer Bank */}
        <div className="roland_knob_bank mt-3">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <span className="soundlab_eyebrow mb-0">
              ROTARY PARAMETER CONTROL BANK — DRAG UP/DOWN OR SCROLL TO SCULPT SOUND
            </span>
            <span className="knob_bank_hint d-none d-md-inline">
              Double-click any knob to reset
            </span>
          </div>
          <div className="roland_modules_grid">
            {/* MODULE 1: SOURCE & NOISE GENERATOR (ELECTRIC CYAN #00e5ff) */}
            <div className="pot_module module_cyan">
              <div className="pot_module_header">
                <span className="module_dot" />
                <span>I // SOURCE &amp; NOISE GEN</span>
              </div>
              <div className="pot_module_pair">
                <RolandKnob
                  label="Pitch / Rate"
                  subLabel="Tape Speed"
                  value={pitch}
                  min={0.5}
                  max={1.5}
                  step={0.01}
                  defaultValue={activePreset.defaultPitch}
                  displayValue={`${Math.round(pitch * 100)}%`}
                  onChange={setPitch}
                />
                <div className="noise_pot_wrapper">
                  <RolandKnob
                    label="Noise Gen"
                    subLabel=""
                    value={noiseLevel}
                    min={0}
                    max={1}
                    step={0.01}
                    defaultValue={0}
                    displayValue={`${Math.round(noiseLevel * 100)}% ${noiseType.toUpperCase()}`}
                    onChange={setNoiseLevel}
                  />
                  <div
                    className="noise_color_switch"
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
                        className={`noise_mode_btn ${
                          noiseType === n.id ? "active" : ""
                        }`}
                        onClick={() => setNoiseType(n.id)}
                        title={`Select ${n.id} noise generator`}
                      >
                        {n.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* MODULE 2: VCF FILTER (PHOSPHOR MINT GREEN #00ffa3) */}
            <div className="pot_module module_mint">
              <div className="pot_module_header">
                <span className="module_dot" />
                <span>II // RESONANT VCF FILTER</span>
              </div>
              <div className="pot_module_pair">
                <RolandKnob
                  label="VCF Cutoff"
                  subLabel="Liven Filter"
                  value={cutoff}
                  min={200}
                  max={6000}
                  step={10}
                  defaultValue={activePreset.defaultCutoff}
                  displayValue={`${Math.round(cutoff)} Hz`}
                  onChange={setCutoff}
                />
                <RolandKnob
                  label="Resonance"
                  subLabel="Filter Peak Q"
                  value={resonance}
                  min={0.5}
                  max={14}
                  step={0.1}
                  defaultValue={activePreset.defaultResonance}
                  displayValue={`${resonance.toFixed(1)} Q`}
                  onChange={setResonance}
                />
              </div>
            </div>

            {/* MODULE 3: ANALOG DRIVE & TAPE MODULATION (WARM SYNTH AMBER #ffb800) */}
            <div className="pot_module module_amber">
              <div className="pot_module_header">
                <span className="module_dot" />
                <span>III // DRIVE &amp; TAPE MOD</span>
              </div>
              <div className="pot_module_pair">
                <RolandKnob
                  label="Overdrive"
                  subLabel="Boss BD-2 Gain"
                  value={drive}
                  min={0}
                  max={0.85}
                  step={0.01}
                  defaultValue={activePreset.defaultDrive}
                  displayValue={`${Math.round(drive * 100)}%`}
                  onChange={setDrive}
                />
                <RolandKnob
                  label="Tape Flutter"
                  subLabel="Wow & Drift LFO"
                  value={flutterDepth}
                  min={0}
                  max={1}
                  step={0.01}
                  defaultValue={0.25}
                  displayValue={`${Math.round(flutterDepth * 100)}%`}
                  onChange={setFlutterDepth}
                />
              </div>
            </div>

            {/* MODULE 4: DELAY & REVERB SPACE FX (FLUORESCENT PINK #ff2a85) */}
            <div className="pot_module module_pink">
              <div className="pot_module_header">
                <span className="module_dot" />
                <span>IV // DELAY &amp; REVERB FX</span>
              </div>
              <div className="pot_module_pair">
                <RolandKnob
                  label="Tape Delay"
                  subLabel="El Capistan"
                  value={delayFeedback}
                  min={0}
                  max={0.88}
                  step={0.01}
                  defaultValue={activePreset.defaultDelay}
                  displayValue={`${Math.round(delayFeedback * 100)}%`}
                  onChange={setDelayFeedback}
                />
                <RolandKnob
                  label="Ambient Mix"
                  subLabel="Empress / Walrus"
                  value={spaceMix}
                  min={0}
                  max={0.95}
                  step={0.01}
                  defaultValue={activePreset.defaultSpace}
                  displayValue={`${Math.round(spaceMix * 100)}%`}
                  onChange={setSpaceMix}
                />
              </div>
            </div>
          </div>

          {/* Modular FX Insert Signal Chain Slot & Hilton Sound Dub Chamber Console */}
          <div className="mt-3">
            <HiltonDubChamberLauncher
              hostVariant="fullwidth"
              hostName="FLUX CENTAURI FO-1"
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
              hostName="FLUX CENTAURI FO-1"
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

          {/* Discreet Hardware Chassis Silkscreen Signature */}
          <div className="chassis_signature_bar mt-3 d-flex flex-wrap justify-content-between align-items-center gap-2">
            <span>
              FLUX CENTAURI FO-1 — SONIC SOUND SCULPTOR • DESIGNED &amp; BUILT BY FIN O&apos;KEEFFE
            </span>
            <span>
              WEB AUDIO API • RESONANT VCF • BD-2 WAVESHAPER • dTAPE LFO • 16-BIT PCM WAV EXPORT
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export const SoundLab = FluxCentauriSynth;
