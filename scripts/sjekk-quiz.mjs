// Sjekker at riktig svar ikke kan gjettes ut fra lengden, og at hvert kapittel har nok spørsmål.
// Kjør: node scripts/sjekk-quiz.mjs [emnekode]   (standard: exph0600)
const kode = process.argv[2] ?? "exph0600";
const { quiz } = await import(`../content/${kode}/quiz.ts`);

const MIN_PER_KAPITTEL = 5;
// Bare flervalg har alternativer; fasit- og langsvarspørsmål (IDATT2202) hoppes over i lengdesjekken.
const flervalg = quiz.filter((q) => q.alternativer);
const feil = [];
let lengst = 0;
let kortest = 0;

for (const q of flervalg) {
  if (new Set(q.alternativer).size !== q.alternativer.length) feil.push(`${q.id}: to like alternativer`);
  const [r, ...f] = q.alternativer.map((a) => a.length);
  const maks = Math.max(...f);
  const min = Math.min(...f);
  if (r > maks) lengst++;
  if (r < min) kortest++;
  // Litt slakk for korte svar, der noen få tegn ikke røper noe.
  if (r > maks * 1.15 + 4) feil.push(`${q.id}: riktig svar (${r}) er mye lengre enn feilsvarene (maks ${maks})`);
  if (r < min * 0.85 - 4) feil.push(`${q.id}: riktig svar (${r}) er mye kortere enn feilsvarene (min ${min})`);
}

const andel = (n) => n / flervalg.length;
if (andel(lengst) > 0.35) feil.push(`riktig svar er lengst i ${lengst} av ${flervalg.length} spørsmål (maks 35 %)`);
if (andel(kortest) > 0.35) feil.push(`riktig svar er kortest i ${kortest} av ${flervalg.length} spørsmål (maks 35 %)`);

const perKap = Map.groupBy(quiz, (q) => q.kapittel);
for (const [kap, qs] of perKap) if (qs.length < MIN_PER_KAPITTEL) feil.push(`kapittel ${kap}: bare ${qs.length} spørsmål`);

const ider = new Set();
for (const q of quiz) {
  if (ider.has(q.id)) feil.push(`dobbel id: ${q.id}`);
  ider.add(q.id);
}

console.log(`${quiz.length} spørsmål (${flervalg.length} flervalg), ${perKap.size} kapitler. Riktig lengst: ${lengst}, kortest: ${kortest}.`);
if (feil.length) {
  console.error(feil.join("\n"));
  process.exit(1);
}
