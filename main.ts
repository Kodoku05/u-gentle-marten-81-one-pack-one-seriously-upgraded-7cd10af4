// Smoky tomato-miso noodles from a single instant pack.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const recipe = `SMOKY TOMATO-MISO NOODLES (1 pack, serves 1)
Need: 1x85g instant noodles (keep seasoning + oil sachets); 450ml water; 1 tbsp tomato paste; 2 tsp white miso; 1 tsp fish sauce; 6 frozen prawns (75g), thawed; 1 egg; 40g spinach; 30g sprouts; 2 spring onions, sliced; 1 tsp chilli crisp; 1 tsp sesame seeds; 1 lime wedge.
1. Medium heat: fry tomato paste in the oil sachet 60s till brick-red.
2. Add water; boil. Stir in seasoning, miso, fish sauce.
3. Noodles: 2 min (1 min under packet time), loosen with chopsticks.
4. Prawns + onion whites: 1 min, till prawns curl pink.
5. Low heat: crack egg into broth, lid on, poach 2 min, runny yolk.
6. Sprouts + spinach: 20s. Serve with chilli crisp, sesame, onion greens, lime.
Variations: A) Peanut: miso+fish sauce -> 1 tbsp peanut butter + 1 tsp soy. B) Veggie: 80g tofu + 50g mushrooms for prawns; soy for fish sauce.
Anti-soggy: noodles 1 min shy (they finish in broth); greens last 20s only; eat within 3 min, never lid it - steam softens noodles.`;

if (Array.from(recipe).length > 1000 || recipe.length === 0) {
  throw new Error('Recipe must contain 1–1000 characters.');
}
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), recipe, 'utf8');
