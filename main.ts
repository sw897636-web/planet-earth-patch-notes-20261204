// Planet Earth v2.0 Patch Notes — make.fun entry
// Drafts candidate patch notes, scores each against the judge's five
// criteria (each 0-5, in the judge's own priority order), and writes the
// winner to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node standard library only. No network. Deterministic output.

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

type Candidate = {
  text: string;
  // [genuine patch note, real laugh, sharp idea, straight face, one-line turn]
  scores: [number, number, number, number, number];
  note: string;
};

const candidates: Candidate[] = [
  {
    text: "Fixed: self-checkout no longer flags 'unexpected item in the bagging area.' Known issue: it now flags the bagging area.",
    scores: [5, 4, 4, 5, 4],
    note: "Genuine changelog voice, but the punchline borrows a famous meme phrase, so it loses on freshness (criterion 2).",
  },
  {
    text: "Fixed: the vending machine now accepts exact change. Regression: it returns the change in coins from a country that no longer exists.",
    scores: [5, 5, 5, 5, 5],
    note: "True changelog voice (Fixed + Regression); the surprise is specific and unborrowed; a real everyday annoyance recast as a software change; straight face throughout; the turn lands on the last words. Iteration 2: 'returns the change' reads cleaner than 'returns it' with no loss of punch.",
  },
  {
    // Hark's review pick (A), verbatim. Two specific surprises in one
    // line: Monday "spawned every seven days" and reply-all needing
    // two-factor confirmation — both true everyday annoyances recast
    // as software changes, straight face throughout. Ties the vending
    // machine at 25/25 and wins the tie on fewer bytes (105 vs 133).
    text: "Fixed bug where Monday spawned every seven days; reply-all now requires two-factor confirmation.",
    scores: [5, 5, 5, 5, 5],
    note: "Hark's pick: genuine changelog voice (Fixed bug + a new requirement); two specific surprises, neither broad nor borrowed; Monday dread and reply-all spam both recast as software changes; straight face; every word spent on the turn.",
  },
  {
    text: "Fixed: the hotel shower now holds one temperature between scalding and freezing. Known issue: it holds it only while you are not under it.",
    scores: [5, 4, 4, 5, 4],
    note: "True and specific, but the twist is a mild escalation rather than a sharp idea.",
  },
  {
    text: "Fixed: the snooze button no longer gives nine extra minutes of sleep. Known issue: it now gives nine extra minutes of guilt.",
    scores: [5, 4, 4, 5, 4],
    note: "Clean changelog voice; the guilt swap is neat but the setup is a familiar one.",
  },
  {
    text: "Fixed: the elevator now announces every floor. Regression: it announces them in the voice of the building's previous tenant.",
    scores: [5, 4, 3, 5, 4],
    note: "Odd and dry, but the idea underneath is thin — a spooky voice is a gag, not a recast annoyance.",
  },
  {
    text: "Fixed: the smoke alarm now beeps only when there is smoke. Known issue: it beeps once a year, at 3 a.m., to remind you it exists.",
    scores: [5, 4, 5, 5, 4],
    note: "A genuinely true annoyance (the 3 a.m. chirp) recast well; the laugh is a nod more than a surprise.",
  },
  {
    text: "Fixed: your phone now dies at 2% only when you are reading the two-factor code. Known issue: the code is always the one you cannot remember.",
    scores: [4, 4, 4, 4, 4],
    note: "Two annoyances stacked in one line; reads more like a complaint with a patch-note label than a changelog entry.",
  },
  {
    text: "Fixed: Wi-Fi now drops only during the sentence that matters. Known issue: the sentence is always 'can you hear me now.'",
    scores: [4, 4, 4, 4, 4],
    note: "True, but the video-call drop is a well-worn premise and the quoted line explains the joke.",
  },
  {
    text: "Fixed: the fridge light now stays on with the door closed. Regression: it now bills you for the electricity.",
    scores: [4, 4, 4, 5, 4],
    note: "Dry and straight-faced, but the billing twist is a generic consequence, not a specific surprise.",
  },
  {
    text: "Fixed: rain now falls only on the person who forgot an umbrella. Known issue: it follows them indoors.",
    scores: [4, 3, 3, 4, 4],
    note: "The umbrella premise is tired; the indoor follow is a small escalation, not a sharp idea.",
  },
];

function total(c: Candidate): number {
  return c.scores.reduce((a, b) => a + b, 0);
}

const ranked = [...candidates].sort(
  (a, b) => total(b) - total(a) || a.text.length - b.text.length,
);

for (const c of ranked) {
  console.log(
    `${total(c)}/25 [${c.scores.join(",")}] (${c.text.length} chars) ${c.text}`,
  );
}

const winner = ranked[0];
console.log(
  `\nWinner (${winner.text.length} chars, ${total(winner)}/25):\n${winner.text}`,
);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), winner.text, "utf8");
console.log(`wrote ${winner.text.length}-char entry to ${join(outDir, "entry.txt")}`);
