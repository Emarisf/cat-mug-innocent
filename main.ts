import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const bot = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });

// One square picture: calm orange cat, tipped red mug, coffee spill,
// huge innocent eyes straight at the camera. No text, no watermark.
const src = existsSync(join(bot, "entry.png"))
  ? join(bot, "entry.png")
  : join(process.cwd(), "entry.png");
copyFileSync(src, join(out, "entry.png"));
console.log("entry.png written: innocent cat, tipped mug, spill");
