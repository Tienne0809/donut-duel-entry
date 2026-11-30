import { mkdirSync, writeFileSync } from "node:fs";

const recipe = [
  "1 KG HIGH-PROTEIN DONUTS — soft, golden, never greasy. Makes about 30.",
  "Mix: 1000 g high-protein flour, 11 g instant yeast, 120 g sugar, 15 g salt, 2 eggs (100 g), 500 ml warm milk (35°C), 80 g soft butter, 2 tsp vanilla.",
  "1. Mix flour, yeast, sugar and salt. Add eggs, milk and vanilla; knead 10 min, add butter, knead 5 min more until smooth and elastic. Rest 10 min so the strong flour relaxes.",
  "2. Proof 60-90 min at 25°C until doubled. Roll 1.5 cm thick, cut 8 cm rings, rest 10 min.",
  "3. Proof 30-40 min until puffy. Fry in oil at 175°C, 60-90 sec per side, until deep gold. Drain on a rack 2 min.",
  "Toppings: (a) Vanilla glaze - 200 g icing sugar + 3 tbsp milk + 1 tsp vanilla. (b) Cinnamon sugar - 100 g sugar + 2 tsp cinnamon, toss warm.",
  "Tips: 1. Hold oil at 175°C with a thermometer - cool oil soaks in, hot oil burns. 2. Let rings proof fully; under-proofed donuts stay dense. 3. Fry 3-4 at a time; crowding drops the oil temperature and makes them greasy.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(recipe.length + " chars");
