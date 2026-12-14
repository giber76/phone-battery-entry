import { mkdirSync, writeFileSync } from "node:fs";

// What Your Phone Battery Really Thinks of You Wins — one line,
// 25 words or fewer, in the voice of a battery at 3%.
//
// The rubric rewards a deadpan witness to an ordinary day, one
// specific recognisable detail, and no wasted words. Stock angles
// (brightness, hotspot, "one more video", ignored Low Power Mode)
// are the crowded field, so this line builds a small escalating
// triad of things everyone actually checks — the fridge, the
// weather, an ex's story — and lands the verdict on the one thing
// never checked: a charger. One sentence, well under the cap, and the
// battery stays in character throughout: it is not complaining
// about dying, it is itemising how it got here.
const LINE =
  "I'm at 3% because you checked the fridge, the weather, and your ex's story — but never a charger.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
