import type { Metadata } from "next";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { finnTema } from "@/content/idatt2202/temaer";
import SkjulEtter from "../SkjulEtter";

export const metadata: Metadata = { title: "Eksamensguide · IDATT2202" };

function T({ s }: { s: string }) {
  const t = finnTema(s);
  if (!t) throw new Error(`Ukjent tema: ${s}`);
  return (
    <Link href={`/idatt2202/tema/${s}`} className="underline decoration-zinc-300 underline-offset-2 hover:decoration-zinc-500">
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

const L = ({ href, children }: { href: string; children: ReactNode }) => (
  <Link href={href} className="underline">
    {children}
  </Link>
);

const h2 = "text-xl font-semibold";
const boks = "rounded-xl border border-zinc-200 p-5 dark:border-zinc-800";
const dempet = "text-zinc-600 dark:text-zinc-400";
const liste = "divide-y divide-zinc-200 overflow-hidden rounded-xl border border-zinc-200 text-sm dark:divide-zinc-800 dark:border-zinc-800";

const format: [string, string, string, string][] = [
  ["Flervalg (2 poeng hver)", "30 (15 stk.)", "40 (20 stk.)", "39 (20 stk.)"],
  ["Auto-rettet: tall, utfylling, kode med hull, rekkefølge", "21", "32", "39"],
  ["Langsvar og C-kode du skriver selv", "49", "28", "21"],
];

const monster: { tittel: string; ar: string; temaer: string[] }[] = [
  { tittel: "Skriv et C-program fra bunnen", ar: "Hvert år: pthread-sum (2023 Q11), numbers.txt med filfunksjoner (2024 Q22), argv og atoi (2025 Q23)", temaer: ["process-api", "threads"] },
  { tittel: "C-kode med hull eller rekkefølge", ar: "pthread-hull (2024 Q23), shell med fork/execvp/waitpid (2025 Q22), utskriftsrekkefølge med condvar (2025 Q21)", temaer: ["threads", "synchronisation", "process-api"] },
  { tittel: "fork-forståelse", ar: "Fork-bombe (2023 Q9), «hva skrives ut, og er det alltid likt?» (2024 Q21, med rettingen f == 0)", temaer: ["process-api"] },
  { tittel: "Page replacement", ar: "MIN, FIFO og LRU med 3 rammer på en bokstavstreng: 2023 Q16 og 2025 Q25, 9 poeng begge ganger", temaer: ["caching-vm"] },
  { tittel: "Adresseoversettelse", ar: "Bits, tabellstørrelse og oversettelse, også med to nivåer: 2024 Q24 og 2025 Q24", temaer: ["address-translation"] },
  { tittel: "Round robin", ar: "Tallregning (2023 Q17, 12 poeng) eller drøfting av kvantum (2024 Q26, 2025 Q12 og Q18)", temaer: ["scheduling"] },
  { tittel: "Filsystemer", ar: "FFS-layout (2024 Q25), FAT mot NTFS (2024 Q27), FAT-volumstørrelse (2023 Q18), inode og MFT som flervalg", temaer: ["file-systems"] },
  { tittel: "Falsk deling", ar: "Hvert år: flervalg i 2023 og 2024, langsvar i 2025 (Q26)", temaer: ["multi-object"] },
];

const oppskrifter: { tittel: string; nar: string; punkter: ReactNode[] }[] = [
  {
    tittel: "Flervalg",
    nar: "20 spørsmål, 40 poeng",
    punkter: [
      "Les hele spørsmålet før alternativene. Se etter NOT og «which is true».",
      "Begrepene er slidenes: trap er synkron fra bruker til kjerne, interrupt er asynkron, upcall er kjernen som varsler en prosess.",
      "Er du usikker, kryss av det beste svaret, flagg spørsmålet i Inspera og gå videre. Kom tilbake til slutt.",
      "Feilsvarene er ofte riktige utsagn om noe annet: romlig lokalitet når spørsmålet gjelder tidsmessig, LRU når det gjelder FIFO.",
    ],
  },
  {
    tittel: "Hva skriver programmet ut?",
    nar: "fork, tråder, buffring",
    punkter: [
      "Tegn prosesstreet: hver fork dobler antall prosesser som kjører videre fra samme linje. n fork på rad gir 2ⁿ prosesser.",
      "Følg i, pid og hvem som går videre i løkken. Et barn som kaller exit, forker ikke mer.",
      "Hver prosess har sin egen kopi av variablene. Tråder deler dem.",
      "Spør om rekkefølgen er garantert: uten wait, join, lås eller semafor bestemmer scheduleren. Si det, og forklar hvorfor.",
      "printf uten \\n før fork kan skrives ut to ganger, fordi bufferen kopieres med.",
    ],
  },
  {
    tittel: "Adresseoversettelse",
    nar: "Paging, ett eller to nivåer",
    punkter: [
      "Regn ut bitene først: offset = log₂(sidestørrelse), sidenummer = resten. Skriv dem opp.",
      "Er offset et helt antall hex-sifre (4 KiB = 3 sifre, 64 KiB = 4), del adressen rett i hex. Ellers gå via binært.",
      "To nivåer: første del velger tabell, andre del velger rammen, og offset kopieres uendret.",
      "Ugyldig oppføring på et av nivåene betyr ugyldig adresse eller page fault. Skriv det med ordet oppgaven bruker.",
      "Antall oppføringer = 2^(bits i indeksen), tabellstørrelse = oppføringer × størrelse per oppføring.",
    ],
  },
  {
    tittel: "Page replacement",
    nar: "MIN, FIFO, LRU, clock",
    punkter: [
      "Lag en tabell med én kolonne per referanse og én rad per ramme. Marker hver page fault, og tell også de første innlastingene.",
      "FIFO: kast den eldste innlastingen. LRU: kast den som er brukt for lengst siden. MIN: kast den som brukes lengst frem i tid.",
      "Sjekk svaret ditt: MIN gir aldri flere feil enn de andre.",
      "Clock: følg reglene oppgaven gir for viseren og bruksbiten. De varierer mellom lærebøker.",
    ],
  },
  {
    tittel: "Scheduling",
    nar: "FIFO, SJF, SRTF, RR",
    punkter: [
      "Tegn en tidslinje (Gantt) med start- og sluttid for hver bit.",
      "Turnaround = slutt − ankomst. Ventetid = turnaround − kjøretid.",
      "«Response time» har to definisjoner. Slidene bruker tiden til jobben er ferdig, øvingsarket tiden til jobben kjører første gang. Bruk den oppgaven oppgir, og skriv hvilken du bruker.",
      "RR: en jobb som blir ferdig før kvantumet er brukt opp, gir fra seg CPU-en med en gang. Ved likhet mellom nyankommet og avbrutt jobb: skriv antagelsen din.",
    ],
  },
  {
    tittel: "Skriv et C-program",
    nar: "Ca. 10 poeng hvert år",
    punkter: [
      "Les man-sidene eksamen legger ved: SYNOPSIS gir #include og signatur, RETURN VALUE sier hva som betyr feil.",
      "Ta med #include-linjene, int main(int argc, char *argv[]) og return 0. Det er lette poeng.",
      "Sjekk returverdier: fopen gir NULL, fork og open gir −1, pthread_create gir ikke 0. Skriv feilen med perror eller fprintf(stderr, …).",
      "pthread: void *f(void *arg), pthread_create(&t, NULL, f, arg), pthread_join(t, &ret). Lukk filer og join tråder før return.",
      "Gyldig C med små feil gir mer enn pseudokode. Har du glemt en funksjon, skriv en kommentar om hva den skal gjøre.",
    ],
  },
  {
    tittel: "Langsvar",
    nar: "Forklar, drøft, sammenlign",
    punkter: [
      "Poengene står i oppgaven (for eksempel 2 + 2 + 1). Svar på hver del for seg, i samme rekkefølge.",
      "Definer begrepet med slidenes ord, forklar mekanismen, gi et konkret eksempel og si hva det koster eller løser.",
      "Et lite eksempel med kode eller tall slår et langt avsnitt.",
      "Svar kort. Sensor leter etter bestemte poeng, ikke etter lengde.",
    ],
  },
];

const verb: [string, string][] = [
  ["What does … print? / Describe the output", "Den eksakte utskriften, linje for linje. Er den ikke alltid lik: si hvilke deler som varierer, og hvorfor."],
  ["Will the output always be the same?", "Ja eller nei, og grunnen: hvem som synkroniserer, eller at scheduleren bestemmer."],
  ["Write a program / a snippet", "Gyldig C som kompilerer: includes, main, returverdier. Et «snippet» trenger ikke main."],
  ["Explain / describe", "Mekanismen med riktige begreper, gjerne med et lite eksempel."],
  ["Why does it occur / what is the impact", "Årsaken (for eksempel cache-linjer) og konsekvensen (for eksempel ytelse), hver for seg."],
  ["Calculate / translate", "Svaret i formatet oppgaven ber om (hex, antall, ms), og mellomregningen der det er et skrivefelt."],
  ["Compare / what are the trade-offs", "Punkt for punkt: hva hver løsning er god og dårlig på, og når du velger hvilken."],
];

const tid: [string, number, string][] = [
  ["Bla gjennom settet", 5, "Se hvor de store oppgavene er, og hvor mye de teller."],
  ["Flervalg", 45, "Ca. 2 minutter per spørsmål. Flagg de usikre og gå videre."],
  ["Regneoppgaver og kode med hull", 50, "Page replacement, adresser, scheduling, utfylling. Sikre poeng hvis du har øvd."],
  ["C-program og langsvar", 65, "Ca. 2 minutter per poeng. Begynn med det du kan best."],
  ["Flaggede spørsmål og gjennomlesing", 15, "Svar på alt, også det du er usikker på. 2023-settet sa at feil svar ikke gir trekk. Sjekk forsiden av settet ditt."],
];

const utenat: [string, string][] = [
  ["Prosess-API", "fork returnerer 0 i barnet og barnets pid i forelderen. exec returnerer bare ved feil. wait høster zombier. pipe: fd[0] leses, fd[1] skrives."],
  ["pthreads", "pthread_create(&t, NULL, f, arg), pthread_join(t, &ret), pthread_mutex_lock/unlock, pthread_cond_wait(&c, &m) i en while-løkke, sem_wait/sem_post."],
  ["Paging", "offset = log₂(sidestørrelse). Oppføringer = 2^(VPN-bits). EAT = treff × (TLB + minne) + bom × (TLB + 2 × minne) med ett nivå."],
  ["Disk", "Tilgangstid = seek + rotasjon + overføring. Halv omdreining i snitt: 60 000 ms / RPM / 2."],
  ["Filsystemer", "FFS: direkte + enkel + dobbel indirekte peker, pekere per blokk = blokkstørrelse / pekerstørrelse. FAT-volum = 2^(bits) × klyngestørrelse."],
  ["Tilgjengelighet", "MTTF / (MTTF + MTTR)."],
  ["Banker's", "Need = Max − Allocation. Finn en tråd med Need ≤ Available, legg dens Allocation til Available, og gjenta."],
  ["Deadlock", "Fire betingelser: begrensede ressurser, ingen preemption, venter mens den holder, sirkulær venting."],
];

// Øktene tas i rekkefølge, i ditt eget tempo. Bare de faste punktene er knyttet til datoer.
const okter: { tittel: string; temaer: string[]; innhold: ReactNode }[] = [
  {
    tittel: "Prosesser og C-programmering",
    temaer: ["process-api"],
    innhold: (
      <>
        Les temasiden og ta quizen på temaet. Gjør <L href="/idatt2202/c-oving#fork-status">C practice 2–5</L> (fork, exec, pipe og
        dup2) med man-sidene. Løs 2024 Q21 (fork-løkken, med rettingen f == 0) og shellen i 2025 Q22 uten å se på løsningen.
      </>
    ),
  },
  {
    tittel: "Tråder og synkronisering",
    temaer: ["threads", "synchronisation"],
    innhold: (
      <>
        Temasidene og quizen. Gjør <L href="/idatt2202/c-oving#thread-sum">C practice 7–10</L> (trådsum, race, bounded buffer og
        ping-pong). Løs pthread-hullene i 2024 Q23 og rekkefølgeoppgaven i 2025 Q21.
      </>
    ),
  },
  {
    tittel: "Adresseoversettelse",
    temaer: ["address-translation"],
    innhold: (
      <>
        Temasiden, så de auto-rettede oppgavene i quizen (velg «Auto-rettet» og temaet). Løs 2024 Q24 og 2025 Q24 på papir og sjekk
        mot løsningsforslagene.
      </>
    ),
  },
  {
    tittel: "Caching og virtuelt minne",
    temaer: ["caching-vm"],
    innhold: (
      <>
        Temasiden og quizen. Tegn tabellene for MIN, FIFO og LRU i 2023 Q16 og 2025 Q25 for hånd. Ta også zero-on-reference (2025 Q27)
        og copy-on-write.
      </>
    ),
  },
  {
    tittel: "Scheduling og deadlock",
    temaer: ["scheduling", "multi-object"],
    innhold: (
      <>
        Temasidene og quizen. Regn 2023 Q17 (round robin med to kvanta). Øv på Banker&apos;s og falsk deling i quizen, og skriv et svar
        på 2025 Q26 som du sammenligner med løsningsforslaget.
      </>
    ),
  },
  {
    tittel: "Kjernen og filsystemer",
    temaer: ["kernel", "file-systems"],
    innhold: (
      <>
        Temasidene og quizen. Trap, interrupt, exception og upcall går igjen i flervalg hvert år. Løs FFS-layouten i 2024 Q25 og FAT
        mot NTFS i 2024 Q27.
      </>
    ),
  },
  {
    tittel: "Sikkerhet og resten, og C fra bunnen",
    temaer: ["security", "intro", "storage"],
    innhold: (
      <>
        Temasidene og quizen på de tre temaene med lavest vekt. Skriv så de tre C-programmene fra tidligere eksamener fra bunnen, på
        papir eller i en editor uten autofullføring: 2023 Q11, 2024 Q22 og 2025 Q23. Kompiler dem etterpå og rett feilene.
      </>
    ),
  },
];

const faste: { dato: string; slutt: string; tittel: string; innhold: ReactNode }[] = [
  {
    dato: "Torsdag 17.12",
    slutt: "2026-12-18T00:00:00+01:00",
    tittel: "Prøveeksamen, 3 timer",
    innhold: (
      <>
        Hele 2025-settet på papir på tre timer uten hjelpemidler, eller en full runde i{" "}
        <L href="/idatt2202/eksamensmodus">eksamensmodus</L>. Rett etterpå mot løsningsforslaget, og bruk resten av dagen på temaene
        der du mistet mest. Se <L href="/idatt2202">svake områder</L> på emnesiden.
      </>
    ),
  },
  {
    dato: "Fredag 18.12",
    slutt: "2026-12-19T00:00:00+01:00",
    tittel: "Lett repetisjon",
    innhold: (
      <>
        Ikke nytt stoff. Gå gjennom «Dette må du kunne utenat» og dine <L href="/idatt2202/quiz">lagrede feil</L> i quizen. Ta
        eventuelt en halv runde i eksamensmodus. Sjekk eksamensrommet i Studentweb, og legg deg tidlig.
      </>
    ),
  },
  {
    dato: "Lørdag 19.12",
    slutt: "2026-12-19T12:00:00+01:00",
    tittel: "Eksamen kl. 09:00",
    innhold: "Sluppenvegen 14, Inspera, 3 timer. Ta med studentkort og en godkjent enkel kalkulator. Ingen andre hjelpemidler.",
  },
];

export default function Guide() {
  return (
    <div className="space-y-12">
      <header className="space-y-2">
        <Link href="/idatt2202" className="inline-flex items-center gap-1 text-sm text-zinc-500 hover:underline">
          <ChevronLeft className="size-4" aria-hidden />
          IDATT2202
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight">Eksamensguide</h1>
        <p className={dempet}>
          Tre timer skriftlig i Inspera med hjelpemiddelkode D: ingen notater, bare en enkel kalkulator. Eksamen legger ved
          man-sidene for C-funksjonene du trenger. Oppgavene er på engelsk, og du kan svare på engelsk eller norsk. Rådene bygger på
          eksamenene 2023, 2024 og 2025 med løsningsforslag. De er våre anbefalinger, ikke offisielle krav fra emneansvarlig.
          Settene ligger på Canvas og i pensummappa.
        </p>
        <nav className="flex flex-wrap gap-x-4 gap-y-1 pt-2 text-sm">
          {[
            ["#format", "Oppgaveformat"],
            ["#monster", "Det som går igjen"],
            ["#svar", "Slik svarer du"],
            ["#tid", "Tidsbruk"],
            ["#utenat", "Kunne utenat"],
            ["#plan", "Leseplan"],
          ].map(([href, t]) => (
            <a key={href} href={href} className="text-zinc-500 hover:underline">
              {t}
            </a>
          ))}
        </nav>
      </header>

      <section id="format" className="scroll-mt-6 space-y-4">
        <h2 className={h2}>Oppgaveformat</h2>
        <p className={dempet}>
          Alle tre settene har ca. 100 poeng. Siden 2024 har fordelingen vært ca. 40 % flervalg, 30 % auto-rettet og 30 % langsvar
          og C-kode. I 2024 og 2025 kom flervalgene først og de større oppgavene til slutt. I 2023 var de blandet.
        </p>
        <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
          <table className="w-full text-sm">
            <thead className="bg-zinc-50 text-left dark:bg-zinc-900">
              <tr>
                <th className="px-4 py-2 font-medium">Poeng per type</th>
                <th className="px-4 py-2 font-medium tabular-nums">2023</th>
                <th className="px-4 py-2 font-medium tabular-nums">2024</th>
                <th className="px-4 py-2 font-medium tabular-nums">2025</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {format.map(([type, ...ar]) => (
                <tr key={type}>
                  <td className="px-4 py-2">{type}</td>
                  {ar.map((a, i) => (
                    <td key={i} className="px-4 py-2 tabular-nums">
                      {a}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={`text-sm ${dempet}`}>
          2024-settet har en kjent feil: i Q21 skal det stå <code className="font-mono">if (f == 0)</code>, ikke{" "}
          <code className="font-mono">if (f &gt; 0)</code>. Løsningsforslaget forutsetter <code className="font-mono">f == 0</code>.
        </p>
      </section>

      <section id="monster" className="scroll-mt-6 space-y-4">
        <h2 className={h2}>Det som går igjen</h2>
        <ul className={liste}>
          {monster.map((m) => (
            <li key={m.tittel} className="grid gap-1 px-4 py-3 sm:grid-cols-[12rem_1fr]">
              <span className="font-medium">{m.tittel}</span>
              <div className="space-y-1">
                <p>{m.ar}</p>
                <p className={dempet}>
                  Øv med: <Ts s={m.temaer} />
                </p>
              </div>
            </li>
          ))}
        </ul>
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
          <p className={`text-sm ${dempet}`}>
            Spørsmål i stil med 2025 Q26: «Explain false sharing (2 points). Why does it occur (2 points), and what impact does it have
            on performance (1 point)?»
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-red-50 p-5 text-sm dark:bg-red-950/40">
              <p className="font-medium text-red-800 dark:text-red-300">Svakt</p>
              <p className="mt-2">False sharing is when two threads share the same variable, so they have to use a lock. This makes the program slower.</p>
              <p className={`mt-3 ${dempet}`}>
                Feil definisjon: ved falsk deling deler trådene nettopp ikke variabelen. Svaret sier ingenting om cache-linjer, og
                «slower» står uten forklaring.
              </p>
            </div>
            <div className="rounded-xl bg-emerald-50 p-5 text-sm dark:bg-emerald-950/40">
              <p className="font-medium text-emerald-800 dark:text-emerald-300">Godt</p>
              <p className="mt-2">
                False sharing happens when threads on different cores write to different variables that happen to lie in the same cache
                line. It occurs because cache coherence works on whole cache lines (often 64 bytes): when one core writes, the line is
                invalidated in the other cores&apos; caches, even though they use other bytes in it. The line then bounces between the
                cores, and every access becomes a cache miss, so the program can run much slower than with one thread. Padding or
                aligning each variable to its own cache line removes the problem.
              </p>
            </div>
          </div>
          <p className={`text-sm ${dempet}`}>
            Det gode svaret har tre deler i samme rekkefølge som poengene: hva det er, hvorfor det skjer og hva det koster. Det
            avslutter med en løsning.
          </p>
        </div>
      </section>

      <section id="tid" className="scroll-mt-6 space-y-4">
        <h2 className={h2}>Tidsbruk på tre timer</h2>
        <div className="flex h-3 overflow-hidden rounded-full">
          {tid.map(([t, min], i) => (
            <div
              key={t}
              style={{ width: `${(min / 180) * 100}%` }}
              className={["bg-zinc-300", "bg-sky-400", "bg-amber-400", "bg-emerald-400", "bg-zinc-400"][i] + " dark:opacity-80"}
            />
          ))}
        </div>
        <ul className={liste}>
          {tid.map(([t, min, r]) => (
            <li key={t} className="grid gap-1 px-4 py-3 sm:grid-cols-[4rem_14rem_1fr]">
              <span className="font-mono text-zinc-500">{min} min</span>
              <span className="font-medium">{t}</span>
              <span className={dempet}>{r}</span>
            </li>
          ))}
        </ul>
        <p className={`text-sm ${dempet}`}>
          Ca. 100 poeng på 180 minutter gir knapt 2 minutter per poeng. Flervalg går raskere enn det, så du får mer tid til C-programmet.
          Står du fast, gå videre og kom tilbake.
        </p>
      </section>

      <section id="utenat" className="scroll-mt-6 space-y-4">
        <h2 className={h2}>Dette må du kunne utenat</h2>
        <p className={dempet}>
          Du har ikke med notater. Man-sidene gir deg signaturene til funksjonene oppgaven trenger, men ikke formlene eller hvordan
          funksjonene brukes sammen.
        </p>
        <dl className={liste}>
          {utenat.map(([t, x]) => (
            <div key={t} className="grid gap-1 px-4 py-3 sm:grid-cols-[9rem_1fr]">
              <dt className="font-medium">{t}</dt>
              <dd className={dempet}>{x}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="plan" className="scroll-mt-6 space-y-5">
        <h2 className={h2}>Leseplan</h2>
        <p className={dempet}>
          Planen er delt i økter, ikke dager. Begynn på økt 1 uansett hvilken dag du starter, og ta øktene i rekkefølge i ditt eget
          tempo. Hver økt tar 2–3 timer, og de tyngste temaene kommer først. Bare de tre faste punktene nederst er knyttet til datoer, og
          de regnes bakover fra eksamen lørdag 19.12.
        </p>
        <ol className={liste}>
          {okter.map((o, i) => (
            <li key={o.tittel} className="grid gap-1 px-4 py-3 sm:grid-cols-[5rem_1fr]">
              <span className="font-medium text-zinc-500">Økt {i + 1}</span>
              <div className="space-y-1">
                <p className="font-medium">{o.tittel}</p>
                <p className={dempet}>
                  <Ts s={o.temaer} />
                </p>
                <p>{o.innhold}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className={`${boks} space-y-2 text-sm`}>
          <p className="font-medium">Hvis du ligger etter</p>
          <p className={dempet}>
            Slå sammen økt 6 og 7, og kutt <Ts s={["intro", "storage"]} /> først. De har lavest vekt. Ikke kutt prøveeksamen: den viser
            hvor du mister poeng, og den gir tidsfølelsen. Har du bare én økt før prøveeksamen, ta økt 1 og de auto-rettede oppgavene i
            quizen.
          </p>
          <p className="font-medium">Hvis du ligger foran</p>
          <p className={dempet}>
            Ta 2023- eller 2024-settet på tre timer i tillegg. Ta også en runde med alle langsvarene i quizen.
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="font-semibold">Faste punkter</h3>
          <ol className={liste}>
            {faste.map((f) => (
              <SkjulEtter key={f.dato} til={f.slutt}>
                <li className="grid gap-1 px-4 py-3 sm:grid-cols-[8rem_1fr]">
                  <span className="font-medium text-zinc-500">{f.dato}</span>
                  <div className="space-y-1">
                    <p className="font-medium">{f.tittel}</p>
                    <p>{f.innhold}</p>
                  </div>
                </li>
              </SkjulEtter>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
