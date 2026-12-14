import type { Metadata } from "next";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { sporsmal } from "../quiz/sporsmal";
import Eksamen from "./Eksamen";

export const metadata: Metadata = { title: "Eksamensmodus · IDATT2202" };

export default function Eksamensmodus() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <Link href="/idatt2202" className="inline-flex items-center gap-1 text-sm text-zinc-500 hover:underline">
          <ChevronLeft className="size-4" aria-hidden />
          IDATT2202
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight">Eksamensmodus</h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          En prøveeksamen med samme oppbygning som 2024 og 2025: flervalg à 2 poeng først, så oppgaver med eksakt svar, så
          langsvar. Temaene trekkes etter hvor tungt de veier på eksamen. Klokka og svarene lagres i nettleseren, så du kan laste
          siden på nytt uten å miste noe. Når tiden er ute, leveres besvarelsen automatisk. Fasit, forklaringer og modellsvar vises
          først etter levering, og langsvarene vurderer du selv etter kriteriene. Som på eksamen har du ingen hjelpemidler bortsett
          fra en enkel kalkulator.
        </p>
      </header>
      <Eksamen sporsmal={sporsmal} />
    </div>
  );
}
