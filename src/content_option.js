import pedalboardImg from "./assets/images/pedalboard.jpg";
import livenEvokeImg from "./assets/images/liven-evoke.jpg";

const logotext = "FIN";
const meta = {
    title: "Fin O'Keeffe",
    description:
        "Fin O'Keeffe — Game Design student, 3D Technical Artist (Blender), Guitarist, and Sound Designer.",
};

const introdata = {
    title: "I’m Fin O'Keeffe",
    animated: {
        first: "Game Design & 3D Worlds",
        second: "Sound Design & Hardware Synthesis",
        third: "Guitarist & Signal Crafter",
    },
    description:
        "Combining technical game development and 3D environment art in Blender with tactile sound design, hardware synthesis, and expressive guitar performance. Creator of game projects including Astral Anomalies, Beyond The Dunes, and Climate Impact Arcade.",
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
    title: "Where Game Design Meets Sound Design",
    aboutme:
        "I’m a game design student and musician exploring the intersection of visual world-building and interactive audio. Halfway through my course, I’ve developed games including Astral Anomalies, Beyond The Dunes, and Climate Impact Arcade while building out 3D pipelines in Blender. As a dedicated guitarist, I’ve also engineered my own parallel-routed pedalboard and use hardware synthesizers like the Sonicware Liven Evoke to craft atmospheric textures, organic soundscapes, and original musical themes for games.",
};

const worktimeline = [
    {
        jobtitle: "Astral Anomalies • Beyond The Dunes • Climate Impact Arcade",
        where: "Game Development Projects (GitHub)",
        date: "Coursework",
    },
    {
        jobtitle: "Game Design & 3D Technical Art (Blender)",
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
        name: "Sound Design & Hardware Synthesis (Liven Evoke / Granular FX)",
        value: 85,
    },
    {
        name: "Audio Signal Routing & Custom Pedalboard Engineering",
        value: 88,
    },
    {
        name: "Game Design & Gameplay Prototyping",
        value: 82,
    },
    {
        name: "Blender 3D Modeling, Lighting & Scene Assembly",
        value: 75,
    },
];

const services = [
    {
        title: "Game Design & Interactive Worlds",
        description:
            "Designing gameplay systems, level flow, and distinct atmospheres across projects like Astral Anomalies, Beyond The Dunes, and Climate Impact Arcade—supported by 3D asset and environment creation in Blender.",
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
        link: "https://github.com/finokeeffe?tab=repositories",
        description:
            "An atmospheric sci-fi game project exploring cosmic phenomena, spatial mechanics, and deep-space tension—an ideal canvas for pairing 3D environment design with otherworldly granular synth textures and ambient swells.",
        tags: [
            "Game Design",
            "Sci-Fi Atmosphere",
            "Blender 3D Assets",
            "Space Audio",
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
        link: "https://github.com/finokeeffe?tab=repositories",
        description:
            "An expansive desert-themed game project focused on environmental storytelling, terrain scale, and traversal mechanics—blending warm, windswept visual mood with organic tape-echo guitar motifs and evolving soundscapes.",
        tags: [
            "Environment Design",
            "World-Building",
            "Gameplay Mechanics",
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
        link: "https://github.com/finokeeffe?tab=repositories",
        description:
            "A fast-paced arcade experience that translates real-world environmental and climate challenges into immediate, replayable gameplay loops, reactive feedback systems, and punchy arcade sound design.",
        tags: [
            "Arcade Mechanics",
            "Systems Design",
            "Interactive Feedback",
            "Game Programming",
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
