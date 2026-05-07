import {
  AudioLines,
  BadgeCheck,
  Boxes,
  BrainCircuit,
  Castle,
  CircuitBoard,
  Crown,
  Disc3,
  Drama,
  Gamepad2,
  Gem,
  Ghost,
  Landmark,
  Mountain,
  Rocket,
  ShieldCheck,
  Sparkles,
  Swords,
  Trees,
  Trophy,
} from "lucide-react";

export const navItems = [
  { label: "Generate", href: "/app/generate", icon: Sparkles },
  { label: "Library", href: "/app/library", icon: AudioLines },
  { label: "Billing", href: "/app/billing", icon: Gem },
  { label: "Plugins", href: "/app/plugins", icon: Boxes },
  { label: "Settings", href: "/app/settings", icon: CircuitBoard },
];

export const scenes = [
  { name: "Boss Fight", icon: Crown, tone: "Epic tension", prompt: "Dark fantasy final battle" },
  { name: "Dungeon", icon: Castle, tone: "Low danger", prompt: "Underground ruins and suspense" },
  { name: "Main Menu", icon: Gamepad2, tone: "Signature theme", prompt: "Memorable opening motif" },
  { name: "Victory", icon: Trophy, tone: "Reward sting", prompt: "Short win fanfare" },
  { name: "Sci-Fi Lab", icon: Rocket, tone: "Cold pulse", prompt: "Orbital research station" },
  { name: "Forest", icon: Trees, tone: "Exploration", prompt: "Mystic woodland ambience" },
  { name: "Puzzle", icon: BrainCircuit, tone: "Soft focus", prompt: "Minimal logic puzzle loop" },
  { name: "UI SFX", icon: Disc3, tone: "Tactile", prompt: "Clean menu click pack" },
];

export const moods = ["Epic", "Dark", "Tense", "Calm", "Hopeful", "Mysterious"];
export const genres = ["Orchestral", "Synthwave", "Chiptune", "Ambient", "Rock", "EDM"];
export const instruments = ["Piano", "Strings", "Drums", "Synth", "Guitar", "Choir"];
export const vocals = ["None", "Female", "Male", "Choir", "Robotic"];
export const durations = [30, 60, 120];

export const tracks = [
  {
    id: "dark-fantasy-boss",
    title: "Dark Fantasy Boss Fight",
    scene: "Boss Fight",
    genre: "Orchestral",
    moods: ["Epic", "Tense"],
    duration: 120,
    loopable: true,
    license: "Commercial",
    status: "Ready",
    bpm: 128,
    formats: ["MP3", "WAV", "OGG"],
    engine: "Unity / Unreal",
    createdAt: "May 1, 2026",
    icon: Swords,
  },
  {
    id: "neon-alley-loop",
    title: "Neon Alley Loop",
    scene: "Cyberpunk",
    genre: "Synthwave",
    moods: ["Dark", "Mysterious"],
    duration: 60,
    loopable: true,
    license: "Commercial",
    status: "Ready",
    bpm: 104,
    formats: ["MP3", "OGG"],
    engine: "Godot / Cocos",
    createdAt: "Apr 29, 2026",
    icon: Landmark,
  },
  {
    id: "forest-save-point",
    title: "Forest Save Point",
    scene: "Forest",
    genre: "Ambient",
    moods: ["Calm", "Hopeful"],
    duration: 60,
    loopable: true,
    license: "Personal",
    status: "Processing Audio",
    bpm: 82,
    formats: ["MP3"],
    engine: "Unity",
    createdAt: "Apr 26, 2026",
    icon: Mountain,
  },
  {
    id: "reward-crystal",
    title: "Reward Crystal SFX",
    scene: "Reward SFX",
    genre: "Chiptune",
    moods: ["Hopeful"],
    duration: 30,
    loopable: false,
    license: "Commercial",
    status: "Ready",
    bpm: 140,
    formats: ["MP3", "WAV"],
    engine: "Any Engine",
    createdAt: "Apr 24, 2026",
    icon: Ghost,
  },
];

export const pricingPlans = [
  {
    name: "Free",
    price: "$0",
    audience: "Game Jam trials",
    credits: "5 monthly preview credits",
    features: ["30s MP3 previews", "Personal license", "Basic history"],
  },
  {
    name: "Indie",
    price: "$15",
    audience: "Indie developers",
    credits: "25 credits / month",
    featured: true,
    features: ["Commercial license", "WAV / OGG / MP3 exports", "Saved history", "$144 annual option"],
  },
  {
    name: "Studio",
    price: "$39",
    audience: "Small teams",
    credits: "80 credits / month",
    features: ["Loop-ready BGM", "Batch scene packs", "License certificates", "$348 annual option"],
  },
  {
    name: "Team",
    price: "$99",
    audience: "Commercial teams",
    credits: "250 credits / month",
    features: ["3 seats", "Unity / Unreal exports", "Priority queue", "$948 annual option"],
  },
  {
    name: "Enterprise",
    price: "Contact",
    audience: "Commercial studios",
    credits: "Custom volume",
    features: ["API access", "Provider routing", "SLA support", "Procurement workflow"],
  },
];

export const creditPacks = [
  { name: "20 credits", price: "$14.99", audience: "Small top-up" },
  { name: "60 credits", price: "$39", audience: "Game Jam pack" },
  { name: "150 credits", price: "$89", audience: "Project sprint" },
];

export const apiEndpoints = [
  "POST /api/v1/music/tasks",
  "GET /api/v1/music/tasks/{taskId}",
  "GET /api/v1/music/assets/{assetId}",
  "GET /api/v1/music/assets/{assetId}/download",
  "GET /api/v1/user/credits",
];

export const featureHighlights = [
  { label: "Loop Ready", detail: "Crossfade-ready BGM for scenes that run forever.", icon: Disc3 },
  { label: "Commercial License", detail: "Clear rights language for shipped game projects.", icon: ShieldCheck },
  { label: "Engine Export", detail: "Metadata, license.txt, WAV, OGG, and MP3 bundles.", icon: BadgeCheck },
  { label: "Remix Controls", detail: "Make it tenser, shorter, louder, or choir-free.", icon: Drama },
];
