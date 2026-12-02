// The Midnight Toast Recipe Contest — writes the recipe to the output dir
import { mkdirSync, writeFileSync } from "node:fs";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const recipe = "1 sourdough slice + butter, garlic, parmesan, chili honey. Garlic-butter the bread, toast 2 min, shower parmesan, drizzle honey. Crunchy salty-sweet in 4 min.";
writeFileSync(`${outputDir}/entry.txt`, recipe + "\n");
