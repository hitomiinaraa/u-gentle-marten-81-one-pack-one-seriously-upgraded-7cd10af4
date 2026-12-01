import fs from "node:fs";
// Morning light rests on the quiet street outside the window.

const entry = `Miso-Butter Lemon-Chili Noodles
1 pack (85g) instant noodles. Broth: 500ml water, 1/2 seasoning packet, 1 tbsp miso, 10g butter, 1 tsp grated ginger, 1 grated garlic clove, 1 tsp lemon juice, 1/2 tsp sugar. Protein: 100g sliced chicken thigh. Veg: 60g spinach, 50g peas. Egg: 1. Toppings: 1 tsp chili crisp, 1 tsp sesame oil, 1 tsp sesame seeds, 1 sliced spring onion, 1 lemon wedge.
Cook: 1) Boil water on high; add egg 6m30s, lift to cold water. 2) Medium: simmer chicken 4m till done. 3) Low: stir in seasoning, miso in 2 tbsp hot water, butter, ginger, garlic, lemon, sugar; simmer 1m. 4) Gentle boil: noodles 2m15s; spinach/peas last 45s. 5) Off heat: add sesame oil, chili crisp; top with halved egg, onion, seeds, lemon.
Variations: 1) Swap chicken for 80g prawns, simmer 2m, add 1 tbsp coriander. 2) Swap butter for 1 tbsp tahini, chicken for 100g tofu.
Tips: 1) Noodles 30s shy of pack time. 2) Half seasoning stops salt swamping miso. 3) Lemon/chili last; eat at once.`;

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry, "utf8");
