// One-Sentence Moon Restaurant Review
// make.fun bounty: u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba
// Writes a single-sentence (<= 240 characters) restaurant review of the Moon
// to /output/entry.txt. Deterministic: no input, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "The crater dining room seats twelve, the bread arrives freeze-dried, the sommelier pairs everything with recycled water, and still the cheese course \u2014 the entire Moon, served at room temperature \u2014 justifies the 384,000-kilometre trip.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
