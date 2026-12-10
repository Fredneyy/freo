import type { Metadata } from "next";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import SkjulEtter from "../SkjulEtter";
import { finnTema } from "@/content/idatt2101/temaer";

export const metadata: Metadata = { title: "Eksamensguide · IDATT2101" };

function T({ s }: { s: string }) {
  const t = finnTema(s);
  if (!t) throw new Error(`Ukjent tema: ${s}`);
  return (
    <Link href={`/idatt2101/tema/${s}`} className="underline decoration-zinc-300 underline-offset-2 hover:decoration-zinc-500">
      {t.tittel}
    </Link>
  );
}

const Ts = ({ s }: { s: string[] }) =>
  s.map((x, i) => (
    <span key={x}>
      {i > 0 && ", "}
      <T s={x} />
    </span>
  ));

// PDF-ene er kopier av pensum/IDATT2101/tidligere-eksamen, med ryddige navn i public/idatt2101/eksamen.
const medLf = ["2013H", "2014H", "2015H", "2019H", "2024H", "2025H"];
const pdf = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

/** Lenke til et tidligere eksamenssett, og til løsningsforslaget når det finnes. */
function E({ e }: { e: string }) {
  return (
    <>
      <a href={`/idatt2101/eksamen/${e}.pdf`} {...pdf}>
        {e}
      </a>
      {medLf.includes(e) && (
        <>
          {" "}
          <a href={`/idatt2101/eksamen/${e}-lf.pdf`} {...pdf} className="text-xs text-zinc-500 underline">
            LF
          </a>
        </>
      )}
    </>
  );
}

const h2 = "text-xl font-semibold";
const boks = "rounded-xl border border-zinc-200 p-5 dark:border-zinc-800";
const dempet = "text-zinc-600 dark:text-zinc-400";
const liste = "divide-y divide-zinc-200 overflow-hidden rounded-xl border border-zinc-200 text-sm dark:divide-zinc-800 dark:border-zinc-800";

const monster: { nr: number; h24: string; h25: string; eldre: string; temaer: string[] }[] = [
  {
    nr: 1,
    h24: "Kjøretid for fem programmer: to parametre, steg på r, rekursjon, tidlig return",
    h25: "Kjøretid for fem programmer: konstant indre løkke, rekursjon på n/4 og n−1, tidlig return",
    eldre: "Alle sju settene. 2013, 2014, 2018 og 2019: tre–fire programmer med to parametre og mestermetoden. 2015: kjøretid for et helt program i N og K",
    temaer: ["kompleksitet", "rekursjon"],
  },
  {
    nr: 2,
    h24: "Hash: folkeregister med dobbel hashing, navn til tall, tabellstørrelse og hashfunksjoner",
    h25: "Heap: min-heap ved innsetting, heapsort, prioritetskø med heap og usortert tabell",
    eldre: "Hash: 2013 (velg h₁ og h₂, krav til m), 2019 (968 postnumre). Heap og BST ved innsetting: 2018 og 2019. Prioritetskøer: 2013",
    temaer: ["hash", "heap"],
  },
  {
    nr: 3,
    h24: "ALT: gjør rede for hvordan den virker",
    h25: "BWT på «ratata», BWT i kompresjon, haltingproblemet, et NP-komplett problem",
    eldre: "Komprimering i seks av sju sett: Huffman (2013, 2014), LZ (2015), BWT (2018, 2019). NP: 2014, 2018. Halting: 2019. A* mot Dijkstra: 2013, 2014",
    temaer: ["astjerne", "komprimering", "np"],
  },
  {
    nr: 4,
    h24: "Én graf: maks flyt, SCC, minimalt spenntre, topologisk sortering",
    h25: "Én graf: minimalt spenntre, SCC, korteste vei fra a, topologisk sortering",
    eldre: "Grafoppgave i alle sett. 2015: flyt, topologisk, MST og SCC på samme graf. 2018/2019: MST, korteste vei, topologisk, SCC. 2014: flyt",
    temaer: ["grafer", "spenntre", "korteste-vei", "flyt"],
  },
  {
    nr: 5,
    h24: "Dual pivot quicksort, heapsort, sammenlign dem",
    h25: "Quicksort, duplikater og sortert input, innsettingssortering som hjelp",
    eldre: "Quicksort med demo (2014), quickselect (2015), innsettingssortering som hjelp (2015), ingen sortering under O(n) (2014, 2015), shellsort (2014)",
    temaer: ["quicksort", "heap"],
  },
];

const oppskrifter: { tittel: string; nar: string; punkter: ReactNode[] }[] = [
  {
    tittel: "Kjøretidsanalyse",
    nar: "Oppgave 1",
    punkter: [
      "Én linje per program med svaret, og gjerne én setning om hvorfor. Tell hvor mange ganger hver løkke går, og gang sammen nøstede løkker.",
      "Ta med alle parametrene. 2024H-fasiten for to løkker etter hverandre var Θ(ab + a + b), ikke Θ(ab), fordi a eller b kan være 0.",
      "En løkke med konstant antall runder (k < 50) er Θ(1). Steg på r (i += r) gir q/r runder.",
      "Kan programmet returnere tidlig, gir det ulike grenser: skriv Ω for beste og O for verste tilfelle. Ellers Θ, som oppgaven ber om.",
      "Rekursjon: skriv T(n) = aT(n/b) + Θ(nᵏ), sammenlign bᵏ med a, og oppgi tilfellet. Rekursjon på n−1 dekkes ikke av mestermetoden. Tell kallene i stedet.",
      "Les hver løkkegrense nøye. k < i inne i en løkke over n gir en faktor n (2019H 6a: Θ(n²m²)), og j += n opp til m gir m/n runder (2018H 6b).",
      "Se etter hvilken parameter som avgjør basis. Er det x som deles på 3 og n bare sendes med, er kjøretiden Θ(log x) (2018H 6d).",
      "Skriv notasjonen riktig: «Θ(n³)», ikke «Θ = n³». 2019H-sensor trakk for det.",
      "Er oppgaven uklar (2024H hadde en trykkfeil, 2013H 1b brukte n uten å ha den som parameter), skriv antagelsen din og løs ut fra den. Løsningsforslaget godtok det.",
    ],
  },
  {
    tittel: "Grafoppgaven",
    nar: "Oppgave 4",
    punkter: [
      "Nesten hver deloppgave slutter med «eller forklar hvorfor det ikke er mulig». Sjekk dette først: henger grafen sammen (ellers finnes det ikke noe spenntre, 2025H), og har den løkker (da kan den ikke sorteres topologisk)?",
      "Ikke mulig? Pek på en konkret løkke, som «acea» (2024H) eller «cedc og bgfb» (2025H).",
      "SCC: list alle komponentene, også de som bare er én node (2024H: K, d, a+c+e, b, S). 2019H-sensor trakk dem som bare listet aeb og glemte f, c, g og d.",
      "Korteste vei: gi både avstanden og veien for hver node, og nevn noder som ikke kan nås (2025H: f, g og b. 2019H: b og d).",
      "Maks flyt: skriv hver flytøkende vei og hvor mye den øker flyten med, summer, og kontroller mot et snitt. Andre veier enn fasitens er greit, men summen må stemme. Blir du spurt hvorfor det ikke går mer: restnettet har ingen vei fra K til S (2014H 8c).",
      "Minimalt spenntre: list kantene med vekt og oppgi totalvekten. Står det «se bort fra retningen», er grafen urettet. Graf som ikke henger sammen: ikke noe spenntre (2025H og 2019H).",
      "Kan en graf ha flere MST-er (2013H og 2018H)? Ja, når kanter har lik vekt. Tegn en trekant med tre like kanter.",
    ],
  },
  {
    tittel: "Tracing: vis hvert steg",
    nar: "Heap, BST, BWT, Huffman, LZ",
    punkter: [
      "Står det «vis hvordan heapen ser ut etter hvert tall», skal du vise en tegning eller tabell per innsetting. Bare sluttresultatet gir ikke full pott. Heap og BST ved innsetting har bare én riktig løsning (2018H og 2019H).",
      "BWT: skriv alle rotasjonene, sortert, og marker siste kolonne. Si hvor sluttegnet sorteres. Både før og etter alle bokstaver godtas, så lenge du er konsekvent (2019H og 2025H).",
      "Huffman: tegn treet ut fra frekvenstabellen, og la koding og dekoding følge ditt eget tre. Det finnes mange riktige trær (2013H 3).",
      "LZ: skriv teksten med referanser [tilbake, lengde], som «fort, [6,4]ere[9,7]st» (2015H 4b).",
      "Forelesningens konvensjoner gjelder: rota på indeks 0, median-av-3 i splitt, hver ferdig node først i lista ved topologisk sortering.",
      "Øv på tracing i quizen. Fasitene der er regnet ut ved å kjøre algoritmene.",
    ],
  },
  {
    tittel: "«Forklar» og «gjør rede for»",
    nar: "Algoritmer og begreper",
    punkter: [
      "Hva gjør algoritmen, og hvilket problem løser den? Én setning.",
      "Hvordan: stegene i rekkefølge med riktige navn (delingstall, fiks_heap, landemerker, restnett).",
      "Hvorfor virker den, og hva er kjøretiden? Nevn det viktige kravet: estimatet må aldri være for høyt (A*), pivot fra median-av-3, h₂ ≠ 0.",
      "Et lite eksempel eller en tegning er ofte raskere enn tre avsnitt.",
    ],
  },
  {
    tittel: "Sammenlign, fordeler og ulemper",
    nar: "Heapsort mot quicksort, prioritetskøer, Dijkstra mot A*",
    punkter: [
      "Sammenlign punkt for punkt: kjøretid (beste, snitt, verste), ekstra plass, cache, stabilitet og når du bruker hver.",
      "Konkluder: «quicksort er raskest i praksis, heapsort når du trenger en garanti» (2024H 5c).",
      "Kjøretider for flere implementasjoner settes best opp i en tabell (2025H 2c, og 2013H 4 med usortert tabell, heap og Fibonacci-heap).",
      "Dijkstra mot A* (2013H og 2014H): Dijkstra søker som en sirkel rundt start, A* som en ellipse mot målet takket være estimatet, som aldri må være for høyt.",
    ],
  },
  {
    tittel: "Design og begrunnelse",
    nar: "Hash 2024H og 2019H",
    punkter: [
      "Gi konkrete valg: tabellstørrelse (ca. 20 % over maks antall, 6 mill. → ca. 7,2 mill.), h₁ og h₂.",
      "Begrunn hvert valg: m er et primtall eller en toerpotens, h₂ er aldri 0 og har ingen felles faktor med m, nøkler som kolliderer i h₁, kolliderer ikke i h₂.",
      "Du trenger ikke regne ut primtallet. Definer «p = første primtall etter 7,2 mill.» og bruk p.",
      "Får du en liste med primtall (2019H: 968 postnumre), velg et med 20–25 % overhead, som 1151. 971 gir en nesten full tabell.",
      "h₂ skal regnes ut fra nøkkelen, ikke fra h₁(x). Det var den vanligste feilen i 2019H. Nøklene trenger heller ikke være primtall, det er m som skal være det.",
    ],
  },
];

const verb: [string, string][] = [
  ["Analyser / skriv kjøretiden", "Svar med Θ, eller O og Ω, uttrykt i alle parametrene, gjerne med en kort begrunnelse."],
  ["Finn / skriv opp", "Svaret pluss nok mellomregning til at sensor ser metoden (veiene, kantene, rekkefølgen)."],
  ["Vis / demonstrer", "Alle mellomtilstandene, ikke bare sluttresultatet."],
  ["Forklar kort / fortell", "Prinsippet med riktige begreper, et halvt til ett avsnitt."],
  ["Gjør rede for", "Grundigere: alle delene av algoritmen, hvorfor den virker, og hva den koster."],
  ["Sammenlign", "Likheter og forskjeller punkt for punkt, og hvorfor velge den ene."],
  ["Eller forklar hvorfor det ikke er mulig", "En konkret grunn: en løkke, en usammenhengende graf, en node som ikke kan nås."],
];

const tid: [string, number, string][] = [
  ["Les hele settet", 10, "Noter hvilke oppgaver du kan med en gang."],
  ["Oppgave 1 og 4", 90, "Mekaniske og sikre poeng. Ca. 45 min hver."],
  ["Oppgave 5", 40, "Quicksort og heapsort kan du på forhånd."],
  ["Oppgave 2 og 3", 80, "Ca. 40 min hver. Ta den du kan best først."],
  ["Les over", 20, "Har du med alle parametrene, «eller forklar hvorfor», alle deloppgavene?"],
];

const a4: [string, string][] = [
  ["Mestermetoden", "T(n) = aT(n/b) + Θ(nᵏ). bᵏ < a → Θ(n^(log_b a)). bᵏ = a → Θ(nᵏ log n). bᵏ > a → Θ(nᵏ)."],
  ["Kjøretidstabell", "Sorteringer (beste/snitt/verste, plass, stabil), heap-operasjoner, prioritetskø med heap og tabell, Dijkstra med ulike køer, Bellman-Ford, Floyd-Warshall, Kruskal, Prim, Edmonds-Karp."],
  ["Heap", "Barn 2i + 1 og 2i + 2, forelder (i − 1)/2. fiks_heap, lag_heap (Θ(n)), hent_maks og innsetting med ett ord hver."],
  ["Quicksort", "median3sort og splitt i stikkord. Skjevdeling, duplikater, dual pivot, introsort, innsettingssortering for små deler."],
  ["Hash", "Krav til h₂, primtall eller toerpotens, 1/(1 − α), strenger med hash = 7·hash + tegn, multiplikativ hash."],
  ["Grafalgoritmer", "Stegene for SCC (DFS, omvendt graf, sist ferdig først), topologisk sortering, Dijkstra, Bellman-Ford, Kruskal, Prim og flytøkende vei med restnett."],
  ["A*/ALT", "f = g + h, h aldri for høy. Estimatene δ(L, mål) − δ(L, n) og δ(n, L) − δ(mål, L), bruk det største. Preprosessering én gang."],
  ["Komprimering", "BWT-oppskrift, MTF, Huffman (slå sammen de to minste), LZ-referanse, BZip2-kjeden."],
  ["NP", "P, NP, NPC og NP-hard i én linje hver. Haltingbeviset i tre linjer. Tre NPC-problemer med beskrivelse."],
];

const plan: { dag: string; slutt: string; okter: [string, ReactNode][] }[] = [
  {
    dag: "Onsdag 9.12, kveld",
    slutt: "2026-12-10T00:00:00+01:00",
    okter: [
      [
        "Valgfritt, 1 time",
        <>
          <Link href="/idatt2101/eksamensmodus" className="underline">Eksamensmodus</Link> med 20 spørsmål. Se hva du bommer på, og
          start på A4-arket med det du må slå opp.
        </>,
      ],
    ],
  },
  {
    dag: "Torsdag 10.12",
    slutt: "2026-12-11T00:00:00+01:00",
    okter: [
      [
        "Økt 1",
        <>
          <Ts s={["kompleksitet", "rekursjon"]} />. Les temasidene, ta quizen, og analyser <E e="2024H" /> oppgave 1 uten å se på fasiten.
          Ta så kjøretidsoppgavene fra <E e="2019H" /> (6), <E e="2014H" /> (1) og <E e="2013H" /> (1), og sjekk mot løsningsforslagene.
        </>,
      ],
      [
        "Økt 2",
        <>
          Grafer: <Ts s={["grafer", "korteste-vei", "spenntre", "flyt"]} />. Løs grafoppgaven fra <E e="2024H" /> (flyt, SCC, MST og
          topologisk) for hånd og sjekk mot fasiten. Er det tid, ta <E e="2015H" /> oppgave 3, som har flyt, topologisk sortering, MST og
          SCC på samme graf.
        </>,
      ],
      [
        "Økt 3",
        <>
          <Ts s={["quicksort", "heap"]} />. Skriv «forklar kort hvordan quicksort, dual pivot og heapsort virker» fra hukommelsen,
          og ta tracing-quizen.
        </>,
      ],
      [
        "Kveld",
        <>
          <Ts s={["hash", "astjerne", "komprimering", "np"]} />, som roterer i oppgave 2 og 3. Les temasidene og ta quizen. Øv
          på hash med <E e="2019H" /> oppgave 7 og på Huffman med <E e="2014H" /> oppgave 5. Skriv A4-arket ferdig.
        </>,
      ],
    ],
  },
  {
    dag: "Fredag 11.12",
    slutt: "2026-12-12T00:00:00+01:00",
    okter: [
      [
        "Formiddag, 4 timer",
        <>
          Hele <E e="2025H" />-settet på papir, 4 timer, bare med A4-arket.
        </>,
      ],
      [
        "Ettermiddag",
        <>
          Rett mot{" "}
          <a href="/idatt2101/eksamen/2025H-lf.pdf" {...pdf}>
            løsningsforslaget
          </a>
          . Gå tilbake til temaene du bommet på, og bruk{" "}
          <Link href="/idatt2101" className="underline">svake områder</Link>. Juster A4-arket.
        </>,
      ],
      [
        "Kveld, kort",
        <>
          Én runde <Link href="/idatt2101/eksamensmodus" className="underline">eksamensmodus</Link>. Ikke nytt stoff. Legg deg
          tidlig.
        </>,
      ],
    ],
  },
  {
    dag: "Lørdag 12.12",
    slutt: "2026-12-13T00:00:00+01:00",
    okter: [["Eksamen kl. 09:00", "Ta med A4-arket og studentkortet, og sjekk rommet i Studentweb kvelden før."]],
  },
];

export default function Guide() {
  return (
    <div className="space-y-12">
      <header className="space-y-2">
        <Link href="/idatt2101" className="inline-flex items-center gap-1 text-sm text-zinc-500 hover:underline">
          <ChevronLeft className="size-4" aria-hidden />
          IDATT2101
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight">Eksamensguide</h1>
        <p className={dempet}>
          Fire timer skriftlig i Inspera med ett A4-ark med egne notater: fem oppgaver à 20 %. Eksamenen teller 60 %, og mappa de
          resterende 40 %. Rådene her bygger på eksamenene 2024H og 2025H, og på forgjengeren TDAT2005 ved HiST og NTNU fra
          2013–2019. De er våre anbefalinger, ikke offisielle krav fra emneansvarlig.
        </p>
        <nav className="flex flex-wrap gap-x-4 gap-y-1 pt-2 text-sm">
          {[
            ["#monster", "Oppgavemønster"],
            ["#svar", "Slik svarer du"],
            ["#tid", "Tidsbruk"],
            ["#a4", "A4-arket"],
            ["#plan", "Plan for 9.–12. desember"],
          ].map(([href, t]) => (
            <a key={href} href={href} className="text-zinc-500 hover:underline">
              {t}
            </a>
          ))}
        </nav>
      </header>

      <section id="monster" className="scroll-mt-6 space-y-4">
        <h2 className={h2}>Oppgavemønster</h2>
        <p className={dempet}>
          Oppgave 1, 4 og 5 har hatt samme type innhold begge årene. Oppgave 2 og 3 roterer mellom hash, heap, ALT, komprimering
          og NP. Regn med at alle temaene med høy vekt kan dukke opp der. De eldre settene er ordnet annerledes, men de samme
          oppgavetypene går igjen: kjøretidsanalyse og en grafoppgave hvert år, og komprimering nesten hvert år.
        </p>
        <ol className={liste}>
          {monster.map((m) => (
            <li key={m.nr} className="grid gap-2 px-4 py-3 sm:grid-cols-[5rem_1fr]">
              <span className="font-medium">Oppgave {m.nr}</span>
              <div className="space-y-1">
                <p>
                  <span className="font-mono text-xs text-zinc-500"><E e="2024H" /></span> {m.h24}
                </p>
                <p>
                  <span className="font-mono text-xs text-zinc-500"><E e="2025H" /></span> {m.h25}
                </p>
                <p>
                  <span className="font-mono text-xs text-zinc-500">2013–19</span> {m.eldre}
                </p>
                <p className={dempet}>
                  Øv med: <Ts s={m.temaer} />
                </p>
              </div>
            </li>
          ))}
        </ol>
        <div className={`${boks} space-y-2 text-sm`}>
          <p className="font-medium">De eldre settene (TDAT2005)</p>
          <p className={dempet}>
            Samme emne under gammel kode, med Helge Hafting som faglærer, men fem timer og oppgaver med ulik vekt. Settene fra
            <E e="2013H" />, <E e="2014H" />, <E e="2015H" /> og <E e="2019H" /> har løsningsforslag (LF). <E e="2018H" /> har ikke.
          </p>
          <p className={dempet}>
            <strong className="font-medium text-zinc-800 dark:text-zinc-200">Hopp over:</strong> relasjoner, partielle ordninger,
            endelige automater, regulære uttrykk, grammatikker, grafisomorfi og Euler- og Hamiltonkretser. Det var diskret
            matematikk i TDAT2005 og er ikke pensum i IDATT2101. Det gjelder 2013H 5, 6 og 8, 2014H 2–4, 2015H 6–7, 2018H 1–3 og
            2019H 1–3. 2015H 2 (Comparable og leksikografisk ordning) er heller ikke pensum nå.
          </p>
        </div>
      </section>

      <section id="svar" className="scroll-mt-6 space-y-5">
        <h2 className={h2}>Slik svarer du</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {oppskrifter.map((o) => (
            <div key={o.tittel} className={boks}>
              <p className="font-medium">{o.tittel}</p>
              <p className="text-sm text-zinc-500">{o.nar}</p>
              <ul className={`mt-2 list-disc space-y-1.5 pl-5 text-sm ${dempet}`}>
                {o.punkter.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          <h3 className="font-semibold">Les oppgaveverbet</h3>
          <dl className={liste}>
            {verb.map(([v, f]) => (
              <div key={v} className="grid gap-1 px-4 py-3 sm:grid-cols-[15rem_1fr]">
                <dt className="font-medium">{v}</dt>
                <dd className={dempet}>{f}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="space-y-3">
          <h3 className="font-semibold">Svakt og godt svar</h3>
          <p className={`text-sm ${dempet}`}>Spørsmål: «Fortell kort hvordan heapsort virker.» (2024H 5b)</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-red-50 p-5 text-sm dark:bg-red-950/40">
              <p className="font-medium text-red-800 dark:text-red-300">Svakt</p>
              <p className="mt-2">
                Heapsort legger tallene i en heap og tar dem ut i sortert rekkefølge. Den er O(n log n).
              </p>
              <p className={`mt-3 ${dempet}`}>
                Riktig, men forklarer ikke hva en heap er, hvordan den bygges, eller hvorfor sorteringen skjer i samme tabell.
              </p>
            </div>
            <div className="rounded-xl bg-emerald-50 p-5 text-sm dark:bg-emerald-950/40">
              <p className="font-medium text-emerald-800 dark:text-emerald-300">Godt</p>
              <p className="mt-2">
                En maxheap er et komplett binærtre der hver node er større enn eller lik barna sine. Den lagres i en tabell med
                rota på plass 0. Heapsort gjør først tabellen om til en maxheap med lag_heap, som kjører fiks_heap på alle de
                indre nodene nedenfra. fiks_heap bytter en node med det største barnet og fortsetter nedover. Deretter tar
                hent_maks ut det største elementet og legger det bakerst, etter heapen, og fiks_heap retter opp rota. Når alt er
                tatt ut, er tabellen sortert stigende, uten ekstra plass. Kjøretiden er O(n log n) uten unntak.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="tid" className="scroll-mt-6 space-y-4">
        <h2 className={h2}>Tidsbruk på fire timer</h2>
        <div className="flex h-3 overflow-hidden rounded-full">
          {tid.map(([t, min], i) => (
            <div
              key={t}
              style={{ width: `${(min / 240) * 100}%` }}
              className={["bg-zinc-300", "bg-sky-400", "bg-amber-400", "bg-emerald-400", "bg-zinc-400"][i] + " dark:opacity-80"}
            />
          ))}
        </div>
        <ul className={liste}>
          {tid.map(([t, min, r]) => (
            <li key={t} className="grid gap-1 px-4 py-3 sm:grid-cols-[4rem_10rem_1fr]">
              <span className="font-mono text-zinc-500">{min} min</span>
              <span className="font-medium">{t}</span>
              <span className={dempet}>{r}</span>
            </li>
          ))}
        </ul>
        <p className={`text-sm ${dempet}`}>
          Alle oppgavene teller like mye. Står du fast, gå videre og kom tilbake. Det første halve svaret på en ny oppgave gir
          mer enn det siste avsnittet på en du allerede har svart godt på.
        </p>
      </section>

      <section id="a4" className="scroll-mt-6 space-y-4">
        <h2 className={h2}>Hva bør stå på A4-arket?</h2>
        <p className={dempet}>
          Arket skal hjelpe deg å huske det du ikke rekker å utlede: formler, konvensjoner og stegene i algoritmene. Skriv det
          selv, for selve skrivingen er god repetisjon. Studentenes{" "}
          <a href="https://blob.tihlde.org/public/AlgdatCheatsheet.pdf" className="underline">
            cheatsheet fra TIHLDE
          </a>{" "}
          kan gi idéer.
        </p>
        <dl className={liste}>
          {a4.map(([t, x]) => (
            <div key={t} className="grid gap-1 px-4 py-3 sm:grid-cols-[10rem_1fr]">
              <dt className="font-medium">{t}</dt>
              <dd className={dempet}>{x}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="plan" className="scroll-mt-6 space-y-4">
        <h2 className={h2}>Plan for 9.–12. desember</h2>
        <p className={dempet}>
          Torsdag og fredag er hele lesedager. Torsdag går med til temaene som teller mest, fredag til 2025H-settet på fire timer og retting. Økt 1–3 er på
          2–3 timer hver. Ligger du etter, kutt temaene med lav vekt (tellesortering, lister, tekstsøk, bits) før du kutter
          2025H-settet.
        </p>
        <div className="space-y-4">
          {plan.map((d) => (
            <SkjulEtter key={d.dag} til={d.slutt}>
            <div className="space-y-2">
              <h3 className="font-semibold">{d.dag}</h3>
              <ol className={liste}>
                {d.okter.map(([n, x]) => (
                  <li key={n} className="grid gap-1 px-4 py-2.5 sm:grid-cols-[9rem_1fr]">
                    <span className="font-medium text-zinc-500">{n}</span>
                    <span>{x}</span>
                  </li>
                ))}
              </ol>
            </div>
            </SkjulEtter>
          ))}
        </div>
      </section>
    </div>
  );
}
