import type { Metadata } from "next";
import Link from "next/link";
import { temaer } from "@/content/idatt2202/temaer";
import Nedtelling from "./Nedtelling";
import SvakeOmrader from "./SvakeOmrader";

export const metadata: Metadata = { title: "IDATT2202 Operativsystemer" };

const titler = Object.fromEntries(temaer.map((t) => [t.slug, t.tittel]));

const HAILPERIN = "https://archive.org/download/osm-rev1.2/osm-rev1.2.pdf";

// Seksjoner uten href er ikke laget ennå og vises som «kommer».
const seksjoner: { href?: string; tittel: string; tekst: string }[] = [
  { href: "/idatt2202/tema", tittel: "Temaer", tekst: "Øvingsguide per tema på engelsk: begreper, eksamensfeller, syscalls og libc-funksjoner med man-seksjon." },
  { href: "/idatt2202/guide", tittel: "Eksamensguide", tekst: "Oppgavetypene, svaroppskrifter, tidsbruk og leseplan i økter." },
  { href: "/idatt2202/quiz", tittel: "Quiz", tekst: "Flervalg, oppgaver med eksakt fasit (output, adresser, page faults, scheduling) og langsvar med modellsvar." },
  { href: "/idatt2202/c-oving", tittel: "C practice", tekst: "Små programmer du skriver og kompilerer selv med gcc og man-sidene. Løsningsforslag på forespørsel." },
  { href: "/idatt2202/eksamensmodus", tittel: "Eksamensmodus", tekst: "Blandet sett med ca. 40 % flervalg, 30 % auto-rettet og 30 % langsvar, med klokke." },
];

export default function Idatt2202() {
  return (
    <div className="space-y-10">
      <section className="space-y-3">
        <p className="font-mono text-sm text-zinc-500">IDATT2202</p>
        <h1 className="text-3xl font-semibold tracking-tight">Operativsystemer</h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          <Nedtelling />
        </p>
      </section>

      <section className="grid gap-3 sm:grid-cols-2">
        {seksjoner.map((s) =>
          s.href ? (
            <Link
              key={s.tittel}
              href={s.href}
              className="block rounded-xl border border-zinc-200 p-5 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600"
            >
              <p className="font-medium">{s.tittel}</p>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{s.tekst}</p>
            </Link>
          ) : (
            <div key={s.tittel} className="rounded-xl border border-dashed border-zinc-200 p-5 opacity-60 dark:border-zinc-800">
              <p className="font-medium">
                {s.tittel} <span className="text-sm font-normal text-zinc-500">· kommer</span>
              </p>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{s.tekst}</p>
            </div>
          ),
        )}
      </section>

      <SvakeOmrader titler={titler} />

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Eksamen</h2>
        <p>
          Lørdag 19. desember 2026 kl. 09:00. Tre timer skriftlig skoleeksamen i Inspera, teller 100 %. Hjelpemiddelkode D:
          ingen trykte eller håndskrevne hjelpemidler, bare en bestemt enkel kalkulator. Oppgavene er på engelsk, og du kan
          svare på engelsk eller norsk.
        </p>
        <div className="rounded-xl bg-zinc-100 p-5 dark:bg-zinc-900">
          <p className="font-medium">Ca. 40 % flervalg, 30 % auto-rettet, 30 % langsvar</p>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            2024 og 2025 hadde 20 flervalgsspørsmål à 2 poeng. Resten var utfylling og tall (page replacement, adresseoversettelse,
            C-kode med hull, utskriftsrekkefølge) og skriftlige svar, blant annet ett C-program du skriver fra bunnen. Eksamen
            legger ved man-sidene for libc-funksjonene som trengs, så det viktige er å kunne lese dem raskt.
          </p>
        </div>
      </section>

      <section className="space-y-3 rounded-xl border border-zinc-200 p-5 text-sm dark:border-zinc-800">
        <h2 className="font-semibold">Kilder</h2>
        <p className="text-zinc-700 dark:text-zinc-300">
          Forelesningene og in-class-øvingene bygger på Anderson og Dahlin: <em>Operating Systems: Principles and Practice</em>{" "}
          (OSPP). Temaene viser hvilket OSPP-kapittel de hører til. Definisjonene her følger slidene, øvingene og løsningsforslagene,
          fordi det er dem sensor retter etter.
        </p>
        <p className="text-zinc-700 dark:text-zinc-300">
          Sikkerhetsmodulen bruker også Max Hailperin:{" "}
          <a href={HAILPERIN} target="_blank" rel="noopener noreferrer" className="underline">
            <em>Operating Systems and Middleware</em>
          </a>{" "}
          (rev. 1.2), som er fritt lisensiert under CC BY-SA 3.0.
        </p>
      </section>
    </div>
  );
}
