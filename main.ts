import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Milo animation formula (max 1000 chars): prompt template, workflow, tool
// chain with settings, scene-by-scene application, locking the cat's design,
// sound (rain, lantern hum) and look across scenes.
const entry =
  "LOCK: Milo=small orange tabby, green eyes, red scarf, round lantern; same seed + character sheet every scene. PROMPT: '[LOCK] + [scene], rain-slick street, warm lantern glow, soft 3D Pixar style, 24fps.' WORKFLOW: storyboard→keyframe stills→image-to-video→upscale→grade. TOOLS: image gen (seed locked), video gen, TTS/foley, editor; rain loop -18dB, lantern hum -24dB under every scene. SCENES: 1 rainy street, Milo finds lantern; 2 lantern lights, rain eases; 3 glow spreads, street wakes; 4 Milo lifts lantern, hum swells, rain hushes. Same palette, same sounds, same cat — every scene.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
