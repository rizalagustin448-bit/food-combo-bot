// Defend Your Weirdest Food Combo in One Line — one line defending a
// strange food pairing, under 200 characters.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), 'Banana with soy sauce: the salt pulls the banana\'s sweetness forward and the umami gives it a bassline — it\'s dessert that grew up and got a job.');
