import type { Metadata } from "next";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import Quiz from "./Quiz";
import { deler, sporsmal } from "./sporsmal";

export const metadata: Metadata = { title: "Quiz · IDATT2101" };

export default function QuizSide() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <Link href="/idatt2101" className="inline-flex items-center gap-1 text-sm text-zinc-500 hover:underline">
          <ChevronLeft className="size-4" aria-hidden />
          IDATT2101
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight">Quiz</h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          {sporsmal.length} flervalgsspørsmål: begreper, kjøretid for kode, tracing på tabeller og grafer, og valg av datastruktur
          eller algoritme. Tracing-fasitene er regnet ut ved å kjøre algoritmene. Resultatene lagres i nettleseren din og vises
          som svake områder på emnesiden.
        </p>
      </header>
      <Suspense>
        <Quiz sporsmal={sporsmal} deler={deler} />
      </Suspense>
    </div>
  );
}
