import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryText = `Lavender Field - Libre-inspired 5 ml perfume oil. Use a 0.01 g scale.
Base carrier: 4.25 g jojoba oil
Base: 0.07 g cedarwood essential oil, 0.04 g vanilla absolute, 0.06 g musk (ambrette seed absolute), 0.03 g ambergris tincture, 10 percent
Heart: 0.28 g lavender essential oil, 0.03 g orange blossom absolute, 0.02 g jasmine absolute
Top: 0.10 g mandarin essential oil, 0.04 g petitgrain essential oil, 0.03 g blackcurrant bud absolute
Weigh the jojoba into a clean glass vial, then add the base, heart and top oils in that order, swirling gently after each. Cap, and rest 3 weeks in a dark cupboard, shaking once daily for week one. Filter through a paper coffee filter into the bottle.
Patch test: one drop on the inner elbow for 24 hours before wearing; stop if skin reddens or itches.`;

if (entryText.trim().length === 0) {
  throw new Error("Entry text must not be empty.");
}

if (entryText.length > 800) {
  throw new Error(`Entry text is too long: ${entryText.length} characters (maximum 800).`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entryText, "utf8");
