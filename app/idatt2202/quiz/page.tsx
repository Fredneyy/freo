import type { Metadata } from "next";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import Quiz from "./Quiz";
import { deler, sporsmal } from "./sporsmal";

export const metadata: Metadata = { title: "Quiz · IDATT2202" };

const antall = (t: string) => sporsmal.filter((q) => q.type === t).length;

export default function QuizSide() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <Link href="/idatt2202" className="inline-flex items-center gap-1 text-sm text-zinc-500 hover:underline">
          <ChevronLeft className="size-4" aria-hidden />
          IDATT2202
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight">Quiz</h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          {sporsmal.length} spørsmål på engelsk, som på eksamen: {antall("mc")} flervalg, {antall("fasit")} auto-rettede (utskrift fra
          C-programmer, fork-telling, adresseoversettelse, scheduling, page replacement, Banker&apos;s) og {antall("langsvar")} langsvar
          med modellsvar og kriterier du vurderer deg selv etter. All C-kode er kompilert og kjørt med gcc på Linux, og tallsvarene er
          regnet ut av simulatorer. Resultatene lagres i nettleseren din og vises som svake områder på emnesiden.
        </p>
      </header>
      <Suspense>
        <Quiz sporsmal={sporsmal} deler={deler} />
      </Suspense>
    </div>
  );
}
