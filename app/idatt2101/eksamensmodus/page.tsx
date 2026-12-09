import type { Metadata } from "next";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import Quiz from "../quiz/Quiz";
import { deler, sporsmal } from "../quiz/sporsmal";

export const metadata: Metadata = { title: "Eksamensmodus · IDATT2101" };

export default function Eksamensmodus() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <Link href="/idatt2101" className="inline-flex items-center gap-1 text-sm text-zinc-500 hover:underline">
          <ChevronLeft className="size-4" aria-hidden />
          IDATT2101
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight">Eksamensmodus</h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Spørsmål fra alle temaer, trukket etter hvor ofte temaet kommer på eksamen. Kompleksitet, rekursjon, quicksort, heap, grafer, spenntrær
          og komprimering dukker opp oftest, og nisjetemaer sjelden. Vektene bygger på eksamenene 2024H og 2025H og TDAT2005-settene fra 2013–2019.
        </p>
      </header>
      <Suspense>
        <Quiz sporsmal={sporsmal} deler={deler} eksamensmodus />
      </Suspense>
    </div>
  );
}
