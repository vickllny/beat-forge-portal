import type { Metadata } from "next";
import { SeoLandingContent } from "./seo-landing-content";

export const metadata: Metadata = {
  title: "AI Game Music Generator for Loopable BGM & SFX | Beat Forge AI",
  description:
    "Create loopable AI game music, BGM, and SFX for Unity, Unreal, Godot, and Game Jam projects. Generate, preview, manage, and export game-ready audio assets.",
  keywords: [
    "AI game music generator",
    "AI BGM generator",
    "loopable game music",
    "game music generator",
    "Unity game music",
    "Unreal Engine music",
    "Game Jam music",
  ],
  alternates: {
    canonical: "/ai-game-music-generator",
  },
  openGraph: {
    title: "AI Game Music Generator for Loopable BGM & SFX | Beat Forge AI",
    description:
      "Create loopable AI game music, BGM, and SFX for Unity, Unreal, Godot, and Game Jam projects.",
    url: "https://beatforge.cc/ai-game-music-generator",
    siteName: "Beat Forge AI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Game Music Generator for Loopable BGM & SFX | Beat Forge AI",
    description:
      "Create loopable AI game music, BGM, and SFX for Unity, Unreal, Godot, and Game Jam projects.",
  },
};

export default function AiGameMusicGeneratorPage() {
  return <SeoLandingContent />;
}
