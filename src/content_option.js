import pedalboardImg from "./assets/images/pedalboard.jpg";
import livenEvokeImg from "./assets/images/liven-evoke.jpg";
import greekPillarImg from "./assets/images/Greek_Temple_Pillar.png";
import astralThumbnailImg from "./assets/images/Astral_Anomalies_Thumnail.png";
import retroPlatformerThumbImg from "./assets/images/Retro_Platformer_Thumbnail.png";
import astralGameplayVideo from "./assets/videos/Astral_Anomalies_Gameplay.mp4";
import retroPlatformerVideo from "./assets/videos/Retro_Platformer_Gameplay.mp4";
import astralAnomaliesSoundscape from "./assets/sounds/astral annomolies.wav";

const logotext = "Fin O'Keeffe";
const meta = {
    title: "Fin O'Keeffe",
    description:
        "Fin O'Keeffe — Game Design & Development (C++, C#, Unreal Engine, Unity), 3D Art (Blender), and Sound Design.",
};

const introdata = {
    title: "I’m Fin O'Keeffe",
    subtitle: "Creative Technologist & Game Designer",
    animated: {
        first: "Engineering gameplay and interactive systems.",
        second: "Crafting 3D worlds and environments.",
        third: "Designing music and atmospheric audio.",
    },
    description:
        "Focused on designing and building engaging, atmospheric experiences from the ground up. Working across C++, C#, Unreal Engine, Unity, and Blender, I combine game design and practical gameplay programming with a passion for guitar, music, and sound design.",
    your_img_url: "https://images.unsplash.com/photo-1514790193030-c89d266d5a9d",
    highlights: [
        {
            title: "Custom Guitar & Synth Pedalboard",
            subtitle: "Dual-Input Mixer & Tube Amp FX Loop Rig",
            img: pedalboardImg,
            detail: "Hybrid rig summing Guitar (Lehle Volume → Boss BD-2) and the Liven Evoke synth via a Behringer MX400 mixer into an MXR 6-Band EQ, Walrus Ambient, and Ditto Looper at the front of a Harley Benton tube amp—with a Strymon El Capistan (repeats controlled by a Dunlop Volume pedal) and Empress Reverb in the amp's FX loop.",
        },
        {
            title: "Sonicware Liven Evoke",
            subtitle: "Acoustronic & Granular Synth",
            img: livenEvokeImg,
            detail: "Hardware synthesis and real-time grain FX routed directly into the pedalboard mixer and tube amp FX loop to craft atmospheric game soundscapes.",
        },
    ],
};

const dataabout = {
    title: "Profile & Approach",
    aboutme:
        "I’m building a multidisciplinary foundation across game design, gameplay programming (C++, C#), modern game engines (Unreal Engine, Unity), and 3D modeling (Blender)—applied across projects including Astral Anomalies, Beyond The Dunes, and Climate Impact Arcade. Alongside my technical work, I’m an experienced guitarist with a hands-on interest in hardware synthesis and custom audio signal chains, giving me a practical understanding of how design, code, 3D visuals, and sound come together to create cohesive player experiences.",
};

const worktimeline = [
    {
        jobtitle: "Astral Anomalies • Beyond The Dunes • Climate Impact Arcade",
        where: "Unreal Engine & Unity Projects (C++ / C#)",
        date: "Coursework",
    },
    {
        jobtitle: "Game Programming (C++ / C#) & 3D Art (Blender)",
        where: "Course Studies (Midpoint — In Progress)",
        date: "Present",
    },
    {
        jobtitle: "FLUX CENTAURI FO-1 — Sonic Sound Sculptor",
        where: "Custom Web Audio DSP Instrument & WAV Recorder",
        date: "Ongoing",
    },
    {
        jobtitle: "Custom Parallel Guitar Rig & Signal Engineering",
        where: "Self-Built Pedalboard & Tone Lab",
        date: "Ongoing",
    },
];

const skills = [
    {
        name: "Guitar Performance & Musical Composition",
        value: 92,
    },
    {
        name: "Sound Design, Hardware Synthesis & Signal Routing",
        value: 88,
    },
    {
        name: "Unreal Engine & Unity Game Development",
        value: 84,
    },
    {
        name: "C++ & C# Gameplay Programming",
        value: 80,
    },
    {
        name: "Blender 3D Modeling, Lighting & Scene Assembly",
        value: 78,
    },
];

const services = [
    {
        title: "Game Design & Development (Unreal Engine, Unity, C++ & C#)",
        description:
            "Designing gameplay mechanics, level flow, and interactive systems in Unreal Engine and Unity using C++ and C# across projects like Astral Anomalies, Beyond The Dunes, and Climate Impact Arcade—paired with 3D asset creation in Blender.",
    },
    {
        title: "Game Audio & Atmospheric Sound Design",
        description:
            "Designing immersive ambient beds, evolving textures, and reactive soundscapes for interactive environments using hardware synthesis (Sonicware Liven Evoke Acoustronic Flux Oscillator & Grain FX) and multi-stage reverb/tape delay processing.",
    },
    {
        title: "Guitar Performance & Custom Signal Chains",
        description:
            "Crafting expressive musical motifs and organic sonic layers through a self-built pedalboard featuring parallel line mixing, dTape echo modulation, and multi-algorithm ambient reverbs.",
    },
];

const dataportfolio = [
    {
        title: "Astral Anomalies",
        category: "Game Project",
        status: "Gameplay Capture • GitHub",
        video: astralGameplayVideo,
        poster: astralThumbnailImg,
        soundscapeAudio: astralAnomaliesSoundscape,
        videoVolume: 0.0762,
        soundscapeVolume: 0.24,
        img: null,
        placeholderType: "astral",
        codeLabel: "PROJECT // 01 — SCI-FI & COSMIC",
        soundPresetId: "astral",
        soundFile: "Space Ship.wav",
        docLink:
            "https://github.com/finokeeffe/AstralAnomalies/blob/main/docs/Technical%20Guide%20to%20AstralAnomalies%20code.md",
        docLabel: "Technical Guide ↗",
        link: "https://github.com/finokeeffe",
        description:
            "An atmospheric sci-fi game project exploring cosmic phenomena, spatial mechanics, and deep-space tension—backed by a comprehensive technical architecture guide and pairing 3D environment design with otherworldly synth textures.",
        tags: [
            "Unreal Engine / Unity",
            "C++ / C#",
            "Blender 3D Assets",
            "Sci-Fi Atmosphere",
        ],
    },
    {
        title: "Retro Platformer",
        category: "Game Project",
        status: "Gameplay Capture • GitHub",
        video: retroPlatformerVideo,
        poster: retroPlatformerThumbImg,
        img: null,
        placeholderType: "arcade",
        codeLabel: "PROJECT // 02 — RETRO PLATFORMER",
        link: "https://github.com/finokeeffe",
        description:
            "A responsive retro-inspired platformer focused on tight jump physics, hazard timing, collectible progression, and classic arcade level design—combining crisp movement feel with custom retro synth and chiptune-inspired sound design.",
        tags: [
            "Unity / Unreal Engine",
            "C# / C++",
            "Platformer Physics",
            "Level Design & Retro Audio",
        ],
    },
    {
        title: "Beyond The Dunes",
        category: "Game Project",
        status: "GitHub Repository",
        img: null,
        placeholderType: "dunes",
        codeLabel: "PROJECT // 03 — WORLD & TRAVERSAL",
        vortexPresetId: "vortex-10",
        soundPresetId: "dunes",
        soundFile: "JV1080 Marrie Anne Wox D Minor.wav",
        link: "https://github.com/finokeeffe",
        description:
            "An expansive desert-themed game project focused on environmental storytelling, terrain scale, and traversal mechanics—blending warm, windswept visual mood with an Egyptian Hijaz ambient score, ancient pyramid drones, desert windstorms, and oasis mirages.",
        tags: [
            "Unreal Engine / Unity",
            "C++ / C#",
            "Environment Design",
            "Atmospheric Score",
        ],
    },
    {
        title: "Climate Impact Arcade",
        category: "Game Project",
        status: "GitHub Repository",
        img: null,
        placeholderType: "arcade",
        codeLabel: "PROJECT // 04 — ARCADE SYSTEMS",
        soundPresetId: "arcade",
        soundFile: "Droid.wav",
        link: "https://github.com/finokeeffe",
        description:
            "A fast-paced arcade experience that translates real-world environmental and climate challenges into immediate, replayable gameplay loops, reactive feedback systems, and punchy arcade sound design.",
        tags: [
            "C++ / C#",
            "Unity / Unreal Engine",
            "Arcade Mechanics",
            "Interactive Audio",
        ],
    },
    {
        title: "FLUX CENTAURI FO-1 — Sonic Sound Sculptor",
        category: "Sound Design & Web Audio Product",
        status: "Custom Synth & WAV Recorder",
        img: null,
        placeholderType: "fluxosc",
        codeLabel: "PRODUCT // FLUX CENTAURI FO-1 — WEB AUDIO DSP",
        placeholderSub:
            "Interactive Browser Synthesizer • 8 Rotary Pots • White/Pink/Brown Noise Gen • 16-Bit PCM WAV Recorder",
        internalLink: "/sound-lab/flux-centauri",
        internalLabel: "Launch FLUX CENTAURI FO-1 →",
        description:
            "A browser-based sonic sound sculptor and interactive synthesizer I designed and built using the Web Audio API—inspired by the Sonicware Liven Evoke's Acoustronic Flux Oscillator and my custom guitar pedalboard. Features drag-and-drop audio sculpting, White/Pink/Brown noise generation, a resonant low-pass VCF filter, Boss BD-2 waveshaping overdrive, dTape wow/flutter modulation, Strymon/Empress delay & reverb stages, and live 16-bit PCM .WAV recording and export.",
        tags: [
            "Web Audio API",
            "Custom DSP Product",
            "Resonant VCF & Noise Gen",
            "BD-2 Waveshaper & Tape LFO",
            "16-Bit PCM WAV Export",
        ],
    },
    {
        title: "EVENT HORIZON FO-2 — Polyphonic Synth & Chord Sequencer",
        category: "Sound Design & Web Audio Product",
        status: "Polyphonic Synth & 32-Bar Piano Roll",
        img: null,
        placeholderType: "eventhorizon",
        codeLabel: "PRODUCT // EVENT HORIZON FO-2 — POLY-SYNTH & SEQUENCER",
        placeholderSub:
            "5-Voice Lush Pad Synthesizer • 4×8-Bar Piano Roll Sequencer • Lush 1 Chord Progression • .WAV Recorder",
        internalLink: "/sound-lab/event-horizon",
        internalLabel: "Launch EVENT HORIZON FO-2 →",
        description:
            "A browser-based multi-voice polyphonic pad synthesizer and 32-bar Piano Roll chord sequencer built around classic JP-series analog-modeled poly-synth architecture—engineered for lush atmospheric pads and evolving harmonic progressions. Features detuned Super-Saw and Sub oscillators, a 24dB resonant low-pass VCF, vertical ADSR envelope faders, stereo ensemble chorus, 4 × 8-bar toggleable sequencer sections (Bars 1–8, 9–16, 17–24, 25–32) with the Lush 1 chord progression preset, and live 16-bit PCM .WAV recording.",
        tags: [
            "Polyphonic Pad Synthesizer",
            "32-Bar Piano Roll Sequencer",
            "Lush 1 Chord Progression",
            "Super-Saw & 24dB VCF",
            "16-Bit PCM WAV Export",
        ],
    },
    {
        title: "ASTRAL VORTEX FO-3 — 4-Track Tape Looper & Swell Synth",
        category: "Sound Design & Web Audio Product",
        status: "4-Track Tape Looper, Swell Synth & WAV/Mic Sampler",
        img: null,
        placeholderType: "astralvortex",
        codeLabel: "PRODUCT // ASTRAL VORTEX FO-3 — 4-TRACK TAPE LOOPER",
        placeholderSub:
            "4-Track Tape Looper • 8s–60s Async Reels • VCA Swells • WAV/Mic Sampler & MIDI",
        internalLink: "/sound-lab/astral-vortex",
        internalLabel: "Launch ASTRAL VORTEX FO-3 →",
        description:
            "4-track ambient tape looper, harmonic swell synthesizer, and .WAV/Mic sampler featuring 8s–60s asynchronous polyrhythmic loops, smooth VCA volume swells, evolving harmonic overtones, multi-head tape delay, 4-mode reverb, USB MIDI, and 16-bit .WAV master bounce.",
        tags: [
            "4-Track Ambient Tape Looper",
            "8s–60s Async Polyrhythmic Reels",
            "VCA Swells & Harmonics",
            "WAV/Mic Sampler & USB MIDI",
            "16-Bit PCM WAV Bounce",
        ],
    },
    {
        title: "PREDATOR DUB FO-4 — Dub Effects Chamber & Mini Tape Looper",
        category: "Sound Design & Web Audio Product",
        status: "Hilton Sound Dub Chamber, Vector Scope & Mini Tape Deck",
        img: null,
        placeholderType: "predatordub",
        codeLabel: "PRODUCT // PREDATOR DUB FO-4 — HILTON SOUND DUB CHAMBER",
        placeholderSub:
            "10 Dub FX Triggers • OP-1 Predator Vector Scope • Mini Tape Loop & 1-Shot Deck • .WAV Recorder",
        internalLink: "/sound-lab/predator-dub",
        internalLabel: "Launch PREDATOR DUB FO-4 →",
        description:
            "Standalone Hilton Sound dub effects chamber and modular signal-chain FX unit (patchable into FO-1, FO-2, and FO-3) featuring RE-201 Space Echo throws, King Tubby stepped high-pass sweeps, Black Ark Bi-Phase, 3.4s lightning thunder, an OP-1 Predator Vector OLED Scope, and a drag-and-drop Mini Tape Loop & 1-Shot Deck with live varispeed and reverse controls.",
        tags: [
            "RE-201 Space Echo & Spring Tank",
            "King Tubby HP & Bi-Phase",
            "OP-1 Predator Vector Scope",
            "Mini Tape Loop & 1-Shot Deck",
            "Modular FX Insert & .WAV Export",
        ],
    },
    {
        title: "Custom Hybrid Guitar, Synth & Tube Amp Pedalboard",
        category: "Sound Design & Signal Engineering",
        status: "Hardware Build",
        img: pedalboardImg,
        internalLink: "/sound-lab/signal-flow",
        internalLabel: "Inspect Signal Flow →",
        description:
            "Engineered to merge electric guitar and hardware synthesis into one cohesive ambient rig. Guitar runs through a Lehle Volume swell pedal and Boss BD-2 Blues Driver into a Behringer MX400 mixer alongside the Sonicware Liven Evoke synth. The summed signal feeds an MXR 6-Band EQ, Walrus Fundamental Ambient, and Ditto Looper into the front of a Harley Benton tube amp—while a Strymon El Capistan dTape Echo (with a Dunlop Volume pedal sweeping its tape repeats) and Empress Reverb sit inside the amp's FX loop.",
        tags: [
            "Harley Benton Tube FX Loop",
            "Strymon El Capistan + Dunlop Exp",
            "Empress Reverb",
            "Lehle + Boss BD-2",
            "MX400 Synth/Guitar Summing",
            "Ditto Looper",
        ],
    },
    {
        title: "Sonicware Liven Evoke — Acoustronic & Granular Soundscapes",
        category: "Hardware Synthesis & Game Audio",
        status: "Audio Lab",
        img: livenEvokeImg,
        description:
            "Hands-on hardware synthesis geared toward game atmospheres and interactive scoring. Combines the Liven Evoke's Acoustronic Flux Oscillator with real-time Grain FX (size, timing, pitch, and filter modulation) and its 4-track sequencer to build organic pads and environmental audio cues.",
        tags: [
            "Liven Evoke",
            "Acoustronic Flux Oscillator",
            "Granular FX",
            "4-Track Sequencer",
            "Game Atmospheres",
        ],
    },
    {
        title: "3D Modeling, Retopology & PBR Texturing",
        category: "3D Technical Art",
        status: "Blender • Maya • Substance 3D",
        img: greekPillarImg,
        internalLink: "/design-lab",
        internalLabel: "3D & Design Lab →",
        description:
            "Character retopology in Autodesk Maya, 4K UV and PBR texturing in Substance 3D Painter, and architectural/environment modeling in Blender.",
        tags: [
            "Blender 3D",
            "Autodesk Maya",
            "Substance 3D Painter",
            "Retopology & UV",
        ],
    },
];

const contactConfig = {
    YOUR_EMAIL: "fin@okeeffe.dev",
    YOUR_FONE: "",
    description:
        "Interested in talking about game design, 3D modeling, sound design, or music collaboration? Feel free to get in touch.",
    YOUR_SERVICE_ID: "service_id",
    YOUR_TEMPLATE_ID: "template_id",
    YOUR_USER_ID: "user_id",
};

const socialprofils = {
    github: "https://github.com/finokeeffe",
    facebook: "https://facebook.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
};

export {
    meta,
    dataabout,
    dataportfolio,
    worktimeline,
    skills,
    services,
    introdata,
    contactConfig,
    socialprofils,
    logotext,
};
