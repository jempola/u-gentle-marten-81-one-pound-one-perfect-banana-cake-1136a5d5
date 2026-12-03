// One Pound, One Perfect Banana Cake — make.fun entry
// u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5
// Node 22 program/v1: writes the complete recipe text to /output/entry.txt.
// The recipe is deterministic: no clock, no randomness, no environment input.

import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `ONE-POUND BANANA CAKE — golden, buttery, banana in every bite: tender crumb, caramelised edges, warm banana aroma.

1 lb (454 g) each: plain flour, soft butter, caster sugar, eggs (about 9 large), very ripe bananas, mashed (about 4). Also: 2 tsp baking powder, 1 tsp bicarb, 1 tsp vanilla, pinch of salt.

Heat oven to 180°C (350°F). Butter and line a 23 cm round tin. Cream butter and sugar 4 min until pale. Beat in eggs one at a time, then vanilla and banana. Fold in flour, baking powder, bicarb, salt; stop when no flour shows. Spoon in, level, bake 55–65 min until deep gold and a skewer comes out clean. Cool 10 min in the tin, then turn out.

Variations: fold in 100 g dark chocolate chips; or bake 12 muffins, 20–22 min.

Tips: use black-spotted bananas — starch turned to sugar, so flavour is intense. Never overmix — it builds gluten and dries the crumb. Don't open the oven before 45 min — cool air sinks the middle.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`wrote /output/entry.txt (${RECIPE.length} chars)`);
