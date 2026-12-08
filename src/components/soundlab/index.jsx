import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useImperativeHandle,
} from "react";
import "./style.css";
import spaceShipWav from "../../assets/sounds/Space Ship.wav";
import jv1080Wav from "../../assets/sounds/JV1080 Marrie Anne Wox D Minor.wav";
import droidWav from "../../assets/sounds/Droid.wav";

export const SOUND_PRESETS = [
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

const SIGNAL_CHAIN = [
  {
    id: "bd2",
    name: "Boss BD-2",
    type: "Overdrive",
    role: "Adds warm tube-like harmonic grit and touch-sensitive dynamics at the start of the chain.",
  },
  {
    id: "mxr",
    name: "MXR 6-Band EQ",
    type: "Tone Sculpting",
    role: "Shapes midrange clarity and cuts boominess before hitting the time-based ambient effects.",
  },
  {
    id: "elcap",
    name: "Strymon El Capistan",
    type: "dTape Echo",
    role: "Multi-head tape delay with wow, flutter, and tape age modulation for organic rhythmic repeats.",
  },
  {
    id: "walrus",
    name: "Walrus Ambient",
    type: "Atmospheric",
    role: "Deep, lush, and haze algorithms that smear transients into evolving pad-like beds.",
  },
  {
    id: "empress",
    name: "Empress Reverb",
    type: "Studio Reverb",
    role: "Ambient swell, ghost, and sparkle modes providing cinematic stereo depth for game soundscapes.",
  },
  {
    id: "mixer",
    name: "Behringer MX400",
    type: "Parallel Mixer",
    role: "4-channel line mixer blending wet ambient trails in parallel while keeping dry articulation intact.",
  },
];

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

export const SoundLab = ({ ref, initialPresetId }) => {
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
  const [activePedal, setActivePedal] = useState(SIGNAL_CHAIN[2]);
  const [showChain, setShowChain] = useState(false);

  const audioCtxRef = useRef(null);
  const bufferCacheRef = useRef({});
  const sourceNodeRef = useRef(null);
  const loopTimerRef = useRef(null);
  const filterNodeRef = useRef(null);
  const shaperNodeRef = useRef(null);
  const delayFeedbackNodeRef = useRef(null);
  const wetGainNodeRef = useRef(null);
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
    wowLfo.frequency.value = 1.4;
    wowGain.gain.value = 0.002;
    wowLfo.connect(wowGain);
    wowGain.connect(delay.delayTime);
    wowLfo.start();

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

    return ctx;
  }, [cutoff, delayFeedback, drive, resonance, spaceMix]);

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
      loadSampleBuffer,
      loopEnabled,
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

  const applyPresetDefaults = useCallback((preset) => {
    setActivePreset(preset);
    setCutoff(preset.defaultCutoff);
    setResonance(preset.defaultResonance);
    setPitch(preset.defaultPitch);
    setDrive(preset.defaultDrive);
    setDelayFeedback(preset.defaultDelay);
    setSpaceMix(preset.defaultSpace);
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

  return (
    <>
      <div className="soundlab_panel mb-3" id="sound-lab">
        {/* Hardware Synth Faceplate Bar */}
        <div className="soundlab_header d-flex flex-wrap justify-content-between align-items-center gap-3">
          <div>
            <span className="soundlab_eyebrow">
              MODEL FO-106 // WEB AUDIO SYNTHESIZER &amp; DSP UNIT
            </span>
            <h3 className="soundlab_title mb-0">
              Interactive Game Audio &amp; Synth Console
            </h3>
          </div>
          <div className="d-flex flex-wrap align-items-center gap-2">
            <button
              type="button"
              className="soundlab_loop_btn"
              onClick={() => applyPresetDefaults(activePreset)}
              title="Reset all rotary knobs to preset defaults"
            >
              Reset Knobs
            </button>
            <button
              type="button"
              className={`soundlab_loop_btn ${loopEnabled ? "active" : ""}`}
              onClick={handleToggleLoop}
              title="Toggle between looping with delay trails or single one-shot playback"
            >
              {loopEnabled ? "Loop: On" : "One-Shot"}
            </button>
            <button
              type="button"
              className={`soundlab_play_btn ${isPlaying ? "playing" : ""}`}
              onClick={() =>
                isPlaying ? stopAudio() : playSample(activePreset, loopEnabled)
              }
            >
              {isLoading
                ? "Loading..."
                : isPlaying
                ? "Stop Audio"
                : `Audition — ${activePreset.fileName}`}
            </button>
          </div>
        </div>

        {/* Integrated Sample Bank & Live Oscilloscope Display */}
        <div className="soundlab_top_deck mt-4">
          <div className="soundlab_presets">
            {SOUND_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                className={`soundlab_preset_btn ${
                  activePreset.id === preset.id ? "active" : ""
                }`}
                onClick={() => handlePresetSelect(preset)}
              >
                <span className="preset_game_tag">{preset.gameTitle}</span>
                <span className="preset_name">{preset.fileName}</span>
                <span className="preset_sub">{preset.subtitle}</span>
              </button>
            ))}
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
          <div className="roland_knobs_grid">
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

      {/* Collapsible Drawer 01: Interactive Hardware Signal Chain */}
      <div className="soundlab_drawer mb-3">
        <button
          type="button"
          className="rack_collapse_header"
          onClick={() => setShowChain((prev) => !prev)}
          aria-expanded={showChain}
        >
          <span className="chain_eyebrow mb-0">
            01 // CUSTOM PEDALBOARD SIGNAL PATH (6 STAGES)
          </span>
          <span className="rack_toggle_indicator">
            {showChain ? "Collapse −" : "Expand Signal Path +"}
          </span>
        </button>

        {showChain && (
          <div className="mt-3">
            <div className="chain_nodes">
              {SIGNAL_CHAIN.map((pedal, idx) => (
                <React.Fragment key={pedal.id}>
                  <button
                    type="button"
                    className={`chain_node ${
                      activePedal.id === pedal.id ? "active" : ""
                    }`}
                    onClick={() => setActivePedal(pedal)}
                  >
                    <span className="node_step">0{idx + 1}</span>
                    <span className="node_name">{pedal.name}</span>
                    <span className="node_type">{pedal.type}</span>
                  </button>
                  {idx < SIGNAL_CHAIN.length - 1 && (
                    <span className="chain_arrow">→</span>
                  )}
                </React.Fragment>
              ))}
            </div>

            <div className="chain_inspector mt-3">
              <div className="d-flex justify-content-between align-items-center mb-1">
                <strong className="inspector_title">{activePedal.name}</strong>
                <span className="inspector_badge">{activePedal.type}</span>
              </div>
              <p className="inspector_desc mb-0">{activePedal.role}</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
};
