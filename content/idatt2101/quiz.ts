// Flervalgsspørsmål for IDATT2101. Konvensjon: alternativer[0] er riktig svar; UI-et stokker rekkefølgen.
// `kapittel` er tema-slug (samme felt som EXPH0600, slik at sjekk-quiz.mjs virker uendret).
// Tracing-fasiter beregnes av scripts/verifiser-idatt2101.mjs fra `tabell` og `graf`, så endrer du input,
// må du kjøre skriptet igjen. Sjekk også lengdene med: node scripts/sjekk-quiz.mjs idatt2101

/** pos: nodeposisjoner i en 420×240-boks, brukt til å tegne grafen. */
export type Graf = { rettet: boolean; vekt?: string; pos: Record<string, [number, number]>; kanter: [string, string, number?][] };

export const grafer = {
  dag: {
    pos: { A: [30, 120], B: [130, 50], C: [130, 190], D: [230, 50], E: [230, 190], F: [320, 120], G: [400, 120] },
    rettet: true,
    kanter: [["A", "B"], ["A", "C"], ["B", "D"], ["C", "D"], ["C", "E"], ["D", "F"], ["E", "F"], ["F", "G"]],
  },
  scc: {
    pos: { H: [30, 40], A: [120, 40], B: [220, 40], C: [170, 130], D: [270, 130], E: [370, 130], F: [370, 215], G: [270, 215] },
    rettet: true,
    kanter: [["A", "B"], ["B", "C"], ["C", "A"], ["C", "D"], ["D", "E"], ["E", "D"], ["E", "F"], ["F", "G"], ["G", "F"], ["H", "A"]],
  },
  dij: {
    pos: { a: [30, 120], b: [150, 40], c: [150, 200], d: [270, 40], e: [270, 200], f: [390, 120] },
    rettet: true,
    vekt: "Vekt",
    kanter: [["a", "b", 4], ["a", "c", 1], ["c", "b", 2], ["b", "d", 5], ["c", "d", 8], ["c", "e", 10], ["d", "e", 2], ["d", "f", 6], ["e", "f", 1]],
  },
  neg: {
    pos: { a: [40, 120], b: [170, 40], c: [170, 200], d: [300, 200] },
    rettet: true,
    vekt: "Vekt",
    kanter: [["a", "b", 4], ["a", "c", 2], ["b", "c", -3], ["c", "d", 2]],
  },
  mst: {
    pos: { A: [30, 120], B: [150, 40], C: [150, 200], D: [270, 40], E: [270, 200], F: [390, 120] },
    rettet: false,
    vekt: "Vekt",
    kanter: [["A", "B", 4], ["A", "C", 3], ["B", "C", 6], ["B", "D", 5], ["C", "D", 7], ["C", "E", 8], ["D", "E", 2], ["D", "F", 9], ["E", "F", 1]],
  },
  flyt: {
    pos: { K: [30, 120], a: [150, 40], b: [150, 200], c: [270, 40], d: [270, 200], S: [390, 120] },
    rettet: true,
    vekt: "Kapasitet",
    kanter: [["K", "a", 10], ["K", "b", 10], ["a", "b", 2], ["a", "c", 4], ["a", "d", 8], ["b", "d", 9], ["d", "c", 6], ["c", "S", 10], ["d", "S", 10]],
  },
} satisfies Record<string, Graf>;

export type QuizSporsmal = {
  id: string;
  /** Tema-slug. */
  kapittel: string;
  type: "begrep" | "kjoretid" | "tracing" | "valg";
  sporsmal: string;
  /** Java-kode som vises under spørsmålet. */
  kode?: string;
  /** Tabell (array) som vises med indekser. Brukes også som input av verifiseringsskriptet. */
  tabell?: (number | string)[];
  /** Graf som vises som kantliste. */
  graf?: keyof typeof grafer;
  /** Vis alternativene i fast bredde (tabeller, rekkefølger). */
  mono?: boolean;
  alternativer: [riktig: string, ...feil: string[]];
  forklaring: string;
};

export const quiz: QuizSporsmal[] = [
  // ───────────── Kompleksitet ─────────────
  {
    id: "k-konstant-indre",
    kapittel: "kompleksitet",
    type: "kjoretid",
    sporsmal: "Hva er kjøretiden?",
    kode: `int sum = 0;
for (int i = 0; i < n; i++)
  for (int j = 0; j < n; j++)
    for (int k = 0; k < 20; k++)
      sum += i * j * k;`,
    alternativer: ["Θ(n²)", "Θ(n³)", "Θ(20n)", "Θ(n² log n)"],
    forklaring:
      "Den innerste løkka går alltid 20 ganger, uansett n, og er derfor Θ(1). Da står vi igjen med to løkker over n, altså Θ(n²). Θ(n³) blir feil fordi bare to av løkkene avhenger av n. Samme felle var på eksamen 2025H, oppgave 1a.",
  },
  {
    id: "k-to-param",
    kapittel: "kompleksitet",
    type: "kjoretid",
    sporsmal: "Hva er kjøretiden? Både a og b kan være 0.",
    kode: `int sum = 0;
for (int i = 0; i < a; i++)
  for (int j = 0; j < b; j++)
    sum += i + j;
for (int k = 0; k < a; k++)
  sum += k;`,
    alternativer: ["Θ(ab + a)", "Θ(ab)", "Θ(a² + b)", "Θ(a + b)"],
    forklaring:
      "Den doble løkka koster ab. Den ytre løkka går likevel a ganger, også når b = 0, og den siste løkka koster a. Totalt Θ(ab + a). Θ(ab) er feil fordi uttrykket blir 0 når b = 0, mens programmet fortsatt bruker tid proporsjonal med a (jf. 2024H 1a).",
  },
  {
    id: "k-log",
    kapittel: "kompleksitet",
    type: "kjoretid",
    sporsmal: "Hva er kjøretiden?",
    kode: `int sum = 0;
for (int i = 1; i < n; i *= 3)
  sum += i;`,
    alternativer: ["Θ(log n)", "Θ(n/3)", "Θ(n)", "Θ(√n)"],
    forklaring:
      "i tredobles hver runde: 1, 3, 9, 27, … Løkka stopper når 3ᵏ ≥ n, altså etter log₃ n runder. Konstant grunntall i logaritmen betyr ikke noe asymptotisk, så svaret er Θ(log n). Θ(n/3) ville vært riktig om i økte med 3 (i += 3).",
  },
  {
    id: "k-steg-r",
    kapittel: "kompleksitet",
    type: "kjoretid",
    sporsmal: "Hva er kjøretiden når q ≥ 0 og r > 0?",
    kode: `double sum = 0;
for (int i = 0; i < q; i += r)
  sum += Math.sqrt(i * r);`,
    alternativer: ["Θ(q/r)", "Θ(q)", "Θ(q·r)", "Θ(q log r)"],
    forklaring:
      "i går fra 0 til q i steg på r, altså q/r runder. Math.sqrt er ett kall med konstant tid. Svaret må ha med begge parameterne, slik som i 2024H 1b. Θ(q) blir bare riktig når r er en konstant.",
  },
  {
    id: "k-tidlig-return",
    kapittel: "kompleksitet",
    type: "kjoretid",
    sporsmal: "Hva er riktig beskrivelse av kjøretiden?",
    kode: `int sum = 0;
for (int i = 0; i < n; i++) {
  sum += t[i];
  if (sum > grense) return i;
}
return -1;`,
    alternativer: ["Ω(1) og O(n)", "Θ(n)", "Θ(1)", "Ω(n) og O(n²)"],
    forklaring:
      "Er t[0] allerede over grensen, stopper løkka etter én runde. Det gir Ω(1). I verste fall går den gjennom hele tabellen, som gir O(n). Fordi grensene er ulike, kan vi ikke bruke Θ. Eksamen sier «bruk Θ om mulig, ellers O og Ω» (2024H 1e).",
  },
  {
    id: "k-trekant",
    kapittel: "kompleksitet",
    type: "kjoretid",
    sporsmal: "Hva er kjøretiden?",
    kode: `int teller = 0;
for (int i = 0; i < n; i++)
  for (int j = 0; j < i; j++)
    teller++;`,
    alternativer: ["Θ(n²)", "Θ(n log n)", "Θ(n)", "Θ(n³)"],
    forklaring:
      "Den indre løkka går 0, 1, 2, …, n−1 ganger, til sammen n(n−1)/2. Faktoren 1/2 forsvinner, så det blir Θ(n²). At den indre løkka er kortere enn n, gjør den ikke logaritmisk.",
  },
  {
    id: "k-n-log-n",
    kapittel: "kompleksitet",
    type: "kjoretid",
    sporsmal: "Hva er kjøretiden?",
    kode: `int teller = 0;
for (int i = 0; i < n; i++)
  for (int j = n; j > 1; j /= 2)
    teller++;`,
    alternativer: ["Θ(n log n)", "Θ(n²)", "Θ(log n)", "Θ(n)"],
    forklaring:
      "Den indre løkka halverer j fra n ned til 1. Det tar log₂ n runder, og den kjøres n ganger. n · log n = Θ(n log n). Θ(n²) ville krevd at j minket med 1 om gangen.",
  },
  {
    id: "k-o-ovre",
    kapittel: "kompleksitet",
    type: "begrep",
    sporsmal: "Stemmer det at f(n) = 3n² + 5n ∈ O(n³)?",
    alternativer: [
      "Ja, O er bare en øvre grense",
      "Nei, riktig grense er bare O(n²)",
      "Nei, fordi 3n² ikke er kubisk",
      "Ja, og den er også Θ(n³)",
    ],
    forklaring:
      "O(g) betyr at f vokser høyst som g. n³ er en (unødvendig høy) øvre grense for 3n² + 5n, så utsagnet er sant. Den er derimot ikke Θ(n³), fordi f ikke er Ω(n³). Det presise svaret er Θ(n²), og det er det eksamen vil ha.",
  },
  {
    id: "k-skalering",
    kapittel: "kompleksitet",
    type: "begrep",
    sporsmal: "En Θ(n²)-algoritme bruker 2 sekunder på n = 1000. Omtrent hvor lang tid bruker den på n = 10 000?",
    alternativer: ["200 sekunder", "20 sekunder", "2000 sekunder", "40 sekunder"],
    forklaring:
      "Tidobles n, blir tiden 10² = 100 ganger lengre, altså 200 s. 20 s ville vært lineær vekst, og 2000 s kubisk (10³).",
  },
  {
    id: "k-maling",
    kapittel: "kompleksitet",
    type: "begrep",
    sporsmal: "Du måler n = 10 000, 50 000 og 250 000 og får 0,2 s, 1 s og 5 s. Hva tyder målingene på?",
    alternativer: ["Lineær kjøretid", "Kvadratisk kjøretid", "Logaritmisk kjøretid", "Kubisk kjøretid"],
    forklaring:
      "Hver gang n ganges med 5, ganges tiden med 5. Det er lineær vekst. Kvadratisk ville gitt 25 ganger så lang tid per steg, og logaritmisk nesten ingen økning. Forelesningen anbefaler 3–5 n-verdier som varieres systematisk, slik som her.",
  },

  // ───────────── Rekursjon ─────────────
  {
    id: "master-a",
    kapittel: "rekursjon",
    type: "kjoretid",
    sporsmal: "Bruk mestermetoden: T(n) = 3T(n/2) + cn",
    alternativer: ["Θ(n^(log₂ 3))", "Θ(n log n)", "Θ(n)", "Θ(n³)"],
    forklaring:
      "a = 3, b = 2, k = 1. bᵏ = 2 < a = 3, så rekursjonen dominerer: Θ(n^(log₂ 3)) ≈ Θ(n^1,58). Θ(n log n) krever bᵏ = a, slik som i flettesortering, der a = 2.",
  },
  {
    id: "master-b",
    kapittel: "rekursjon",
    type: "kjoretid",
    sporsmal: "Bruk mestermetoden: T(n) = 4T(n/2) + cn²",
    alternativer: ["Θ(n² log n)", "Θ(n²)", "Θ(n⁴)", "Θ(n log n)"],
    forklaring:
      "a = 4, b = 2, k = 2. bᵏ = 4 = a, så det blir tilfelle 2: Θ(nᵏ log n) = Θ(n² log n). Er bᵏ lik a, legges log n til. Leddet blir ikke stående alene.",
  },
  {
    id: "master-c",
    kapittel: "rekursjon",
    type: "kjoretid",
    sporsmal: "Bruk mestermetoden: T(n) = 2T(n/2) + cn²",
    alternativer: ["Θ(n²)", "Θ(n² log n)", "Θ(n log n)", "Θ(n)"],
    forklaring:
      "a = 2, b = 2, k = 2. bᵏ = 4 > a = 2, så arbeidet i løkkene dominerer: Θ(nᵏ) = Θ(n²). Rekursjonen bidrar mindre og mindre for hvert nivå.",
  },
  {
    id: "master-d",
    kapittel: "rekursjon",
    type: "kjoretid",
    sporsmal: "Bruk mestermetoden: T(n) = 8T(n/2) + cn²",
    alternativer: ["Θ(n³)", "Θ(n²)", "Θ(n² log n)", "Θ(n⁸)"],
    forklaring:
      "a = 8, b = 2, k = 2. bᵏ = 4 < 8, så svaret er Θ(n^(log₂ 8)) = Θ(n³). Θ(n⁸) får du hvis du bruker a som eksponent i stedet for log_b a.",
  },
  {
    id: "rek-g",
    kapittel: "rekursjon",
    type: "kjoretid",
    sporsmal: "Hva er kjøretiden til g(n, t)?",
    kode: `int g(int n, int[] t) {
  if (n <= 0) return 0;
  int s = g(n / 3, t) + g(n / 3, t) + g(n / 3, t);
  for (int i = 0; i < n; i++) s += t[i];
  return s;
}`,
    alternativer: ["Θ(n log n)", "Θ(n)", "Θ(n²)", "Θ(log n)"],
    forklaring:
      "Tre kall på n/3 og en løkke over n: a = 3, b = 3, k = 1. bᵏ = 3 = a gir Θ(n log n). Det er samme struktur som flettesortering, bare med tre deler i stedet for to. Teller du bare løkka, får du Θ(n), og da har du glemt at den kjøres på hvert nivå.",
  },
  {
    id: "rek-p",
    kapittel: "rekursjon",
    type: "kjoretid",
    sporsmal: "Hva er kjøretiden til p(n)?",
    kode: `int p(int n) {
  if (n == 0) return 1;
  return 2 * p(n / 2);
}`,
    alternativer: ["Θ(log n)", "Θ(n)", "Θ(1)", "Θ(n log n)"],
    forklaring:
      "Ett kall på n/2 og konstant arbeid: a = 1, b = 2, k = 0. bᵏ = 1 = a gir Θ(n⁰ log n) = Θ(log n), som i binærsøk. «2 *» er en multiplikasjon av svaret, ikke to kall. Med to kall ville det blitt Θ(n).",
  },
  {
    id: "rek-to-kall",
    kapittel: "rekursjon",
    type: "kjoretid",
    sporsmal: "Hva er kjøretiden til f(n)?",
    kode: `int f(int n) {
  if (n <= 1) return 1;
  return f(n - 1) + f(n - 1);
}`,
    alternativer: ["Θ(2ⁿ)", "Θ(n)", "Θ(n log n)", "Θ(n²)"],
    forklaring:
      "T(n) = 2T(n−1) + 1, som i Tårnet i Hanoi. Antall kall dobles for hvert nivå, og det er n nivåer, så det blir Θ(2ⁿ). Mestermetoden gjelder ikke, for argumentet er n−1 og ikke n/b.",
  },
  {
    id: "rek-basis",
    kapittel: "rekursjon",
    type: "begrep",
    sporsmal: "Hva må en rekursiv metode ha for at den ikke skal gå i uendelig rekursjon?",
    alternativer: [
      "En basis, og et trinn som kommer nærmere basis",
      "En løkke rundt det rekursive kallet",
      "Minst to rekursive kall i hvert trinn",
      "En global teller for antall kall",
    ],
    forklaring:
      "Basisen løses uten rekursjon, for eksempel if (n == 1) return 1. Hvert rekursjonstrinn må gjøre problemet enklere, altså nærmere basis. Mangler en av delene, stopper rekursjonen aldri, eller den sprenger stakken.",
  },
  {
    id: "rek-lokke",
    kapittel: "rekursjon",
    type: "valg",
    sporsmal: "Når bør du heller bruke løkke enn rekursjon?",
    alternativer: [
      "Når løkka er like enkel, for kall har overhead",
      "Når problemet deles i to halve delproblemer",
      "Når et binærtre skal traverseres i inorden",
      "Når kjøretiden skal bli asymptotisk lavere",
    ],
    forklaring:
      "Rekursjon er ikke gratis. Hvert kall koster tid, og stakken er begrenset, verst ved kall på n−1. Er en løkke like enkel, bruker vi den. Rekursjon lønner seg når metoden kaller seg selv flere ganger, som ved oppdeling og trær. Løkke eller rekursjon endrer ikke kompleksiteten i seg selv.",
  },

  // ───────────── Enkle sorteringer ─────────────
  {
    id: "sort-innsetting",
    kapittel: "sortering",
    type: "tracing",
    sporsmal: "Innsettingssortering (forelesningens kode) kjøres på tabellen. Hvordan ser den ut etter tre runder av den ytre løkka (j = 1, 2, 3)?",
    tabell: [5, 2, 4, 6, 1, 3],
    mono: true,
    alternativer: ["[2, 4, 5, 6, 1, 3]", "[1, 2, 4, 5, 6, 3]", "[2, 4, 5, 1, 6, 3]", "[2, 5, 4, 6, 1, 3]"],
    forklaring:
      "j = 1: 2 settes foran 5 → [2, 5, 4, …]. j = 2: 4 settes mellom 2 og 5. j = 3: 6 er større enn 5 og blir stående. De fire første er nå sortert, og resten er urørt. [1, 2, 4, 5, 6, 3] er tilstanden etter fire runder.",
  },
  {
    id: "sort-boble",
    kapittel: "sortering",
    type: "tracing",
    sporsmal: "Boblesortering (forelesningens kode) kjøres på tabellen. Hvordan ser den ut etter første runde av den ytre løkka?",
    tabell: [5, 1, 4, 2, 8, 3],
    mono: true,
    alternativer: ["[1, 4, 2, 5, 3, 8]", "[1, 2, 3, 4, 5, 8]", "[1, 4, 2, 5, 8, 3]", "[1, 5, 4, 2, 8, 3]"],
    forklaring:
      "Én runde bytter naboer som står feil, fra venstre mot høyre: 5↔1, 5↔4, 5↔2, 5 < 8, 8↔3. Det største tallet (8) har «sunket» til siste plass. [1, 4, 2, 5, 8, 3] glemmer det siste byttet.",
  },
  {
    id: "sort-invertering",
    kapittel: "sortering",
    type: "begrep",
    sporsmal: "Hvorfor er sorteringsalgoritmer som bare bytter naboer, Θ(n²) i snitt?",
    alternativer: [
      "Hvert bytte retter én invertering, og snittet er n(n−1)/4",
      "De må sammenligne hvert par av elementer to ganger",
      "De bruker rekursjon som gir n nivåer med n arbeid",
      "De må kopiere hele tabellen én gang per element",
    ],
    forklaring:
      "En invertering er to tall som står feil i forhold til hverandre. En tilfeldig tabell har i snitt n(n−1)/4 av dem, og et nabobytte retter nøyaktig én. Antall bytter blir da kvadratisk. Boble- og innsettingssortering er ikke rekursive.",
  },
  {
    id: "sort-nesten-sortert",
    kapittel: "sortering",
    type: "valg",
    sporsmal: "Tabellen er nesten sortert. Bare noen få elementer står litt feil. Hvilken algoritme er raskest?",
    alternativer: ["Innsettingssortering", "Velgesortering", "Flettesortering", "Heapsort"],
    forklaring:
      "Innsettingssortering flytter hvert element bare så langt det står feil. På nesten sorterte data går den nær Θ(n). Velgesortering er Θ(n²) uansett, og flettesortering og heapsort bruker n log n uansett input.",
  },
  {
    id: "sort-flette-plass",
    kapittel: "sortering",
    type: "begrep",
    sporsmal: "Hva er den største ulempen med flettesortering?",
    alternativer: [
      "Den trenger en ekstra tabell (Θ(n) plass)",
      "Den har O(n²) i verste tilfelle",
      "Den er ikke stabil for like nøkler",
      "Den fungerer bare for heltallsnøkler",
    ],
    forklaring:
      "Flettingen skriver til en hjelpetabell, så flettesortering er ikke in-place. Kjøretiden er alltid Θ(n log n), uten noe n²-tilfelle. Den er stabil (t[j] <= t[k] i flett) og sammenligner nøkler, så den virker på alle typer som kan sammenlignes.",
  },
  {
    id: "sort-baklengs",
    kapittel: "sortering",
    type: "kjoretid",
    sporsmal: "Hva er kjøretiden til innsettingssortering på en tabell som er sortert baklengs?",
    alternativer: ["Θ(n²)", "Θ(n)", "Θ(n log n)", "Θ(n³)"],
    forklaring:
      "Hvert nytt element må flyttes helt til starten. Det gir 1 + 2 + … + (n−1) flytt, altså Θ(n²). Det er verste tilfelle. Θ(n) er beste tilfelle, på tabell som allerede er sortert.",
  },
  {
    id: "sort-shell",
    kapittel: "sortering",
    type: "begrep",
    sporsmal: "Hva er idéen i shellsort (boka og cheatsheetet)?",
    alternativer: [
      "Innsettingssortering med avstand s som krymper",
      "Flettesortering med tre deler i stedet for to",
      "Quicksort med median av fem som delingstall",
      "Tellesortering på ett siffer om gangen",
    ],
    forklaring:
      "Shellsort sammenligner elementer som står s plasser fra hverandre. Store forflytninger skjer derfor tidlig. s starter på n/2 og deles på 2,2 til den blir 1. Siste runde er vanlig innsettingssortering på en nesten sortert tabell. Det siste alternativet beskriver radixsortering.",
  },

  // ───────────── Quicksort ─────────────
  {
    id: "qs-median3",
    kapittel: "quicksort",
    type: "tracing",
    sporsmal: "median3sort(t, 0, 6) kalles på tabellen. Hvordan ser t ut etterpå?",
    tabell: [7, 2, 9, 4, 1, 8, 3],
    mono: true,
    alternativer: ["[3, 2, 9, 4, 1, 8, 7]", "[4, 2, 9, 3, 1, 8, 7]", "[3, 2, 9, 7, 1, 8, 4]", "[1, 2, 3, 4, 7, 8, 9]"],
    forklaring:
      "median3sort sorterer bare t[v], t[m] og t[h], her plass 0, 3 og 6 med verdiene 7, 4 og 3. 7 > 4 gir bytte. 7 > 3 gir bytte av m og h, og så 4 > 3 bytte igjen. Resultatet er 3, 4, 7 på de tre plassene, og resten står urørt. [4, 2, 9, 3, …] mangler det siste byttet.",
  },
  {
    id: "qs-pivot",
    kapittel: "quicksort",
    type: "tracing",
    sporsmal: "splitt(t, 0, 8) kalles på tabellen. Hvilken verdi blir delingstall?",
    tabell: [6, 3, 9, 1, 7, 2, 8, 5, 4],
    alternativer: ["6", "7", "4", "5"],
    forklaring:
      "median3sort ser på t[0] = 6, t[4] = 7 og t[8] = 4. Medianen av dem er 6. 7 er det midterste elementet og 4 det siste, men forelesningens kode bruker median-av-3. 5 er medianen av hele tabellen, men den regnes ikke ut.",
  },
  {
    id: "qs-splitt-tabell",
    kapittel: "quicksort",
    type: "tracing",
    sporsmal: "Hvordan ser tabellen ut etter første kall på splitt(t, 0, 8), med forelesningens kode?",
    tabell: [6, 3, 9, 1, 7, 2, 8, 5, 4],
    mono: true,
    alternativer: [
      "[4, 3, 2, 1, 5, 6, 8, 9, 7]",
      "[4, 3, 2, 1, 5, 9, 8, 6, 7]",
      "[4, 3, 5, 1, 2, 6, 8, 9, 7]",
      "[1, 2, 3, 4, 5, 6, 7, 8, 9]",
    ],
    forklaring:
      "1) median3sort gir [4, 3, 9, 1, 6, 2, 8, 5, 7], og delingstallet er 6. 2) Det byttes til plass h−1 = 7: [4, 3, 9, 1, 5, 2, 8, 6, 7]. 3) iv stopper på 9 (plass 2) og ih på 2 (plass 5), og de byttes. 4) iv stopper på 9 (plass 5), ih på 5 (plass 4). Pekerne har krysset. 5) Til slutt byttes delingstallet inn på plass iv = 5. Det nest siste alternativet mangler dette siste byttet.",
  },
  {
    id: "qs-splitt-pos",
    kapittel: "quicksort",
    type: "tracing",
    sporsmal: "Første kall på splitt(t, 0, 8), med forelesningens kode. Hvilken indeks returnerer splitt?",
    tabell: [6, 3, 9, 1, 7, 2, 8, 5, 4],
    alternativer: ["5", "4", "7", "6"],
    forklaring:
      "Delingstallet 6 havner på plass iv = 5. Fem tall (4, 3, 2, 1, 5) er mindre og står til venstre. Indeks 7 er plassen pivot ble parkert på (h−1) før partisjoneringen. Neste steg er quicksort(t, 0, 4) og quicksort(t, 6, 8).",
  },
  {
    id: "qs-sortert",
    kapittel: "quicksort",
    type: "begrep",
    sporsmal: "En quicksort bruker første element som delingstall. Hva skjer når tabellen allerede er sortert?",
    alternativer: [
      "Skjevdeling hver gang, O(n²) og dyp rekursjon",
      "Ingen bytter trengs, så den går i Θ(n)",
      "Like rask som ellers, Θ(n log n) i snitt",
      "Evig løkke, fordi pivot alltid står først",
    ],
    forklaring:
      "Første element er da det minste, så alle andre havner på samme side. Hver splitt gjør bare problemet ett element mindre: T(n) = n + T(n−1), som er O(n²), og rekursjonsdybden blir n. Løsningen er midterste element eller median-av-3 som delingstall (2025H 5b).",
  },
  {
    id: "qs-duplikater",
    kapittel: "quicksort",
    type: "valg",
    sporsmal: "Tabellen har svært mange like nøkler. Hvordan unngår quicksort skjevdeling?",
    alternativer: [
      "Stopp på like verdier (< og >), så de fordeles",
      "Velg alltid største element som delingstall",
      "Bruk <= og >= i de indre løkkene",
      "Sorter de like med tellesortering først",
    ],
    forklaring:
      "Med < og > i while-løkkene stopper begge pekerne på verdier som er lik delingstallet, og de byttes. Da fordeles de like på begge sider, og intervallene blir like store. Med <= og >= havner alle like på samme side, og det gir n². Dual pivot hjelper også, for er p1 = p2, trenger ikke midten sorteres.",
  },
  {
    id: "qs-dual-like",
    kapittel: "quicksort",
    type: "begrep",
    sporsmal: "Hva skjer i dual pivot quicksort når de to delingstallene er like (p1 = p2)?",
    alternativer: [
      "Midtdelen er bare like verdier og trenger ikke sorteres",
      "Algoritmen faller tilbake til innsettingssortering",
      "Tabellen deles i to i stedet for tre, og det gir n²",
      "Den velger nye delingstall helt til de blir ulike",
    ],
    forklaring:
      "Midten inneholder tallene mellom p1 og p2. Er p1 = p2, er alle der like og står allerede riktig. Derfor takler dual pivot mange duplikater godt (2024H 5a).",
  },
  {
    id: "qs-introsort",
    kapittel: "quicksort",
    type: "begrep",
    sporsmal: "Hva gjør introsort når rekursjonen blir dypere enn ca. 2·log₂ n?",
    alternativer: [
      "Sorterer resten av intervallet med heapsort",
      "Sorterer resten med innsettingssortering",
      "Velger nytt delingstall med median av fem",
      "Bytter til flettesortering for resten",
    ],
    forklaring:
      "Dyp rekursjon betyr mye skjevdeling. Da bytter introsort til heapsort, som er Θ(n log n) for all input. Slik får introsort garantert n log n. Innsettingssortering brukes også, men for små intervaller (16–50), ikke ved dyp rekursjon.",
  },
  {
    id: "qs-innsetting",
    kapittel: "quicksort",
    type: "valg",
    sporsmal: "Hvorfor sorteres små deltabeller (ca. 10–150 elementer) med innsettingssortering i en rask quicksort?",
    alternativer: [
      "Den er raskere på små tabeller: enkel og uten rekursjon",
      "Den har lavere asymptotisk kompleksitet enn quicksort",
      "Quicksort kan ikke sortere færre enn 150 elementer",
      "Den er stabil, og det krever en rask sortering",
    ],
    forklaring:
      "Quicksort vinner på store tabeller fordi den flytter elementer langt. Med små deltabeller forsvinner den fordelen, og kallene og overheaden dominerer. Innsettingssortering er O(n²), altså verre asymptotisk, men raskere for små n. Hvor grensen skal gå, finner man best ved å eksperimentere (2025H 5c).",
  },
  {
    id: "qs-kjoretid",
    kapittel: "quicksort",
    type: "kjoretid",
    sporsmal: "Hva er kjøretiden til quicksort i snitt og i verste tilfelle?",
    alternativer: ["Θ(n log n) og O(n²)", "Θ(n log n) og Θ(n log n)", "Θ(n) og Θ(n log n)", "Θ(n²) og Θ(n²)"],
    forklaring:
      "Snitt: T(n) = n + 2T(n/2), altså n log n. Verste tilfelle er skjevdeling hver gang: T(n) = n + T(n−1), altså n². Det verste tilfellet skjer svært sjelden med median-av-3, men det finnes. Derfor finnes introsort.",
  },
  {
    id: "qs-heap-valg",
    kapittel: "quicksort",
    type: "valg",
    sporsmal: "Et sanntidssystem må garantere svartid og har lite ekstra minne. Hvilken sortering velger du?",
    alternativer: ["Heapsort", "Quicksort", "Flettesortering", "Innsettingssortering"],
    forklaring:
      "Heapsort er O(n log n) uten unntak og in-place. Quicksort er raskere i snitt, men kan få n² i verste tilfelle. Flettesortering har garantien, men trenger en ekstra tabell. Innsettingssortering er n².",
  },

  // ───────────── Tellesortering, radix, nedre grense ─────────────
  {
    id: "telle-tabell",
    kapittel: "tellesortering",
    type: "tracing",
    sporsmal: "Tellesortering av tabellen med k = 5. Hvordan ser hjelpetabellen ut etter at den er regnet om til «antall ≤ i»?",
    tabell: [2, 5, 3, 0, 2, 3, 0, 3],
    mono: true,
    alternativer: ["[2, 2, 4, 7, 7, 8]", "[2, 0, 2, 3, 0, 1]", "[0, 2, 2, 4, 7, 7]", "[2, 2, 4, 7, 8, 8]"],
    forklaring:
      "Telling gir [2, 0, 2, 3, 0, 1]: to 0-ere, ingen 1-ere, to 2-ere og så videre. Dette er det andre alternativet, altså steget før. Summerer du fortløpende (ht[i] += ht[i−1]), får du [2, 2, 4, 7, 7, 8]. Det siste tallet er alltid n = 8.",
  },
  {
    id: "radix-runde1",
    kapittel: "tellesortering",
    type: "tracing",
    sporsmal: "Radixsortering (minst signifikante siffer først, stabil hjelpealgoritme). Hvordan ser tabellen ut etter første runde?",
    tabell: [170, 45, 75, 90, 802, 24, 2, 66],
    mono: true,
    alternativer: [
      "[170, 90, 802, 2, 24, 45, 75, 66]",
      "[170, 90, 2, 802, 24, 45, 75, 66]",
      "[2, 24, 45, 66, 75, 90, 170, 802]",
      "[802, 2, 24, 45, 66, 170, 75, 90]",
    ],
    forklaring:
      "Første runde sorterer på enersifferet: 0 (170, 90), 2 (802, 2), 4 (24), 5 (45, 75), 6 (66). Like sifre beholder rekkefølgen fordi hjelpealgoritmen er stabil, så 802 kommer før 2. Det andre alternativet har byttet dem, og det skjer bare med en ustabil sortering.",
  },
  {
    id: "telle-desimal",
    kapittel: "tellesortering",
    type: "begrep",
    sporsmal: "Hvorfor kan tellesortering ikke sortere desimaltall (float/double)?",
    alternativer: [
      "Nøkkelen brukes som indeks, og må være et heltall",
      "Desimaltall tar for mye plass i hjelpetabellen",
      "Desimaltall kan ikke sammenlignes med < og >",
      "Tellesortering er ikke stabil for desimaltall",
    ],
    forklaring:
      "Tellesortering slår opp ht[nøkkel]. Runder vi av 5,4 og 5,3 til samme indeks, kan de komme ut i feil rekkefølge (eldre eksamen). Algoritmen sammenligner ikke nøklene i det hele tatt, så argumentet om < og > er irrelevant.",
  },
  {
    id: "telle-nedre-grense",
    kapittel: "tellesortering",
    type: "begrep",
    sporsmal: "Hvorfor kan ingen sammenligningsbasert sortering bli bedre enn Ω(n log n)?",
    alternativer: [
      "Beslutningstreet har n! løv, så høyden blir log₂(n!)",
      "Hvert element må sammenlignes med alle de andre",
      "Rekursjonen gir alltid log n nivåer med n arbeid",
      "Tabellen må kopieres log n ganger underveis",
    ],
    forklaring:
      "Hver mulig rekkefølge er et endepunkt i beslutningstreet. Et binærtre med høyde h har høyst 2ʰ endepunkter, så 2ʰ ≥ n! gir h ≥ log₂(n!) ∈ Θ(n log n). Å sammenligne alle med alle gir n², og det er ingen nedre grense.",
  },
  {
    id: "telle-valg",
    kapittel: "tellesortering",
    type: "valg",
    sporsmal: "En million personer skal sorteres etter alder (0–120 år). Hvilken algoritme er raskest?",
    alternativer: ["Tellesortering", "Quicksort", "Heapsort", "Flettesortering"],
    forklaring:
      "Nøklene er heltall i et smalt intervall (k = 120), så tellesortering gir Θ(n + k), altså lineær tid. De andre sammenligner nøkler og er bundet av Ω(n log n).",
  },
  {
    id: "radix-stabil",
    kapittel: "tellesortering",
    type: "begrep",
    sporsmal: "Hvorfor må hjelpealgoritmen i radixsortering være stabil?",
    alternativer: [
      "Ellers ødelegges rekkefølgen fra sifrene før",
      "Ellers blir kjøretiden O(n²) for store sifre",
      "Ellers kan den ikke sortere negative tall",
      "Ellers må hvert siffer sorteres to ganger",
    ],
    forklaring:
      "Etter runden for enersifferet står 802 før 2 (begge har 2 som ener). I neste runde har begge 0 som tiersiffer. Bare en stabil sortering bevarer da rekkefølgen fra forrige runde. Til slutt avgjør det mest signifikante sifferet, og likheter løses av de tidligere rundene.",
  },

  // ───────────── Lister, kø og stakk ─────────────
  {
    id: "liste-ko-tabell",
    kapittel: "lister",
    type: "kjoretid",
    sporsmal: "En kø er implementert i en vanlig (ikke-sirkulær) tabell der første element alltid står på plass 0. Hva koster uttak fremst?",
    alternativer: ["O(n), alle må flyttes ett hakk", "Θ(1), vi leser bare plass 0", "O(log n), som i binærsøk", "O(n²), hvert flytt er O(n)"],
    forklaring:
      "Står køen alltid fra plass 0, må alle de andre flyttes frem når det første tas ut. Det er O(n). En sirkulær tabell løser det: start flyttes med (start + 1) % lengde, så uttaket blir O(1).",
  },
  {
    id: "liste-ko-valg",
    kapittel: "lister",
    type: "valg",
    sporsmal: "Du trenger en kø der både innsetting og uttak er Θ(1), og antallet elementer er ukjent.",
    alternativer: [
      "Enkeltlenket liste med hode og hale",
      "Enkeltlenket liste med bare hode",
      "Sortert tabell med binærsøk",
      "Vanlig tabell der alt står fra 0",
    ],
    forklaring:
      "Med hale settes nye inn bakerst i O(1) (hale.neste = ny; hale = ny), og vi tar ut fremst i O(1) via hodet. Med bare hode må vi gå gjennom hele lista for å finne slutten. En tabell med fast størrelse har ikke plass til et ukjent antall uten utvidelse.",
  },
  {
    id: "liste-fjern",
    kapittel: "lister",
    type: "begrep",
    sporsmal: "Hvordan fjerner du et element fra en usortert tabell i Θ(1) (ledige plasser skal stå bakerst)?",
    alternativer: [
      "Flytt det siste elementet inn i hullet",
      "Flytt alle etterfølgende ett hakk frem",
      "Sett plassen til null og la den stå",
      "Bytt med første element og fjern det",
    ],
    forklaring:
      "Rekkefølgen betyr ikke noe i en usortert tabell, så det siste elementet kan fylle hullet. Å flytte alle etterfølgende er O(n), og det trengs bare i en sortert tabell. Null midt i tabellen bryter kravet om at ledige plasser står bakerst.",
  },
  {
    id: "liste-sirk",
    kapittel: "lister",
    type: "tracing",
    sporsmal: "Sirkulær kø i en tabell med lengde 8. Nå er slutt = 7. Hva blir slutt etter én innsetting (slutt = (slutt + 1) % tab.length)?",
    alternativer: ["0", "8", "7", "1"],
    forklaring:
      "(7 + 1) % 8 = 0. Indeksen går rundt til starten av tabellen. 8 er utenfor tabellen. Derfor brukes modulo, og derfor må vi passe på at køen ikke blir overfylt.",
  },
  {
    id: "liste-stakk",
    kapittel: "lister",
    type: "valg",
    sporsmal: "Hvilken datastruktur holder orden på metodekall, og kan erstatte rekursjonen i DFS?",
    alternativer: ["Stakk", "Kø", "Prioritetskø", "Hashtabell"],
    forklaring:
      "Det siste kallet må avsluttes først (LIFO). Derfor bruker maskinen en stakk for metodekall, og en iterativ DFS bruker en eksplisitt stakk. En kø (FIFO) gir bredde-først i stedet.",
  },
  {
    id: "liste-dobbel",
    kapittel: "lister",
    type: "begrep",
    sporsmal: "Du har en referanse til en node. Hvorfor kan en dobbeltlenket liste fjerne den i Θ(1), mens en enkeltlenket liste trenger O(n)?",
    alternativer: [
      "Den har forrige-lenke, så forgjengeren må ikke letes opp",
      "Den lagrer nodene i en tabell med direkte oppslag",
      "Den holder nodene sortert, så binærsøk kan brukes",
      "Den har en dummy-node først i lista",
    ],
    forklaring:
      "For å fjerne en node må forgjengerens neste-lenke endres. I en enkeltlenket liste må vi lete fra hodet for å finne forgjengeren. En dummy-node fjerner spesialtilfellet «tom liste», men hjelper ikke med dette.",
  },

  // ───────────── Trær ─────────────
  {
    id: "bst-preorden",
    kapittel: "traer",
    type: "tracing",
    sporsmal: "Tallene settes inn i et tomt binært søketre, i rekkefølge fra venstre. Hva gir preorden-traversering?",
    tabell: [8, 3, 10, 1, 6, 14, 4, 7, 13],
    mono: true,
    alternativer: ["8 3 1 6 4 7 10 14 13", "1 4 7 6 3 13 14 10 8", "1 3 4 6 7 8 10 13 14", "8 3 10 1 6 14 4 7 13"],
    forklaring:
      "Preorden er node, venstre, høyre. Vi starter i 8, går ned venstre side (3, 1, så 6 med barna 4 og 7) og deretter høyre (10, 14, 13). De andre alternativene er postorden, inorden (sortert) og nivåorden.",
  },
  {
    id: "bst-postorden",
    kapittel: "traer",
    type: "tracing",
    sporsmal: "Tallene settes inn i et tomt binært søketre, i rekkefølge fra venstre. Hva gir postorden-traversering?",
    tabell: [8, 3, 10, 1, 6, 14, 4, 7, 13],
    mono: true,
    alternativer: ["1 4 7 6 3 13 14 10 8", "8 3 1 6 4 7 10 14 13", "1 3 4 6 7 8 10 13 14", "13 14 10 7 4 6 1 3 8"],
    forklaring:
      "Postorden er venstre, høyre, node, så rota kommer alltid sist. Venstre subtre (1, 4, 7, 6, 3) og høyre (13, 14, 10) kommer før 8. Postorden brukes når svaret avhenger av subtrærne, for eksempel høyde.",
  },
  {
    id: "bst-hoyde",
    kapittel: "traer",
    type: "tracing",
    sporsmal: "Tallene settes inn i et tomt binært søketre, i rekkefølge fra venstre. Hva er treets høyde, målt i lenker?",
    tabell: [8, 3, 10, 1, 6, 14, 4, 7, 13],
    alternativer: ["3", "4", "2", "8"],
    forklaring:
      "Lengste vei fra rota er 8 → 3 → 6 → 4 (eller 7), eller 8 → 10 → 14 → 13. Det er tre lenker. Høyde teller lenker, ikke noder. Teller du noder, får du 4.",
  },
  {
    id: "bst-slett",
    kapittel: "traer",
    type: "tracing",
    sporsmal: "Tallene settes inn i et tomt binært søketre, fra venstre. Slett 3 slik forelesningen gjør det (to barn: erstatt med minste i høyre subtre). Hva gir preorden etterpå?",
    tabell: [8, 3, 10, 1, 6, 14, 4, 7, 13],
    mono: true,
    alternativer: ["8 4 1 6 7 10 14 13", "8 1 6 4 7 10 14 13", "8 6 4 1 7 10 14 13", "8 7 1 6 4 10 14 13"],
    forklaring:
      "3 har to barn. Det minste i høyre subtre (6 → 4) er 4, så 4 erstatter 3, og 4 fjernes fra sin gamle plass. Det andre alternativet bruker største i venstre subtre (1). Det gir også et gyldig søketre, men er ikke metoden fra forelesningen.",
  },
  {
    id: "bst-inorden",
    kapittel: "traer",
    type: "begrep",
    sporsmal: "Hvilken traversering gir nøklene i et binært søketre i sortert rekkefølge?",
    alternativer: ["Inorden", "Preorden", "Postorden", "Nivåorden"],
    forklaring:
      "Inorden er venstre, node, høyre. Alt til venstre er mindre og alt til høyre større, så nøklene kommer ut stigende.",
  },
  {
    id: "bst-sortert-input",
    kapittel: "traer",
    type: "kjoretid",
    sporsmal: "Du setter inn 1, 2, 3, …, n i et vanlig (ubalansert) binært søketre. Hva koster et søk etterpå i verste tilfelle?",
    alternativer: ["Θ(n)", "Θ(log n)", "Θ(1)", "Θ(n log n)"],
    forklaring:
      "Hver ny nøkkel blir høyre barn av den forrige, og treet blir en lenket liste med høyde n−1. Søket er proporsjonalt med høyden. AVL-trær og rødsvarte trær holder treet balansert, og gir garantert O(log n).",
  },
  {
    id: "bst-b-tre",
    kapittel: "traer",
    type: "valg",
    sporsmal: "En databaseindeks ligger på disk og skal støtte søk på «større enn» og «mindre enn». Diskaksess er dyrt.",
    alternativer: ["B-tre", "Binært søketre", "Hashtabell med dobbel hashing", "Heap"],
    forklaring:
      "Et B-tre har mange nøkler per node, og en node fyller en diskblokk. Treet blir derfor svært lavt, ofte bare to eller tre nivåer. Det er et søketre, så det støtter større/mindre-søk. En hashtabell sprer nøklene og kan ikke svare på intervallsøk. Et binært søketre får mange nivåer og dermed mange diskaksesser.",
  },
  {
    id: "bst-postorden-hoyde",
    kapittel: "traer",
    type: "begrep",
    sporsmal: "Hvilken traversering bruker du for å regne ut høyden til hver node?",
    alternativer: ["Postorden", "Preorden", "Inorden", "Nivåorden"],
    forklaring:
      "En nodes høyde er 1 + høyden til det høyeste subtreet. Subtrærne må derfor være ferdig behandlet før noden selv. Det er postorden.",
  },

  // ───────────── Heap ─────────────
  {
    id: "heap-lag",
    kapittel: "heap",
    type: "tracing",
    sporsmal: "lag_heap (maxheap, forelesningens kode) kjøres på tabellen. Hvordan ser den ut etterpå?",
    tabell: [2, 9, 4, 7, 1, 8, 3],
    mono: true,
    alternativer: ["[9, 7, 8, 2, 1, 4, 3]", "[9, 2, 8, 7, 1, 4, 3]", "[9, 8, 7, 4, 3, 2, 1]", "[9, 7, 4, 2, 1, 8, 3]"],
    forklaring:
      "fiks_heap kjøres på indeks 2, 1 og 0. Indeks 2: 4 byttes med 8. Indeks 1: 9 er større enn 7 og 1, så ingen bytte. Indeks 0: 2 byttes med 9 og havner på indeks 1. Rekursivt kall: 2 byttes med 7. Det andre alternativet glemmer det rekursive fiks_heap-kallet. En heap er ikke sortert.",
  },
  {
    id: "heap-min-innsett",
    kapittel: "heap",
    type: "tracing",
    sporsmal: "Tallene settes inn ett og ett i en tom minheap. Hvordan ser tabellen ut til slutt?",
    tabell: [6, 4, 8, 2, 5, 1],
    mono: true,
    alternativer: ["[1, 4, 2, 6, 5, 8]", "[2, 4, 1, 6, 5, 8]", "[1, 2, 4, 5, 6, 8]", "[1, 4, 2, 5, 6, 8]"],
    forklaring:
      "Hver ny verdi legges bakerst og byttes med forelderen så lenge den er mindre. 2 klatrer forbi 6 og 4 til rota. 1 legges på plass 5 og byttes med 8 og så med 2. Det andre alternativet stopper ett bytte for tidlig. Samme oppgavetype som 2025H 2a.",
  },
  {
    id: "heap-max-innsett",
    kapittel: "heap",
    type: "tracing",
    sporsmal: "Tallene settes inn ett og ett i en tom maxheap. Hvordan ser tabellen ut til slutt?",
    tabell: [4, 1, 7, 3, 9, 2],
    mono: true,
    alternativer: ["[9, 7, 4, 1, 3, 2]", "[9, 4, 7, 3, 1, 2]", "[9, 7, 4, 3, 1, 2]", "[9, 4, 7, 1, 3, 2]"],
    forklaring:
      "Innsetting én om gangen: 7 går forbi 4, 3 forbi 1, 9 forbi 3 og 7, og 2 blir stående. Det andre alternativet er resultatet av lag_heap på hele tabellen. Det er også en gyldig heap, men en annen. Gjør det oppgaven ber om: «sett inn ett om gangen».",
  },
  {
    id: "heap-hent",
    kapittel: "heap",
    type: "tracing",
    sporsmal: "hent_maks kjøres én gang på maxheapen. Hvordan ser den ut etterpå?",
    tabell: [9, 7, 8, 3, 5, 6, 4],
    mono: true,
    alternativer: ["[8, 7, 6, 3, 5, 4]", "[8, 7, 4, 3, 5, 6]", "[4, 7, 8, 3, 5, 6]", "[7, 8, 6, 3, 5, 4]"],
    forklaring:
      "9 tas ut, og den siste noden (4) flyttes til rota. fiks_heap bytter 4 med det største barnet (8). På indeks 2 er barnet 6 større enn 4, så de byttes også. Det andre alternativet stopper etter første bytte, og det tredje har ikke kjørt fiks_heap i det hele tatt.",
  },
  {
    id: "heap-sort2",
    kapittel: "heap",
    type: "tracing",
    sporsmal: "Heapsort (lag_heap, deretter hent_maks som legger maks bakerst). Hvordan ser tabellen ut etter to runder hent_maks?",
    tabell: [3, 8, 5, 2, 9, 1],
    mono: true,
    alternativer: ["[5, 3, 1, 2, 8, 9]", "[8, 3, 5, 2, 1, 9]", "[9, 8, 5, 2, 3, 1]", "[1, 2, 3, 5, 8, 9]"],
    forklaring:
      "lag_heap gir [9, 8, 5, 2, 3, 1]. Runde 1: 9 byttes bakerst, og fiks_heap gir [8, 3, 5, 2, 1 | 9]. Runde 2: 8 byttes bakerst, og fiks_heap gir [5, 3, 1, 2 | 8, 9]. Det andre alternativet er etter én runde, det tredje bare etter lag_heap.",
  },
  {
    id: "heap-indeks",
    kapittel: "heap",
    type: "tracing",
    sporsmal: "En heap ligger i en tabell med rota på indeks 0. Hvor står barna og forelderen til noden på indeks 5?",
    alternativer: [
      "Barn 11 og 12, forelder 2",
      "Barn 10 og 11, forelder 2",
      "Barn 11 og 12, forelder 3",
      "Barn 10 og 11, forelder 3",
    ],
    forklaring:
      "Barna står på 2k + 1 og 2k + 2, altså 11 og 12. Forelderen står på (k − 1)/2 med heltallsdivisjon, altså 2. Formlene med 2k og 2k + 1 gjelder når rota står på indeks 1, men i forelesningen står den på 0.",
  },
  {
    id: "heap-lag-tid",
    kapittel: "heap",
    type: "kjoretid",
    sporsmal: "Hva er kjøretiden til lag_heap på n elementer?",
    alternativer: ["Θ(n)", "Θ(n log n)", "Θ(log n)", "Θ(n²)"],
    forklaring:
      "lag_heap kaller fiks_heap n/2 ganger, og hver kan ta O(log n). Det ser ut som n log n, men de fleste nodene ligger nederst og flyttes bare kort. Summen blir Θ(n) (bevis på side 145 i boka). Heapsort er likevel O(n log n), fordi hent_maks gjøres n ganger.",
  },
  {
    id: "heap-pk-usortert",
    kapittel: "heap",
    type: "kjoretid",
    sporsmal: "En prioritetskø er implementert som usortert tabell. Hva koster å hente ut minste element, og å legge til et nytt?",
    alternativer: ["O(n) og Θ(1)", "O(log n) og O(log n)", "Θ(1) og O(n)", "O(n) og O(n)"],
    forklaring:
      "For å finne minste må vi se på alle, O(n). Et nytt element legges bakerst i Θ(1), og prioritetsendring er også Θ(1). Med heap er alt O(log n). Det er det andre alternativet. Det tredje gjelder sortert tabell (2025H 2c).",
  },
  {
    id: "heap-vs-quick",
    kapittel: "heap",
    type: "begrep",
    sporsmal: "Hva er den viktigste fordelen med heapsort fremfor quicksort?",
    alternativer: [
      "Garantert O(n log n), uten n²-tilfelle",
      "Den er raskere i praksis på store tabeller",
      "Den er stabil, like nøkler holder rekkefølgen",
      "Den er mer cachevennlig enn quicksort",
    ],
    forklaring:
      "Heapsort har ingen verste tilfeller på n², og den er in-place. Men den er lite cachevennlig og har høyere konstant faktor, så quicksort er vanligvis raskere. Ingen av dem er stabile (2024H 5c og 2025H 2b).",
  },
  {
    id: "heap-def",
    kapittel: "heap",
    type: "begrep",
    sporsmal: "Hva er garantert i en maxheap?",
    alternativer: [
      "Hver node er ≥ barna, så rota er størst",
      "Tabellen er sortert synkende fra rota",
      "Venstre barn er alltid større enn høyre",
      "Hele venstre subtre er mindre enn rota",
    ],
    forklaring:
      "Heapen er delvis ordnet. Hver node er større enn eller lik barna sine, og mer er ikke garantert. Søsken har ingen innbyrdes ordning, og tabellen er ikke sortert. «Venstre subtre er mindre» hører til binære søketrær.",
  },
  {
    id: "heap-settinn",
    kapittel: "heap",
    type: "begrep",
    sporsmal: "Hvordan settes et nytt element inn i en maxheap?",
    alternativer: [
      "Bakerst, og bytt opp mens det er større",
      "Legg det som ny rot, og kjør så fiks_heap",
      "Legg det bakerst, og kjør lag_heap på alt",
      "Finn plassen med binærsøk, og flytt resten",
    ],
    forklaring:
      "Bakerst beholder treet komplett. Deretter flyttes elementet opp som ved prioritetsøkning, i O(log n). lag_heap ville også gitt en heap, men koster Θ(n). Binærsøk virker ikke, fordi en heap ikke er sortert.",
  },

  // ───────────── Hash ─────────────
  {
    id: "hash-lineær",
    kapittel: "hash",
    type: "tracing",
    sporsmal: "Hashtabell med m = 7, h(k) = k mod 7 og lineær probing. Nøklene settes inn i rekkefølge fra venstre. Hvordan ser tabellen ut (indeks 0–6)?",
    tabell: [12, 19, 5, 26, 7],
    mono: true,
    alternativer: [
      "[5, 26, 7, –, –, 12, 19]",
      "[26, 7, 5, –, –, 12, 19]",
      "[5, 7, 26, –, –, 12, 19]",
      "[7, 5, 26, –, –, 12, 19]",
    ],
    forklaring:
      "12, 19, 5 og 26 hasher alle til 5. 12 får plass 5, og 19 går videre til 6. 5 går rundt til 0, og 26 til 1. 7 hasher til 0, som er opptatt, og prøver 1 og så 2. Alle havner i samme lange kjede (primærklynging). Det andre alternativet er resultatet med kvadratisk probing (h + i²).",
  },
  {
    id: "hash-dobbel",
    kapittel: "hash",
    type: "tracing",
    sporsmal: "Dobbel hashing med m = 11, h₁(k) = k mod 11 og h₂(k) = k mod 10 + 1. Nøklene settes inn fra venstre. På hvilken indeks havner 26?",
    tabell: [22, 33, 15, 44, 26],
    alternativer: ["7", "0", "6", "4"],
    forklaring:
      "22 får plass 0. 33 hasher til 0 og hopper h₂ = 4 til plass 4. 15 hasher til 4 og hopper 6 til 10. 44 hasher til 0 og hopper 5 til 5. 26 hasher til 4 (opptatt) og har hopp h₂ = 7. Først prøver den 0 (opptatt), så 7. Lineær probing ville gitt 6.",
  },
  {
    id: "hash-h2-krav",
    kapittel: "hash",
    type: "begrep",
    sporsmal: "Hvilke krav må h₂ oppfylle ved dobbel hashing?",
    alternativer: [
      "Aldri 0, og ingen felles faktor med m",
      "Alltid et primtall mindre enn m",
      "Gi samme verdi som h₁ ved kollisjon",
      "Være en toerpotens, så skift kan brukes",
    ],
    forklaring:
      "Med h₂ = 0 står vi stille. Har h₂ og m en felles faktor, kan probesekvensen bare nå en del av tabellen. Derfor gir m primtall med h₂ = k mod (m−1) + 1, eller m = 2ˣ med h₂ = (2k + 1) mod m (alltid oddetall).",
  },
  {
    id: "hash-h2-feil",
    kapittel: "hash",
    type: "begrep",
    sporsmal: "En student foreslår hopp = h₂(h₁(k)) ved dobbel hashing. Hva er problemet?",
    alternativer: [
      "Nøkler som kolliderer i h₁, får samme hopp",
      "Hoppet kan da bli større enn tabellen m",
      "Det gir negative indekser ved overflow",
      "h₁ må da beregnes på nytt for hvert forsøk",
    ],
    forklaring:
      "Hele poenget er at h₁(k₁) = h₁(k₂) ikke skal gi samme hopp. Beregnes hoppet fra h₁(k), får alle som kolliderer samme probesekvens, og det blir like ille som lineær probing. Forelesningen nevner at mange gjorde denne feilen på eksamen 2019.",
  },
  {
    id: "hash-m-primtall",
    kapittel: "hash",
    type: "valg",
    sporsmal: "Du bruker restdivisjon, h(k) = k mod m, på heltallsnøkler. Hvilken tabellstørrelse er best?",
    alternativer: [
      "Et primtall, for eksempel 1009",
      "En toerpotens, for eksempel 1024",
      "En tierpotens, for eksempel 1000",
      "Et partall like over antall nøkler",
    ],
    forklaring:
      "Med m = 1024 avhenger h bare av de siste 10 bitene, og med m = 1000 bare av de siste tre sifrene. Mønstre i nøklene gir da kollisjoner. Et primtall gjør at hele nøkkelen påvirker resultatet. Multiplikativ hash virker derimot godt med toerpotenser.",
  },
  {
    id: "hash-postnummer",
    kapittel: "hash",
    type: "begrep",
    sporsmal: "Postnumre lagres i en hashtabell med m = 100 og h(k) = k mod 100. Mange postnumre slutter på 0. Hva er problemet?",
    alternativer: [
      "Bare de to siste sifrene teller, så de klumper seg",
      "Firesifrede tall gir indekser over 100",
      "Restdivisjon er for treg til så mange nøkler",
      "Restdivisjon kan ikke brukes på firesifrede tall",
    ],
    forklaring:
      "k mod 100 er de to siste sifrene. Alle som slutter på 00 havner på 0, alle på 20 på 20, og så videre. Nøkler som slutter på 0, kan bare treffe 10 av 100 plasser. Et primtall som m, eller en multiplikativ hash, ville spredd bedre (eldre eksamen).",
  },
  {
    id: "hash-alfa",
    kapittel: "hash",
    type: "tracing",
    sporsmal: "Åpen adressering: lastfaktoren øker fra 0,5 til 0,9. Hva skjer med forventet antall forsøk ved mislykket søk, 1/(1−α)?",
    alternativer: ["Øker fra 2 til 10", "Øker fra 2 til 4", "Øker fra 1,39 til 2,56", "Holder seg på Θ(1)"],
    forklaring:
      "1/(1 − 0,5) = 2 og 1/(1 − 0,9) = 10. Kostnaden stiger bratt når tabellen fylles. Derfor anbefales 20–25 % ledig plass. 1,39 og 2,56 er tallene for innsetting, (1/α)·ln(1/(1−α)).",
  },
  {
    id: "hash-streng",
    kapittel: "hash",
    type: "begrep",
    sporsmal: "Hvorfor er summen av tegnverdiene en dårlig hashfunksjon for strenger?",
    alternativer: [
      "Anagrammer kolliderer, og summene sprer dårlig",
      "Unicodeverdier kan være negative i Java",
      "Summen tar O(n²) tid å beregne",
      "Summen kan ikke brukes med restdivisjon",
    ],
    forklaring:
      "«udugelig» og «ugudelig» får samme sum. Summen blir også liten (noen tusen), så store tabeller blir dårlig utnyttet. Løsningen er å vekte tegnene ulikt, for eksempel hash = 7·hash + tegn, som i 2024H 2a.",
  },
  {
    id: "hash-multiplikativ",
    kapittel: "hash",
    type: "begrep",
    sporsmal: "Hva er fordelen med multiplikativ hash, h(k) = ⌊m(kA − ⌊kA⌋)⌋?",
    alternativer: [
      "Den virker godt for alle tabellstørrelser",
      "Den gir aldri kollisjoner for heltall",
      "Den gjør h₂ unødvendig ved dobbel hashing",
      "Den krever at m er et primtall",
    ],
    forklaring:
      "Alle bitene i k påvirker desimaldelen av kA, så m kan være hva som helst, også en toerpotens. Da kan beregningen gjøres med heltall og skift. Ulempen er at desimaltall er tregere. Kollisjoner kan aldri unngås helt.",
  },

  // ───────────── Grafer: BFS, DFS, topologisk, SCC ─────────────
  {
    id: "graf-bfs",
    kapittel: "grafer",
    type: "tracing",
    sporsmal: "BFS fra A i den rettede grafen. Naboer behandles i alfabetisk rekkefølge. I hvilken rekkefølge tas nodene ut av køen?",
    graf: "dag",
    mono: true,
    alternativer: ["A, B, C, D, E, F, G", "A, B, D, F, G, C, E", "A, C, E, B, D, F, G", "A, B, C, D, F, E, G"],
    forklaring:
      "BFS tar ut nivå for nivå. Først A, så naboene B og C, så D (via B) og E (via C), og så F og G. Det andre alternativet er DFS-rekkefølge, som går dypt før den går bredt.",
  },
  {
    id: "graf-topo",
    kapittel: "grafer",
    type: "tracing",
    sporsmal: "Topologisk sortering med forelesningens metode: DFS fra nodene i alfabetisk rekkefølge, naboer alfabetisk, og hver node lenkes inn først i lista når den er ferdig. Hva blir lista?",
    graf: "dag",
    mono: true,
    alternativer: ["A, C, E, B, D, F, G", "G, F, D, B, E, C, A", "A, B, D, F, G, C, E", "A, B, D, C, E, F, G"],
    forklaring:
      "DFS fra A går A → B → D → F → G. Nodene blir ferdige i rekkefølgen G, F, D, B. Så går søket A → C → E, og E, C og A blir ferdige. Siden hver ferdig node lenkes inn først, blir lista den omvendte ferdigrekkefølgen. Det andre alternativet glemmer å snu. Det siste setter D før C, men C → D er en kant.",
  },
  {
    id: "graf-scc-antall",
    kapittel: "grafer",
    type: "tracing",
    sporsmal: "Hvor mange sterkt sammenhengende komponenter har den rettede grafen?",
    graf: "scc",
    alternativer: ["4", "3", "5", "8"],
    forklaring:
      "A → B → C → A er en løkke, og D ↔ E og F ↔ G er par som når hverandre. H har bare en kant ut, så H er en egen komponent. Det gir {A, B, C}, {D, E}, {F, G} og {H}, altså 4. Glemmer du H, får du 3.",
  },
  {
    id: "graf-scc",
    kapittel: "grafer",
    type: "tracing",
    sporsmal: "Hvilke er de sterkt sammenhengende komponentene i grafen?",
    graf: "scc",
    mono: true,
    alternativer: ["ABC, DE, FG, H", "ABCH, DE, FG", "ABC, DEFG, H", "ABCDEFG, H"],
    forklaring:
      "Alle i en komponent må ha vei til alle de andre, begge veier. H når A, men ingen når H. Fra E kommer vi til F, men ikke tilbake fra F/G til E. Derfor er DE og FG egne komponenter, og ABC når D uten at D når tilbake.",
  },
  {
    id: "graf-scc-dag",
    kapittel: "grafer",
    type: "tracing",
    sporsmal: "En rettet graf med 7 noder kan sorteres topologisk (grafen vises under). Hvor mange sterkt sammenhengende komponenter har den?",
    graf: "dag",
    alternativer: ["7", "1", "0", "3"],
    forklaring:
      "Topologisk sortering forutsetter at grafen er uten løkker. Uten løkker kan ingen node nå en annen og komme tilbake, så hver node er sin egen komponent. Samme resonnement var fasit på en eldre eksamen (8 noder gir 8 SCC-er).",
  },
  {
    id: "graf-syklus",
    kapittel: "grafer",
    type: "tracing",
    sporsmal: "Kan grafen sorteres topologisk?",
    graf: "scc",
    alternativer: [
      "Nei, A → B → C → A er en løkke",
      "Ja, start med H, som ikke har kanter inn",
      "Ja, men bare med BFS, ikke med DFS",
      "Nei, fordi H ikke har noen kanter inn",
    ],
    forklaring:
      "I en løkke må hver node komme før den neste, og det går ikke. Pek på en konkret løkke, slik løsningsforslaget gjør (2024H 4d: a-c-e-a). At H ikke har kanter inn, er ingen hindring. H er bare en grei startnode.",
  },
  {
    id: "graf-nabotabell",
    kapittel: "grafer",
    type: "kjoretid",
    sporsmal: "Hva er kjøretiden til BFS når grafen er lagret som nabotabell (N×N)?",
    alternativer: ["Θ(N²)", "Θ(N + K)", "Θ(K log N)", "Θ(N)"],
    forklaring:
      "For hver node må vi sjekke en hel rad med N mulige kanter, for å finne naboene. N noder ganger N gir N². Med naboliste finner vi kantene direkte, og da blir det Θ(N + K).",
  },
  {
    id: "graf-bfs-valg",
    kapittel: "grafer",
    type: "valg",
    sporsmal: "Du vil finne reiseruten med færrest togbytter. Alle forbindelser teller likt.",
    alternativer: ["Bredde-først-søk (BFS)", "Dybde-først-søk (DFS)", "Topologisk sortering", "Prims algoritme"],
    forklaring:
      "I en uvektet graf finner BFS korteste vei målt i antall kanter, fordi den behandler noder nivå for nivå. DFS finner en vei, men ikke nødvendigvis den korteste. Prim lager et spenntre, ikke en vei.",
  },
  {
    id: "graf-scc-algoritme",
    kapittel: "grafer",
    type: "begrep",
    sporsmal: "Hva gjøres i andre runde av algoritmen for sterkt sammenhengende komponenter?",
    alternativer: [
      "DFS på omvendt graf, sist ferdige node først",
      "BFS på den opprinnelige grafen fra hver node",
      "DFS på omvendt graf i alfabetisk rekkefølge",
      "Topologisk sortering av den omvendte grafen",
    ],
    forklaring:
      "Første runde gir en liste der de sist ferdige nodene står først. Andre runde kjører DFS på den omvendte grafen, i den rekkefølgen. Hvert DFS-tre blir én komponent. Rekkefølgen er avgjørende. Med en vilkårlig rekkefølge kan et DFS-tre gå over flere komponenter.",
  },
  {
    id: "graf-representasjon",
    kapittel: "grafer",
    type: "valg",
    sporsmal: "Veinettet i Norge har ca. 630 000 noder og 1,4 millioner kanter. Hvordan bør grafen lagres?",
    alternativer: [
      "Naboliste, fordi K er mye mindre enn N²",
      "Nabotabell, fordi oppslag der er Θ(1)",
      "Nabotabell med én bit per kant",
      "Kantliste sortert etter vekt",
    ],
    forklaring:
      "En nabotabell bruker N² plass: ca. 1473 GB med 4 byte per kant, og fortsatt 184 GB med én bit per kant. En naboliste lagrer bare kantene som finnes, og tar noen MB. Forelesningen bruker akkurat dette eksempelet fra OpenStreetMap.",
  },

  // ───────────── Korteste vei ─────────────
  {
    id: "dij-rekkefolge",
    kapittel: "korteste-vei",
    type: "tracing",
    sporsmal: "Dijkstra fra a i den rettede grafen. I hvilken rekkefølge tas nodene ut av prioritetskøen?",
    graf: "dij",
    mono: true,
    alternativer: ["a, c, b, d, e, f", "a, b, c, d, e, f", "a, c, b, e, d, f", "a, c, d, b, e, f"],
    forklaring:
      "a (0) tas ut, og c får 1, b 4. c (1) tas ut: b blir 3 via c, d 9 og e 11. b (3) tas ut: d blir 8. d (8) tas ut: e blir 10 og f 14. e (10) tas ut: f blir 11. Til slutt f (11). Rekkefølgen følger avstanden, ikke alfabetet eller antall kanter.",
  },
  {
    id: "dij-fjerde",
    kapittel: "korteste-vei",
    type: "tracing",
    sporsmal: "Dijkstra fra a i den rettede grafen. Hvilken node tas ut av køen som nummer 4?",
    graf: "dij",
    alternativer: ["d", "e", "b", "f"],
    forklaring:
      "Rekkefølgen er a (0), c (1), b (3), d (8), e (10), f (11). Nummer 4 er d. Legg merke til at e har avstand 11 via c før d tas ut, og deretter får 10 via d.",
  },
  {
    id: "dij-f",
    kapittel: "korteste-vei",
    type: "tracing",
    sporsmal: "Hva er korteste avstand fra a til f, og hvordan går veien?",
    graf: "dij",
    mono: true,
    alternativer: ["11 via a–c–b–d–e–f", "12 via a–b–d–e–f", "14 via a–c–b–d–f", "12 via a–c–e–f"],
    forklaring:
      "Følg forgjengerne baklengs: f ← e ← d ← b ← c ← a. Summen er 1 + 2 + 5 + 2 + 1 = 11. Veien med flest kanter er den korteste her, og derfor kan ikke BFS brukes på vektede grafer.",
  },
  {
    id: "bf-vs-dij",
    kapittel: "korteste-vei",
    type: "tracing",
    sporsmal: "Grafen har en negativ kant (b → c = −3). Hvilken avstand fra a til d gir Bellman-Ford, og hvilken gir Dijkstra?",
    graf: "neg",
    mono: true,
    alternativer: [
      "Bellman-Ford 3, Dijkstra 4",
      "Bellman-Ford 3, Dijkstra 3",
      "Bellman-Ford 4, Dijkstra 4",
      "Bellman-Ford 1, Dijkstra 4",
    ],
    forklaring:
      "Riktig avstand er a → b → c → d = 4 − 3 + 2 = 3. Dijkstra tar ut c med avstand 2 før b (4), og regner c som ferdig. Da gir d = 2 + 2 = 4, og den kortere veien via b oppdages aldri. Dette er grunnen til at Dijkstra krever positive kanter.",
  },
  {
    id: "dij-negativ",
    kapittel: "korteste-vei",
    type: "begrep",
    sporsmal: "Hvorfor kan Dijkstra gi feil svar når grafen har negative kanter?",
    alternativer: [
      "En node regnes som ferdig når den tas ut, men kan få kortere vei senere",
      "Prioritetskøen kan ikke inneholde noder med negativ avstand",
      "Negative kanter gir alltid en negativ rundtur i grafen",
      "Algoritmen går i evig løkke på den første negative kanten",
    ],
    forklaring:
      "Dijkstra antar at en lengre vei aldri kan bli kortere ved å gå videre. Det stemmer bare med positive kanter. En negativ kant kan ikke ses på før noden den går fra er tatt ut, og da kan målnoden allerede være ferdig. Negative kanter gir ikke nødvendigvis negative rundturer.",
  },
  {
    id: "dij-heap",
    kapittel: "korteste-vei",
    type: "kjoretid",
    sporsmal: "Hva er kjøretiden til Dijkstra med binær heap som prioritetskø?",
    alternativer: ["O((N + K) log N)", "O(N²)", "O(N·K)", "O(N log N + K)"],
    forklaring:
      "N uthentinger og opptil K prioritetsendringer, hver O(log N) i en heap. Usortert tabell gir O(N²), sortert tabell O(NK) (som Bellman-Ford), og Fibonacci-heap O(N log N + K).",
  },
  {
    id: "dij-tett",
    kapittel: "korteste-vei",
    type: "valg",
    sporsmal: "Grafen er svært tett, K ≈ N². Hvilken prioritetskø gir raskest Dijkstra?",
    alternativer: [
      "Usortert tabell, O(N²)",
      "Binær heap, O((N + K) log N)",
      "Sortert tabell, O(N·K)",
      "Stakk, O(N + K)",
    ],
    forklaring:
      "Med K ≈ N² gir heap O(N² log N), mens usortert tabell gir O(N²). Endring av prioritet er Θ(1) i tabellen, og det gjøres opptil K ganger. På glisne grafer som veinett (K ∝ N) vinner heap med O(N log N). En stakk er ingen prioritetskø.",
  },
  {
    id: "dij-valuta",
    kapittel: "korteste-vei",
    type: "valg",
    sporsmal: "Valutakurser modelleres som en graf med negative vekter, og du vil oppdage om det finnes en negativ rundtur.",
    alternativer: ["Bellman-Ford", "Dijkstra", "Prims algoritme", "A*"],
    forklaring:
      "Bellman-Ford går gjennom alle kantene N−1 ganger. Gir en ekstra runde fortsatt forbedring, finnes det en negativ rundtur. Dijkstra og A* tåler ikke negative kanter, og Prim finner spenntrær.",
  },
  {
    id: "dij-stopp",
    kapittel: "korteste-vei",
    type: "begrep",
    sporsmal: "Du trenger bare korteste vei til én målnode. Når kan Dijkstra stoppe?",
    alternativer: [
      "Når målnoden tas ut av prioritetskøen",
      "Første gang målnoden får en avstand",
      "Når alle naboene til start er behandlet",
      "Når køen er like lang som den beste veien",
    ],
    forklaring:
      "Den første veien som finnes til målet, trenger ikke være den beste. En bedre vei kan gå gjennom flere noder med lavere vekter. Når målet tas ut av køen, finnes det ingen kortere vei. Kompleksiteten blir den samme, men vi sparer mye tid på store kart.",
  },
  {
    id: "bf-runder",
    kapittel: "korteste-vei",
    type: "begrep",
    sporsmal: "Hvor mange ganger går Bellman-Ford gjennom alle kantene, og hva betyr det om en runde til gir forbedring?",
    alternativer: [
      "N − 1 ganger, og forbedring betyr negativ rundtur",
      "N ganger, og forbedring betyr at en node mangler",
      "K − 1 ganger, og forbedring betyr negativ kant",
      "log N ganger, og forbedring betyr flere veier",
    ],
    forklaring:
      "En korteste vei uten rundtur har høyst N − 1 kanter, så etter N − 1 runder er alle funnet. Blir noe likevel kortere i runde N, må det finnes en negativ rundtur. Kjøretiden er Θ(NK).",
  },
  {
    id: "floyd",
    kapittel: "korteste-vei",
    type: "kjoretid",
    sporsmal: "Floyd-Warshall: hva er kjøretiden, og hva finner den?",
    alternativer: [
      "Θ(N³), korteste vei mellom alle par",
      "Θ(N²), korteste vei fra én startnode",
      "Θ(N·K), korteste vei fra én startnode",
      "Θ(N³), et minimalt spenntre",
    ],
    forklaring:
      "Tre nøstede løkker over N, der k er mellomnoden som prøves: dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]). Den finner avstanden mellom alle par og trenger Θ(N²) plass til resultatet. Θ(N·K) er Bellman-Ford.",
  },

  // ───────────── Spenntre ─────────────
  {
    id: "mst-kruskal",
    kapittel: "spenntre",
    type: "tracing",
    sporsmal: "Kruskals algoritme på den urettede grafen. Hvilke kanter velges, i rekkefølge?",
    graf: "mst",
    mono: true,
    alternativer: [
      "EF 1, DE 2, AC 3, AB 4, BD 5",
      "EF 1, DE 2, AC 3, AB 4, BC 6",
      "AC 3, AB 4, BD 5, DE 2, EF 1",
      "EF 1, DE 2, AC 3, AB 4, CD 7",
    ],
    forklaring:
      "Kantene tas i stigende vekt: EF 1, DE 2, AC 3 og AB 4 er alle brukbare. BD 5 kobler treet {A, B, C} med {D, E, F}. Nå har vi 5 kanter for 6 noder, og vi er ferdige. BC 6 ville gitt rundtur. Det tredje alternativet har riktige kanter, men i Prims rekkefølge.",
  },
  {
    id: "mst-sum",
    kapittel: "spenntre",
    type: "tracing",
    sporsmal: "Hva er totalvekten til det minimale spenntreet i grafen?",
    graf: "mst",
    alternativer: ["15", "21", "17", "18"],
    forklaring:
      "1 + 2 + 3 + 4 + 5 = 15. 21 er summen av de seks billigste kantene, men BC 6 lager en rundtur. 17 får du ved å bruke CD 7 i stedet for BD 5.",
  },
  {
    id: "mst-prim",
    kapittel: "spenntre",
    type: "tracing",
    sporsmal: "Prims algoritme fra A på samme graf. I hvilken rekkefølge kobles nodene på treet?",
    graf: "mst",
    mono: true,
    alternativer: ["A, C, B, D, E, F", "A, B, C, D, E, F", "A, C, E, F, D, B", "A, C, D, E, F, B"],
    forklaring:
      "Fra {A} er AC 3 billigst. Fra {A, C} er AB 4 billigst (BC 6, CD 7, CE 8). Fra {A, B, C} er BD 5 billigst. Deretter DE 2 og EF 1. Prim ser på alle kanter ut fra hele treet, ikke bare fra noden som sist ble lagt til.",
  },
  {
    id: "mst-ikke-sammenhengende",
    kapittel: "spenntre",
    type: "begrep",
    sporsmal: "Grafen henger ikke sammen. Hva er svaret på «finn et minimalt spenntre»?",
    alternativer: [
      "Det finnes ikke, et spenntre må nå alle nodene",
      "Spenntreet for den største komponenten",
      "Kruskal gir et svar, men Prim gir ikke",
      "Legg inn en kant med vekt ∞ mellom delene",
    ],
    forklaring:
      "Et spenntre skal binde sammen alle nodene med en delmengde av kantene. Henger ikke grafen sammen, er det umulig. Det var fasit på 2025H 4a. Kruskal ville bare gitt en skog med ett tre per komponent.",
  },
  {
    id: "mst-prim-dijkstra",
    kapittel: "spenntre",
    type: "begrep",
    sporsmal: "Hva er forskjellen på prioriteten i Prim og i Dijkstra?",
    alternativer: [
      "Prim: kantvekt inn til treet. Dijkstra: avstand fra start",
      "Prim: avstand fra start. Dijkstra: kantvekt inn til treet",
      "Prim bruker en stakk, mens Dijkstra bruker en kø",
      "Det er ingen forskjell, de lager alltid samme tre",
    ],
    forklaring:
      "Programmene er nesten like, men i Prim har ikke nodene «egen distanse». Bare den billigste kanten fra treet betyr noe. Dijkstra legger sammen hele veien fra start. Korteste-vei-treet og det minimale spenntreet kan derfor bli forskjellige.",
  },
  {
    id: "mst-kruskal-tid",
    kapittel: "spenntre",
    type: "kjoretid",
    sporsmal: "Hva dominerer kjøretiden til Kruskals algoritme?",
    alternativer: [
      "Sortering av kantene, O(K log K)",
      "Sjekk av alle nodepar, O(N²)",
      "Et DFS per kant, O(K·(N + K))",
      "Heapoperasjoner, O(N log N + K)",
    ],
    forklaring:
      "Kantene må sorteres etter vekt, O(K log K). Med god håndtering av hvilke noder som hører til samme tre, er resten raskere. Et DFS per kant for å oppdage rundturer ville vært en naiv og treg implementasjon.",
  },
  {
    id: "mst-valg",
    kapittel: "spenntre",
    type: "valg",
    sporsmal: "40 hytter skal kobles til strømnettet med minst mulig kabel. Mulige traséer og kostnadene deres er kjent.",
    alternativer: ["Minimalt spenntre", "Korteste vei (Dijkstra)", "Maks flyt", "Topologisk sortering"],
    forklaring:
      "Alle punktene skal henge sammen, og summen av kostnadene skal være minst mulig. Det er definisjonen av et minimalt spenntre. Korteste vei minimerer veien fra én node, ikke totalen.",
  },
  {
    id: "mst-unik",
    kapittel: "spenntre",
    type: "begrep",
    sporsmal: "Alle kantvektene i en sammenhengende graf er ulike. Hvor mange minimale spenntrær finnes?",
    alternativer: ["Nøyaktig ett", "Ett for hver startnode i Prim", "Minst to", "Like mange som nodene"],
    forklaring:
      "Med ulike vekter finnes det aldri et valg mellom like billige kanter, så Kruskal og Prim (uansett startnode) ender med samme tre. Bare like vekter kan gi flere minimale spenntrær med samme totalvekt.",
  },

  // ───────────── Flyt ─────────────
  {
    id: "flyt-maks",
    kapittel: "flyt",
    type: "tracing",
    sporsmal: "Hva er maksimal flyt fra K til S i nettverket?",
    graf: "flyt",
    alternativer: ["19", "20", "14", "23"],
    forklaring:
      "Edmonds-Karp finner K–a–c–S (4), K–a–d–S (6), K–b–d–S (4) og K–b–d–c–S (5), til sammen 19. 20 er kapasiteten ut av K og inn i S. Flaskehalsen er snittet rundt {K, a, b}: a→c 4, a→d 8, b→d 9, minus det a ikke får inn. Sjekk alltid svaret mot et snitt.",
  },
  {
    id: "flyt-forste",
    kapittel: "flyt",
    type: "tracing",
    sporsmal: "Edmonds-Karp (BFS i restnettet, naboer alfabetisk). Hva er den første flytøkende veien, og hvor mye økes flyten?",
    graf: "flyt",
    mono: true,
    alternativer: ["K–a–c–S, 4", "K–a–d–S, 8", "K–b–d–S, 9", "K–a–c–S, 10"],
    forklaring:
      "BFS finner de korteste veiene (3 kanter) først, og med alfabetisk rekkefølge kommer c før d fra a. Økningen er den minste restkapasiteten på veien: min(10, 4, 10) = 4. 10 er kapasiteten til K→a, ikke flaskehalsen.",
  },
  {
    id: "flyt-antall",
    kapittel: "flyt",
    type: "tracing",
    sporsmal: "Hvor mange flytøkende veier finner Edmonds-Karp i dette nettverket før ingen flere finnes?",
    graf: "flyt",
    alternativer: ["4", "3", "5", "6"],
    forklaring:
      "Veiene er K–a–c–S (4), K–a–d–S (6), K–b–d–S (4) og K–b–d–c–S (5). Etter dem er alle veier fra K til S i restnettet blokkert.",
  },
  {
    id: "flyt-rest",
    kapittel: "flyt",
    type: "tracing",
    sporsmal: "Kanten a → b har kapasitet 7 og flyt 5. Hva er restkapasiteten a → b og b → a i restnettet (anta ingen kant b → a fra før)?",
    alternativer: ["2 og 5", "2 og 0", "5 og 2", "7 og 5"],
    forklaring:
      "Fremover er det 7 − 5 = 2 ledig. Bakover kan vi kansellere de 5 som går, så restkapasiteten b → a er 5. Uten denne bakoverkanten kan algoritmen ikke rette opp et uheldig tidlig valg.",
  },
  {
    id: "flyt-ek",
    kapittel: "flyt",
    type: "begrep",
    sporsmal: "Hva skiller Edmonds-Karp fra Ford-Fulkerson?",
    alternativer: [
      "BFS i restnettet: veier med færrest kanter først",
      "DFS i restnettet: den lengste veien først",
      "Den velger alltid veien med mest restkapasitet",
      "Den tillater ikke kansellering av flyt",
    ],
    forklaring:
      "Ford-Fulkerson bruker hvilken som helst flytøkende vei og kan ta svært lang tid. Edmonds-Karp finner veien med BFS, og gir O(NK²). Begge trenger kansellering via restnettet.",
  },
  {
    id: "flyt-snitt",
    kapittel: "flyt",
    type: "begrep",
    sporsmal: "Hva er alltid sant om den totale flyten i et flytnettverk?",
    alternativer: [
      "Like mye krysser ethvert snitt mellom K og S",
      "Den er lik summen av alle kapasitetene",
      "Den er lik den største kapasiteten ut av K",
      "Mellomnoder kan lagre det som ikke går videre",
    ],
    forklaring:
      "Mellomnodene lagrer ingenting: inn er lik ut. Derfor er flyten ut av K, flyten inn i S og flyten over ethvert snitt som skiller K fra S den samme. Det er en god kontroll av svaret ditt.",
  },
  {
    id: "flyt-superkilde",
    kapittel: "flyt",
    type: "valg",
    sporsmal: "Tre fabrikker leverer til fire butikker gjennom et veinett med kapasiteter. Hvordan finner du maksimal leveranse?",
    alternativer: [
      "Superkilde og supersluk med uendelig kapasitet",
      "Maks flyt én gang per par fabrikk–butikk",
      "Fabrikken med mest kapasitet som eneste kilde",
      "Dijkstra fra hver fabrikk til nærmeste butikk",
    ],
    forklaring:
      "Koble en ny superkilde til alle fabrikkene og alle butikkene til et nytt supersluk, med uendelig kapasitet på de nye kantene. Da er det vanlig maks flyt med én kilde og ett sluk. Par for par ville telt de samme kantene flere ganger.",
  },

  // ───────────── A* og ALT ─────────────
  {
    id: "astjerne-prio",
    kapittel: "astjerne",
    type: "begrep",
    sporsmal: "Hva bruker A* som prioritet i køen?",
    alternativer: [
      "Avstand fra start + estimert avstand til mål",
      "Bare den estimerte avstanden til målet",
      "Bare avstanden fra start, som Dijkstra",
      "Kantvekten inn til den besøkte delen",
    ],
    forklaring:
      "Summen gjør at noder langt fra både start og mål blir lite interessante, og søket blir en ellipse mot målet. Bare estimatet ville gitt et rent grådig søk som kan bomme. Bare avstand fra start er Dijkstra, og kantvekten inn til treet er Prim.",
  },
  {
    id: "astjerne-estimat",
    kapittel: "astjerne",
    type: "begrep",
    sporsmal: "Hvilket krav stilles til estimatet i A* for at den skal finne korteste vei?",
    alternativer: [
      "Det må aldri være høyere enn virkelig avstand",
      "Det må aldri være lavere enn virkelig avstand",
      "Det må være nøyaktig lik virkelig avstand",
      "Det må være 0 for alle noder unntatt målet",
    ],
    forklaring:
      "Et for høyt estimat kan få A* til å forkaste den korteste veien. Et lavt estimat er trygt, men gir et bredere søk. Jo nærmere virkelig avstand, jo bedre. Med perfekt estimat undersøkes bare den korteste veien.",
  },
  {
    id: "alt-est",
    kapittel: "astjerne",
    type: "tracing",
    sporsmal: "Landemerket L ligger bak startpunktet. δ(L, mål) = 120 og δ(L, n) = 45. Hvilket estimat for δ(n, mål) gir dette landemerket?",
    alternativer: ["75", "165", "45", "120"],
    forklaring:
      "Triangelulikheten gir δ(n, mål) ≥ δ(L, mål) − δ(L, n) = 120 − 45 = 75. Var den virkelige avstanden mindre, fantes det en kortere vei fra L til mål via n. 165 (summen) kan være for høyt, og da ville A* kunne miste den korteste veien.",
  },
  {
    id: "alt-maks",
    kapittel: "astjerne",
    type: "tracing",
    sporsmal: "For en node n gir tre landemerker estimatene 40, −10 og 65. Hvilket estimat bruker ALT?",
    alternativer: ["65", "40", "95", "0"],
    forklaring:
      "Alle estimatene er trygge, altså aldri for høye. Det høyeste er derfor det beste. Negative estimater er verdiløse, og er alle negative, bruker vi 0. Summen (95) kan være for høy.",
  },
  {
    id: "alt-pre",
    kapittel: "astjerne",
    type: "begrep",
    sporsmal: "Hva gjøres i preprosesseringen i ALT?",
    alternativer: [
      "Dijkstra fra hvert landemerke, også i omvendt graf",
      "A* fra hver node til hvert landemerke, per søk",
      "BFS fra startnoden til alle landemerkene",
      "Sortering av alle noder etter avstand til målet",
    ],
    forklaring:
      "Fra hvert landemerke kjøres Dijkstra til alle noder (avstand fra L). Så kjøres Dijkstra i den omvendte grafen (avstand til L). Dette gjøres én gang per kart, ikke per søk. Under søket er estimatene da bare tabelloppslag og subtraksjon.",
  },
  {
    id: "alt-plassering",
    kapittel: "astjerne",
    type: "begrep",
    sporsmal: "Hvor bør landemerkene i ALT ligge?",
    alternativer: [
      "Langs kanten av kartet, spredt i alle retninger",
      "Midt på kartet, nær så mange noder som mulig",
      "Langs ruta mellom én fast start og ett fast mål",
      "Tett samlet i de største byene på kartet",
    ],
    forklaring:
      "Estimatene er best når et landemerke ligger bak start eller etter målet. Siden vi søker i alle retninger, legges landemerkene rundt kanten av kartet, ved endene av hovedveiene. Forelesningen brukte Nordkapp, Kristiansand, Danmark, Finland, Tyskland og Polen.",
  },
  {
    id: "astjerne-dijkstra",
    kapittel: "astjerne",
    type: "begrep",
    sporsmal: "Hvilket estimat gjør A* til Dijkstras algoritme?",
    alternativer: [
      "Estimat 0 for alle noder",
      "Rett linje mellom node og mål",
      "Avstand til nærmeste landemerke",
      "Uendelig for alle noder unntatt målet",
    ],
    forklaring:
      "Med estimat 0 er prioriteten bare avstanden fra start, og det er Dijkstra. Rett linje er det vanlige geometriske estimatet for A*. Det er aldri for høyt, men ofte for lavt på veier med lav fartsgrense.",
  },
  {
    id: "astjerne-bensin",
    kapittel: "astjerne",
    type: "valg",
    sporsmal: "Du vil finne nærmeste bensinstasjon, men vet ikke på forhånd hvilken node det blir.",
    alternativer: [
      "Dijkstra som stopper ved første stasjon ut av køen",
      "A* med rett linje til nærmeste stasjon som estimat",
      "ALT med alle bensinstasjonene som landemerker",
      "Bellman-Ford fra hver bensinstasjon",
    ],
    forklaring:
      "A* trenger ett kjent mål å estimere mot. Dijkstra sprer seg likt i alle retninger. Første node med bensinstasjon som tas ut av køen, er garantert nærmest. Forelesningen viser også varianten «de 10 nærmeste».",
  },

  // ───────────── Teknikker ─────────────
  {
    id: "dp-ryggsekk",
    kapittel: "teknikker",
    type: "tracing",
    sporsmal:
      "Ryggsekken tåler 5 kg. Varer: A (2 kg, 3 kr), B (3 kg, 4 kr), C (4 kg, 5 kr) og D (5 kg, 6 kr). Hva er høyeste verdi T[V][n] i DP-tabellen?",
    alternativer: ["7", "6", "8", "5"],
    forklaring:
      "A + B veier 5 kg og er verdt 7 kr. D alene gir 6, og C med A ville veid 6 kg. Best kilopris først (A 1,5, B 1,33 …) gir også 7 her. Men forelesningens eksempel viser at grådige strategier generelt bommer, og det er derfor vi bruker DP.",
  },
  {
    id: "dp-nar",
    kapittel: "teknikker",
    type: "begrep",
    sporsmal: "Når lønner dynamisk programmering seg?",
    alternativer: [
      "Når samme delproblem dukker opp mange ganger",
      "Når problemet løses med ett grådig valg",
      "Når delproblemene er helt uavhengige",
      "Når input allerede er sortert",
    ],
    forklaring:
      "DP lagrer delløsninger i en tabell, slik at de ikke regnes ut flere ganger (overlappende substruktur). Er delproblemene uavhengige, holder vanlig splitt og hersk, som i quicksort og flettesortering.",
  },
  {
    id: "dp-gradig",
    kapittel: "teknikker",
    type: "begrep",
    sporsmal: "Hvorfor kan ikke ryggsekkproblemet løses grådig, for eksempel med best kilopris først?",
    alternativer: [
      "Et lokalt godt valg kan sperre for en bedre kombinasjon",
      "Kilopris kan ikke beregnes for varer som ikke kan deles",
      "Grådige algoritmer krever at alle vekter er negative",
      "Grådige algoritmer bruker for mye minne til tabellen",
    ],
    forklaring:
      "I forelesningens eksempel (21 kg) gir best kilopris D + A + P = 186 kr. Det er dårligere enn det DP finner. En grådig algoritme går aldri tilbake på valg, så den kan låse seg til en dårlig kombinasjon.",
  },
  {
    id: "dp-ikke-gradig",
    kapittel: "teknikker",
    type: "begrep",
    sporsmal: "Hvilken av disse er IKKE en grådig algoritme?",
    alternativer: ["Ryggsekk med DP-tabell", "Prims algoritme", "Huffmankoding", "Dijkstras algoritme"],
    forklaring:
      "Prim velger alltid billigste kant til treet. Huffman slår alltid sammen de to minste. Dijkstra tar alltid den nærmeste uferdige noden. Alle tre er grådige og beviselig riktige. DP-ryggsekken vurderer i stedet alle kombinasjoner via tabellen.",
  },
  {
    id: "dp-tid",
    kapittel: "teknikker",
    type: "kjoretid",
    sporsmal: "Hva er kjøretiden til DP-løsningen av ryggsekkproblemet med n varer og kapasitet V?",
    alternativer: ["Θ(V·n)", "O(2ⁿ)", "Θ(n log n)", "Θ(V + n)"],
    forklaring:
      "Tabellen har (V + 1)·(n + 1) celler, og hver regnes ut i konstant tid fra celler som allerede er beregnet. O(2ⁿ) er rå kraft, der alle kombinasjoner prøves.",
  },
  {
    id: "dp-heltall",
    kapittel: "teknikker",
    type: "begrep",
    sporsmal: "Hvorfor krever DP-løsningen av ryggsekkproblemet heltallige vekter?",
    alternativer: [
      "Vektene brukes som indekser i tabellen",
      "Desimaltall gir avrundingsfeil i prisene",
      "Ellers er problemet ikke NP-komplett",
      "Tabellen må sorteres etter vekt først",
    ],
    forklaring:
      "T[j][i] bruker restkapasiteten j som indeks, og T[j − vᵢ] må være en gyldig plass. Med desimalvekter finnes ingen slik tabell (NP-forelesningen: «hvis vekten er desimaltall, går ikke dynamisk programmering»).",
  },

  // ───────────── Komprimering ─────────────
  {
    id: "bwt-mamma",
    kapittel: "komprimering",
    type: "tracing",
    sporsmal: "Burrows-Wheeler-transformasjon av «mamma» med sluttegnet $, som sorteres før alle bokstaver. Hva blir resultatet (siste kolonne)?",
    mono: true,
    alternativer: ["ammm$a", "mm$maa", "$aammm", "amm$ma"],
    forklaring:
      "Rotasjoner av «mamma$», sortert: $mamma, a$mamm, amma$m, ma$mam, mamma$, mma$ma. Siste kolonne er a, m, m, m, $, a. «mm$maa» får du hvis $ sorteres etter bokstavene. Det er også gyldig, men ikke det oppgaven ber om (jf. 2025H 3a). «$aammm» er første kolonne.",
  },
  {
    id: "huff-bits",
    kapittel: "komprimering",
    type: "tracing",
    sporsmal: "Huffmankoding av «abrakadabra» (a: 5, b: 2, r: 2, k: 1, d: 1). Hvor mange bits blir den kodede teksten?",
    alternativer: ["23", "33", "22", "25"],
    forklaring:
      "Slå sammen de minste: k + d = 2, så to av 2-ene = 4, så 2 + 4 = 6, og til slutt 5 + 6 = 11. Kodelengdene blir a 1, b, r og (k eller d) 3, og den siste 4 eller 3 avhengig av valg. Totalen er alltid 23. Med faste 3 bits per tegn blir det 33.",
  },
  {
    id: "huff-a",
    kapittel: "komprimering",
    type: "tracing",
    sporsmal: "I Huffmantreet for «abrakadabra»: hvor mange bits får kodeordet for «a»?",
    alternativer: ["1", "2", "3", "4"],
    forklaring:
      "a forekommer 5 av 11 ganger. De andre slås sammen til et subtre med frekvens 6 før a i det hele tatt slås sammen, og til slutt kobles a og det subtreet under rota. a havner rett under rota og får 1 bit.",
  },
  {
    id: "mtf",
    kapittel: "komprimering",
    type: "tracing",
    sporsmal: "Move-to-front på «bbaaac». Tabellen starter som a, b, c. Hva blir utdata?",
    mono: true,
    alternativer: ["101002", "110002", "101012", "100002"],
    forklaring:
      "b står på 1 og flyttes først (b, a, c). b står nå på 0. a står på 1 og flyttes først (a, b, c). a og a gir 0 og 0. c står på 2. Gjentatte tegn blir 0. «110002» får du hvis du glemmer å flytte tegnene.",
  },
  {
    id: "bwt-hva",
    kapittel: "komprimering",
    type: "begrep",
    sporsmal: "Hva oppnår Burrows-Wheeler-transformasjonen i en kompresjonskjede?",
    alternativer: [
      "Gjentatte sekvenser blir gjentatte tegn, og den kan reverseres",
      "Den komprimerer ved å bytte ut tegn med kortere koder",
      "Den fjerner gjentatte tegn fra blokka før lagring",
      "Den sorterer tegnene, så de lagres med en indeks",
    ],
    forklaring:
      "BWT komprimerer ikke selv. Sorteringen av rotasjonene grupperer like ord, som da ender på samme tegn. Etterpå klarer move-to-front, run-length og Huffman seg mye bedre. Den kan reverseres, slik at originalen kan gjenskapes (2025H 3b).",
  },
  {
    id: "huff-prefiks",
    kapittel: "komprimering",
    type: "begrep",
    sporsmal: "Hvorfor kan Huffmankode dekodes entydig uten skilletegn?",
    alternativer: [
      "Ingen kode er prefiks til en annen (tegn i løv)",
      "Alle kodene har samme lengde, så vi teller bits",
      "Hver kode avsluttes med et fast skillemønster",
      "Kodene er sortert etter frekvens i fila",
    ],
    forklaring:
      "Koden er prefiksfri. Vi følger bitene fra rota til vi treffer et løv, skriver tegnet og starter i rota igjen. Hadde et tegn stått i en indre node, kunne koden dets vært starten på en annen kode.",
  },
  {
    id: "lz-referanse",
    kapittel: "komprimering",
    type: "begrep",
    sporsmal: "Hva skriver Lempel-Ziv (LZ) når en lang nok sekvens har forekommet tidligere i fila?",
    alternativer: [
      "Hvor langt tilbake den står, og hvor mange tegn",
      "Nummeret til sekvensen i en voksende ordliste",
      "Hvor mange ganger samme tegn gjentas på rad",
      "Huffmankoden til hele sekvensen samlet",
    ],
    forklaring:
      "LZ skriver en bakoverreferanse: «gå X tilbake og kopier Y tegn». Ordlista er LZW, og antall gjentakelser er run-length. Referansen må være kortere enn det den erstatter, ellers lønner det seg ikke.",
  },
  {
    id: "aritmetisk",
    kapittel: "komprimering",
    type: "begrep",
    sporsmal: "Et symbol har sannsynlighet 90 %. Hvorfor kan aritmetisk koding slå Huffman her?",
    alternativer: [
      "Huffman bruker minst 1 bit per symbol, aritmetisk mindre",
      "Huffman kan ikke kode symboler med over 50 % sannsynlighet",
      "Aritmetisk koding bygger en ordliste av gjentatte ord",
      "Huffman må lagre et nytt tre for hvert eneste symbol",
    ],
    forklaring:
      "Huffman gir hvert symbol et helt antall bits, minst 1. Aritmetisk koding koder hele meldingen som ett tall i [0, 1), og et svært sannsynlig symbol koster da bare en brøkdel av en bit. Ved 50 % gir begge 1 bit.",
  },
  {
    id: "bzip2",
    kapittel: "komprimering",
    type: "begrep",
    sporsmal: "I hvilken rekkefølge bruker BZip2 stegene sine?",
    alternativer: [
      "RLE, BWT, MTF, RLE, Huffman",
      "BWT, Huffman, MTF, RLE",
      "LZ, BWT, Huffman, RLE",
      "MTF, BWT, RLE, Huffman",
    ],
    forklaring:
      "BWT grupperer like tegn, og MTF gjør gjentakelser om til nuller. Deretter fungerer run-length veldig bra, og til slutt Huffman-kodes resten. Huffman må komme sist, fordi bitkodene ikke har gjentakelser som de andre stegene kan utnytte.",
  },

  // ───────────── Tekstsøk ─────────────
  {
    id: "naiv-forsok",
    kapittel: "strengsok",
    type: "tracing",
    sporsmal: "Naivt tekstsøk etter «dab» i «abrakadabra». I hvor mange posisjoner må søkeordet prøves (uten å stoppe ved første treff)?",
    alternativer: ["9", "11", "8", "3"],
    forklaring:
      "Søkeordet kan starte på posisjon 0 til n − m = 11 − 3 = 8. Det er 9 posisjoner. 11 ville latt søkeordet stikke ut av teksten.",
  },
  {
    id: "naiv-tid",
    kapittel: "strengsok",
    type: "kjoretid",
    sporsmal: "Hva er verste kjøretid for naivt tekstsøk med tekstlengde n og søkeord med lengde m?",
    alternativer: ["O(n·m)", "O(n + m)", "O(n log m)", "O(m²)"],
    forklaring:
      "For hver av de n − m + 1 posisjonene kan vi måtte sammenligne opptil m tegn. Beste tilfelle er Ω(n), når første tegn feiler hver gang.",
  },
  {
    id: "bm-forst",
    kapittel: "strengsok",
    type: "begrep",
    sporsmal: "Boyer-Moore søker etter «stein». Hvilket tegn i søkeordet sammenlignes først i hver posisjon?",
    alternativer: ["Det siste, «n»", "Det første, «s»", "Det midterste, «e»", "Det sjeldneste, «t»"],
    forklaring:
      "Boyer-Moore sammenligner bakfra. Passer ikke det siste tegnet, og tegnet i teksten ikke finnes i søkeordet, kan søkeordet flyttes m plasser med én gang. Det er grunnen til den store gevinsten.",
  },
  {
    id: "bm-upassende",
    kapittel: "strengsok",
    type: "begrep",
    sporsmal: "Søkeordet har lengde m. Første sammenligning (siste tegn i søkeordet) treffer et teksttegn som ikke finnes i søkeordet. Hvor langt kan søkeordet flyttes?",
    alternativer: ["m plasser", "1 plass", "m − 1 plasser", "m + 1 plasser"],
    forklaring:
      "Ingen plassering som overlapper dette teksttegnet kan passe, så vi hopper forbi det: m plasser. Skjer mismatch på nest siste tegn, blir hoppet høyst m − 1, og så videre. Derfor er tabellen todimensjonal: tegn og posisjon.",
  },
  {
    id: "bm-galil",
    kapittel: "strengsok",
    type: "begrep",
    sporsmal: "Hva løser Galils regel i Boyer-Moore?",
    alternativer: [
      "Unngår å sjekke en kjent overlapp igjen, som «aaa» i «aaaa…»",
      "Bygger tabellen for upassende tegn i lineær tid",
      "Lar søket sammenligne fra venstre i stedet for høyre",
      "Gjør søket mulig med alfabet over 256 tegn",
    ],
    forklaring:
      "Når søkeordet passer med seg selv, gir reglene korte flytt, og de samme tegnene sjekkes om og om igjen: O(n·m). Galil hopper over området vi allerede vet at passer.",
  },
  {
    id: "bm-best",
    kapittel: "strengsok",
    type: "kjoretid",
    sporsmal: "Hva er beste kjøretid for Boyer-Moore?",
    alternativer: ["Ω(n/m)", "Ω(n)", "Ω(m)", "Ω(1)"],
    forklaring:
      "Hvis hver sammenligning feiler med et tegn som ikke finnes i søkeordet, hopper vi m plasser hver gang. Da trengs bare ca. n/m sammenligninger. Naivt søk er alltid minst Ω(n).",
  },

  // ───────────── Bits ─────────────
  {
    id: "bits-and",
    kapittel: "bits",
    type: "tracing",
    sporsmal: "Hva er 180 & 60? (180 = 10110100, 60 = 00111100)",
    alternativer: ["52", "188", "136", "120"],
    forklaring:
      "and gir 1 bare der begge har 1: 00110100 = 32 + 16 + 4 = 52. 188 er or (|), 136 er xor (^), og 120 er bare 180 − 60.",
  },
  {
    id: "bits-mod",
    kapittel: "bits",
    type: "tracing",
    sporsmal: "Hva er 1000 & 15, og dermed 1000 % 16?",
    alternativer: ["8", "15", "62", "0"],
    forklaring:
      "x % 2ⁿ er de n laveste bitene, altså x & (2ⁿ − 1). 1000 = 1111101000₂, og de fire laveste bitene er 1000₂ = 8. 62 er 1000 >> 4, altså heltallsdivisjon med 16.",
  },
  {
    id: "bits-skift",
    kapittel: "bits",
    type: "tracing",
    sporsmal: "Hva er 200 >> 2?",
    alternativer: ["50", "800", "100", "198"],
    forklaring: "Høyreskift med 2 er heltallsdivisjon med 2² = 4: 200 / 4 = 50. 800 er venstreskift (200 << 2).",
  },
  {
    id: "bits-forelder",
    kapittel: "bits",
    type: "tracing",
    sporsmal: "Heapen bruker over(i) = (i − 1) >> 1. Hvilken indeks har forelderen til noden på indeks 12?",
    alternativer: ["5", "6", "11", "24"],
    forklaring: "(12 − 1) >> 1 = 11 >> 1 = 5. Skiftet er heltallsdivisjon med 2. Barna til 5 er 11 og 12, så det stemmer.",
  },
  {
    id: "bits-maske",
    kapittel: "bits",
    type: "begrep",
    sporsmal: "Hvilket uttrykk gir samme svar som x % 32 for x ≥ 0, men raskere?",
    alternativer: ["x & 31", "x & 32", "x >> 5", "x | 31"],
    forklaring:
      "32 = 2⁵, og x mod 2⁵ er de fem laveste bitene: x & (32 − 1) = x & 31. x >> 5 er heltallsdivisjon med 32, ikke resten. Trikset virker bare for toerpotenser.",
  },
  {
    id: "bits-ip",
    kapittel: "bits",
    type: "begrep",
    sporsmal: "Hvordan avgjør en maskin om en annen IP-adresse er på samme nett?",
    alternativer: [
      "and begge adressene med nettmasken og sammenlign",
      "or begge adressene med nettmasken og sammenlign",
      "Del adressene på nettmasken og sammenlign",
      "xor adressene og sjekk at svaret er nettmasken",
    ],
    forklaring:
      "and med masken (for eksempel /22) nuller ut vertsdelen, og det som står igjen er nettadressen. Er nettadressene like, sendes pakka direkte. Ellers går den via ruteren. Det er én and-operasjon per adresse.",
  },

  // ───────────── NP ─────────────
  {
    id: "np-def",
    kapittel: "np",
    type: "begrep",
    sporsmal: "Hva er kompleksitetsklassen NP?",
    alternativer: [
      "Problemer der en løsning kan sjekkes i polynomisk tid",
      "Problemer som ikke kan løses i polynomisk tid",
      "Problemer som bare kan løses med rå kraft",
      "Problemer som er minst like vanskelige som halting",
    ],
    forklaring:
      "NP krever bare at et løsningsforslag kan sjekkes raskt. Alle problemer i P er også i NP, så «ikke polynomisk» er feil. Om P = NP er det store åpne spørsmålet.",
  },
  {
    id: "np-komplett",
    kapittel: "np",
    type: "begrep",
    sporsmal: "Hva vil det si at et problem er NP-komplett?",
    alternativer: [
      "Det er i NP, og alle NP-problemer kan reduseres til det",
      "Det løses i polynomisk tid med en god nok heuristikk",
      "Det er i NP, men ingen løsning kan sjekkes raskt",
      "Det er uløselig, på samme måte som haltingproblemet",
    ],
    forklaring:
      "NPC er de vanskeligste problemene i NP. Finner vi en polynomisk løsning på ett av dem, virker den for alle. Løsninger på NPC-problemer kan sjekkes raskt, fordi de er i NP. Haltingproblemet er NP-hardt, men ikke i NP.",
  },
  {
    id: "np-sjef",
    kapittel: "np",
    type: "valg",
    sporsmal: "Sjefen vil ha en rask og eksakt løsning på billigste rundtur gjennom 200 byer. Hva svarer du?",
    alternativer: [
      "Problemet er NP-hardt, så jeg finner en god tilnærming",
      "Jeg bruker Dijkstra mellom hvert par av byer",
      "Et minimalt spenntre gir den billigste rundturen",
      "Jeg prøver alle rekkefølgene, 200! er overkommelig",
    ],
    forklaring:
      "Handelsreisende er NP-komplett, og å finne den billigste av alle rundturene er NP-hardt. Bedre å si «beviselig håpløst» enn «jeg klarer ikke bedre», og så finne en god tilnærming. Korteste veier og spenntrær gir ingen rundtur gjennom alle byene. 200! er et astronomisk tall.",
  },
  {
    id: "np-halting",
    kapittel: "np",
    type: "begrep",
    sporsmal: "Hva er kjernen i beviset for at haltingproblemet er uløselig?",
    alternativer: [
      "Et program som gjør det motsatte av det H spår om det",
      "At enkelte programmer bruker eksponentiell tid",
      "At haltingproblemet kan reduseres til 3SAT",
      "At alle programmer kjøres parallelt til de stopper",
    ],
    forklaring:
      "Anta at H løser haltingproblemet. P spør H om programmet Q stopper på sin egen kode, og looper ved «ja» og stopper ved «nei». Kjør P på P: P stopper hvis og bare hvis P ikke stopper. Det er en selvmotsigelse, så H kan ikke finnes (2025H 3c).",
  },
  {
    id: "np-i-p",
    kapittel: "np",
    type: "begrep",
    sporsmal: "Hvilket av disse problemene er i P?",
    alternativer: [
      "Korteste vei med positive kantvekter",
      "Hamiltonsyklus i en graf",
      "3SAT, tilfredsstillbarhet",
      "Delsum: finnes en delmengde med sum 0?",
    ],
    forklaring:
      "Korteste vei løses av Dijkstra i polynomisk tid, det samme gjelder sortering og maks flyt. Hamiltonsyklus, 3SAT og delsum er NP-komplette. Ingen polynomisk løsning er kjent.",
  },
  {
    id: "np-hard",
    kapittel: "np",
    type: "begrep",
    sporsmal: "Hvorfor er «finn den billigste av alle rundturene» NP-hardt, men ikke NP-komplett?",
    alternativer: [
      "Ingen rask sjekk av at ingen er billigere",
      "Det finnes ingen løsning for store grafer",
      "Det kan løses i polynomisk tid med DP",
      "Det er i P fordi alle kostnadene er heltall",
    ],
    forklaring:
      "Ja/nei-varianten «finnes en rundtur under x?» er NPC, fordi et forslag sjekkes i O(n). Å vite at en rundtur er den billigste krever at ingen annen er billigere, og det kan ikke sjekkes i polynomisk tid.",
  },
  {
    id: "np-p-np",
    kapittel: "np",
    type: "begrep",
    sporsmal: "Hva følger hvis noen finner en polynomisk algoritme for ett NP-komplett problem?",
    alternativer: [
      "P = NP: alle NP-problemer løses i polynomisk tid",
      "Bare det ene problemet blir raskere å løse",
      "Haltingproblemet blir også løsbart",
      "Alle NP-harde problemer havner i P",
    ],
    forklaring:
      "Alle NP-problemer kan reduseres til ethvert NPC-problem i polynomisk tid, så løsningen virker for alle. Haltingproblemet er uløselig uansett. Det er ikke et spørsmål om tid. NP-harde problemer utenfor NP, som halting, blir ikke automatisk lette.",
  },

  // ───────────── Fra TDAT2005-eksamenene 2013–2019 ─────────────
  {
    id: "k-nm2",
    kapittel: "kompleksitet",
    type: "kjoretid",
    sporsmal: "Hva er kjøretiden? (2013H 1a)",
    kode: `for (int i = n; i > 0; --i)
  for (int j = 0; j < m; ++j)
    for (int k = j; k < m; ++k)
      tab[i][k] += tab[k][j] * k;`,
    alternativer: ["Θ(nm²)", "Θ(n²m)", "Θ(nm)", "Θ(nm log m)"],
    forklaring:
      "Den ytre løkka går n ganger. De to indre går over j og k fra j til m, altså m + (m−1) + … + 1 = m(m+1)/2 runder. Det er Θ(m²), selv om k starter på j. Totalt Θ(nm²).",
  },
  {
    id: "k-m2n2",
    kapittel: "kompleksitet",
    type: "kjoretid",
    sporsmal: "Hva er kjøretiden? (2019H 6a)",
    kode: `for (int i = 0; i <= n - 1; ++i)
  for (int j = 0; j < m * m; j++)
    for (int k = 1; k < i; ++k)
      tab[i][k] *= j;`,
    alternativer: ["Θ(n²m²)", "Θ(nm²)", "Θ(n²m)", "Θ(nm)"],
    forklaring:
      "Den midterste løkka går m² ganger. Den innerste går til i, og i går til n, så den gir i snitt n/2 runder. Summen over i blir Θ(n²), og totalt Θ(n²m²). Θ(nm²) får du hvis du overser at k-løkka avhenger av i.",
  },
  {
    id: "k-steg-n",
    kapittel: "kompleksitet",
    type: "kjoretid",
    sporsmal: "Hva er riktig beskrivelse av kjøretiden? (2018H 6b)",
    kode: `if (n > m) return;
for (int i = 0; i <= n - 1; ++i)
  for (int j = 0; j < m; j += n)
    tab[i + j * n] = 5;`,
    alternativer: ["Ω(1) og O(m)", "Θ(nm)", "Ω(1) og O(nm)", "Θ(m/n)"],
    forklaring:
      "Er n > m, returnerer metoden med en gang: Ω(1). Ellers går den indre løkka i steg på n opp til m, altså m/n runder. Den ytre går n ganger, så totalt n · m/n = m. O(nm) er en gyldig øvre grense, men ikke den tette.",
  },
  {
    id: "k-min",
    kapittel: "kompleksitet",
    type: "kjoretid",
    sporsmal: "Hva er riktig beskrivelse av kjøretiden? (2014H 1b)",
    kode: `if (m < n) {
  for (int i = 0; i < m; ++i) tab[i] = i;
} else if (m > n) {
  for (int i = 0; i < n; ++i) tab[i] = i;
} else return;`,
    alternativer: ["Ω(1) og O(min(m, n))", "Θ(m + n)", "Θ(max(m, n))", "Ω(1) og O(m + n)"],
    forklaring:
      "Bare én gren kjøres, og den løkker over den minste av m og n. Er m = n, returnerer metoden med en gang, så beste tilfelle er Ω(1). O(m + n) er sant, men ikke tett: løkka går aldri over den største parameteren.",
  },
  {
    id: "rek-2013d",
    kapittel: "rekursjon",
    type: "kjoretid",
    sporsmal: "Hva er kjøretiden? (2013H 1d, med z omdøpt til n)",
    kode: `void d(int n, int[][] tab, int m) {
  if (n == 0) return;
  for (int i = 1; i < n; ++i)
    for (int j = 1; j < n; ++j) tab[i + m][j + m]++;
  d(n / 2, tab, m + 4);
  d(n / 2, tab, m);
  d(n / 2, tab, m - 4);
  d(n / 2, tab, m - 8);
}`,
    alternativer: ["Θ(n² log n)", "Θ(n²)", "Θ(n⁴)", "Θ(n log n)"],
    forklaring:
      "T(n) = 4T(n/2) + cn². a = 4 kall, b = 2, og k = 2 fra den doble løkka. bᵏ = 2² = 4 = a, som gir tilfellet Θ(nᵏ log n) = Θ(n² log n). m endrer bare hvor i tabellen det skrives.",
  },
  {
    id: "rek-2019d",
    kapittel: "rekursjon",
    type: "kjoretid",
    sporsmal: "Hva er kjøretiden? (2019H 6d)",
    kode: `void oppg_d(int n, int[] tab, int x) {
  tab[x] += n;
  if (n > 0) {
    oppg_d(n / 2, tab, x / 3 + 1);
    oppg_d(n / 2, tab, x / 3 - 1);
    oppg_d(n / 2, tab, 2 * x / 3 + 1);
    oppg_d(n / 2, tab, 2 * x / 3 - 1);
  }
}`,
    alternativer: ["Θ(n²)", "Θ(log n)", "Θ(n log n)", "Θ(n)"],
    forklaring:
      "Fire kall på n/2 og konstant arbeid: a = 4, b = 2, k = 0. bᵏ = 1 < 4, så svaret er Θ(n^(log₂ 4)) = Θ(n²). x styrer bare hvor det skrives, ikke når rekursjonen stopper.",
  },
  {
    id: "rek-2019c",
    kapittel: "rekursjon",
    type: "kjoretid",
    sporsmal: "Hva er kjøretiden? (2019H 6c)",
    kode: `void oppg_c(int n, int[][] tab, int x) {
  for (int j = 0; j < n - 1; ++j)
    for (int k = n; k > 0; --k) tab[j][k] += x;
  if (n > 0) oppg_c(n / 2, tab, x / 3);
}`,
    alternativer: ["Θ(n²)", "Θ(n² log n)", "Θ(n log n)", "Θ(n³)"],
    forklaring:
      "T(n) = T(n/2) + cn². a = 1, b = 2, k = 2. bᵏ = 4 > 1, så arbeidet i det første kallet dominerer: Θ(n²). Summen n² + n²/4 + n²/16 + … er under 4n²/3.",
  },
  {
    id: "qs-quickselect",
    kapittel: "quicksort",
    type: "kjoretid",
    sporsmal:
      "Quickselect (2015H 1g–i) bruker splitt fra quicksort, men kaller seg selv bare på den delen som inneholder posisjon k. Hva er kjøretiden i snitt?",
    alternativer: ["O(n)", "O(n log n)", "O(log n)", "O(n²)"],
    forklaring:
      "splitt er O(n), og så følger ett rekursivt kall på omtrent halve tabellen: T(n) = T(n/2) + cn. a = 1, b = 2, k = 1, og 2¹ > 1 gir O(n). Quicksort kaller seg på begge halvdelene og får derfor n log n.",
  },
  {
    id: "heap-k-lister",
    kapittel: "heap",
    type: "kjoretid",
    sporsmal:
      "Du har K sorterte lister og vil finne de N største tallene totalt (N ≥ K). Du legger det største tallet fra hver liste i en maxheap, henter ut maks N ganger og legger inn neste tall fra samme liste. Kjøretid? (2015H 1c–d)",
    alternativer: ["O(K + N log K)", "O(N log N)", "O(KN log N)", "O(KN)"],
    forklaring:
      "lag_heap på K tall er O(K). Heapen har aldri mer enn K elementer, så hver av de N uthentingene og innsettingene koster O(log K). Totalt O(K + N log K). Det er mye bedre enn å legge alle K·N tallene i én heap.",
  },
  {
    id: "heap-fib",
    kapittel: "heap",
    type: "begrep",
    sporsmal: "Prioritetskø som heap eller Fibonacci-heap (2013H 4). Hva er fordelen med Fibonacci-heapen?",
    alternativer: [
      "Endre prioritet i O(1) amortisert",
      "Hente ut minste i O(1)",
      "Den er enklere å programmere",
      "Den bruker mindre minne enn en tabell",
    ],
    forklaring:
      "Kjøretidene er som for heap, bortsett fra at endring av prioritet er O(1) amortisert i stedet for O(log n). Det hjelper Dijkstra på grafer med mange kanter. Ulempen er at den er komplisert å programmere, og konstantene er høye.",
  },
  {
    id: "heap-max-2018",
    kapittel: "heap",
    type: "tracing",
    sporsmal: "Tallene settes inn ett og ett i en tom maxheap (2018H 4a). Hvordan ser tabellen ut til slutt?",
    tabell: [2, 4, 1, 3, 7, 6],
    mono: true,
    alternativer: ["[7, 4, 6, 2, 3, 1]", "[7, 4, 6, 3, 2, 1]", "[7, 6, 4, 3, 2, 1]", "[7, 3, 6, 2, 4, 1]"],
    forklaring:
      "3 byttes med 2. 7 byttes med 3 og så med 4. 6 byttes med 1 og blir under 7. Det andre alternativet er lag_heap på hele tabellen, som gir en annen gyldig heap. Det tredje er sortert, og en heap er ikke sortert.",
  },
  {
    id: "heap-min-2019",
    kapittel: "heap",
    type: "tracing",
    sporsmal: "Tallene settes inn ett og ett i en tom minheap (2019H 4a). Hvordan ser tabellen ut til slutt?",
    tabell: [2, 4, 1, 3, 7, 0, 9],
    mono: true,
    alternativer: ["[0, 3, 1, 4, 7, 2, 9]", "[0, 1, 2, 3, 4, 7, 9]", "[0, 3, 2, 4, 7, 1, 9]", "[1, 3, 0, 4, 7, 2, 9]"],
    forklaring:
      "1 byttes med 2 og blir rot. 3 byttes med 4. 0 legges på plass 5, byttes med 2 og så med 1. 9 blir stående. Det tredje alternativet glemmer det siste byttet, og det fjerde stopper 0 ett nivå for tidlig.",
  },
  {
    id: "bst-post-2019",
    kapittel: "traer",
    type: "tracing",
    sporsmal: "Tallene settes inn i et tomt binært søketre (2019H 4b). Hva blir postorden?",
    tabell: [2, 4, 1, 3, 7, 0, 9],
    mono: true,
    alternativer: ["0 1 3 9 7 4 2", "2 1 0 4 3 7 9", "0 1 2 3 4 7 9", "0 1 3 7 9 4 2"],
    forklaring:
      "2 er rota. 1 og 0 havner til venstre, 4 til høyre med 3 og 7 som barn, og 9 under 7. Postorden besøker venstre, høyre og så noden. Det andre alternativet er preorden, og det tredje inorden (sortert).",
  },
  {
    id: "hash-postnr",
    kapittel: "hash",
    type: "valg",
    sporsmal:
      "968 postnumre skal i en hashtabell med dobbel hashing (2019H 7). Hvilken tabellstørrelse er best blant primtallene 971, 1151 og 1583, og toerpotensene 1024 og 2048?",
    alternativer: ["1151, eller 1024 med multiplikativ hash", "971, fordi den er nærmest 968", "1583, så tabellen aldri blir full", "2048, fordi toerpotenser er raskest"],
    forklaring:
      "Ca. 20–25 % ekstra plass gir korte probesekvenser uten å sløse. 1151 er et primtall som passer for h₁ = x mod p og h₂ = x mod (p−1) + 1. 1024 virker med multiplikativ h₁ og h₂ = 2|x| + 1, som alltid er oddetall. 971 gir en nesten full tabell (α ≈ 1), og 1583 og 2048 sløser plass.",
  },
  {
    id: "telle-under-n",
    kapittel: "tellesortering",
    type: "begrep",
    sporsmal: "Kan en algoritme sortere n heltall asymptotisk raskere enn O(n)? (2015H 5a)",
    alternativer: [
      "Nei, den må se på hvert tall minst én gang",
      "Ja, med tellesortering når k er liten nok",
      "Ja, radixsortering klarer O(log n)",
      "Nei, grensen er Ω(n log n) for alle sorteringer",
    ],
    forklaring:
      "Et tall som hoppes over, kan stå på feil plass, så algoritmen må lese alle n. Tellesortering er Θ(n + k), aldri under n. Ω(n log n) gjelder bare sammenligningsbaserte sorteringer.",
  },
  {
    id: "flyt-bevis",
    kapittel: "flyt",
    type: "begrep",
    sporsmal: "Du har funnet en flyt med flytøkende veier. Hvordan vet du at den er maksimal? (2014H 8c)",
    alternativer: [
      "Restnettet har ingen vei fra K til S",
      "Alle kantene ut fra K er fulle",
      "Du har brukt alle veiene fra K til S",
      "Flyten er lik summen av alle kapasiteter",
    ],
    forklaring:
      "Finnes det ingen flytøkende vei i restnettet, kan ikke flyten økes, og den er maksimal. Kantene ut fra K trenger ikke være fulle: flaskehalsen kan ligge lenger inne. Det samme tallet får du som kapasiteten til det minste snittet.",
  },
  {
    id: "huff-hoyde",
    kapittel: "komprimering",
    type: "valg",
    sporsmal: "Et Huffmantre har 15 ulike tegn. Hva er laveste og høyeste mulige høyde? (2014H 5d)",
    alternativer: ["4 og 14", "4 og 15", "3 og 14", "4 og 8"],
    forklaring:
      "Lavest: et nesten komplett binærtre med 15 løvnoder krever høyde ⌈log₂ 15⌉ = 4. Høyest: hver indre node har et løvbarn, som en lang stige. Da gir 15 løvnoder 14 indre noder og høyde 14. Det skjer når frekvensene vokser raskt, som Fibonacci-tall.",
  },
  {
    id: "lz-fort",
    kapittel: "komprimering",
    type: "tracing",
    sporsmal:
      "Lempel-Ziv på «fort, fortere, fortest» (2015H 4b). [x,y] betyr «gå x tegn tilbake og kopier y tegn». Hva er riktig koding?",
    mono: true,
    alternativer: ["fort, [6,4]ere[9,7]st", "fort, [6,4]ere[8,7]st", "fort, [4,6]ere[7,9]st", "fort, [6,4]ere[9,7]est"],
    forklaring:
      "Andre «fort» starter 6 tegn etter den første, så [6,4]. Etter «fortere» står vi på posisjon 13, og «, forte» fra posisjon 4 er 9 tegn tilbake og 7 tegn langt. Det fjerde pakkes ut til «, forteest», med én e for mye. «[4,6]» bytter om avstand og lengde.",
  },
  {
    id: "bwt-auauau",
    kapittel: "komprimering",
    type: "tracing",
    sporsmal: "Burrows-Wheeler-transformasjon av «auauau» med sluttegnet $, som sorteres etter alle bokstaver (2019H 5a). Hva blir siste kolonne?",
    mono: true,
    alternativer: ["$uuaaau", "uuu$aaa", "aaa$uuu", "$uuuaaa"],
    forklaring:
      "Rotasjoner av «auauau$», sortert med $ sist: auauau$, auau$au, au$auau, uauau$a, uau$aua, u$auaua, $auauau. Siste kolonne er $, u, u, a, a, a, u. «uuu$aaa» får du med $ først. Det godtok sensor også, men ikke uten å si hvor $ sorteres.",
  },
  {
    id: "np-delsum-klasse",
    kapittel: "np",
    type: "begrep",
    sporsmal: "Gitt n positive og negative heltall: finnes en delmengde med sum 0? Hvor hører problemet hjemme? (2014H 6b)",
    alternativer: [
      "NP-komplett: 2ⁿ delmengder, men et svar sjekkes i O(n)",
      "P: sorter tallene og søk fra begge ender i O(n log n)",
      "NP-hard, men ikke i NP, fordi svaret ikke kan sjekkes",
      "Uløselig, på samme måte som haltingproblemet",
    ],
    forklaring:
      "Det finnes 2ⁿ delmengder, og ingen polynomisk algoritme er kjent. Gitt et forslag summerer du det i O(n), så problemet er i NP, og delsum er NP-komplett. To-peker-søket finner bare par med sum 0, ikke vilkårlige delmengder.",
  },
];
