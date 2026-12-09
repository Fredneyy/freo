# IDATT2101 Algoritmer og datastrukturer – plan

Emneside: https://www.ntnu.no/studier/emner/IDATT2101 (hentet 9.12.2026)

## Eksamensfakta

- **Skriftlig skoleeksamen 12.12.2026 kl. 09:00**, 4 timer, Inspera, Sluppenvegen 14. Teller 60 %.
- Mappe (7–9 programmeringsøvinger) teller 40 %. Den ble levert 20.11.2026. Begge deler må bestås.
- Hjelpemiddel: **ett A4-ark med egne notater**. Studentenes cheatsheet ligger i `pensum/IDATT2101/AlgdatCheatsheet.pdf` (originalt fra blob.tihlde.org).
- Emneansvarlig og foreleser: Helge Hafting. Kodeeksempler i forelesningene er Java.
- Eksamensformat 2024H og 2025H: **5 oppgaver à 20 %**, skriftlige svar (analyse, tracing, «gjør rede for»). Ikke flervalg.

## Kilder (`pensum/IDATT2101/`)

| Fil | Dato | Tema |
|---|---|---|
| intro | 20.08 | praktisk info |
| kompleksitet | (2025) | tidskompleksitet, O/Ω/Θ, måling |
| rekursjon | 26.08 | rekursjon, binærsøk, Hanoi, mestermetoden |
| sortering | 02.09 | boble, velge, innsetting, flette, quick (median3sort/splitt), dual pivot, introsort, nedre grense, telle, radix |
| liste, trær | 09.09 | liste/kø/stakk; trær, traversering, BST, B-trær |
| heap, bits, bits-pres | 16.09 | heap, heapsort, prioritetskø; bit-operasjoner |
| hash | 17.09 | hashfunksjoner, lenkede lister, lineær/kvadratisk probing, dobbel hashing |
| graf-uv | 01.10 | representasjon, BFS, DFS, topologisk sortering, SCC |
| graf-v (+ dijkstra-vg9, bellmanford-vg-neg, prim, edmondkarp: animasjoner) | 07.10 | Floyd-Warshall, Dijkstra, Bellman-Ford, Kruskal, Prim, maks flyt (Ford-Fulkerson, Edmonds-Karp) |
| teknikker, Arith | 21.10 | rå kraft, splitt og hersk, DP (ryggsekk), grådige, Huffman; aritmetisk koding |
| diverse | 28.10 | tekstsøk (naiv, Boyer-Moore, Galil), RLE, LZ, LZW, BZip2, BWT, MTF, adaptiv |
| np-kompletthet | 04.11 | P, NP, NPC, NP-hard, halting, Rice |
| Astjerne(-pres), ALT-pres, Dijkstra-Astjerne-ALT | 05.11 | Dijkstra-speedup, A*, ALT |
| tidligere-eksamen | | 2024H og 2025H med løsningsforslag |

**Mangler:**
- `innholdsfortegnelse.md`, som trengs for «Les mer i boka»-lenkene (nb-side).
- Shellsort står ikke i forelesningene, bare i cheatsheetet og boka.

## Temaer (slugs) og eksamensfrekvens

Frekvens: **24** = 2024H, **25** = 2025H, **E** = eldre oppgave gjengitt i cheatsheetet (år ukjent).

| # | Slug | Tema | Forelesning | Eksamen | Vekt |
|---|---|---|---|---|---|
| 1 | kompleksitet | Kompleksitet og O-notasjon | kompleksitet | 24 O1, 25 O1 (20 % hver) | 5 |
| 2 | rekursjon | Rekursjon og mestermetoden | rekursjon | 24 O1c, 25 O1c-d, E (prog_d/f/c) | 4 |
| 3 | sortering | Enkle sorteringer, flettesortering, shellsort | sortering | 25 O5c (innsetting som hjelp), E | 2 |
| 4 | quicksort | Quicksort, dual pivot, introsort | sortering | 24 O5a/c, 25 O5a-c, E | 5 |
| 5 | tellesortering | Telle-/radixsortering, nedre grense | sortering | E (desimaltall) | 1 |
| 6 | lister | Lister, kø og stakk | liste | – | 1 |
| 7 | traer | Trær, traversering, BST, B-trær | trær | E (BST-innsetting, traversering) | 2 |
| 8 | heap | Heap, heapsort og prioritetskø | heap | 24 O5b-c, 25 O2, E | 5 |
| 9 | hash | Hashtabeller | hash | 24 O2 (20 %), E (postnummer) | 3 |
| 10 | grafer | BFS, DFS, topologisk sortering, SCC | graf-uv | 24 O4b/d, 25 O4b/d, E | 5 |
| 11 | korteste-vei | Dijkstra, Bellman-Ford, Floyd-Warshall | graf-v | 25 O4c, E (negative kanter, PQ-valg) | 4 |
| 12 | spenntre | Minimale spenntrær: Kruskal og Prim | graf-v, prim | 24 O4c, 25 O4a, E | 4 |
| 13 | flyt | Maks flyt: Ford-Fulkerson, Edmonds-Karp | graf-v, edmondkarp | 24 O4a, E | 3 |
| 14 | astjerne | A* og ALT | Astjerne, ALT | 24 O3 (20 %), E | 3 |
| 15 | teknikker | Rå kraft, DP, grådige algoritmer | teknikker | – (DP står i cheatsheetets teori) | 1 |
| 16 | komprimering | Huffman, LZ/LZW, BWT, MTF, aritmetisk | teknikker, diverse, Arith | 25 O3a-b, E (Huffman, LZ/LZW, BWT) | 3 |
| 17 | strengsok | Tekstsøk og Boyer-Moore | diverse | – | 1 |
| 18 | np | NP-kompletthet og haltingproblemet | np-kompletthet | 25 O3c-d, E | 3 |
| 19 | bits | Bit-operasjoner | bits | – | 1 |

`Vekt` (1–5) styrer eksamensmodus. 5 betyr at temaet var med i begge settene og i eldre oppgaver.

**Mønster:**
- Oppgave 1 er alltid kompleksitetsanalyse av fem små programmer, inkludert ett rekursivt som løses med mestermetoden.
- Oppgave 4 er alltid én graf med 3–4 deloppgaver: SCC, topologisk sortering, MST, og maks flyt eller korteste vei.
- Oppgave 5 er quicksort, heapsort eller sammenligning av dem.
- Oppgave 2 og 3 roterer mellom hash, heap, ALT, komprimering og NP.

## Innhold

- `content/idatt2101/temaer.ts`: per tema kjerne, kjøretider (best/snitt/verst), når, feller og eksamenshistorikk, med bok-side.
- `content/idatt2101/quiz.ts`: minst 5 spørsmål per tema (flere for vekt 4–5). Typene er begrep, kjøretid (kode), tracing (array/tabell) og valg. Feltene `kode?` og `tabell?` vises i UI-et.
- `scripts/verifiser-idatt2101.mjs`: implementerer forelesningens algoritmer (median3sort/splitt, fiks_heap/lag_heap, hent_maks, innsetting, Dijkstra, Prim, Kruskal, Edmonds-Karp, BWT, Huffman-lengder, probing). Sjekker hver tracing-fasit.
- `app/idatt2101/`: emneside med bok- og cheatsheetmerknad, temaliste med temaside, quiz og eksamensmodus vektet etter `Vekt`, og guide med leseplan for dagene som er igjen.

## Faser

0. ✅ Inventar og plan (denne fila)
1. Emneside og forside
2. Temaguide (`temaer.ts` og temasider)
3. Quiz, verifikasjonsscript og eksamensmodus
4. ~~Prøveeksamen~~ droppet (brukeren, 9.12): guiden bruker det ekte 2025H-settet som prøveeksamen i stedet
5. QA: verifikasjon, `sjekk-quiz`, tsc, lint, build, mobil og Chrome
