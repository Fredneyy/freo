import type { Metadata } from "next";
import Link from "next/link";
import { BOK_URL, temaer } from "@/content/idatt2101/temaer";
import Nedtelling from "./Nedtelling";
import SvakeOmrader from "./SvakeOmrader";

const titler = Object.fromEntries(temaer.map((t) => [t.slug, t.tittel]));

export const metadata: Metadata = { title: "IDATT2101 Algoritmer og datastrukturer" };

const CHEATSHEET = "https://blob.tihlde.org/public/AlgdatCheatsheet.pdf";

const seksjoner: { href: string; tittel: string; tekst: string }[] = [
  { href: "/idatt2101/tema", tittel: "Temaer", tekst: "Øvingsguide per tema: kjøretider, når algoritmen brukes, feller og hvordan det spørres på eksamen." },
  { href: "/idatt2101/guide", tittel: "Eksamensguide", tekst: "Oppgavemønsteret, tidsbruk, hva som bør stå på A4-arket, og leseplan for dagene som er igjen." },
  { href: "/idatt2101/quiz", tittel: "Quiz", tekst: "Begreper, kjøretidsanalyse, tracing og valg av algoritme, per tema." },
  { href: "/idatt2101/eksamensmodus", tittel: "Eksamensmodus", tekst: "Blandede spørsmål fra alle temaer, vektet etter hvor ofte temaet har vært på eksamen." },
];

export default function Idatt2101() {
  return (
    <div className="space-y-10">
      <section className="space-y-3">
        <p className="font-mono text-sm text-zinc-500">IDATT2101</p>
        <h1 className="text-3xl font-semibold tracking-tight">Algoritmer og datastrukturer</h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          <Nedtelling />
        </p>
      </section>

      <section className="grid gap-3 sm:grid-cols-2">
        {seksjoner.map((s) => (
          <Link
            key={s.tittel}
            href={s.href}
            className="block rounded-xl border border-zinc-200 p-5 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600"
          >
            <p className="font-medium">{s.tittel}</p>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{s.tekst}</p>
          </Link>
        ))}
      </section>

      <SvakeOmrader titler={titler} />

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Eksamen</h2>
        <p>
          Lørdag 12. desember 2026 kl. 09:00. Fire timer skriftlig skoleeksamen i Inspera. Teller 60 %, mappen teller
          40 %, og begge må bestås. Tillatt hjelpemiddel: <strong>ett A4-ark med egne notater</strong>.
        </p>
        <div className="rounded-xl bg-zinc-100 p-5 dark:bg-zinc-900">
          <p className="font-medium">Fem oppgaver à 20 %</p>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            I 2024 og 2025 var oppgave 1 kjøretidsanalyse av fem programmer, og oppgave 4 én graf med SCC,
            topologisk sortering, spenntre og flyt eller korteste vei. Oppgave 5 var quicksort og/eller heapsort.
            Oppgave 2 og 3 har variert mellom hashing, heap, ALT, komprimering og NP. De eldre settene fra TDAT2005
            (2013–2019) har de samme oppgavetypene: kjøretid og en grafoppgave hvert år, og komprimering nesten hvert år.
          </p>
        </div>
      </section>

      <section className="space-y-3 rounded-xl border border-zinc-200 p-5 text-sm dark:border-zinc-800">
        <h2 className="font-semibold">Bok og notatark</h2>
        <p className="text-zinc-700 dark:text-zinc-300">
          Pensumboka, Hafting og Ljosland: <em>Algoritmer og datastrukturer</em>, kan leses gratis i{" "}
          <a href={BOK_URL} target="_blank" rel="noopener noreferrer" className="underline">
            Nettbiblioteket hos Nasjonalbiblioteket
          </a>{" "}
          fra norsk IP-adresse. Temaene som står i boka, lenker til riktig side. Lenkene åpnes i ny fane. Alt fagstoff på fagsidene er også pensum.
        </p>
        <p className="text-zinc-700 dark:text-zinc-300">
          Studentene har laget et{" "}
          <a href={CHEATSHEET} className="underline">
            A4-cheatsheet
          </a>{" "}
          med formler og kjøretider. Quizen her øver ikke på å pugge det, men på å <em>bruke</em> det: tracing,
          analyse og valg av algoritme.
        </p>
      </section>
    </div>
  );
}
