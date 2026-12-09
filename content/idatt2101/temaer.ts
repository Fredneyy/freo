// Øvingsguide per tema for IDATT2101. Alt er kontrollert mot forelesningene (pensum/IDATT2101/forelesninger)
// og eksamenene med løsningsforslag: IDATT2101 2024H og 2025H, og forgjengeren TDAT2005 (HiST/NTNU) 2013H, 2014H, 2015H,
// 2018H (uten løsningsforslag) og 2019H. TDAT2005 hadde også diskret matematikk (relasjoner, automater, isomorfi), som ikke er
// pensum her. Oppgaver fra cheatsheetet med ukjent år er merket «Eldre».
// Kjøretider følger forelesningenes notasjon. Der forelesningen ikke sier noe, står kilden i `merk`.

export type Del = { nr: number; tittel: string };

export const deler: Del[] = [
  { nr: 1, tittel: "Analyse" },
  { nr: 2, tittel: "Sortering" },
  { nr: 3, tittel: "Datastrukturer" },
  { nr: 4, tittel: "Grafer" },
  { nr: 5, tittel: "Teknikker og komprimering" },
  { nr: 6, tittel: "Kompleksitetsteori" },
];

/** [algoritme/operasjon, best, snitt, verst] */
export type Kjoretid = [string, string, string, string];

export type Tema = {
  slug: string;
  del: number;
  tittel: string;
  /** 1–5: hvor ofte temaet har vært på eksamen. Styrer eksamensmodus. */
  vekt: number;
  forelesning: string;
  /** Trykt sidetall i boka, fra pensum/IDATT2101/Innholdsfortegnelse.md. Mangler når temaet ikke står i boka. */
  side?: number;
  /** Delkapittelet `side` peker på, for eksempel «3.9 Quicksort». */
  kapittel?: string;
  kjerne: string;
  kjoretider?: Kjoretid[];
  /** Merknad under kjøretidstabellen. */
  merk?: string;
  nar: string[];
  feller: string[];
  begreper: [string, string][];
  /** Kort Java-kode fra forelesningen der eksamen krever at du kan tracke akkurat den varianten. */
  kode?: { tittel: string; kode: string };
  /** Hvordan temaet er spurt om: [kilde, oppgave]. */
  eksamen: [string, string][];
  /** Hvordan du bør svare. */
  svar: string;
};

export const BOK_URL = "https://www.nb.no/items/4d6ed49616ca862072e2e5685b33128b";
// Trykt side 1 er bilde 15 i Nettbibliotekets skanning (IIIF-manifestet: omslag og I–XII først), og ?page= teller fra 0.
const NB_FORSKYVNING = 13;
export const bokLenke = (t: Tema) => (t.side ? `${BOK_URL}?page=${t.side + NB_FORSKYVNING}` : BOK_URL);

export const temaer: Tema[] = [
  // ───────────── 1 Analyse ─────────────
  {
    slug: "kompleksitet",
    del: 1,
    tittel: "Kompleksitet og O-notasjon",
    vekt: 5,
    forelesning: "Kompleksitetsanalyse og tidsmålinger",
    side: 7,
    kapittel: "1 Kompleksitetsanalyse",
    kjerne:
      "Tidskompleksitet er omtrent hvor mange enkle operasjoner algoritmen utfører, som funksjon av datamengden n. Tilordning, sammenligning, aritmetikk og tabelloppslag regnes som like dyre. I asymptotisk analyse ser vi på hva som skjer når n går mot uendelig. Vi beholder bare det dominerende leddet og stryker konstante faktorer, så 8n² + 24n + 17 blir n². Konstantene får vi uansett fra en tidsmåling på den aktuelle maskinen. I praksis teller vi løkker og metodekall: hvor mange ganger kjører den innerste setningen? Tre notasjoner: 1) O er en øvre grense, «verre blir det ikke». 2) Ω er en nedre grense, «bedre blir det ikke». 3) Θ betyr at O og Ω har samme uttrykk.",
    kjoretider: [
      ["Enkel løkke 0..n", "Θ(n)", "Θ(n)", "Θ(n)"],
      ["To nøstede løkker 0..n", "Θ(n²)", "Θ(n²)", "Θ(n²)"],
      ["Løkke der i *= k eller i /= k", "Θ(log n)", "Θ(log n)", "Θ(log n)"],
      ["Løkke 0..q med i += r", "Θ(q/r)", "Θ(q/r)", "Θ(q/r)"],
      ["Løkke med tidlig return", "Ω(1)", "–", "O(antall runder)"],
    ],
    merk: "Doblet n gir dobbel tid ved n, fire ganger ved n² og åtte ganger ved n³. Tidoblet n gir hundre ganger tiden ved n².",
    nar: [
      "Oppgave 1 på eksamen er alltid «analyser disse programmene». Bruk Θ om mulig, ellers O og Ω.",
      "For å forutsi kjøretid: kjenn kompleksiteten, mål tiden for én n og skaler opp.",
      "Når du måler: bruk 3–5 n-verdier som øker systematisk, gjenta målingene, og ha ingen utskrift eller filbehandling inni målingen.",
    ],
    feller: [
      "En indre løkke med fast antall runder (for eksempel k < 50) er Θ(1), ikke Θ(n). Tre nøstede løkker kan derfor gi Θ(n²) (2025H 1a).",
      "Flere parametere skal stå i svaret: Θ(ab + a + b), ikke «Θ(n²)». Husk at parameterne kan være 0 (2024H 1a).",
      "Tidlig return gjør at beste og verste tilfelle er ulike. Da skriver du Ω(1) og O(a), ikke Θ (2024H 1e).",
      "Kall til sqrt, en if-test eller et tabelloppslag er Θ(1).",
      "En løkke etter en annen løkke legges til, den ganges ikke: Θ(ab) + Θ(b).",
      "Les grensene i den innerste løkka: k < i i en løkke der i går til n gir en faktor n, selv om k ikke går til n (2019H 6a: Θ(n²m²)).",
      "Steg på n i en løkke til m (j += n) gir m/n runder. Inne i en løkke over n blir det Θ(m), ikke Θ(nm) (2018H 6b).",
      "Skriv notasjonen riktig: «Θ(n³)», ikke «Θ = n³». 2019H-sensor trakk for det.",
    ],
    begreper: [
      ["O(g(n))", "f(n) ∈ O(g(n)) hvis det finnes konstanter c og n₀ slik at 0 ≤ f(n) ≤ c·g(n) for alle n ≥ n₀. Øvre grense."],
      ["Ω(g(n))", "f(n) ∈ Ω(g(n)) hvis det finnes c og n₀ slik at 0 ≤ c·g(n) ≤ f(n) for n ≥ n₀. Nedre grense."],
      ["Θ(g(n))", "Både O og Ω: c₁·g(n) ≤ f(n) ≤ c₂·g(n) for n ≥ n₀. Brukes når øvre og nedre grense har samme uttrykk."],
      ["Asymptotisk analyse", "Se på hva som skjer når n → ∞. Bare det dominerende leddet teller, og konstante faktorer strykes."],
    ],
    eksamen: [
      ["2024H oppg. 1 (20 %)", "Fem programmer: to løkker etter hverandre med a og b, løkke med i += r, rekursjon, if uten løkke, og løkke med tidlig return."],
      ["2025H oppg. 1 (20 %)", "Fem programmer: tre nøstede løkker der den innerste er konstant, enkel løkke, rekursjon på n/4, rekursjon på n−1, og return mellom to løkker."],
      ["2019H oppg. 6 (20 %)", "Fire programmer. a: løkker til n, m² og i gir Θ(n²m²). b: tidlig return hvis n > m, ellers to løkker, gir Ω(1) og O(nm). c og d er rekursive."],
      ["2018H oppg. 6 (20 %)", "Fire programmer med n og m. b: if (n > m) return, og den indre løkka går j += n opp til m, så den går m/n ganger."],
      ["2014H oppg. 1 (15 %)", "a: to enkle løkker og en dobbel løkke, der m eller n kan være 0: O(mn), Ω(n + m). b: if/else-grener med løkker over m eller n: O(min(m, n)), Ω(1)."],
      ["2013H oppg. 1", "a: tre løkker over n, m og j..m gir Θ(nm²). c: if (m < n) og løkke med i += m gir Θ(1) når m ≥ n, ellers Θ(n/m)."],
      ["2015H oppg. 1 (30 %)", "Kjøretid uttrykt i N og K for et helt program: generer K·N tall, sorter, flett med heap, quickselect. Se heap og quicksort."],
    ],
    svar:
      "Skriv svaret for hvert program med riktig notasjon og en kort begrunnelse: hvor mange runder hver løkke tar, og om noe kan avbrytes. Bruk Θ når beste og verste tilfelle er like. Ellers skriver du både Ω og O.",
  },
  {
    slug: "rekursjon",
    del: 1,
    tittel: "Rekursjon og mestermetoden",
    vekt: 5,
    forelesning: "Rekursjon, metoder som kaller seg selv",
    side: 21,
    kapittel: "2 Rekursjon",
    kjerne:
      "En rekursiv metode kaller seg selv. Den må ha en basis som kan beregnes uten rekursjon, og et rekursjonstrinn der problemet blir enklere, altså nærmere basis. Tenkemåten er å anta at delproblemene allerede er løst, og bare bruke delløsningene. Rekursjon er ikke gratis: metodekall har overhead, og stakken er begrenset. Er en løkke like enkel, bruker vi løkke. Rekursjon lønner seg når metoden kaller seg selv mer enn én gang. Kjøretiden skrives som en rekurrens T(n). Mestermetoden gjelder for T(n) = aT(n/b) + cnᵏ. Her er a antall rekursive kall, b brøkdelen av data hvert kall får, og cnᵏ arbeidet i løkkene. Tre tilfeller: 1) bᵏ < a gir Θ(n^(log_b a)). 2) bᵏ = a gir Θ(nᵏ log n). 3) bᵏ > a gir Θ(nᵏ).",
    kjoretider: [
      ["Binærsøk: T(n) = T(n/2) + 1", "Θ(1)", "Θ(log n)", "Θ(log n)"],
      ["Rekkesum: T(n) = T(n−1) + 1", "Θ(n)", "Θ(n)", "Θ(n)"],
      ["Tårnet i Hanoi: T(n) = 2T(n−1) + 1", "Θ(2ⁿ)", "Θ(2ⁿ)", "Θ(2ⁿ)"],
      ["Flettesortering: T(n) = 2T(n/2) + n", "Θ(n log n)", "Θ(n log n)", "Θ(n log n)"],
      ["Treets høyde: T(n) = 2T(n/2) + 1", "Θ(n)", "Θ(n)", "Θ(n)"],
    ],
    merk: "log_b a: hva b må opphøyes i for å gi a. På kalkulator: log_b a = ln a / ln b. Eksempel: log₃ 6 ≈ 1,63.",
    nar: [
      "Rekursivt program i oppgave 1: finn a, b og k, sammenlign bᵏ med a og velg tilfelle.",
      "Mestermetoden gjelder ikke for T(n−1). Kall på n−1 med konstant arbeid gir Θ(n). To kall på n−1 gir Θ(2ⁿ), som Hanoi.",
      "Rekursjon passer når metoden kaller seg selv flere ganger: trær, splitt og hersk, quicksort og flettesortering.",
    ],
    feller: [
      "a er antall rekursive kall, ikke antall ulike argumenter. To kall på n/4 gir a = 2.",
      "k = 0 når metoden ikke har løkker (bare konstant arbeid). Da er bᵏ = 1.",
      "Et kall med n/2 som ikke er rekursivt, men bare regner x*n, er Θ(1) (2024H 1d).",
      "Se hvilken parameter som styrer basis. Er det m som deles (m/4) og n bare sendes videre, er m variabelen i rekurrensen (2013H 1b).",
      "Glem ikke basis. Uten basis, eller med et trinn som ikke kommer nærmere basis, får vi uendelig rekursjon.",
      "Dyp rekursjon (n−1 per kall) kan sprenge stakken selv om kjøretiden er grei.",
    ],
    begreper: [
      ["Basis", "Tilfellet som løses direkte uten rekursjon, for eksempel if (n == 1) return 1."],
      ["Rekursjonstrinn", "Problemet deles i ett eller flere enklere delproblemer, som løses med rekursive kall."],
      ["Rekurrens", "Kjøretid uttrykt ved seg selv, for eksempel T(n) = 2T(n/2) + n."],
      ["Mestermetoden", "T(n) = aT(n/b) + cnᵏ. bᵏ < a: Θ(n^(log_b a)). bᵏ = a: Θ(nᵏ log n). bᵏ > a: Θ(nᵏ)."],
    ],
    eksamen: [
      ["2025H 1c", "To kall på n/4 og en løkke over n: a = 2, b = 4, k = 1. 4¹ > 2 gir Θ(n)."],
      ["2025H 1d", "prog_d(n−1, x) + x: ett kall på n−1, ikke mestermetoden. Θ(n)."],
      ["2024H 1c", "Kall på n/3, n/2 og n/3 (trykkfeil, utenfor pensum). Løsningsforslaget godtok et hvilket som helst rimelig resonnement."],
      ["2019H 6c", "Dobbel løkke over n og ett kall på n/2: a = 1, b = 2, k = 2. 2² > 1 gir Θ(n²)."],
      ["2019H 6d", "Fire kall på n/2 og konstant arbeid: a = 4, b = 2, k = 0. 2⁰ < 4 gir Θ(n^(log₂ 4)) = Θ(n²)."],
      ["2018H 6c–d", "c: løkke over n og ett kall på n/2 gir Θ(n). d: ett kall uten løkke, men basis er x > 0 og x deles på 3, så svaret er Θ(log x). Se etter hvilken parameter som avgjør når rekursjonen stopper."],
      ["2014H 1c", "Løkke over m og to kall på m/2: Θ(m log m)."],
      ["2013H 1b og 1d", "b: fire kall på m/4 og løkke over m gir Θ(m log m). d: fire kall på z/2 og dobbel løkke over z gir Θ(z² log z)."],
      ["2015H 1h", "Vis at quickselect er O(n): T(n) = T(n/2) + cn, a = 1, b = 2, k = 1, 2¹ > 1."],
      ["Eldre", "x * prog_d(n/2, x): a = 1, b = 2, k = 0, så bᵏ = a og svaret er Θ(log n). Seks kall på n/3 i en løkke med fast antall runder: Θ(n^(log₃ 6))."],
    ],
    svar:
      "Skriv opp rekurrensen. Begrunn a, b og k ut fra koden, sammenlign bᵏ med a og oppgi tilfellet. Skriv svaret med Θ.",
  },

  // ───────────── 2 Sortering ─────────────
  {
    slug: "sortering",
    del: 2,
    tittel: "Enkle sorteringer, flettesortering og shellsort",
    vekt: 2,
    forelesning: "Sortering",
    side: 49,
    kapittel: "3.3–3.8 Innsettingssortering til flettesortering",
    kjerne:
      "Boblesortering, velgesortering og innsettingssortering er enkle, men kvadratiske. Sorteringsalgoritmer som bare bytter naboer er Θ(n²) i snitt. Hvert nabobytte retter nemlig bare én invertering, og en tilfeldig tabell har n(n−1)/4 inverteringer. Innsettingssortering setter ett og ett element på plass blant de sorterte, og er rask på små og nesten sorterte data. Derfor brukes den som hjelpealgoritme i quicksort og introsort. Flettesortering deler tabellen i to, sorterer halvdelene rekursivt og fletter dem sammen ved å plukke det minste fra hver halvdel. Den er alltid Θ(n log n), men trenger en ekstra tabell. Shellsort er innsettingssortering med avstand s mellom elementene som sammenlignes, og s krymper for hver runde.",
    kjoretider: [
      ["Boblesortering (forelesningens kode)", "Θ(n²)", "Θ(n²)", "Θ(n²)"],
      ["Velgesortering", "Θ(n²)", "Θ(n²)", "Θ(n²)"],
      ["Innsettingssortering", "Θ(n)", "Θ(n²)", "Θ(n²)"],
      ["Flettesortering", "Θ(n log n)", "Θ(n log n)", "Θ(n log n)"],
      ["Shellsort", "–", "avhenger av s-følgen", "avhenger av s-følgen"],
    ],
    merk:
      "Shellsort står ikke i forelesningene, men i boka og cheatsheetet: start med s = n/2 og del deretter s på 2,2. Innsettingssortering er stabil. Det er også flettesortering slik den er skrevet i forelesningen (t[j] <= t[k]).",
    nar: [
      "Innsettingssortering: små tabeller (ca. 10–150 elementer) og data som nesten er sortert. Den sorterer også de små restintervallene i quicksort.",
      "Flettesortering: når du trenger garantert n log n og har ekstra plass. Den kan også sortere data som ikke får plass i minnet.",
      "Boble- og velgesortering har ingen praktisk fordel. De er greie å forstå og å tracke.",
    ],
    feller: [
      "Innsettingssortering er Θ(n) på sortert input og Θ(n²) på baklengs input. Si hvilket tilfelle du mener.",
      "Flettesortering er ikke in-place. Ekstra plass er Θ(n).",
      "«Kvadratisk» gjelder nabobytte i snitt, ikke bare i verste tilfelle.",
    ],
    begreper: [
      ["Invertering", "To tall som står feil i forhold til hverandre. En sortert tabell har 0, en baklengs tabell n(n−1)/2."],
      ["Stabil sortering", "Like nøkler beholder rekkefølgen de hadde. Kreves av hjelpealgoritmen i radixsortering."],
      ["In-place", "Sorterer uten en ekstra tabell av størrelse n. Quicksort og heapsort er in-place, flettesortering er det ikke."],
    ],
    kode: {
      tittel: "Innsettingssortering (forelesningen)",
      kode: `for (int j = 1; j < t.length; ++j) {
  int bytt = t[j];
  int i = j - 1;
  while (i >= 0 && t[i] > bytt) {
    t[i + 1] = t[i];
    --i;
  }
  t[i + 1] = bytt;
}`,
    },
    eksamen: [
      ["2025H 5c", "Quicksort blir raskere med innsettingssortering som hjelpealgoritme. Forklar hvordan, og hvorfor det hjelper."],
      ["2015H 5b", "Samme spørsmål: hva oppnår vi med innsettingssortering som hjelpealgoritme i quicksort? Svar: raskere sortering, fordi innsettingssortering er raskest på de små delene quicksort lager."],
      ["2014H 7a", "Hva slags kompleksitet forventer vi for shellsort? Svar: mellom O(n) og O(n²). Målt i øvingene: ca. O(n¹·¹)."],
      ["Eldre", "Heapsort og innsettingssortering er ikke de mest populære. Når kan det likevel være lurt å bruke dem?"],
      ["Eldre", "Sterke og svake sider ved quick-, innsettings-, heap- og flettesortering, og når hver av dem bør brukes."],
    ],
    svar:
      "Ha en tabell over kjøretidene på arket. Begrunn med egenskaper: innsettingssortering er enkel, har ingen rekursjon og er rask for små n. Flettesortering er garantert n log n, men trenger plass.",
  },
  {
    slug: "quicksort",
    del: 2,
    tittel: "Quicksort, dual pivot og introsort",
    vekt: 5,
    forelesning: "Sortering",
    side: 58,
    kapittel: "3.9 Quicksort",
    kjerne:
      "Quicksort velger et delingstall (pivot). Mindre verdier legges til venstre for det, større til høyre, og delingstallet står da på rett plass. De to sidene sorteres rekursivt. I forelesningens versjon velger median3sort medianen av første, midterste og siste element, og sorterer de tre. splitt bytter pivot inn på plass h−1, og lar iv og ih gå mot hverandre fra v og h−1. Elementer som står på feil side byttes, og til slutt byttes pivot inn på plass iv. Intervaller med tre eller færre elementer sorteres med median3sort alene. Snittet er Θ(n log n). Ved skjevdeling, der bare ett element havner på den ene siden, blir det O(n²). Dual pivot quicksort bruker to delingstall p1 ≤ p2 og deler i tre: mindre enn p1, mellom p1 og p2, og større enn p2. Er p1 = p2, trenger ikke midten sorteres. Den har vært i Java siden Java 7 (2009) og er 10–20 % raskere i praksis. Introsort bruker quicksort, men bytter til heapsort hvis rekursjonen blir dypere enn 2·log₂ n, og til innsettingssortering for små intervaller.",
    kjoretider: [
      ["Quicksort", "Θ(n log n)", "Θ(n log n)", "O(n²)"],
      ["Dual pivot quicksort", "Θ(n log n)", "Θ(n log n)", "O(n²)"],
      ["Introsort", "Θ(n log n)", "Θ(n log n)", "Θ(n log n)"],
    ],
    merk: "Verste tilfelle: T(n) = n + T(n−1). Snitt: T(n) = n + 2T(n/2).",
    nar: [
      "Standardvalget når du vil sortere raskt og ikke trenger garantier. Det er den raskeste sorteringen i praksis.",
      "Trenger du garantert n log n: bruk introsort, eller heapsort hvis rekursjonen blir for dyp.",
      "Små restintervaller (ca. 10–150, introsort bruker 16–50) sorteres med innsettingssortering.",
    ],
    feller: [
      "Pivot fra første eller siste plass på sortert input gir skjevdeling og n². Løsning: midterste element eller median av 3.",
      "Mange like nøkler gir skjevdeling hvis alle like havner på samme side. Bruk < og > i de indre løkkene, ikke <= og >=. Da stopper begge pekerne på like verdier, og de like fordeles på begge sider. Dual pivot eller treveis quicksort løser det også.",
      "Skjevdeling med 0 elementer på den ene siden kan gi evig løkke. median3sort garanterer minst ett lite og ett stort tall.",
      "For dyp rekursjon kan krasje programmet. Bytt til heapsort, eller kall rekursivt på den minste delen og løkk på den største.",
      "Quicksort er ikke stabil.",
      "Quickselect (2015H) bruker splitt fra quicksort, men rekurserer bare på én side. Snittet blir T(n) = T(n/2) + n = O(n), ikke n log n.",
    ],
    begreper: [
      ["Delingstall (pivot)", "Verdien tabellen deles rundt. Den står på rett plass etter splitt."],
      ["Median-av-3", "Bruk medianen av første, midterste og siste element som pivot. Unngår n² på sortert input."],
      ["Skjevdeling", "Splitt gir én tom (eller nesten tom) side. Gjentas det, blir kjøretiden n²."],
      ["Dual pivot", "To delingstall gir tre deler. Færre sammenligninger og mindre rekursjon, og cacheeffekter skjuler ekstraarbeidet."],
      ["Introsort", "Quicksort som overvåker rekursjonsdybden (maks 2 log₂ n) og bytter til heapsort. Små intervaller går til innsettingssortering."],
    ],
    kode: {
      tittel: "median3sort og splitt (forelesningen)",
      kode: `int median3sort(int[] t, int v, int h) {
  int m = (v + h) / 2;
  if (t[v] > t[m]) bytt(t, v, m);
  if (t[m] > t[h]) {
    bytt(t, m, h);
    if (t[v] > t[m]) bytt(t, v, m);
  }
  return m;
}

int splitt(int[] t, int v, int h) {
  int iv, ih;
  int m = median3sort(t, v, h);
  int dv = t[m];
  bytt(t, m, h - 1);
  for (iv = v, ih = h - 1;;) {
    while (t[++iv] < dv) ;
    while (t[--ih] > dv) ;
    if (iv >= ih) break;
    bytt(t, iv, ih);
  }
  bytt(t, iv, h - 1);
  return iv;
}

void quicksort(int[] t, int v, int h) {
  if (h - v > 2) {
    int delepos = splitt(t, v, h);
    quicksort(t, v, delepos - 1);
    quicksort(t, delepos + 1, h);
  } else median3sort(t, v, h);
}`,
    },
    eksamen: [
      ["2025H 5a", "Forklar kort hvordan quicksort virker."],
      ["2025H 5b", "Hva går galt med en dårlig quicksort på data med mange duplikater, og på data som er sortert fra før? Hvordan unngår vi det?"],
      ["2025H 5c", "Innsettingssortering som hjelpealgoritme: hvordan og hvorfor."],
      ["2024H 5a", "Forklar kort hvordan dual pivot quicksort virker."],
      ["2024H 5c", "Sammenlign heapsort og quicksort: gode og dårlige sider."],
      ["2015H 1g–i", "Quickselect: quicksort som bare kaller seg selv på den delen som inneholder posisjon k. Demonstrer på 25, 13, 5, 31, 19, 8, 12, 10, 21, 4 (finn de 5 minste), og vis at den er O(n)."],
      ["2014H 7c", "Forklar kort hvordan quicksort virker, og demonstrer på 3, 9, 6, 7, 8, 2, 1, 5."],
      ["Eldre", "Når vi implementerer quicksort, er det lett å gjøre feil som gir unødvendig dårlig ytelse. Fortell om slike problemer og hvordan de unngås."],
    ],
    svar:
      "Forklar i rekkefølge: velg pivot, del i små og store, pivot står på rett plass, sorter delene rekursivt, og stopp ved størrelse under 2. Forklar feller med årsak (skjevdeling), følge (n² og dyp rekursjon) og tiltak.",
  },
  {
    slug: "tellesortering",
    del: 2,
    tittel: "Tellesortering, radix og nedre grense",
    vekt: 2,
    forelesning: "Sortering",
    side: 67,
    kapittel: "3.10–3.12 Nedre grenser, tellesortering og radiks",
    kjerne:
      "Alle sammenligningsbaserte sorteringer kan tegnes som et binært beslutningstre der hver sammenligning er en node. En tabell med n tall har n! mulige rekkefølger, og hver av dem er et endepunkt i treet. Et tre med høyde h har maks 2ʰ endepunkter, så 2ʰ ≥ n! gir h ≥ log₂(n!) ∈ Θ(n log n). Derfor kan ingen sammenligningsbasert sortering bli raskere enn Ω(n log n). Tellesortering sammenligner ikke. Den bruker tallene som indeks i en hjelpetabell: 1) tell hvor mange det er av hvert tall, 2) regn om til hvor mange som er ≤ hvert tall, 3) plasser hvert tall på rett plass bakfra. Den er stabil og Θ(n + k), men fungerer bare for heltall i et intervall 0..k. Radixsortering deler nøkkelen i «sifre» og sorterer stabilt på minst signifikante siffer først, deretter det nest minst signifikante, og så videre.",
    kjoretider: [
      ["Sammenligningsbasert sortering (nedre grense)", "–", "Ω(n log n)", "Ω(n log n)"],
      ["Tellesortering", "Θ(n + k)", "Θ(n + k)", "Θ(n + k)"],
      ["Radixsortering (med tellesortering)", "O(s·n)", "O(s·n)", "O(s·n)"],
    ],
    merk: "k er største verdi, s er antall sifre i nøkkelen. Tellesortering slår n log n når k < n log n. Radix er best når s·n ≤ n log₂ n.",
    nar: [
      "Tellesortering: mange heltall i et smalt intervall, for eksempel alder eller karakterer.",
      "Radixsortering: nøkler med stor spredning som kan deles i sifre, som lange heltall og strenger.",
    ],
    feller: [
      "Tellesortering fungerer ikke for desimaltall. 5,4 og 5,3 vil få samme indeks og kan komme i feil rekkefølge (eldre eksamen).",
      "Stor k (stor spredning) gjør tellesortering dyr i både tid og plass.",
      "Radix må bruke en stabil hjelpealgoritme, ellers ødelegges rekkefølgen fra forrige siffer.",
      "Den nedre grensen gjelder bare sammenligningsbasert sortering. Telle- og radixsortering kan slå den.",
      "Ingen sortering kan bli raskere enn Ω(n), heller ikke tellesortering. Den må lese hvert tall minst én gang.",
    ],
    begreper: [
      ["Beslutningstre", "Binærtre der hver node er en sammenligning og hvert endepunkt en mulig rekkefølge. Høyden gir antall sammenligninger."],
      ["Tellesortering", "Teller forekomster i en hjelpetabell indeksert med nøkkelen. Stabil, Θ(n + k)."],
      ["Radixsortering", "Sorterer siffer for siffer fra det minst signifikante, med en stabil hjelpealgoritme."],
    ],
    eksamen: [
      ["2015H 5a", "Kan en algoritme sortere heltall asymptotisk raskere enn O(n)? Svar: nei. Den må se på alle tallene, for et tall som hoppes over kan stå feil."],
      ["2014H 7b", "Kan en sorteringsalgoritme være O(√n)? Svar: nei, av samme grunn. Enhver sortering må se på alle n elementene."],
      ["Eldre", "Tellesortering egner seg ikke for desimaltall (float/double). Hvorfor ikke?"],
    ],
    svar: "Forklar at nøkkelen brukes som tabellindeks. Derfor må nøklene være heltall i et begrenset intervall.",
  },

  // ───────────── 3 Datastrukturer ─────────────
  {
    slug: "lister",
    del: 3,
    tittel: "Lister, kø og stakk",
    vekt: 1,
    forelesning: "Lister, kø og stakk",
    side: 77,
    kapittel: "4 Liste og 5 Kø og stakk",
    kjerne:
      "En liste har elementer i en rekkefølge. Den kan implementeres som tabell eller som lenket liste. I en usortert tabell legger vi til bakerst i O(1). Vi fjerner i O(1) ved å flytte det siste elementet inn i hullet. Å finne en gitt verdi er O(n), og i en sortert tabell O(log n) med binærsøk. En enkeltlenket liste har noder med neste-referanse og et hode. En dobbeltlenket liste har også forrige-referanse, og da kan vi fjerne en node vi har referanse til i O(1). Kø (FIFO) setter inn bakerst og tar ut fremst. Med enkeltlenket liste med hode og hale er begge operasjonene O(1). Med sirkulær tabell flytter start og slutt seg rundt med (indeks + 1) % lengde. Stakk (LIFO) setter inn og tar ut øverst. Begge er O(1) med lenket liste (bare hode) eller tabell (bakerst).",
    kjoretider: [
      ["Usortert tabell: legg til bakerst", "Θ(1)", "Θ(1)", "O(n) ved utvidelse"],
      ["Usortert tabell: finn verdi", "Θ(1)", "O(n)", "O(n)"],
      ["Sortert tabell: finn verdi (binærsøk)", "Θ(1)", "O(log n)", "O(log n)"],
      ["Sortert tabell: sett inn / fjern", "Θ(1)", "O(n)", "O(n)"],
      ["Lenket liste: sett inn fremst", "Θ(1)", "Θ(1)", "Θ(1)"],
      ["Lenket liste: finn posisjon/verdi", "Θ(1)", "O(n)", "O(n)"],
      ["Kø og stakk (riktig implementert)", "Θ(1)", "Θ(1)", "Θ(1)"],
    ],
    merk: "ArrayList som dobler størrelsen ved utvidelse, får O(1) i snitt for å legge til bakerst.",
    nar: [
      "Tabell: direkte oppslag på posisjon. Bruker ikke plass på referanser.",
      "Lenket liste: innsetting og uttak andre steder enn bakerst, antall som varierer mye, eller flytting av hele kjeder i O(1).",
      "Kø: BFS, nivåordentraversering, prosesskøer. Stakk: metodekall, DFS uten rekursjon.",
    ],
    feller: [
      "Kø i vanlig tabell gir O(n) uttak fremst, fordi alle må flyttes. Bruk sirkulær tabell.",
      "Å fjerne en node i en enkeltlenket liste krever forgjengeren. Uten den blir det O(n) å finne den.",
      "En sirkulær tabell må ikke overfylles. Hold styr på antall elementer.",
    ],
    begreper: [
      ["FIFO / LIFO", "First in, first out (kø) og last in, first out (stakk)."],
      ["Sirkulær tabell", "Kø i tabell der start og slutt går rundt med modulo, så både inn og ut er O(1)."],
      ["Dummy-node", "En ekstra node først i lista, så vi slipper spesialtilfellet «tom liste»."],
    ],
    eksamen: [["–", "Ikke spurt om direkte i settene vi har. Kø og stakk brukes inne i BFS, DFS og traversering."]],
    svar: "Begrunn hver kjøretid med hva som må flyttes eller letes gjennom.",
  },
  {
    slug: "traer",
    del: 3,
    tittel: "Trær, binære søketrær og B-trær",
    vekt: 3,
    forelesning: "Trær",
    side: 111,
    kapittel: "6 Trær",
    kjerne:
      "Et tre har ei rot, og alle noder unntatt rota har én forelder. Noder uten barn er løvnoder, de andre er indre noder. Dybden til en node er antall lenker opp til rota (rota har dybde 0). Høyden er antall lenker ned til den fjerneste noden i subtrærne, og treets høyde er rotas høyde. Det finnes fire traverseringer: 1) Preorden: noden, venstre, høyre. 2) Inorden: venstre, noden, høyre. 3) Postorden: venstre, høyre, noden. 4) Nivåorden: med kø, generasjon for generasjon. I et binært søketre har venstre subtre mindre nøkler og høyre subtre større. Søk og innsetting går nedover fra rota. Sletting har tre tilfeller: 1) Ingen barn: fjern noden. 2) Ett barn: erstatt noden med barnet. 3) To barn: erstatt med neste i sorteringsrekkefølgen, altså minste node i høyre subtre. Kjøretiden er proporsjonal med høyden: log₂ n i et balansert tre, n hvis treet har blitt som en liste. B-trær har mange nøkler per node (n−1 til 2n−1, unntatt rota), og nodestørrelsen følger diskblokka. Treet er alltid balansert og har få nivåer.",
    kjoretider: [
      ["BST: søk / sett inn / slett", "Θ(1)", "O(log n)", "O(n)"],
      ["Balansert tre (AVL, rødsvart)", "Θ(1)", "O(log n)", "O(log n)"],
      ["B-tre: søk", "–", "O(log n)", "O(log n)"],
      ["Traversering (alle)", "Θ(n)", "Θ(n)", "Θ(n)"],
    ],
    nar: [
      "BST: indeks med søk på «større, mindre, lik», og sortert utskrift med inorden.",
      "Postorden: når svaret avhenger av subtrærne, for eksempel høyde. Preorden: foreldre før barn, for eksempel stamtavle.",
      "B-tre: databaseindekser og filsystemer der data ligger på disk. Få nivåer gir få diskaksesser.",
    ],
    feller: [
      "Sortert input til et vanlig BST gir et tre som er en lenket liste, og O(n) per operasjon.",
      "Sletting med to barn: bruk minste i høyre subtre, og husk at den kan ha et høyre barn som må flyttes opp.",
      "Høyde og dybde teller lenker, ikke noder. Et tre med bare rota har høyde 0, og et tomt tre har høyde −1 i forelesningens kode.",
    ],
    begreper: [
      ["Høyde", "Antall lenker fra noden ned til den fjerneste noden i subtrærne. Treets høyde er rotas høyde."],
      ["Dybde", "Antall lenker mellom noden og rota. Rota har dybde 0."],
      ["Binært søketre", "Alle i venstre subtre er mindre, alle i høyre er større. Inorden gir sortert rekkefølge."],
      ["B-tre", "Søketre med mange nøkler per node (n−1 til 2n−1). En indre node har ett barn mer enn nøkler, og treet holdes balansert."],
    ],
    eksamen: [
      ["2019H 4b", "Sett 2, 4, 1, 3, 7, 0, 9 inn i et binært søketre, og tegn treet etter hvert tall. Det finnes bare én riktig løsning."],
      ["2018H 4b", "Samme oppgave med 2, 4, 1, 3, 7, 6."],
      ["Eldre", "Sett tallene 5, 7, 1, 0, 8, 6, 2 inn i et binært søketre, og tegn treet etter hvert tall."],
      ["Eldre", "Tegn et binærtre med fire noder der inorden og postorden gir samme rekkefølge."],
    ],
    svar: "Tegn treet etter hver innsetting, med ett tre per steg. Ved traversering skriver du rekkefølgen og sier hvilken regel du har brukt.",
  },
  {
    slug: "heap",
    del: 3,
    tittel: "Heap, heapsort og prioritetskø",
    vekt: 5,
    forelesning: "Heap og prioritetskø",
    side: 139,
    kapittel: "7 Heapstrukturen og prioritetskøer",
    kjerne:
      "En heap er et komplett binærtre: alle nivåer er fulle, unntatt det nederste, som fylles fra venstre. I en maxheap er hver node ≥ barna, i en minheap ≤ barna. Den lagres i en tabell. Rota står på indeks 0, node k har barn på 2k+1 og 2k+2 og forelder på (k−1)/2. Høyden er alltid ⌊log₂ n⌋. Grunnoperasjonene: 1) fiks_heap(i) bytter noden med det største barnet til den står riktig. 2) lag_heap kjører fiks_heap på alle indre noder bakfra, fra n/2−1 til 0, og bruker Θ(n). 3) hent_maks tar ut rota, flytter den siste noden opp som rot og kjører fiks_heap. 4) sett_inn legger noden bakerst og flytter den opp mens den er større enn forelderen. Heapsort lager først en heap. Deretter kjører den hent_maks n ganger og legger hvert maksimum bakerst i tabellen, slik at sorteringen skjer in-place. En prioritetskø henter alltid elementet med høyest prioritet. Med heap tar uthenting, innsetting og prioritetsendring O(log n).",
    kjoretider: [
      ["fiks_heap / hent_maks", "Θ(1)", "O(log n)", "O(log n)"],
      ["Sett inn / endre prioritet", "Θ(1)", "O(log n)", "O(log n)"],
      ["lag_heap", "Θ(n)", "Θ(n)", "Θ(n)"],
      ["Heapsort", "O(n log n)", "O(n log n)", "O(n log n)"],
      ["PQ som usortert tabell: hent min / sett inn", "–", "O(n) / Θ(1)", "O(n) / Θ(1)"],
    ],
    merk: "Fibonacci-heap: sett inn Θ(1), endre prioritet Θ(1) amortisert og hent O(log n) amortisert. Den er komplisert og brukes lite.",
    nar: [
      "Heapsort: når du trenger garantert O(n log n) og ikke har plass til flettesortering, eller som nødutgang i introsort.",
      "Prioritetskø: Dijkstra og Prim (nærmeste node først), Huffman (to minste først) og prosessplanlegging i operativsystemer.",
      "Usortert tabell som PQ: når prioriteten endres veldig ofte og uthenting er sjelden, for eksempel Dijkstra på tette grafer (O(N²)).",
    ],
    feller: [
      "Heapsort er in-place og har ingen n²-tilfelle, men en høyere konstant faktor. Den er lite cachevennlig og vanligvis tregere enn quicksort.",
      "lag_heap er Θ(n), ikke n log n, selv om den kaller fiks_heap n/2 ganger.",
      "Minheap og maxheap: les oppgaven. 2025H og 2019H ba om minheap, 2018H om maxheap.",
      "Ved innsetting flytter du opp ved å bytte med forelderen, ikke med søsken.",
      "Heap er ikke sortert. Bare rota er garantert minst eller størst.",
    ],
    begreper: [
      ["Komplett binærtre", "Fullt på alle nivåer unntatt det nederste, som fylles fra venstre. Gjør at treet kan lagres i en tabell uten hull."],
      ["Heapegenskapen", "Maxheap: node ≥ barna. Minheap: node ≤ barna."],
      ["fiks_heap", "Forutsetter at subtrærne er heaper. Skyver rota ned ved å bytte med det største (maxheap) barnet."],
      ["Prioritetskø", "Abstrakt datatype som henter ut elementet med høyest prioritet. Heap er den vanlige implementasjonen."],
    ],
    kode: {
      tittel: "fiks_heap og lag_heap (forelesningen, maxheap)",
      kode: `int venstre(int i) { return (i << 1) + 1; }
int over(int i)    { return (i - 1) >> 1; }

void fiks_heap(int i) {
  int m = venstre(i);
  if (m < len) {
    int h = m + 1;
    if (h < len && node[h] > node[m]) m = h;
    if (node[m] > node[i]) {
      bytt(node, i, m);
      fiks_heap(m);
    }
  }
}

void lag_heap() {
  int i = len / 2;
  while (i-- > 0) fiks_heap(i);
}`,
    },
    eksamen: [
      ["2025H 2a", "Bygg en minheap ved å sette inn 5, 3, 2, 6, 1, 4 ett om gangen. Vis heapen etter hvert tall."],
      ["2025H 2b", "Fordeler og ulemper med heapsort."],
      ["2025H 2c", "Prioritetskø med heap eller usortert tabell: kjøretid for endre prioritet, legge til og fjerne minste."],
      ["2025H 2d", "Hva kan prioritetskøer brukes til?"],
      ["2024H 5b–c", "Fortell hvordan heapsort virker, og sammenlign med quicksort."],
      ["2019H 4a", "Sett 2, 4, 1, 3, 7, 0, 9 inn i en minheap, og tegn heapen etter hvert tall. Svar: [0, 3, 1, 4, 7, 2, 9]."],
      ["2018H 4a", "Sett 2, 4, 1, 3, 7, 6 inn i en maxheap, og tegn heapen etter hvert tall."],
      ["2015H 1c–f", "Finn de N største av K sorterte lister: legg det største fra hver liste i en maxheap, hent ut og legg inn neste fra samme liste. O(N log K). Alle K·N tall i én heap: O(KN + N log N)."],
      ["2013H 4", "Prioritetskø som usortert tabell, heap eller Fibonacci-heap: fordeler og ulemper. Svar: tabell er enkel med endring i O(1), men henter i O(n). Heap henter og endrer i O(log n). Fibonacci-heap endrer i O(1), men er komplisert."],
      ["Eldre", "Sett 5, 7, 1, 0, 8, 6, 2 inn i en maxheap."],
    ],
    svar:
      "Ved innsetting tegner du treet (eller tabellen) etter hvert tall og viser hvert bytte oppover. Ved heapsort forklarer du lag_heap, at hent_maks gjentas og at maks legges bakerst. Ta med kjøretid og plass.",
  },
  {
    slug: "hash",
    del: 3,
    tittel: "Hashtabeller",
    vekt: 3,
    forelesning: "Hashtabeller",
    side: 153,
    kapittel: "8 Hashtabeller",
    kjerne:
      "En hashtabell gjør nøkler som ikke kan brukes som indeks (strenger, desimaltall, spredte heltall) om til en tabellindeks via en hashfunksjon. Da finner vi elementer i Θ(1). Lastfaktoren er α = n/m. Hashfunksjoner: 1) Restdivisjon: h(k) = k mod m. Den virker best når m er et primtall. Med m = 2ˣ eller 10ˣ avhenger svaret bare av de siste bitene eller sifrene. 2) Multiplikativ: h(k) = ⌊m(kA − ⌊kA⌋)⌋ med A ≈ (√5 − 1)/2. Den virker for alle m, og for m = 2ˣ kan den beregnes raskt med heltall og skift. Strenger gjøres om til tall ved å vekte tegnene ulikt, for eksempel hash = 7·hash + tegn. Kollisjoner kan håndteres på tre måter: 1) Lenkede lister, der hver plass er et listehode og α > 1 er mulig. 2) Åpen adressering, der vi prøver andre plasser i en fast probesekvens. 3) Avvisning. Åpen adressering har tre varianter: 1) Lineær probing (h + i) mod m. 2) Kvadratisk probing (h + k₁i + k₂i²) mod m. 3) Dobbel hashing (h₁ + i·h₂) mod m, som er best.",
    kjoretider: [
      ["Oppslag / innsetting (god hash, lav α)", "Θ(1)", "Θ(1)", "O(n)"],
      ["Lenkede lister: søk", "Θ(1)", "O(1 + n/m)", "O(n)"],
      ["Åpen adressering: innsetting", "Θ(1)", "(1/α)·ln(1/(1−α))", "O(n)"],
      ["Åpen adressering: mislykket søk", "Θ(1)", "1/(1−α)", "O(n)"],
    ],
    merk: "Mislykket søk ved α = 0,5: 2 forsøk. Ved 0,75: 4. Ved 0,9: 10. Ved 0,99: 100. Ha 20–25 % overhead.",
    nar: [
      "Rask gjenfinning på nøkkel: databaseindekser, symboltabeller i kompilatorer, stavekontroll og Javas HashMap.",
      "Lenkede lister: når antallet er ukjent eller tabellen kan bli overfylt.",
      "Dobbel hashing: åpen adressering uten lange kollisjonskjeder.",
    ],
    feller: [
      "h₂ bestemmer hoppet, ikke en alternativ posisjon. Den skal beregnes fra nøkkelen, ikke fra h₁(k) eller posisjonen. Ellers kolliderer de samme nøklene igjen. 2019H-sensor trakk mange for akkurat dette.",
      "Nøkkelen trenger ikke være et primtall. Det er tabellstørrelsen m som skal være det (2019H).",
      "k mod m kan bli 0 og kan derfor ikke være hopplengde (2013H 2).",
      "h₂ må aldri bli 0, og h₂ og m må være relativt primiske. Ellers kan probesekvensen ikke nå alle plasser.",
      "Sum av unicodeverdier gir dårlig spredning og samme hash for anagrammer, som «udugelig» og «ugudelig».",
      "Restdivisjon med m = 100 på postnumre som slutter på 0 gir mange kollisjoner (eldre eksamen).",
      "Kvadratisk probing kan gå i løkke uten å finne ledig plass, med mindre k₁ = k₂ = 1 og m er en toerpotens.",
      "(h₁ + i·h₂) kan flyte over i int. Legg heller til h₂ og ta mod m for hvert forsøk.",
    ],
    begreper: [
      ["Lastfaktor α", "α = n/m. Full tabell: α = 1. Overfylt (bare mulig med lenkede lister): α > 1."],
      ["Kollisjon", "Ulike nøkler hasher til samme plass."],
      ["Probesekvens", "Den systematiske rekkefølgen av plasser vi prøver ved kollisjon, slik at elementer kan finnes igjen."],
      ["Dobbel hashing", "probe = (h₁(k) + i·h₂(k)) mod m. Nøkler som kolliderer i h₁, får ulike hopp fra h₂."],
      ["Primærklynging", "Lineær probing lager lange sammenhengende kjeder som alle i området må gå gjennom."],
    ],
    eksamen: [
      ["2024H 2a", "5 millioner personer, oppslag på navn: hvordan gjøre navn om til tall? Svar: vektet sum av tegnenes unicodeverdier, for eksempel gang med 7 og legg til neste tegn."],
      ["2024H 2b", "Foreslå tabellstørrelse og hashfunksjoner for dobbel hashing, med begrunnelse. Svar: ca. 7,2 mill. Enten primtall p med h₁ = k mod p og h₂ = k mod (p−1) + 1, eller toerpotens 2²³ med multiplikativ h₁ og h₂ = (2k+1) mod t."],
      ["2019H 7", "968 postnumre i Nord-Norge med dobbel hashing: foreslå hashfunksjoner og tabellstørrelse. Svar: primtall 1151 eller 1171 med h₁ = x mod p og h₂ = x mod (p−1) + 1, eller 1024 med multiplikativ h₁ og h₂ = 2|x| + 1. 971 er for fullt, 1583 sløser plass."],
      ["2013H 2", "Velg to av k mod m, k mod (m−1) + 1 og (2|k| + 1) mod m til dobbel hashing, og si hvilket krav de stiller til m. Svar: de to første, med m et primtall. Andre og tredje som hopplengde krever primtall eller toerpotens."],
      ["Eldre", "Postnumre i tabell med størrelse 100, mange slutter på 0. Er restdivisjon lurt?"],
    ],
    svar:
      "Begrunn hvert valg: h₁ sprer over hele tabellen. h₂ er aldri 0 og har ingen felles faktor med m. Nøkler som kolliderer i h₁, kolliderer ikke nødvendigvis i h₂. Oppgi tabellstørrelse med ca. 20 % overhead.",
  },

  // ───────────── 4 Grafer ─────────────
  {
    slug: "grafer",
    del: 4,
    tittel: "BFS, DFS, topologisk sortering og SCC",
    vekt: 5,
    forelesning: "Grafteori: uvektede grafer",
    side: 169,
    kapittel: "9.1–9.6 Grafer, BFS, DFS, topologisk sortering og SCC",
    kjerne:
      "En graf har N noder og K kanter. Den kan være rettet eller urettet, og vektet eller uvektet. Det finnes to representasjoner. Nabotabellen Kant[N][N] bruker N² plass og sjekker om to noder er naboer i O(1). Nabolisten lagrer bare kantene som finnes, og gjør det lett å finne kantene ut fra en node. Bredde-først-søk (BFS) bruker kø. Den finner først naboene, så naboenes naboer, og gir korteste vei målt i antall kanter i en uvektet graf. Dybde-først-søk (DFS) følger én vei så langt som mulig og går tilbake når det står fast. Den er rekursiv. Topologisk sortering finner en rekkefølge der a kommer før b for hver kant a → b. Algoritmen kjører DFS, og hver gang en node er ferdig behandlet, lenkes den inn først i resultatlista. Det går bare når grafen er asyklisk. En sterkt sammenhengende komponent (SCC) er en maksimal del av en rettet graf der alle noder har vei til alle de andre. Komponentene finnes slik: 1) Kjør DFS til alle noder er funnet, og lag en liste der de sist ferdige står først. 2) Lag den omvendte grafen. 3) Kjør DFS på den omvendte grafen med lista som startrekkefølge. Hvert DFS-tre blir en SCC.",
    kjoretider: [
      ["BFS / DFS med naboliste", "Θ(N + K)", "Θ(N + K)", "Θ(N + K)"],
      ["BFS / DFS med nabotabell", "Θ(N²)", "Θ(N²)", "Θ(N²)"],
      ["Topologisk sortering", "Θ(N + K)", "Θ(N + K)", "Θ(N + K)"],
      ["Sterkt sammenhengende komponenter", "Θ(N + K)", "Θ(N + K)", "Θ(N + K)"],
    ],
    merk: "Tallene gjelder naboliste. Med nabotabell blir alle Θ(N²).",
    nar: [
      "BFS: færrest mulig kanter, for eksempel reiserute med færrest togbytter.",
      "DFS: utforske alt, labyrinter, og som byggestein i topologisk sortering og SCC.",
      "Topologisk sortering: produksjonsplanlegging og avhengigheter.",
      "SCC: grupper av nettsider eller personer som når hverandre, og som del av andre grafalgoritmer.",
    ],
    feller: [
      "Topologisk sortering er umulig hvis grafen har en løkke. Pek på løkka (for eksempel a → c → e → a) når du forklarer hvorfor.",
      "Kan grafen sorteres topologisk, har den ingen løkker. Da er hver node sin egen SCC, så 8 noder gir 8 SCC-er.",
      "En node uten kanter, eller som bare har kanter én vei, er en egen SCC. Glem ikke K og S i flytgrafer.",
      "SCC krever at du snur kantene i andre runde. En DFS på den opprinnelige grafen i vanlig rekkefølge er ikke nok.",
      "Det finnes ofte mange gyldige topologiske rekkefølger. Sjekk ditt svar mot alle kantene.",
    ],
    begreper: [
      ["Naboliste / nabotabell", "Liste med kanter ut fra hver node (plass N + K), eller N×N-tabell (plass N²)."],
      ["Topologisk sortering", "En rekkefølge av nodene der hver kant går fra en tidligere til en senere node. Krever asyklisk graf."],
      ["Sterkt sammenhengende komponent", "En maksimal mengde noder i en rettet graf der hver node har en rettet vei til hver av de andre."],
      ["Omvendt graf", "Samme noder, alle kanter snudd. Brukes i andre runde av SCC-algoritmen og til landemerker i ALT."],
    ],
    eksamen: [
      ["2024H 4b", "Finn alle sterkt sammenhengende komponenter. Svar: 5 komponenter, K, d, a+c+e, b og S."],
      ["2024H 4d", "Sorter grafen topologisk, eller forklar hvorfor det ikke er mulig. Svar: umulig på grunn av løkka a-c-e-a."],
      ["2025H 4b", "Finn SCC-ene. Svar: bgf, ced og a."],
      ["2025H 4d", "Topologisk sortering. Svar: umulig på grunn av løkkene c-e-d-c og b-g-f-b."],
      ["2019H 7c", "Finn SCC-ene. Svar: aeb, f, c, g og d. Sensor trakk hvis bare komponenten med flere noder var med."],
      ["2018H 7d–e", "Topologisk sortering av en graf med 7 noder. En rettet graf med K kanter og N noder har en topologisk sortering: hvor mange SCC-er har den? Svar: N."],
      ["2015H 3b og 3d", "Sorter flytgrafen topologisk (for eksempel KCAEBDFS). Legg til kanten S → C og finn SCC-ene: K alene, og resten i én."],
      ["2013H 7b–c", "Topologisk sortering av to grafer, der den ene har rundturen FAIHCF. SCC-er: PRM, QONT og SUVW."],
      ["Eldre", "En graf med 8 noder kan sorteres topologisk på to måter. Hvor mange SCC-er har den? Svar: 8."],
    ],
    svar:
      "Når du skriver SCC-er, lister du alle komponentene, også de som bare har én node. Er topologisk sortering umulig, oppgir du en konkret løkke. Er den mulig, gir du rekkefølgen og sjekker den mot alle kanter.",
  },
  {
    slug: "korteste-vei",
    del: 4,
    tittel: "Korteste vei: Dijkstra og Bellman-Ford",
    vekt: 4,
    forelesning: "Grafteori: vektede grafer",
    side: 191,
    kapittel: "9.8 Korteste vei",
    kjerne:
      "Dijkstras algoritme finner korteste vei fra én startnode til alle andre når alle kantvekter er positive. Startnoden har avstand 0, alle andre ∞. Nodene ligger i en prioritetskø. Algoritmen henter den nærmeste uferdige noden og sjekker kantene ut fra den. Blir veien til en nabo kortere via denne noden, oppdateres naboens avstand og forgjenger. En node som er tatt ut av køen, er ferdig og ses ikke på igjen. Skal du bare finne veien til ett mål, kan du stoppe når målet tas ut av køen, men ikke når det blir funnet første gang. Bellman-Ford tåler negative kanter, så lenge det ikke finnes negative rundturer. Den går gjennom alle K kantene N−1 ganger. Gir en runde til fortsatt forbedring, finnes det en negativ rundtur. Floyd-Warshall finner korteste vei mellom alle par med tre nøstede løkker, Θ(N³). I en uvektet graf gir BFS korteste vei.",
    kjoretider: [
      ["Dijkstra med heap", "–", "O((N + K) log N)", "O((N + K) log N)"],
      ["Dijkstra med usortert tabell", "–", "O(N²)", "O(N²)"],
      ["Dijkstra med sortert tabell", "–", "O(KN)", "O(KN)"],
      ["Dijkstra med Fibonacci-heap", "–", "O(N log N + K)", "O(N log N + K)"],
      ["Bellman-Ford", "Θ(NK)", "Θ(NK)", "Θ(NK)"],
      ["Floyd-Warshall (alle til alle)", "Θ(N³)", "Θ(N³)", "Θ(N³)"],
    ],
    merk: "Heap: N uthentinger og opptil K prioritetsendringer à O(log N). Usortert tabell: N uthentinger à O(N), og endringer i O(1).",
    nar: [
      "Dijkstra med heap: glisne grafer der K er proporsjonal med N, som veinett. Gir O(N log N).",
      "Dijkstra med usortert tabell: tette grafer der K ≈ N². Da er N² bedre enn N² log N.",
      "Bellman-Ford: når grafen har negative kanter, eller for å oppdage negative rundturer.",
      "Floyd-Warshall: når du trenger avstanden mellom alle par.",
    ],
    feller: [
      "Dijkstra gir feil svar med negative kanter. Den regner en node som ferdig når den tas ut av køen, men en negativ kant senere kan gi en kortere vei dit.",
      "Ved tracing: en node kan få ny avstand flere ganger før den tas ut. Skriv opp avstand og forgjenger for hver endring.",
      "Noder som ikke kan nås, har avstand ∞. Si det eksplisitt (2025H 4c: f, g og b kan ikke nås fra a. 2019H 7b: b og d kan ikke nås fra c).",
      "Stopp når målnoden tas ut av køen. Den første veien som finnes, er ikke nødvendigvis den korteste.",
      "Forgjengerne peker bakover mot start. Veien leses baklengs fra målet.",
    ],
    begreper: [
      ["Forgjenger", "Noden vi kom fra på korteste vei. Forgjengerne danner et korteste-vei-tre."],
      ["Negativ rundtur", "En løkke der summen av vekter er negativ. Da finnes ingen korteste vei."],
      ["Avslapping (relaksering)", "Sjekk om en kant gir kortere vei til naboen. Oppdater i så fall avstand og forgjenger."],
    ],
    eksamen: [
      ["2025H 4c", "Finn korteste vei fra a til alle andre noder, med avstander og veier. Svar: d 12, c 17 via d, e 77 via d og c. b, f og g kan ikke nås."],
      ["2019H 7b", "Korteste vei fra c, med korteste-vei-tre. Svar: e 1, a 3 via e, f 5 via e og a. b og d har avstand ∞."],
      ["2018H 7b", "Korteste vei fra a til de andre nodene, og tegn korteste-vei-treet."],
      ["2013H 7e", "Dijkstra, Bellman-Ford og BFS: hvilke grafer brukes de på? Svar: BFS uvektet, Dijkstra positive vekter, Bellman-Ford også negative."],
      ["Eldre", "Forklar hvorfor Dijkstra ikke fungerer med negative kanter."],
      ["Eldre", "Dijkstra og Bellman-Ford løser samme problem. Når bruker vi hvilken?"],
      ["Eldre", "Bør Dijkstra bruke heap eller usortert tabell som prioritetskø? Svaret avhenger av forholdet mellom K og N."],
    ],
    svar:
      "Ved tracing setter du opp en tabell med en kolonne per node (avstand og forgjenger) og en rad per uthenting, eller skriver rekkefølgen nodene tas ut i. Avslutt med avstand og vei til hver node.",
  },
  {
    slug: "spenntre",
    del: 4,
    tittel: "Minimale spenntrær: Kruskal og Prim",
    vekt: 5,
    forelesning: "Grafteori: vektede grafer (Prim-animasjon)",
    side: 199,
    kapittel: "9.9 Minimale spenntrær",
    kjerne:
      "Et spenntre er et tre, altså uten rundturer, som binder sammen alle nodene i en sammenhengende urettet graf. Et minimalt spenntre (MST) har minst mulig sum av kantvekter. Kruskals algoritme starter med hver node som sitt eget tre, og sorterer alle kanter etter vekt. Den bruker den billigste kanten som kobler sammen to ulike trær, og hopper over kanter som ville gitt en rundtur. Den holder orden på hvilket tre hver node tilhører. Prims algoritme ligner på Dijkstra: den starter i en vilkårlig node og lar treet vokse. Hver gang kobles den nærmeste noden utenfor treet på, via den billigste kanten fra treet. Prioriteten er kantvekten fra treet, ikke avstanden fra start. Begge er grådige algoritmer.",
    kjoretider: [
      ["Kruskal", "O(K log K)", "O(K log K)", "O(K log K)"],
      ["Prim med heap", "O(K log N)", "O(K log N)", "O(K log N)"],
      ["Prim med usortert tabell", "O(N²)", "O(N²)", "O(N²)"],
    ],
    merk:
      "Prim har samme kompleksitet som Dijkstra, O((N + K) log N). En graf med spenntre henger sammen, så K ≥ N − 1, og uttrykket forenkles til O(K log N).",
    nar: [
      "Planlegge rør, kabler, strømlinjer og kretskort: koble alle punkter så billig som mulig.",
      "Nettverkssvitsjer (STP): fjern redundante forbindelser så det ikke blir rundturer.",
      "Kruskal er grei for hånd: sorter kantene og plukk.",
    ],
    feller: [
      "En graf som ikke henger sammen, har ikke noe spenntre (2025H 4a og 2019H 7a). Si det i stedet for å lage en skog.",
      "På eksamen skal du se bort fra kantretningen når du finner MST i en rettet graf.",
      "Kruskal: hopp over kanter mellom noder som allerede er i samme tre, selv om kanten er billig.",
      "Prim ≠ Dijkstra: i Prim er prioriteten bare kantvekten inn til treet, ikke summen fra start.",
      "Like kantvekter kan gi flere MST-er med samme totalvekt. Er alle vekter ulike, finnes det bare ett.",
    ],
    begreper: [
      ["Spenntre", "Delmengde av kantene som binder sammen alle N noder uten rundturer. Har alltid N − 1 kanter."],
      ["Minimalt spenntre", "Spenntre med minst mulig sum av kantvekter."],
      ["Grådig valg", "Velg det som ser best ut nå (billigste brukbare kant), og gå aldri tilbake."],
    ],
    eksamen: [
      ["2024H 4c", "Se bort fra kantretningen og finn MST, med kanter og totalvekt. Svar: Ka 18, ab 12, Kc 18, cd 5, ce 18, eS 22, totalt 93."],
      ["2025H 4a", "Finn MST eller forklar hvorfor det ikke er mulig. Svar: umulig, grafen henger ikke sammen."],
      ["2019H 7a", "Finn MST eller forklar hvorfor det ikke er mulig. Svar: umulig, grafen henger ikke sammen."],
      ["2018H 7a og 7c", "Finn og tegn et MST med vekt. Kan en graf ha flere ulike MST-er? Svar: ja, når kanter har lik vekt. En trekant med tre like kanter har tre."],
      ["2015H 3c", "Se bort fra retningen og finn MST for flytgrafen. Svar: totalvekt 110, for eksempel med Kruskal."],
      ["2013H 7d", "Kan en graf ha flere ulike MST-er? Lag et eksempel."],
      ["Eldre", "Hvorfor kan Prims O((N+K) log N) forenkles til O(K log N)?"],
    ],
    svar: "Skriv kantene i den rekkefølgen algoritmen tar dem, med vekt, og summer til slutt. Si hvilken algoritme du brukte.",
  },
  {
    slug: "flyt",
    del: 4,
    tittel: "Maks flyt: Ford-Fulkerson og Edmonds-Karp",
    vekt: 3,
    forelesning: "Grafteori: vektede grafer (Edmonds-Karp-animasjon)",
    side: 207,
    kapittel: "9.10 Maksimal flyt",
    kjerne:
      "I et flytnettverk er kantvektene kapasiteter. Vi vil sende mest mulig fra kilden K til sluket S. Flyten i en kant kan ikke overstige kapasiteten. Andre noder lagrer ingenting, så flyt inn er lik flyt ut. Den totale flyten er lik det som går ut av K, det som går inn i S, og det som går over ethvert snitt som skiller K fra S. En flytøkende vei er en vei fra K til S der det er ledig restkapasitet. Vi kan øke flyten langs veien med den minste restkapasiteten på veien. Restnettet viser restkapasitetene. Når det går flyt f fra a til b, minker restkapasiteten a → b med f, og restkapasiteten b → a øker med f. Slik kan flyt kanselleres, altså snus. Ford-Fulkerson finner hvilke som helst flytøkende veier til det ikke finnes flere, og kan bruke lang tid. Edmonds-Karp finner veiene med BFS i restnettet. Da brukes de korteste veiene (færrest kanter) først, og fella til Ford-Fulkerson unngås.",
    kjoretider: [["Edmonds-Karp", "O(NK²)", "O(NK²)", "O(NK²)"]],
    merk: "Flere kilder og sluk: koble dem til én superkilde og ett supersluk med uendelig kapasitet.",
    nar: [
      "Transport og logistikk, samlebånd, jernbane, strømnett og elektriske kretser: hvor mye kan maksimalt komme gjennom?",
      "Eksamen: «Finn maksimal flyt med flytøkende veier, og skriv hver vei og hvor mye du legger til.»",
    ],
    feller: [
      "Glemmer du flytkansellering (bakoverkanter i restnettet), kan du få for lav flyt.",
      "Svaret er summen av økningene. Sjekk at den er lik summen av kapasitetene inn i S, eller flyten over et snitt.",
      "Med Edmonds-Karp skal veiene med færrest kanter brukes først. Andre rekkefølger gir samme maksverdi, men er ikke Edmonds-Karp.",
      "En vei kan bare økes med den minste restkapasiteten på veien, ikke den minste totalkapasiteten.",
      "Bevis for maks: når restnettet ikke har noen vei fra K til S, er flyten maksimal (2014H 8c).",
    ],
    begreper: [
      ["Flytøkende vei", "Vei fra K til S i restnettet der alle kanter har restkapasitet > 0."],
      ["Restnett", "Graf over ubrukt kapasitet, inkludert motsatt retning for flyt som kan kanselleres."],
      ["Flytkansellering", "Å sende flyt bakover langs en kant som har flyt, slik at den tidligere flyten snus."],
      ["Snitt", "En deling av nodene med K på én side og S på den andre. All flyt må krysse ethvert snitt."],
    ],
    eksamen: [
      ["2024H 4a", "Finn maksimal flyt fra K til S med flytøkende veier, og skriv opp hver vei og økning. Svar: 87, for eksempel KcS 18, KdcS 5, KdeS 22, KacS 2, KabS 12, KacbS 4, KdeacbS 24."],
      ["2015H 3a", "Maks flyt med flytøkende veier. Svar: 85, for eksempel KABS 20, KEFS 20, KCDS 20, KABDFS 5, KABDCEFS 20."],
      ["2014H 8b–c", "Maks flyt fra K til S med flytøkende veier. Svar: 130. Hvordan vet du at det ikke går mer? Svar: restnettet har ingen vei fra K til S."],
      ["Eldre", "Samme type graf: flytøkende veier med økninger, totalt 90."],
    ],
    svar: "Lag en tabell med flytøkende vei og økning per rad, i BFS-rekkefølge (korteste vei først). Summer, og kontroller mot et snitt rundt S.",
  },
  {
    slug: "astjerne",
    del: 4,
    tittel: "A* og ALT",
    vekt: 3,
    forelesning: "A*, ALT (Dijkstra-speedup, landemerker)",
    kjerne:
      "Dijkstra prioriterer etter avstand fra start. Søket sprer seg derfor som en sirkel, like mye bakover som fremover. A* prioriterer etter avstand fra start pluss et estimat for avstanden videre til målet. Da sprer søket seg som en ellipse mot målet. Estimatet må aldri være for høyt, ellers kan den korteste veien bli forkastet. Det bør likevel være så høyt som mulig. Dijkstra er A* med estimat 0. Et geometrisk estimat er rett linje, eller haversine på en globus, kombinert med høyeste fartsgrense. ALT står for A*, Landemerker og Triangelulikheten. Først preprosesserer vi kartet én gang: vi velger noen landemerker langs kanten av kartet. Fra hvert av dem kjører vi Dijkstra for å finne avstanden til alle noder, og Dijkstra på den omvendte grafen for å finne avstanden fra alle noder. Under søket beregner vi to estimater for hvert landemerke L: 1) δ(L, mål) − δ(L, n), for et landemerke bak start. 2) δ(n, L) − δ(mål, L), for et landemerke etter målet. Triangelulikheten garanterer at ingen av dem er for høye. Vi bruker det høyeste estimatet, eller 0 hvis alle er negative.",
    kjoretider: [
      ["ALT-preprosessering (én gang per kart)", "–", "2 Dijkstra per landemerke", "–"],
    ],
    merk:
      "Stjørdal–Steinkjer i forelesningen: Dijkstra 67 662 noder, geometrisk A* 34 917, ALT 3 092. Prisen: avstand til og fra hvert landemerke for hver node, for eksempel 22 mill. noder × 6 landemerker × 2 × 4 byte ≈ 1 GB.",
    nar: [
      "Navigasjon på veikart og ruteplanlegging i spill, der vi har ett kjent mål og et godt estimat.",
      "ALT når kartet brukes til mange søk, slik at preprosesseringen lønner seg.",
      "Til «nærmeste bensinstasjon» (ukjent mål) bruker vi vanlig Dijkstra som stopper når den første stasjonen tas ut av køen.",
    ],
    feller: [
      "Et estimat som er for høyt, gir ikke lenger garantert korteste vei.",
      "Preprosesseringen gjøres én gang for kartet, ikke for hvert søk.",
      "Landemerkene bør ligge ytterst, bak start eller etter målet. Siden vi søker i alle retninger, spres de rundt kanten.",
      "For mange landemerker bruker mye minne og kan gjøre søket tregere. 3–8 er typisk.",
      "Begge differansene trengs: avstand fra L (landemerke bak) og avstand til L (landemerke foran). Den andre krever Dijkstra på den omvendte grafen.",
    ],
    begreper: [
      ["Estimat (heuristikk)", "Nedre anslag for gjenværende avstand til målet. Må aldri være for høyt."],
      ["Landemerke", "Node der avstanden til og fra alle andre noder er beregnet på forhånd."],
      ["Triangelulikheten", "δ(n, mål) ≥ δ(L, mål) − δ(L, n). Ellers fantes en kortere vei fra L til mål via n."],
    ],
    eksamen: [
      ["2024H 3a (20 %)", "ALT-algoritmen er en videreutvikling av Dijkstras algoritme. Gjør rede for hvordan den virker."],
      ["2014H 8a og 2013H 7a", "Beskriv forskjellen mellom Dijkstra og A*. Svar: Dijkstra prioriterer bare etter avstand fra start og søker som en sirkel. A* legger til et estimat for avstanden til målet, som aldri er for høyt, og søker som en ellipse mot målet."],
      ["Eldre", "Samme oppgave om ALT."],
    ],
    svar:
      "Dekk alle tre bokstavene: 1) A*: prioritet = avstand fra start + estimat, og estimatet må ikke være for høyt. 2) Landemerker: preprosessering med Dijkstra fra hvert landemerke og på den omvendte grafen, og plassering langs kanten. 3) Triangelulikheten: de to formlene, bruk det høyeste estimatet, og hvorfor det aldri blir for høyt.",
  },

  // ───────────── 5 Teknikker og komprimering ─────────────
  {
    slug: "teknikker",
    del: 5,
    tittel: "Rå kraft, dynamisk programmering og grådige algoritmer",
    vekt: 1,
    forelesning: "Avanserte programmeringsteknikker",
    side: 215,
    kapittel: "10 Avanserte programmeringsteknikker",
    kjerne:
      "Et optimaliseringsproblem har mange mulige løsninger, og vi vil ha den beste. 1) Rå kraft prøver alle muligheter, for eksempel alle 2ᴷ kantmengder eller alle n! rekkefølger. Det tar lang tid og er siste utvei. 2) Splitt og hersk deler problemet i mindre delproblemer som løses separat og settes sammen. 3) Dynamisk programmering (DP) brukes når de samme delproblemene dukker opp mange ganger (overlappende substruktur). Delløsningene lagres i en tabell og slås opp i stedet for å regnes ut på nytt. I ryggsekkproblemet er T[j][i] den beste verdien med kapasitet j og de i første varene. Er vare i for tung, er T[j][i] = T[j][i−1]. Ellers er T[j][i] = max(T[j][i−1], pᵢ + T[j−vᵢ][i−1]). Det gir Θ(V·n) i stedet for O(2ⁿ), men krever heltallige vekter. 4) Grådige algoritmer velger det som ser best ut nå, går aldri tilbake og tenker ikke fremover. De er raske, men vi må bevise at de gir riktig svar. Eksempler er Prim, Kruskal, Dijkstra og Huffman.",
    kjoretider: [
      ["Ryggsekk, rå kraft", "O(2ⁿ)", "O(2ⁿ)", "O(2ⁿ)"],
      ["Ryggsekk, DP", "Θ(V·n)", "Θ(V·n)", "Θ(V·n)"],
    ],
    nar: [
      "DP: når delproblemer overlapper og antall mulige tilstander er heltall (kapasitet, indeks).",
      "Grådig: når det lokalt beste valget beviselig er globalt best (MST, Dijkstra, Huffman).",
      "Rå kraft: små n, eller når ingen bedre metode er kjent.",
    ],
    feller: [
      "Ryggsekk kan ikke løses grådig. Dyreste først, best kilopris og full sekk gir alle for dårlig svar i forelesningens eksempel.",
      "DP for ryggsekk virker ikke med desimalvekter, fordi vektene brukes som tabellindeks.",
    ],
    begreper: [
      ["Overlappende substruktur", "Samme delproblem dukker opp mange ganger. Forutsetning for at DP lønner seg."],
      ["Grådig algoritme", "Tar det valget som ser best ut nå, og omgjør det aldri."],
      ["Splitt og hersk", "Del problemet, løs delene (ofte rekursivt) og sett sammen. Quicksort og flettesortering er eksempler."],
    ],
    eksamen: [["–", "Ikke spurt direkte i settene vi har. Grådige algoritmer går igjen i spenntre, Dijkstra og Huffman."]],
    svar: "Forklar DP-tabellen: hva en celle betyr, hvordan den regnes fra tidligere celler, og hvor svaret står.",
  },
  {
    slug: "komprimering",
    del: 5,
    tittel: "Komprimering: Huffman, LZ og Burrows-Wheeler",
    vekt: 5,
    forelesning: "Teknikker (Huffman), Aritmetisk koding, Tekstsøk og datakompresjon",
    side: 225,
    kapittel: "10.3.1 Huffman-koding",
    kjerne:
      "Huffmankoding teller hvor ofte hvert tegn forekommer, og gir vanlige tegn korte koder og sjeldne tegn lange. Algoritmen lager en node per tegn og slår gjentatte ganger sammen de to med lavest frekvens under en ny rot med summen. Det er det grådige valget. Venstre gren gir 0 og høyre 1. Koden er prefiksfri, så den kan dekodes entydig. Aritmetisk koding koder hele meldingen som ett tall i [0, 1) og kan bruke mindre enn 1 bit per symbol. Run-length coding erstatter gjentakelser med et antall. Lempel-Ziv (LZ) leser fila, og når en lang nok sekvens er sett før, skriver den en bakoverreferanse: «gå X tilbake og kopier Y tegn». LZW bygger i stedet en ordliste underveis og skriver ordnumre. BZip2 bruker fem steg: 1) run-length, 2) Burrows-Wheeler, 3) move-to-front, 4) run-length igjen, 5) Huffman. Burrows-Wheeler-transformasjonen (BWT) sorterer alle rotasjoner av blokka og tar den siste kolonnen. Den komprimerer ikke selv, men gjør gjentatte sekvenser om til gjentatte tegn, og den kan reverseres. Move-to-front gjør gjentatte tegn om til nuller.",
    kjoretider: [
      ["LZ, naivt søk i buffer", "–", "–", "O(n·m²)"],
    ],
    merk: "n er antall tegn i fila, m er størrelsen på det sirkulære bufferet.",
    nar: [
      "Huffman: som siste steg etter LZ eller BWT, eller alene på tekst. Sparer typisk 20–25 % på lange tekster.",
      "LZ og LZW: data med gjentatte ord og sekvenser.",
      "BWT og MTF (bzip2): komprimerer mer enn LZ på tekst, i blokker på 900 kB.",
      "Run-length: data med lange serier av samme byte. Den kan ikke komprimere ABABAB …",
    ],
    feller: [
      "BWT komprimerer ikke selv. Den forbereder for run-length og Huffman.",
      "I BWT trengs et sluttegn som har en fast plass i sorteringen. Sorteres det sist i stedet for først, blir resultatet et annet, men begge er riktige (2025H 3a).",
      "Huffman: ulike trær med like frekvenser gir ulike koder, men samme totale antall bits. Koding og dekoding skal stemme med ditt eget tre (2013H 3).",
      "Fast antall bits per tegn betyr ⌈log₂(antall ulike tegn)⌉, ikke 8. 15 ulike tegn trenger 4 bits (2014H 5c).",
      "Et tegn med sannsynlighet 90 % koster fortsatt 1 bit i Huffman. Aritmetisk koding kan bruke mindre.",
      "LZ-referanser må være kortere enn det de erstatter. Korte strenger komprimeres ikke.",
    ],
    begreper: [
      ["Prefiksfri kode", "Ingen kode er starten på en annen. Følger av at tegnene bare står i løvnodene i Huffmantreet."],
      ["Bakoverreferanse", "LZ: «repeter Y tegn som vi så X tegn tidligere»."],
      ["Burrows-Wheeler", "Sorter alle rotasjoner av blokka og ta siste kolonne. Gir mange like tegn ved siden av hverandre og kan reverseres."],
      ["Move-to-front", "Skriv tegnets indeks i en tabell og flytt tegnet først i tabellen. Gjentatte tegn blir 0."],
    ],
    eksamen: [
      ["2025H 3a", "Demonstrer Burrows-Wheeler på «ratata». Svar: «rtt*aaa» når * sorteres sist, eller «attr*aa» når * sorteres først."],
      ["2025H 3b", "Hvordan brukes BWT i datakompresjon?"],
      ["2019H 5a", "Demonstrer BWT på «auauau». Svar: «*uuaaau» når * sorteres sist. Andre konsekvente sorteringer av * ble også godtatt."],
      ["2018H 5a–b", "Demonstrer BWT på «tralalala». Hvorfor gjør BWT det lettere å komprimere?"],
      ["2015H 4", "Forklar Lempel-Ziv, og demonstrer på «fort, fortere, fortest». Svar: «fort, [6,4]ere[9,7]st», der [tilbake, lengde] er en referanse."],
      ["2014H 5", "Huffmantre for «dette er en helt annen tekst enn den forrige». Hvor mye sparer du mot fast antall bits? Svar: 147 mot 176 bits. Laveste og høyeste tre med 15 tegn: høyde 4 og 14."],
      ["2013H 3", "Huffmantre for «revebjelle». Kod «revelje», og dekod en bitstreng med ditt eget tre. Svaret må stemme med treet du tegnet."],
      ["Eldre", "Lag frekvenstabell og Huffmantre for «settekasse». Skriv koden og antall bits. Svar: 22 bits."],
      ["Eldre", "Velg LZ eller LZW, og forklar kort hvordan algoritmen komprimerer."],
    ],
    svar:
      "BWT: list alle rotasjoner med sluttegn, sorter dem, ta siste kolonne, og si hvor sluttegnet sorteres. Huffman: frekvenstabell, treet steg for steg, kodene og totalt antall bits.",
  },
  {
    slug: "strengsok",
    del: 5,
    tittel: "Tekstsøk og Boyer-Moore",
    vekt: 1,
    forelesning: "Tekstsøk, datakompresjon",
    kjerne:
      "Naivt tekstsøk skyver søkeordet (lengde m) langs teksten (lengde n) og sammenligner tegn for tegn i hver posisjon. Det er O(n·m). Boyer-Moore sammenligner bakfra, med det siste tegnet i søkeordet først. Ved mismatch flytter den søkeordet så langt reglene tillater: 1) Regelen om upassende tegn: finnes ikke tegnet i teksten i søkeordet, kan vi flytte forbi det. Finnes det lenger til venstre i søkeordet, flytter vi så det passer. Regelen bruker en preprosessert tabell indeksert med tegn og posisjon. 2) Regelen om passende endelse: den delen som passet, kan overlappe med seg selv lenger til venstre i søkeordet. Vi bruker regelen som gir lengst hopp. Galils regel sier at når vi flytter kortere enn den delen vi allerede har sjekket, trenger vi ikke sjekke overlappen igjen. Det fjerner O(n·m)-tilfellet, for eksempel søk etter «aaa» i «aaaa …».",
    kjoretider: [
      ["Naivt søk", "Ω(n)", "–", "O(n·m)"],
      ["Boyer-Moore", "Ω(n/m)", "–", "O(n·m) uten Galil, O(n) med"],
    ],
    nar: [
      "Fritekstsøk i dokumenter, databaser og søkemotorer, DNA-matching, og å finne gjentakelser i LZ-komprimering.",
      "Boyer-Moore er best med langt søkeord og stort alfabet, fordi hoppene blir lange.",
    ],
    feller: [
      "Boyer-Moore sammenligner fra høyre i søkeordet, men flytter søkeordet mot høyre i teksten.",
      "Upassende-tegn-tabellen avhenger av posisjonen der mismatch skjedde. Mismatch på nestsiste tegn gir maks m − 1 i flytt.",
    ],
    begreper: [
      ["Upassende tegn", "Flytt søkeordet så tegnet i teksten møter samme tegn lenger til venstre i søkeordet, eller forbi hvis det ikke finnes."],
      ["Passende endelse", "Flytt så endelsen som passet, møter en ny forekomst av seg selv i søkeordet."],
      ["Galils regel", "Ikke sjekk på nytt det området vi vet passer etter et kort flytt."],
    ],
    eksamen: [["–", "Ikke spurt i settene vi har."]],
    svar: "Vis søkeordets posisjon under teksten for hvert forsøk, og si hvilken regel som ga flyttet.",
  },
  {
    slug: "bits",
    del: 5,
    tittel: "Bit-operasjoner",
    vekt: 1,
    forelesning: "Bits og bit-operasjoner",
    kjerne:
      "Prosessoren regner binært, og bit-operasjoner er de raskeste den har. 1) Høyreskift x >> n tilsvarer heltallsdivisjon med 2ⁿ. 2) Venstreskift x << n tilsvarer multiplikasjon med 2ⁿ. 3) Bitvis & (and) maskerer, altså plukker ut bits. 4) | (or) skrur bits på. 5) ^ (xor) inverterer utvalgte bits. 6) ~ (not) inverterer alle. Rotasjoner dytter bits rundt uten å miste dem. x mod 2ⁿ er det samme som x & (2ⁿ − 1), og partallstesten blir x & 1. Heapen bruker skift for indeksene: barn = (k << 1) + 1, forelder = (k − 1) >> 1. Rask multiplikativ hash bruker skift og maske. Java har fortegn på alle heltallstyper, så venstreskift inn i fortegnsbiten gir et negativt tall, og >>> brukes for skift uten fortegn.",
    nar: [
      "Raskere beregninger (heapindekser, hash med toerpotenser), IP-adresser og nettmasker, grafikk, styring av elektronikk, kryptografi (xor) og å skrive bits i komprimering.",
    ],
    feller: [
      "Javas heltallstyper har fortegn. byte a = 65; a <<= 1; gir −126, ikke 130, fordi en ener havner i fortegnsbiten.",
      "& er ikke &&, og | er ikke ||. Bitvise operatorer jobber på hver bit.",
      "x & (m − 1) erstatter x % m bare når m er en toerpotens.",
    ],
    begreper: [
      ["Maskering", "x & maske beholder bitene der masken har 1 og nuller resten."],
      ["Skift", "Flytter alle bits. Inn kommer nuller, og det som skyves ut, forsvinner."],
      ["Toerkomplement", "Javas representasjon av negative tall. Øverste bit har negativ verdi."],
    ],
    eksamen: [["–", "Ikke spurt direkte. Dukker opp i hash- og heapoppgaver (toerpotenser, skift)."]],
    svar: "Skriv tallene binært under hverandre og vis operasjonen bit for bit.",
  },

  // ───────────── 6 Kompleksitetsteori ─────────────
  {
    slug: "np",
    del: 6,
    tittel: "NP-kompletthet og haltingproblemet",
    vekt: 4,
    forelesning: "NP-kompletthet",
    kjerne:
      "P er mengden problemer som kan løses i polynomisk tid, for eksempel sortering, korteste vei og maks flyt. NP er mengden problemer der en løsning kan sjekkes i polynomisk tid. Å finne løsningen kan være mye verre. P ⊆ NP, og det store åpne spørsmålet er om P = NP. NP-komplette (NPC) problemer er de vanskeligste i NP. Ethvert problem i NP kan omformes til et hvilket som helst NPC-problem i polynomisk tid. En polynomisk løsning på ett NPC-problem ville derfor løst alle. De beste kjente løsningene er eksponentielle (2ⁿ eller n!). Eksempler er handelsreisende, ryggsekk, Hamiltonsyklus, delsum, 3SAT, klikk og subgrafisomorfi. Et problem er NP-hardt hvis alle NP-problemer kan reduseres til det. Svaret trenger ikke kunne sjekkes i polynomisk tid, som i optimaliseringsvariantene («billigste rute av alle») og haltingproblemet. Haltingproblemet spør om et program P stopper på input D. Det er generelt uløselig (Church og Turing, 1936).",
    nar: [
      "Har du et problem som tar for lang tid, sjekk om det er NP-komplett. Er det det, gi opp en rask eksakt løsning og let etter en god tilnærming.",
      "Haltingproblemet setter grensen for statisk analyse. Rice' teorem utvider den til alle semantiske egenskaper ved programmer.",
    ],
    feller: [
      "NP betyr ikke «ikke polynomisk». Det betyr at løsningen kan sjekkes i polynomisk tid. Alle problemer i P er også i NP.",
      "NP-hard er ikke det samme som NP-komplett. NPC er NP-hard og i NP. Haltingproblemet er NP-hardt, men ikke i NP.",
      "Når du beskriver et NP-komplett problem, må du si hva problemet går ut på. Navnet alene gir ikke full uttelling (2025H 3d).",
      "2SAT er i P. Det er 3SAT som er NP-komplett.",
    ],
    begreper: [
      ["P", "Problemer som kan løses i polynomisk tid, O(nᶜ)."],
      ["NP", "Problemer der et løsningsforslag kan sjekkes i polynomisk tid."],
      ["NP-komplett", "I NP, og ethvert NP-problem kan reduseres til det i polynomisk tid."],
      ["NP-hard", "Ethvert NP-problem kan reduseres til det, men svaret trenger ikke kunne sjekkes raskt."],
      ["Haltingproblemet", "Avgjør om program P stopper på input D. Uløselig, bevist ved selvmotsigelse."],
    ],
    eksamen: [
      ["2025H 3c", "Beskriv haltingproblemet, og forklar hvorfor det ikke er løsbart."],
      ["2025H 3d", "Beskriv et kjent NP-komplett problem (for eksempel handelsreisende eller ryggsekk), og hva det går ut på."],
      ["2019H 5b", "Beskriv haltingproblemet, og forklar hvorfor det ikke er løsbart. 3 poeng for definisjonen og 4 for beviset. Sensor trakk for irrelevant stoff om P og NP."],
      ["2018H 5c", "Beskriv et problem som har både en NP-komplett og en NP-hard variant. For eksempel handelsreisende: «finnes en rundtur under x?» og «finn den billigste»."],
      ["2014H 6", "Forklar P, NP, NP-komplett og NP-hard. Hvor hører «finn en delmengde med sum 0» hjemme? Svar: NP-komplett. Det finnes 2ⁿ delmengder, men et svar sjekkes i O(n)."],
      ["Eldre", "Hva vil det si at et problem er NP-komplett? Gi et eksempel, og fortell hva problemet går ut på."],
    ],
    svar:
      "Halting: anta at H løser problemet. Lag P som spør H om Q stopper på sin egen kildekode, og som gjør det motsatte (looper ved «ja», stopper ved «nei»). Kjør P på seg selv: P stopper hvis og bare hvis P ikke stopper. Det er en selvmotsigelse, så H kan ikke finnes. NPC: definisjon, eksempel med beskrivelse, og hvorfor løsningen er lett å sjekke.",
  },
];

export const finnTema = (slug: string) => temaer.find((t) => t.slug === slug);
