import type { Metadata } from "next";
import { I18nProvider } from "@/lib/i18n";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://beatforge.cc"),
  title: "Beat Forge AI | Game Music Generator",
  description:
    "Create loopable, game-ready BGM and SFX assets for Unity, Unreal, Godot, and Game Jam projects.",
  keywords: [
    "AI game music generator",
    "loopable game music",
    "Unity music assets",
    "Unreal Engine music",
    "game jam audio",
    "AI BGM generator",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Beat Forge AI | Game Music Generator",
    description: "Create loopable, game-ready BGM and SFX assets for Unity, Unreal, Godot, and Game Jam projects.",
    url: "https://beatforge.cc",
    siteName: "Beat Forge AI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Beat Forge AI | Game Music Generator",
    description: "Create loopable, game-ready BGM and SFX assets for Unity, Unreal, Godot, and Game Jam projects.",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans">
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
