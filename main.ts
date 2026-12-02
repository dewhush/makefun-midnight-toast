// Midnight toast recipe: one slice, four pantry items, fast and mouthwatering.
import { mkdirSync as ensureDir, writeFileSync as putFile } from "node:fs";

const recipe = "1 sourdough slice + butter, garlic, parmesan, chili honey. Garlic-butter the bread, toast 2 min, shower parmesan, drizzle honey. Crunchy salty-sweet in 4 min.";
const targetDir = "/output";

ensureDir(targetDir, { recursive: true });
putFile(targetDir + "/entry.txt", recipe, "utf8");
console.log("recipe written:", recipe);
