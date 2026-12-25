// fails when a question's answers are ambiguous: a thing listed twice, two answers with the same name, or a name an
// answer lists that the game resolves to an answer of another rarity, unless it is that answer's own name
import { QUESTIONS } from "../web/src/data/questions.js";
import { findAnswer, normalize } from "../web/src/game/match.js";

const problems: string[] = [];
for (const q of QUESTIONS) {
  const seen = new Map<string, string>();
  for (const a of q.answers) {
    const key = normalize(a.name);
    const twin = seen.get(key);
    if (twin) problems.push(`[${q.prompt}] "${a.name}" is listed twice, or shares a name with "${twin}"`);
    seen.set(key, a.name);
    for (const name of a.aliases ?? []) {
      const hit = findAnswer(name, q)?.answer;
      if (hit && hit.rarity !== a.rarity && normalize(hit.name) !== normalize(name)) {
        problems.push(`[${q.prompt}] "${name}", ${a.name}'s (${a.rarity}), gives ${hit.name} (${hit.rarity})`);
      }
    }
  }
}
for (const p of problems) console.error(p);
if (problems.length) process.exit(1);
