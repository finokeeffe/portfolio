import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useImperativeHandle,
} from "react";
import "./style.css";
import spaceShipWav from "../../assets/sounds/Sapce Ship.wav";
import jv1080Wav from "../../assets/sounds/JV1080 Marrie Anne Wox D Minor.wav";
import droidWav from "../../assets/sounds/Droid.wav";

export const SOUND_PRESETS = [
  {
    id: "astral",
    gameTitle: "Astral Anomalies",
    name: "Astral Anomalies — Space Ship",
    fileName: "Sapce Ship.wav",
    subtitle: "Sci-Fi FX • Short Impulse + Tape Echo Trails",
    audioUrl: spaceShipWav,
    defaultCutoff: 2400,
    defaultDelay: 0.68,
    defaultSpace: 0.75,
    defaultLoop: true,
    loopGapSec: 1.4, // rhythmic space between short 0.88s sci-fi bursts so tape delay rings out!
  },
  {
    id: "dunes",
    gameTitle: "Beyond The Dunes",
    name: "Beyond The Dunes — JV-1080 Vox",
    fileName: "JV1080 Marrie Anne Wox D Minor.wav",
    subtitle: "D Minor Atmospheric Pad (14.3s Sample)",
    audioUrl: jv1080Wav,
    defaultCutoff: 2800,
    defaultDelay: 0.45,
    defaultSpace: 0.65,
    defaultLoop: true,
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
    defaultDelay: 0.52,
    defaultSpace: 0.5,
    defaultLoop: true,
    loopGapSec: 0.4,
  },
];

const SIGNAL_CHAIN = [
  {
    id: "bd2",
    name: "Boss BD-2",
    type: "Overdrive",
    color: "#2b6cb0",
    role: "Adds warm tube-like harmonic grit and touch-sensitive dynamics at the start of the chain.",
  },
  {
    id: "mxr",
    name: "MXR 6-Band EQ",
    type: "Tone Sculpting",
    color: "#a0aec0",
    role: "Shapes midrange clarity and cuts boominess before hitting the time-based ambient effects.",
  },
  {
    id: "elcap",
    name: "Strymon El Capistan",
    type: "dTape Echo",
    color: "#4a5568",
    role: "Multi-head tape delay with wow, flutter, and tape age modulation for organic rhythmic repeats.",
  },
  {
    id: "walrus",
    name: "Walrus Ambient",
    type: "Atmospheric",
    color: "#3182ce",
    role: "Deep, lush, and haze algorithms that smear transients into evolving pad-like beds.",
  },
  {
    id: "empress",
    name: "Empress Reverb",
    type: "Studio Reverb",
    color: "#d69e2e",
    role: "Ambient swell, ghost, and sparkle modes providing cinematic stereo depth for game soundscapes.",
  },
  {
    id: "mixer",
    name: "Behringer MX400",
    type: "Parallel Mixer",
    color: "#38a169",
    role: "4-channel line mixer blending wet ambient trails in parallel while keeping dry articulation intact.",
  },
];

// Fallback 24-bit PCM WAV decoder in case a browser's native decodeAudioData rejects 24-bit LPCM
function decodeWav24Fallback(ctx, arrayBuffer) {
  const view = new DataView(arrayBuffer);
  const sampleRate = view.getUint32(24, true) || 44100;
  const numChannels = view.getUint16(22, true) || 1;
  const bitsPerSample = view.getUint16(34, true) || 24;

  // Locate 'data' chunk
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
        const b2 = view.getInt8(ptr + 2); // signed MSB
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

export const SoundLab = ({ ref }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activePreset, setActivePreset] = useState(SOUND_PRESETS[0]);
  const [loopEnabled, setLoopEnabled] = useState(true);
  const [cutoff, setCutoff] = useState(SOUND_PRESETS[0].defaultCutoff);
  const [delayFeedback, setDelayFeedback] = useState(SOUND_PRESETS[0].defaultDelay);
  const [spaceMix, setSpaceMix] = useState(SOUND_PRESETS[0].defaultSpace);
  const [activePedal, setActivePedal] = useState(SIGNAL_CHAIN[2]);

  const audioCtxRef = useRef(null);
  const bufferCacheRef = useRef({});
  const sourceNodeRef = useRef(null);
  const loopTimerRef = useRef(null);
  const filterNodeRef = useRef(null);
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
        // ignore if already stopped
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
    masterGain.gain.value = 0.85;

    const analyser = ctx.createAnalyser();
    analyser.fftSize = 1024;
    analyserRef.current = analyser;

    // Low-pass filter (Acoustronic / tone sculpting)
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = cutoff;
    filter.Q.value = 2.4;
    filterNodeRef.current = filter;

    // Delay line (Strymon El Capistan dTape echo simulation)
    const delay = ctx.createDelay(2.0);
    delay.delayTime.value = 0.36;

    const feedback = ctx.createGain();
    feedback.gain.value = delayFeedback;
    delayFeedbackNodeRef.current = feedback;

    // Subtle tape wow & flutter LFO
    const wowLfo = ctx.createOscillator();
    const wowGain = ctx.createGain();
    wowLfo.frequency.value = 1.4;
    wowGain.gain.value = 0.002;
    wowLfo.connect(wowGain);
    wowGain.connect(delay.delayTime);
    wowLfo.start();

    // Multi-tap ambient wash (Empress / Walrus ambient simulation)
    const ambientDelay2 = ctx.createDelay(2.0);
    ambientDelay2.delayTime.value = 0.53;
    const ambientFeedback2 = ctx.createGain();
    ambientFeedback2.gain.value = 0.45;
    ambientDelay2.connect(ambientFeedback2);
    ambientFeedback2.connect(ambientDelay2);

    const wetGain = ctx.createGain();
    wetGain.gain.value = spaceMix;
    wetGainNodeRef.current = wetGain;

    // Signal Routing: Source -> Filter -> Dry + Parallel Delay/Ambient -> Master -> Analyser -> Out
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
  }, [cutoff, delayFeedback, spaceMix]);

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

        // Sync filter & effects to current state
        if (filterNodeRef.current) {
          filterNodeRef.current.frequency.setValueAtTime(cutoff, ctx.currentTime);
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

          // If seamless loop with no gap, use native buffer looping
          if (shouldLoop && !preset.loopGapSec) {
            src.loop = true;
          }

          src.connect(filterNodeRef.current);
          sourceNodeRef.current = src;

          src.onended = () => {
            if (shouldLoop && preset.loopGapSec > 0) {
              // Let the El Capistan tape delay & Empress reverb trails ring between bursts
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
      ensureAudioGraph,
      loadSampleBuffer,
      loopEnabled,
      spaceMix,
      stopAudio,
    ]
  );

  // Live slider updates
  useEffect(() => {
    if (filterNodeRef.current && audioCtxRef.current) {
      filterNodeRef.current.frequency.setTargetAtTime(
        cutoff,
        audioCtxRef.current.currentTime,
        0.04
      );
    }
  }, [cutoff]);

  useEffect(() => {
    if (delayFeedbackNodeRef.current && audioCtxRef.current) {
      delayFeedbackNodeRef.current.gain.setTargetAtTime(
        delayFeedback,
        audioCtxRef.current.currentTime,
        0.04
      );
    }
  }, [delayFeedback]);

  useEffect(() => {
    if (wetGainNodeRef.current && audioCtxRef.current) {
      wetGainNodeRef.current.gain.setTargetAtTime(
        spaceMix,
        audioCtxRef.current.currentTime,
        0.04
      );
    }
  }, [spaceMix]);

  // Expose auditionPreset to parent Game Project cards via React 19 ref
  useImperativeHandle(
    ref,
    () => ({
      auditionPreset: (presetId) => {
        const found = SOUND_PRESETS.find((p) => p.id === presetId);
        if (found) {
          setActivePreset(found);
          setCutoff(found.defaultCutoff);
          setDelayFeedback(found.defaultDelay);
          setSpaceMix(found.defaultSpace);
          playSample(found, loopEnabled);
        }
      },
    }),
    [loopEnabled, playSample]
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

      c.strokeStyle = "rgba(255, 255, 255, 0.06)";
      c.lineWidth = 1;
      for (let x = 0; x < width; x += 32) {
        c.beginPath();
        c.moveTo(x, 0);
        c.lineTo(x, height);
        c.stroke();
      }

      c.beginPath();
      c.lineWidth = 1.6;
      c.strokeStyle = isPlaying
        ? "rgba(255, 255, 255, 0.9)"
        : "rgba(255, 255, 255, 0.22)";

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
    setActivePreset(preset);
    setCutoff(preset.defaultCutoff);
    setDelayFeedback(preset.defaultDelay);
    setSpaceMix(preset.defaultSpace);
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
    <div className="soundlab_panel mb-5" id="sound-lab">
      <div className="soundlab_header d-flex flex-wrap justify-content-between align-items-center gap-3">
        <div>
          <span className="soundlab_eyebrow">
            REAL GAME SAMPLES + WEB AUDIO PEDALBOARD DSP
          </span>
          <h3 className="soundlab_title mb-0">
            Interactive Game Audio &amp; Pedalboard Lab
          </h3>
        </div>
        <div className="d-flex flex-wrap align-items-center gap-2">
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

      <div className="soundlab_grid mt-4">
        {/* Left: Game WAV Selector, Live Oscilloscope & Pedal FX Sliders */}
        <div className="soundlab_synth_box">
          <div className="soundlab_presets mb-3">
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

          <div className="soundlab_scope_wrap mb-3">
            <canvas
              ref={canvasRef}
              width={520}
              height={96}
              className="soundlab_canvas"
            />
            <span className="scope_status">
              {isPlaying
                ? `PLAYING SAMPLE // ${activePreset.fileName.toUpperCase()} (${activePreset.gameTitle.toUpperCase()})`
                : `READY // SELECT A GAME SAMPLE ABOVE OR CLICK PLAY (${activePreset.fileName})`}
            </span>
          </div>

          <div className="soundlab_controls">
            <label className="soundlab_control">
              <div className="d-flex justify-content-between">
                <span>Acoustronic Filter Cutoff</span>
                <strong>{cutoff} Hz</strong>
              </div>
              <input
                type="range"
                min="250"
                max="6000"
                value={cutoff}
                onChange={(e) => setCutoff(Number(e.target.value))}
              />
            </label>

            <label className="soundlab_control">
              <div className="d-flex justify-content-between">
                <span>El Capistan Tape Delay Repeats</span>
                <strong>{Math.round(delayFeedback * 100)}%</strong>
              </div>
              <input
                type="range"
                min="0"
                max="0.88"
                step="0.01"
                value={delayFeedback}
                onChange={(e) => setDelayFeedback(Number(e.target.value))}
              />
            </label>

            <label className="soundlab_control">
              <div className="d-flex justify-content-between">
                <span>Empress / Walrus Ambient Mix</span>
                <strong>{Math.round(spaceMix * 100)}%</strong>
              </div>
              <input
                type="range"
                min="0"
                max="0.95"
                step="0.01"
                value={spaceMix}
                onChange={(e) => setSpaceMix(Number(e.target.value))}
              />
            </label>
          </div>
        </div>

        {/* Right: Interactive Pedalboard Signal Path */}
        <div className="soundlab_chain_box d-flex flex-column justify-content-between">
          <div>
            <span className="chain_eyebrow">
              CUSTOM PEDALBOARD SIGNAL PATH — CLICK A PEDAL TO INSPECT
            </span>
            <div className="chain_nodes mt-2">
              {SIGNAL_CHAIN.map((pedal, idx) => (
                <React.Fragment key={pedal.id}>
                  <button
                    type="button"
                    className={`chain_node ${
                      activePedal.id === pedal.id ? "active" : ""
                    }`}
                    style={{ "--pedal-accent": pedal.color }}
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
          </div>

          <div
            className="chain_inspector mt-3"
            style={{ "--pedal-accent": activePedal.color }}
          >
            <div className="d-flex justify-content-between align-items-center mb-1">
              <strong className="inspector_title">{activePedal.name}</strong>
              <span className="inspector_badge">{activePedal.type}</span>
            </div>
            <p className="inspector_desc mb-0">{activePedal.role}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
