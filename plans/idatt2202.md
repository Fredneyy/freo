# IDATT2202 Operativsystemer – plan

Emneside: https://www.ntnu.no/studier/emner/IDATT2202 (hentet mandag 14.12.2026)

## Eksamensfakta

- **Skriftlig skoleeksamen lørdag 19.12.2026 kl. 09:00**, 3 timer, Inspera, Sluppenvegen 14. Teller 100 %, bokstavkarakter.
- Hjelpemiddelkode **D**: ingen trykte eller håndskrevne hjelpemidler, bestemt enkel kalkulator. **Eksamen legger ved man-sider** for libc-funksjonene som trengs (atoi(3) i 2025H, filfunksjoner i 2024H).
- Alle øvinger må være godkjent for å gå opp til eksamen.
- Undervisning, slides, øvinger og eksamen er på engelsk. Svar kan gis på engelsk eller norsk.
- Emneansvarlig og foreleser: Donn Alexander Morrison.
- Forkunnskapskrav: Unix/Linux-kommandolinje, små C- (og/eller Rust-)programmer, grunnleggende x86/x64-assembly.
- Læringsutbytte (sammendrag): lagdeling/abstraksjon i arkitektur og OS; hvordan OS forvalter fysiske og logiske ressurser; sikkerhetsmekanismer og -mål. Ferdigheter: parallellitet og synkronisering med prosesser og tråder, vurdere ytelse (parallellitet, caching, virtualisering), feilsøke programmer, forklare lagring i vanlige filsystemer, lese og skrive programmer, løse mindre programmeringsoppgaver.

### Eksamensformat (2023H, 2024H, 2025H)

Poeng per type (sum ≈ 100):

| Type | 2023H | 2024H | 2025H |
|---|---|---|---|
| Flervalg (2 p hver) | 30 (15 stk.) | 40 (20 stk.) | 39 (20 stk.) |
| Auto-rettet (tall, utfylling, dra-og-slipp i kode, rekkefølge) | 21 | 32 | 39 |
| Langsvar og C-kode skrevet fritt | 49 | 28 | 21 |

Brukerens 40/30/30 stemmer med 2024H og 2025H. Faste mønstre:

- **Page replacement** (MIN/FIFO/LRU, 3 rammer, bokstavstreng): 2023H og 2025H, 9 p begge ganger.
- **Adresseoversettelse** (paging, bits, tabellstørrelse, to-nivå): 2024H (9 p) og 2025H (12 p).
- **Skriv et C-program fra bunnen**: hvert år (pthread-sum 2023, numbers.txt med fopen/fprintf 2024, argv/atoi 2025).
- **C-kode med hull eller rekkefølge**: pthread-hull (2024, 16 p), shell med fork/execvp/waitpid (2025, 10 p), utskriftsrekkefølge med condvar (2025, 8 p).
- **fork-forståelse**: forkbomb (2023), «hva skrives ut, er det alltid likt?» (2024).
- **Round robin**: tallregning (2023, 12 p) eller drøfting av kvantum (2024, 4 p; 2025 MC).
- **Filsystem**: FFS-layout i simulatorformat (2024, 7 p), FAT vs NTFS (2024), inode/MFT/FAT-størrelse (MC).
- **Falsk deling**: hvert år (MC 2023/2024, langsvar 2025).

**Kjent feil:** 2024H oppgave 21 skal ha `if (f == 0)`, ikke `if (f > 0)` (`tidligere-eksamen/correction-exam-24.txt`). Løsningsforslaget forutsetter `f == 0`.

## Kilder (`pensum/IDATT2202/`)

### Forelesninger (`forelesninger/`)

Slides fra 2018–2019 (flipped classroom med video), basert på **Anderson & Dahlin, *Operating Systems: Principles and Practice* (OSPP)**. In-class-øvingene er fra høsten 2026, og alle sier «Based on Anderson & Dahlin, OSPP Chapter N».

| Modul | Slides | In-class-øving | OSPP-kap. |
|---|---|---|---|
| 1 Introduction | Lecture 1 (18 s.) | – | 1 |
| 2 Kernel abstraction | Lecture 2 (46 s.) | kernel-exercises-2 (strace, syscall-argumenter, signaler) | 2 |
| 3 Programming interface | Lecture 3 (17 s.) | programming-api-exercises (fork/exec/wait, minishell) | 3 |
| 4 Concurrency and threads | Lecture 4 (28 s.) | threading-exercises (pthreads, fork vs. tråd) | 4 |
| 5 Synchronisation | Lecture 7 (51 s.) | synchronisation-exercises (mutex, condvar, semafor) | 5 |
| 6 Multi-object sync + deadlock | Lecture 8 (41 s.) | – | 6 |
| 7 Scheduling | Lecture 9 (35 s.) | cpu-scheduling-exercises (FIFO, SJF, RR, MLFQ) | 7 (+ OSTEP 8) |
| 8 Address translation | Lecture 5 (37 s.) | address-translation-exercises | 8 |
| 9 Caching and VM | Lecture 6 (44 s.) | caching-and-virtual-memory-exercises (first touch, mmap, FIFO/LRU/MIN) | 9 |
| 10 Storage | Lecture 10 (12 s.) | storage-systems-exercises (disk.py, fops.c) | 11–12 |
| 11 File systems | 13-filesys (33 s.) | filesystems-exercises (ffs.py, fat.py) | 13 |
| 12 Security | Lecture 12 (36 s.) | security-exercises (buffo.c, canary, ASLR) | Extra |

### Canvas-filer (`c-filer/`)

`threadHello-unsafe.c`, `mutex.c`/`no-mutex.c`, `cond.c`, `sem.c`/`sem2.c`. Kompilert med `gcc -Wall -Wextra -std=c17 -pthread`:

- `threadHello-unsafe.c`: race på `bankbalance` (1000 tråder). `pthread_exit(100 + n)` er pekeraritmetikk på `void *` (GNU-utvidelse).
- `mutex.c`/`no-mutex.c`: delt `counter` uten lås gir «Job 5 has finished» flere ganger.
- `cond.c`: to tråder som veksler `1 a 2 b …` med condvar og `broadcast`. Trådfunksjonene mangler `return`.
- `sem.c`: produsent/konsument der `stock_count` leses uten lås (race), og `<unistd.h>` mangler, så `sleep` gir feil i C17.
- `sem2.c`: semafor initialisert til 1 brukt som mutex.

Filene er gode som «finn feilen»-materiale. Våre egne snippets skrives på nytt som gyldig C17 og kopieres ikke.

### Tidligere eksamener (`tidligere-eksamen/`)

2023H, 2024H og 2025H, med løsningsforslag. Løsningene på flervalg er markert visuelt i PDF-en og kommer ikke med i tekstuttrekket. De må leses av sidebildene når de brukes.

### Bøker

- **Kursboka er OSPP**: Anderson & Dahlin, *Operating Systems: Principles and Practice*. Den er ikke fritt tilgjengelig og ligger ikke i mappen. Temaguiden oppgir OSPP-kapittel (fra øvingsarkene) som henvisning, uten lenke.
- **Hailperin gjelder bare sikkerhetsmodulen** (avklart med brukeren mandag 14.12): `bok/osm-rev1.2.pdf`, Max Hailperin, *Operating Systems and Middleware: Supporting Controlled Interaction*, rev. 1.2 (2015). **CC BY-SA 3.0** (sjekket i PDF-en, s. ii). PDF-side = trykt side + 20. Lenke: `https://archive.org/download/osm-rev1.2/osm-rev1.2.pdf#page=<side+20>`.
  - Relevante deler: 11.2 Security Objectives and Principles (s. 468, minste privilegium s. 472), 11.3 User Authentication (s. 474, passord og salt s. 477, tofaktor s. 477), 11.4 Access and Information-Flow Controls (s. 480), 11.5 Viruses and Worms (s. 485, bufferoverflyt s. 487), 9.6.3 Cryptography (s. 435), 7.4 Representing Access Rights (s. 293, tilgangsmatrise s. 295) og setuid (s. 284).
  - Hailperin dekker ikke stack canaries, ASLR i detalj, Morris-ormen, Kerberos eller Thompsons kompilatorbakdør slik slidene gjør. Der er slides og øvingsark kilde.
  - Innhold tilpasset fra Hailperin får kildehenvisning og CC BY-SA 3.0-merknad.
- Definisjoner hentes ellers fra slides, in-class-øvinger og eksamensløsninger, siden sensor retter etter disse.

### Mangler

- `fops.c` og `fileread_multi.c` fra Canvas (`buffo.c` står i arket). Lecture 11 finnes ikke; `13-filesys.pdf` dekker filsystemer.
- **OSPP** (kursboka) finnes ikke i mappen.

### Felle: «response time» har to definisjoner

- Slides L9 og 2025H oppg. 12: *latency/response time = how long does a task take to complete* (altså turnaround).
- Øvingsarket (OSTEP) og 2023H oppg. 17: *response time = time from arrival until it first runs*.

Eksamen oppgir definisjonen når det gjelder tall. Quiz og guide må si hvilken definisjon som brukes.

## Temaer (slugs) og eksamensvekt

Vekt 1–5 styrer eksamensmodus. Poeng er summen over 2023H–2025H.

| # | Slug | Tema | Slides | Bok | Eksamen (poeng 23/24/25) | Vekt |
|---|---|---|---|---|---|---|
| 1 | intro | OS roles, reliability, availability, virtualisation | L1 | OSPP 1 | 4 / 4 / 0 | 2 |
| 2 | kernel | Dual mode, interrupts, traps, exceptions, syscalls, upcalls/signals, VM player | L2 | OSPP 2 | 12 / 6 / 8 | 4 |
| 3 | process-api | fork/exec/wait, file descriptors, pipes, shell, stack/heap, argv | L3 | OSPP 3 | 20 / 26 / 24 | 5 |
| 4 | threads | Thread abstraction, pthreads, yield, cooperative vs. preemptive, TCB | L4 | OSPP 4 | 14 / 20 / 6 | 5 |
| 5 | synchronisation | Races, locks, condvars, semaphores, spinlocks, Mesa/Hoare, barriers | L7 | OSPP 5 | 10 / 4 / 10 | 5 |
| 6 | multi-object | Cache coherence, false sharing, MCS, RCU, deadlock, Banker's | L8 | OSPP 6 | 2 / 6 / 5 | 3 |
| 7 | scheduling | FIFO, SJF/SRTF, RR (quantum), MFQ, max-min fairness, affinity, metrics | L9 | OSPP 7 (+ OSTEP 8) | 12 / 4 / 3 | 4 |
| 8 | address-translation | Base and bounds, segmentation, paging, multi-level, TLB, ASLR | L5 | OSPP 8 | 0 / 17 / 14 | 5 |
| 9 | caching-vm | Locality, write-through/back, demand paging, COW, zero-on-ref, MIN/FIFO/LRU/Clock, working set | L6 | OSPP 9 | 9 / 0 / 19 | 5 |
| 10 | storage | Disk/flash, seek/rotation/transfer, FIFO/SSTF, file API, fsync | L10 | OSPP 11–12 | 2 / 0 / 0 | 2 |
| 11 | file-systems | FAT, FFS/inode, NTFS/MFT, directories, links | 13-filesys | OSPP 13 | 4 / 11 / 6 | 4 |
| 12 | security | Least privilege, passwords/salt, crypto, buffer overflow, canaries, ASLR, worms | L12 | Hailperin 11, 9.6.3, 7.4 | 11 / 2 / 4 | 3 |

Virtualisering legges under `kernel` (VM player, upcall) og `intro` (virtualisering som illusjon). IPC legges under `process-api` (pipe/dup2) og `synchronisation` (CSP).

## Øvingsformater

1. **Temaguide** (engelsk): kort forklaring, begreper med kursets ordlyd, eksamensfeller, libc/syscalls med man-seksjon, OSPP-kapittel (Hailperin-lenke med side for sikkerhet), og hvordan temaet er spurt om på eksamen.
2. **Quiz per tema**:
   - a) Flervalg der `alternativer[0]` er riktig. Gjenbruker motoren fra IDATT2101.
   - b) Auto-rettet med eksakt fasit: ett eller flere felt (tall eller tekst, normalisert). Brukes til «what does this print», antall prosesser, adresseoversettelse, scheduling, page faults og Banker's.
   - c) Langsvar med modellsvar og sjekkliste som studenten krysser av selv. Mønsteret fra EXPH0600 `Besvar`.
3. **C practice**: oppgave, hint, man-sider og skjult løsningsforslag.
4. **Eksamensmodus**: blandet 40/30/30 etter poeng, med 3-timersklokke i localStorage og fasit etter innlevering.

## Verifisering

- Alle C-snippets kompileres og kjøres med `gcc -Wall -Wextra -std=c17 -pthread` på Linux/glibc (Docker), og fasiten sammenlignes med faktisk output. Ikke-deterministiske oppgaver formuleres som «which outputs are possible?».
- `scripts/verifiser-idatt2202.mjs` simulerer scheduling (FIFO/SJF/RR/prioritet), page replacement (FIFO/LRU/MIN/Clock), adresseoversettelse og Banker's, og sjekker hver fasit i quizen.
- `sjekk-quiz.mjs`: nøyaktig ett riktig svar og lengdebalanse. tsc, lint og build til slutt.

## Faser

0. ✅ Inventar og plan (denne fila)
1. Emneside og forside
2. Temaguide (`content/idatt2202/temaer.ts`) med OSPP-henvisninger og Hailperin-lenker for sikkerhet
3. Quiz (MC, auto, langsvar) og verifikasjonsscript, med C-snippets kjørt i Docker
4. C practice og eksamensmodus
5. Eksamensguide med leseplan (eksamen lørdag 19.12)
6. QA: verifikasjon, `sjekk-quiz`, tsc, lint, build, mobil og Chrome
