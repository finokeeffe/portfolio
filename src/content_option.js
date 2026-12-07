import pedalboardImg from "./assets/images/pedalboard.jpg";
import livenEvokeImg from "./assets/images/liven-evoke.jpg";

const logotext = "FIN";
const meta = {
    title: "Fin O'Keeffe",
    description:
        "Fin O'Keeffe — Game Developer (C++, C#, Unreal Engine, Unity), 3D Artist (Blender), Guitarist, and Sound Designer.",
};

const introdata = {
    title: "I’m Fin O'Keeffe",
    animated: {
        first: "Unreal Engine, Unity & Blender",
        second: "C++ & C# Game Development",
        third: "Sound Design & Guitar Signal Craft",
    },
    description:
        "Game development student working with C++, C#, Unreal Engine, Unity, and Blender—combining technical gameplay programming and 3D world-building with tactile sound design, hardware synthesis, and expressive guitar performance. Creator of Astral Anomalies, Beyond The Dunes, and Climate Impact Arcade.",
    your_img_url: "https://images.unsplash.com/photo-1514790193030-c89d266d5a9d",
    highlights: [
        {
            title: "Custom Guitar Pedalboard",
            subtitle: "Parallel Routing & Ambient FX",
            img: pedalboardImg,
            detail: "Self-built signal chain with Strymon El Capistan, Empress Reverb, Walrus Ambient & 4-channel parallel mixer.",
        },
        {
            title: "Sonicware Liven Evoke",
            subtitle: "Acoustronic & Granular Synth",
            img: livenEvokeImg,
            detail: "Hardware synthesis and real-time grain FX used to craft atmospheric game soundscapes and textures.",
        },
    ],
};

const dataabout = {
    title: "Where Game Engineering Meets Sound Design",
    aboutme:
        "I’m a game development student and musician exploring the intersection of gameplay engineering, 3D world-building, and interactive audio. Halfway through my course, I build games and systems using C++, C#, Unreal Engine, and Unity, alongside 3D modeling and asset creation in Blender—developing projects including Astral Anomalies, Beyond The Dunes, and Climate Impact Arcade. As a dedicated guitarist, I’ve also engineered my own parallel-routed pedalboard and use hardware synthesizers like the Sonicware Liven Evoke to craft atmospheric textures, organic soundscapes, and original musical themes for games.",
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
        jobtitle: "Ambient & Granular Hardware Sound Design",
        where: "Sonicware Liven Evoke Lab",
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
        title: "Game Development (Unreal Engine, Unity, C++ & C#)",
        description:
            "Building gameplay mechanics, interactive systems, and level flow in Unreal Engine and Unity using C++ and C# across projects like Astral Anomalies, Beyond The Dunes, and Climate Impact Arcade—paired with 3D asset creation in Blender.",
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
        status: "GitHub Repository",
        img: null,
        placeholderType: "astral",
        codeLabel: "PROJECT // 01 — SCI-FI & COSMIC",
        soundPresetId: "astral",
        soundFile: "Sapce Ship.wav",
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
        title: "Beyond The Dunes",
        category: "Game Project",
        status: "GitHub Repository",
        img: null,
        placeholderType: "dunes",
        codeLabel: "PROJECT // 02 — WORLD & TRAVERSAL",
        soundPresetId: "dunes",
        soundFile: "JV1080 Marrie Anne Wox D Minor.wav",
        link: "https://github.com/finokeeffe",
        description:
            "An expansive desert-themed game project focused on environmental storytelling, terrain scale, and traversal mechanics—blending warm, windswept visual mood with organic tape-echo guitar motifs and evolving soundscapes.",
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
        codeLabel: "PROJECT // 03 — ARCADE SYSTEMS",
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
        title: "Custom-Built Ambient & Parallel Guitar Pedalboard",
        category: "Sound Design & Signal Engineering",
        status: "Hardware Build",
        img: pedalboardImg,
        description:
            "Designed and wired from the ground up to bridge electric guitar performance with cinematic game sound design. Chains a Boss BD-2 Blues Driver and MXR 6-Band EQ into a Strymon El Capistan dTape Echo, Walrus Audio Fundamental Ambient, and Empress Reverb—routed with a Behringer MicroMIX MX400 4-channel parallel mixer and Lehle / Dunlop expression pedals.",
        tags: [
            "Strymon El Capistan",
            "Empress Reverb",
            "Walrus Ambient",
            "Parallel Mixing",
            "Custom Signal Chain",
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
        title: "Blender 3D Modeling & Environment Pipeline",
        category: "3D Technical Art",
        status: "Coursework & Renders",
        img: null,
        placeholderType: "blender",
        codeLabel: "3D PIPELINE // BLENDER VIEWPORT",
        description:
            "Ongoing 3D modeling, hard-surface prop creation, shading, and lighting studies supporting my game projects. Built to bring cohesive visual assets into playable game scenes.",
        tags: [
            "Blender 3D",
            "3D Props & Environments",
            "Shading & Lighting",
            "Game Asset Pipeline",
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
