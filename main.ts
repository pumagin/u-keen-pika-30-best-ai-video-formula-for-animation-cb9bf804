import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve, isAbsolute } from "node:path";

const ROOT = import.meta.dirname;
const env = process.env.MAKEFUN_OUTPUT_DIR;
const OUT = env ? (isAbsolute(env) ? env : resolve(ROOT, env)) : join(ROOT, "out");

const ENTRY = `FORMULA: Milo & the Rain Lantern — Pixar 3D, 9:16, 24fps, 720p, warm light.
TEMPLATE: "[STYLE] [CHAR] does [ACTION] in [SETTING], [LIGHT], [CAMERA], seed 4242, ref milo.png" — same first 4 slots always.
CHAR LOCK: sheet: small orange tabby, big green eyes, blue knitted scarf; seed 4242; ref milo.png in every prompt; never redescribe.
SOUND LOCK: one voice/character — Milo: warm soft meow, ElevenLabs "Milo", stability 0.5; rain -18dB, piano 60bpm, same mix; SFX: footsteps, lantern chime.
QUALITY: one style, motion 5, slow push-in.
FLOW: 1 sheet+ref 2 storyboard 3 generate 4 voice+SFX 5 edit (CapCut) 6 QA vs sheet.
TOOLS: Midjourney (stills), Runway Gen-4 (motion, 5s), ElevenLabs, CapCut.
SCENES: 1 Milo walks alone in gentle rain, lantern unlit. 2 Lantern glows warm gold, rain turns to sparkles. 3 Milo shares light with friends under one big umbrella.
CARRY-OVER: end frame of scene N = first frame of N+1; same seed, ref, palette, voice; reject frames where scarf/eyes change.`;

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(OUT, "entry.txt")}`);
