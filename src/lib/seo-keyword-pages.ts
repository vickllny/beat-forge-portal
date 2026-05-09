export type SeoKeywordPage = {
  slug: string;
  title: string;
  description: string;
  keywords: string[];
  badge: string;
  h1: string;
  heroBody: string;
  previewTitle: string;
  previewTags: string[];
  trust: string[];
  proofTitle: string;
  proofBody: string;
  proofCards: Array<{ title: string; body: string }>;
  useCasesBadge: string;
  useCasesTitle: string;
  useCases: Array<{ title: string; body: string }>;
  workflowBadge: string;
  workflowTitle: string;
  workflow: Array<{ title: string; body: string }>;
  comparisonTitle: string;
  comparisonBody: string;
  genericLabel: string;
  beatForgeLabel: string;
  comparisonRows: Array<{ generic: string; beatForge: string }>;
  faqBadge: string;
  faqTitle: string;
  faqs: Array<{ question: string; answer: string }>;
  finalTitle: string;
  finalBody: string;
};

export const seoKeywordPages: SeoKeywordPage[] = [
  {
    slug: "game-jam-music-generator",
    title: "Game Jam Music Generator for Fast BGM & SFX | Beat Forge AI",
    description:
      "Generate game jam music, loopable BGM, UI SFX, and victory stingers fast. Create playable audio assets for 48-hour and 72-hour game jams.",
    keywords: ["game jam music generator", "AI game jam music", "game jam BGM", "game jam SFX", "Ludum Dare music"],
    badge: "Game Jam Music Generator",
    h1: "Generate game jam music before the deadline hits",
    heroBody:
      "Create usable BGM, loops, menu music, victory cues, and UI SFX when your team has hours, not weeks. Beat Forge AI helps jam teams move from prototype idea to playable audio fast.",
    previewTitle: "48-Hour Prototype Loop",
    previewTags: ["Game Jam", "90 BPM", "MP3 + OGG"],
    trust: ["Fast scene prompts", "Loopable BGM", "Prototype-ready SFX"],
    proofTitle: "Built for short deadlines and playable prototypes.",
    proofBody:
      "Game jams need audio that is good enough to ship, easy to test, and quick to replace. Start from common game scenes and keep generated tracks organized while the rest of the build changes.",
    proofCards: [
      { title: "Music in minutes", body: "Skip the asset hunt and create a usable track while gameplay, art, and UI are still moving." },
      { title: "Jam-friendly scenes", body: "Generate main menu, battle, exploration, reward, failure, and UI cues from structured presets." },
      { title: "Easy handoff", body: "Keep generated audio assets named, downloadable, and ready for the team member building the final package." },
      { title: "Low friction iteration", body: "Try a calmer menu loop, tenser combat cue, or shorter success sting without restarting from scratch." },
    ],
    useCasesBadge: "Jam scenarios",
    useCasesTitle: "Audio for the moments every jam build needs.",
    useCases: [
      { title: "Main menu loop", body: "Give the prototype a finished first impression before judging starts." },
      { title: "Combat or chase cue", body: "Add momentum to battles, timers, boss rooms, and escape sequences." },
      { title: "Puzzle ambience", body: "Create subtle loops that do not distract from problem solving." },
      { title: "Win and fail stingers", body: "Make success, retries, and game-over states feel intentional." },
      { title: "UI feedback", body: "Generate clicks, confirmations, reward cues, and short interface sounds." },
    ],
    workflowBadge: "Jam workflow",
    workflowTitle: "From theme reveal to playable audio.",
    workflow: [
      { title: "Pick the core scene", body: "Start with the scene most likely to be judged: menu, gameplay loop, boss, puzzle, or reward." },
      { title: "Choose a mood quickly", body: "Set energy, genre, instruments, and duration using production controls instead of long prompt writing." },
      { title: "Generate while building", body: "Let the task run asynchronously while the team continues coding, drawing, and balancing." },
      { title: "Export for the final build", body: "Download game-friendly files and keep the asset in your library for the last packaging pass." },
    ],
    comparisonTitle: "Why use Beat Forge AI for a game jam?",
    comparisonBody:
      "Generic music tools can create songs, but jams need fast, scene-specific, loopable assets that fit a playable build and can be replaced at the last minute.",
    genericLabel: "Generic music workflow",
    beatForgeLabel: "Beat Forge AI jam workflow",
    comparisonRows: [
      { generic: "Search asset sites or write broad prompts", beatForge: "Start from game-specific scene templates" },
      { generic: "Download files with unclear project context", beatForge: "Keep title, scene, status, and export files together" },
      { generic: "Music may feel like a standalone song", beatForge: "BGM and SFX are shaped around gameplay moments" },
      { generic: "Hard to iterate under deadline pressure", beatForge: "Adjust mood, duration, loop, and energy from one generator" },
    ],
    faqBadge: "Game jam FAQ",
    faqTitle: "Common questions from jam teams.",
    faqs: [
      { question: "Can I make music during a 48-hour game jam?", answer: "Yes. Beat Forge AI is designed for fast scene-based generation so you can create music while the rest of the prototype is still changing." },
      { question: "Can I generate UI sounds and short stingers?", answer: "Yes. You can create UI SFX, reward cues, victory sounds, failure cues, and short audio moments alongside longer BGM." },
      { question: "Can I use the generated audio in my jam submission?", answer: "Usage depends on the plan and license terms active when you generate or download the asset. Always review the current terms before submitting publicly." },
      { question: "Do I need music theory to use it?", answer: "No. Start from scenes and plain-language controls such as mood, instruments, genre, duration, and loop preference." },
      { question: "Can my team download the files?", answer: "Generated assets can be downloaded from the library according to your available export options and account permissions." },
      { question: "Is it only for Ludum Dare?", answer: "No. It can support Ludum Dare, Global Game Jam, itch.io jams, internal studio jams, and personal prototype weekends." },
    ],
    finalTitle: "Make the game feel finished before judging starts.",
    finalBody: "Generate the first loop, test it in your build, and keep iterating until the audio matches the prototype.",
  },
  {
    slug: "unity-game-music-generator",
    title: "Unity Game Music Generator for Loopable BGM & SFX | Beat Forge AI",
    description:
      "Create AI-generated Unity game music, loopable BGM, UI SFX, and export-ready audio assets for prototypes, indie games, and production builds.",
    keywords: ["Unity game music generator", "Unity BGM generator", "AI music for Unity", "Unity audio assets", "loopable Unity music"],
    badge: "Unity Game Music Generator",
    h1: "Create loopable AI music for Unity games",
    heroBody:
      "Generate BGM, loops, UI cues, and scene-based audio assets for Unity projects. Keep tracks organized with names, metadata, and downloads that fit a developer workflow.",
    previewTitle: "Unity Forest Level Loop",
    previewTags: ["Unity", "Loop BGM", "OGG + WAV"],
    trust: ["Unity-friendly files", "Scene-based BGM", "Organized asset library"],
    proofTitle: "Audio assets that fit Unity production habits.",
    proofBody:
      "Unity developers need lightweight files, repeatable loops, and clear naming. Beat Forge AI helps you move from scene intent to downloadable assets without breaking your project rhythm.",
    proofCards: [
      { title: "Loopable level music", body: "Generate background tracks for menus, world maps, dungeons, boss fights, and exploration scenes." },
      { title: "UI and feedback sounds", body: "Create menu clicks, confirmations, upgrades, rewards, and short in-game cues." },
      { title: "Metadata-aware library", body: "Keep track names, scenes, status, formats, and downloads in one place." },
      { title: "Prototype to production", body: "Start with MVP audio and replace, remix, or export higher-quality versions as your game matures." },
    ],
    useCasesBadge: "Unity use cases",
    useCasesTitle: "Audio for common Unity scenes and systems.",
    useCases: [
      { title: "Main menu and lobby", body: "Create a memorable first loop for title screens, lobbies, and character selection." },
      { title: "2D and 3D levels", body: "Generate exploration loops for platformers, RPGs, roguelikes, and survival games." },
      { title: "Combat systems", body: "Add dynamic-feeling battle music for arenas, waves, bosses, and chase sequences." },
      { title: "UI canvases", body: "Support Unity UI flows with clicks, confirmations, reward sounds, and error cues." },
      { title: "Prototype builds", body: "Give internal demos enough polish to communicate the intended experience." },
    ],
    workflowBadge: "Unity workflow",
    workflowTitle: "Generate, test, and keep your audio organized.",
    workflow: [
      { title: "Choose a Unity scene context", body: "Select menu, battle, forest, dungeon, puzzle, victory, or UI SFX." },
      { title: "Tune duration and loop", body: "Set a track length and loop preference that fits your AudioSource or timeline usage." },
      { title: "Preview before importing", body: "Use waveform playback and task status before downloading files." },
      { title: "Export and place in project", body: "Download game-friendly files and import them into your Unity Assets folder." },
    ],
    comparisonTitle: "Why use a Unity-focused music generator?",
    comparisonBody:
      "Unity projects need repeatable, named, engine-friendly assets. Beat Forge AI is built around the production context instead of only creating standalone songs.",
    genericLabel: "Generic generator",
    beatForgeLabel: "Beat Forge AI for Unity",
    comparisonRows: [
      { generic: "Song-first output", beatForge: "Scene-first BGM and SFX output" },
      { generic: "Little project organization", beatForge: "Library with task status, titles, and downloads" },
      { generic: "Manual prompt trial and error", beatForge: "Structured controls for mood, duration, energy, and loop" },
      { generic: "Unclear development context", beatForge: "Designed for Unity, Unreal, Godot, and Game Jam workflows" },
    ],
    faqBadge: "Unity FAQ",
    faqTitle: "Questions Unity developers ask.",
    faqs: [
      { question: "Can I use Beat Forge AI music in a Unity project?", answer: "Yes, the workflow is designed for game projects including Unity. Review your plan and license terms before commercial release." },
      { question: "Can the tracks loop in Unity?", answer: "The generator includes loop-oriented controls. You should still test the final file in Unity using your AudioSource, mixer, or middleware setup." },
      { question: "Does it export OGG or WAV?", answer: "Beat Forge AI is designed around game-friendly formats such as MP3, WAV, and OGG, depending on plan and export availability." },
      { question: "Can I generate UI sounds for Unity UI?", answer: "Yes. UI SFX, menu clicks, reward cues, and short feedback sounds are supported use cases." },
      { question: "Can I rename tracks for my project?", answer: "Yes. The generator supports track naming so assets can stay understandable in the library and your Unity project." },
      { question: "Is this a Unity plugin?", answer: "The current product is Web-first. Unity plugin support is a planned follow-up direction." },
    ],
    finalTitle: "Generate the first Unity-ready loop for your scene.",
    finalBody: "Start with a scene template, preview the result, then import the exported audio into your Unity project.",
  },
  {
    slug: "unreal-game-music-generator",
    title: "Unreal Engine Game Music Generator for BGM & SFX | Beat Forge AI",
    description:
      "Generate Unreal Engine game music, loopable BGM, cinematic battle themes, UI SFX, and export-ready audio assets for prototypes and indie production.",
    keywords: ["Unreal Engine music generator", "Unreal game music", "AI music for Unreal", "Unreal BGM generator", "game audio assets"],
    badge: "Unreal Engine Music Generator",
    h1: "Generate cinematic AI music for Unreal Engine games",
    heroBody:
      "Create loopable BGM, combat themes, ambience, UI cues, and cinematic audio assets for Unreal prototypes and indie productions without starting from a blank prompt.",
    previewTitle: "Unreal Boss Arena Theme",
    previewTags: ["Unreal", "Cinematic", "WAV + OGG"],
    trust: ["Cinematic scenes", "Loop-aware BGM", "Export-ready assets"],
    proofTitle: "Designed for cinematic game moments and production clarity.",
    proofBody:
      "Unreal projects often need strong atmosphere, combat intensity, and polished presentation. Beat Forge AI gives developers structured scene controls and an organized asset library.",
    proofCards: [
      { title: "Cinematic BGM", body: "Create emotional, orchestral, sci-fi, dark fantasy, or hybrid tracks for high-impact scenes." },
      { title: "Battle and boss energy", body: "Generate tense combat loops for arenas, raids, encounters, and chase sequences." },
      { title: "Ambience and exploration", body: "Support worlds, levels, hubs, and quiet story beats with scene-matched audio." },
      { title: "Production records", body: "Keep generated assets, metadata, titles, and downloads tied to your account." },
    ],
    useCasesBadge: "Unreal use cases",
    useCasesTitle: "Audio for Unreal prototypes, demos, and levels.",
    useCases: [
      { title: "Cinematic trailers", body: "Create music beds for pitch videos, vertical slices, and in-engine showcases." },
      { title: "Boss arenas", body: "Generate intense loops for encounters that need energy and tension." },
      { title: "Sci-fi facilities", body: "Build pulsing ambience for labs, ships, stations, and futuristic interiors." },
      { title: "Fantasy environments", body: "Create dungeon, forest, ruin, and overworld music for RPG-style projects." },
      { title: "Interface polish", body: "Add UI cues for menus, inventory, rewards, loading flows, and confirmations." },
    ],
    workflowBadge: "Unreal workflow",
    workflowTitle: "Go from scene direction to downloadable game audio.",
    workflow: [
      { title: "Start with the game moment", body: "Choose boss fight, sci-fi lab, dungeon, menu, victory, defeat, or UI SFX." },
      { title: "Shape the intensity", body: "Tune energy, mood, genre, instruments, vocal style, duration, and loop preference." },
      { title: "Wait for realtime status", body: "Use asynchronous task updates so generation does not block your work." },
      { title: "Download for engine testing", body: "Preview the asset, download files, and test them in your Unreal audio setup." },
    ],
    comparisonTitle: "Why use Beat Forge AI for Unreal audio?",
    comparisonBody:
      "Unreal projects benefit from cinematic quality, but game audio still needs loop structure, scene naming, iteration, and asset management.",
    genericLabel: "Generic AI music output",
    beatForgeLabel: "Beat Forge AI for Unreal",
    comparisonRows: [
      { generic: "Prompt-first song creation", beatForge: "Scene-first game audio generation" },
      { generic: "Less focus on loops", beatForge: "Loop and duration controls for gameplay scenes" },
      { generic: "Manual file organization", beatForge: "Library with track names, status, and downloads" },
      { generic: "Entertainment-oriented copy", beatForge: "Developer-oriented workflow and export context" },
    ],
    faqBadge: "Unreal FAQ",
    faqTitle: "Questions Unreal developers ask.",
    faqs: [
      { question: "Can I use the generated music in Unreal Engine?", answer: "Yes. Beat Forge AI targets game workflows including Unreal Engine. Review your current license and plan before commercial use." },
      { question: "Can I generate cinematic boss music?", answer: "Yes. Boss fight, battle, dark fantasy, sci-fi, and cinematic scenes are strong use cases for the generator." },
      { question: "Can the music loop during gameplay?", answer: "Loop controls are part of the workflow, but final files should always be tested inside Unreal or your audio middleware." },
      { question: "Can I create ambience instead of intense music?", answer: "Yes. You can generate exploration, forest, dungeon, sci-fi lab, puzzle, and menu ambience." },
      { question: "Which formats can I download?", answer: "The platform is designed around game-friendly formats such as MP3, WAV, and OGG depending on export availability." },
      { question: "Is this an Unreal plugin?", answer: "The current version is Web-first. Unreal plugin and engine-pack workflows are planned future directions." },
    ],
    finalTitle: "Create a cinematic loop for your Unreal scene.",
    finalBody: "Pick a game moment, generate a track, preview the waveform, and test the exported audio in-engine.",
  },
  {
    slug: "loopable-game-music-generator",
    title: "Loopable Game Music Generator for Seamless BGM | Beat Forge AI",
    description:
      "Create loopable AI game music and seamless BGM for menus, levels, battles, dungeons, and exploration scenes. Generate, preview, and export game audio assets.",
    keywords: ["loopable game music generator", "seamless game music", "loop BGM generator", "AI loop music", "game background music loop"],
    badge: "Loopable Game Music Generator",
    h1: "Create loopable game music for long-running scenes",
    heroBody:
      "Generate AI-assisted BGM that can support menus, exploration, battles, puzzles, and ambient scenes where the music needs to keep playing without stealing attention.",
    previewTitle: "Seamless Forest Loop",
    previewTags: ["Loop BGM", "Ambient", "120s"],
    trust: ["Loop-aware controls", "Scene-based prompts", "Preview before export"],
    proofTitle: "Loopable BGM is a game design problem, not just a music problem.",
    proofBody:
      "A good game loop needs the right intensity, duration, repetition tolerance, and scene context. Beat Forge AI helps you create music around those constraints.",
    proofCards: [
      { title: "Menus and hubs", body: "Create loops that can sit under decisions, inventory screens, lobbies, and world maps." },
      { title: "Exploration scenes", body: "Generate tracks that support movement, discovery, and ambience without exhausting the player." },
      { title: "Combat loops", body: "Add energy and tension to battles while keeping the track usable over repeated encounters." },
      { title: "Iteration controls", body: "Adjust duration, mood, energy, and instrumentation when a loop feels too busy or too thin." },
    ],
    useCasesBadge: "Loop use cases",
    useCasesTitle: "For scenes where music must keep working over time.",
    useCases: [
      { title: "Main menus", body: "Create an identity loop that can repeat while players configure settings or start a run." },
      { title: "Dungeons", body: "Build suspenseful beds for exploration, puzzles, and danger." },
      { title: "Forests and worlds", body: "Generate natural ambience and melodic loops for long traversal." },
      { title: "Battles", body: "Support repeated combat with energy that does not collapse after one playthrough." },
      { title: "Puzzle rooms", body: "Use subtle minimal loops that give focus instead of distraction." },
    ],
    workflowBadge: "Loop workflow",
    workflowTitle: "Shape a loop around the scene, not the other way around.",
    workflow: [
      { title: "Define the gameplay duration", body: "Think about how long players stay in the scene and pick an appropriate length." },
      { title: "Set mood and energy", body: "Keep the loop intense enough to support the moment but stable enough to repeat." },
      { title: "Generate and preview", body: "Listen for repetition fatigue, abrupt endings, and whether the track fits the scene." },
      { title: "Export for engine testing", body: "Download the asset and test the loop in your engine before shipping." },
    ],
    comparisonTitle: "Why use a loopable game music generator?",
    comparisonBody:
      "Songs often have intros, bridges, and endings. Game loops need to support interactive time, repeated playback, and scene continuity.",
    genericLabel: "Song-style generation",
    beatForgeLabel: "Loopable game music workflow",
    comparisonRows: [
      { generic: "Designed for a beginning and ending", beatForge: "Designed around repeating gameplay scenes" },
      { generic: "May change too dramatically", beatForge: "Uses mood and energy controls for stable loops" },
      { generic: "Less context for engine testing", beatForge: "Exports assets for game implementation review" },
      { generic: "Hard to organize variations", beatForge: "Library keeps loop versions and metadata together" },
    ],
    faqBadge: "Loop FAQ",
    faqTitle: "Questions about loopable AI game music.",
    faqs: [
      { question: "Can AI-generated music loop perfectly?", answer: "The generator can create loop-oriented assets, but every final track should be tested in your engine because seamless playback depends on the file, import settings, and implementation." },
      { question: "What scenes need loopable BGM?", answer: "Menus, exploration, battles, dungeons, puzzles, hubs, world maps, and ambience-heavy scenes commonly need loopable music." },
      { question: "Can I make shorter loops?", answer: "Yes. Duration controls help you create shorter or longer assets depending on the scene." },
      { question: "Can I generate multiple variations?", answer: "Yes. You can create and organize multiple generated assets in the library, then choose the best fit." },
      { question: "Can I download OGG for games?", answer: "Beat Forge AI is designed around game-friendly formats such as MP3, WAV, and OGG depending on export availability." },
      { question: "Do I still need to edit the file?", answer: "Sometimes. AI output should be reviewed, and final loop polish may require engine testing or light audio editing before release." },
    ],
    finalTitle: "Generate a loop your scene can live inside.",
    finalBody: "Start with the gameplay context, create a loop, and test it where it matters: inside the game.",
  },
  {
    slug: "ai-bgm-generator",
    title: "AI BGM Generator for Games, Videos & Creative Projects | Beat Forge AI",
    description:
      "Generate AI BGM for games, prototypes, menus, battles, videos, and creative projects. Create loopable background music and export game-ready audio assets.",
    keywords: ["AI BGM generator", "AI background music generator", "game BGM generator", "AI music for games", "loopable BGM"],
    badge: "AI BGM Generator",
    h1: "Generate AI BGM for games and creative projects",
    heroBody:
      "Create background music for game menus, levels, battles, videos, prototypes, and interactive experiences. Beat Forge AI focuses on BGM that can be organized, previewed, and exported for real projects.",
    previewTitle: "Neon Menu BGM",
    previewTags: ["BGM", "Synth", "MP3 + OGG"],
    trust: ["Background music", "Game-ready loops", "Export workflow"],
    proofTitle: "A BGM generator with a game production bias.",
    proofBody:
      "BGM should support the experience instead of overpowering it. Beat Forge AI helps you create background tracks around scene, mood, energy, duration, and export needs.",
    proofCards: [
      { title: "Menu BGM", body: "Create opening themes, lobbies, settings screens, and title loops." },
      { title: "Gameplay BGM", body: "Generate background tracks for exploration, combat, puzzles, and world traversal." },
      { title: "Creative projects", body: "Use structured generation for videos, demos, pitches, and prototype showcases." },
      { title: "Library management", body: "Keep generated BGM named, searchable, playable, and ready to download." },
    ],
    useCasesBadge: "BGM use cases",
    useCasesTitle: "Background music for many kinds of interactive moments.",
    useCases: [
      { title: "Game menus", body: "Set the tone before the player starts." },
      { title: "Exploration", body: "Support movement and discovery without overwhelming gameplay." },
      { title: "Combat", body: "Add energy and pressure to encounters and timers." },
      { title: "Videos and demos", body: "Give product videos, trailers, and prototypes a stronger emotional arc." },
      { title: "Pitch builds", body: "Make early builds feel more complete for user tests, investors, or publishers." },
    ],
    workflowBadge: "BGM workflow",
    workflowTitle: "Create background music with production controls.",
    workflow: [
      { title: "Choose the purpose", body: "Pick menu, battle, exploration, puzzle, reward, or another scene context." },
      { title: "Set the emotional role", body: "Control mood, genre, instruments, energy, vocal style, and duration." },
      { title: "Generate and review", body: "Preview the waveform and judge whether the track supports the project." },
      { title: "Download and reuse", body: "Export the asset and keep it available in your library for future builds." },
    ],
    comparisonTitle: "Why use Beat Forge AI as an AI BGM generator?",
    comparisonBody:
      "Many AI music tools generate impressive tracks, but Beat Forge AI is tuned toward background music that needs context, naming, organization, and export paths.",
    genericLabel: "Generic BGM generation",
    beatForgeLabel: "Beat Forge AI BGM workflow",
    comparisonRows: [
      { generic: "Broad prompts and song-like output", beatForge: "Scene controls for BGM, loops, and SFX" },
      { generic: "Limited project memory", beatForge: "Library keeps generated tracks and metadata organized" },
      { generic: "Unclear game production fit", beatForge: "Designed for Unity, Unreal, Godot, and Game Jam projects" },
      { generic: "Hard to connect to pricing and credits", beatForge: "Credits, plans, and exports are part of one workflow" },
    ],
    faqBadge: "AI BGM FAQ",
    faqTitle: "Questions about AI-generated BGM.",
    faqs: [
      { question: "What is an AI BGM generator?", answer: "It is a tool that uses AI to create background music based on scene, mood, style, duration, and other controls." },
      { question: "Is Beat Forge AI only for games?", answer: "The product is optimized for games, but BGM can also support demos, videos, prototypes, and creative projects." },
      { question: "Can I generate loopable BGM?", answer: "Yes. Loopable BGM is one of the core product directions, especially for menus, levels, battles, and ambience." },
      { question: "Can I use AI BGM commercially?", answer: "Commercial use depends on the plan, terms, and license state when the asset is generated or downloaded. Review the current policy before release." },
      { question: "Can I generate BGM without writing prompts?", answer: "Yes. Scene templates and controls let you start from game context instead of a blank prompt." },
      { question: "Can I download the generated BGM?", answer: "Generated assets can be downloaded according to available export formats and account permissions." },
    ],
    finalTitle: "Create BGM that supports the project, not just the playlist.",
    finalBody: "Choose a scene, generate a background track, and keep the asset ready for your next build.",
  },
];

export const seoKeywordPageBySlug = Object.fromEntries(seoKeywordPages.map((page) => [page.slug, page])) as Record<string, SeoKeywordPage>;
