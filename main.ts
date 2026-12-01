import { mkdirSync, writeFileSync } from "node:fs";

const entry = `One-Pack Tom Yum Fire Noodles - 10 minutes, one pot.
Broth: 500 ml water, sachet, 1 tbsp lime juice, 1 tsp fish sauce, 1 tsp chilli crisp, 1 tsp sugar.
Protein: 80 g rotisserie chicken. Veg: 60 g mushrooms, bean sprouts, 2 spring onions. Egg: 1 egg, 6.5 min, halved. Toppings: chilli crisp, shallots, coriander, lime wedge.
1. Boil water on high; stir in seasoning, lime, fish sauce, chilli crisp, sugar (30 sec).
2. Add noodles; cook 3 min on medium-high, loosening with chopsticks.
3. Add mushrooms (1 min), then chicken (30 sec, just to warm).
4. Kill the heat; rest 1 min so noodles drink the broth, not go soggy.
5. Bowl up; top with egg, sprouts, spring onions, shallots, coriander, lime.
Variations: (a) Creamy - swap 150 ml water for coconut milk. (b) Veggie - swap chicken for 100 g tofu + 1 tsp soy.
Tips: (1) Lime goes in last, off the heat, or it turns bitter. (2) Don't boil noodles the whole time in seasoned water - it over-salts. (3) Eat at once: upgraded noodles wait for no one.`;

if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`entry length ${entry.length} outside 1-1000`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
