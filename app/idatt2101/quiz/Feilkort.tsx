"use client";

import { ArrowLeft, ArrowRight, Check, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { oppdaterFeil } from "../feilbank";
import Oppgave from "./Oppgave";
import type { Sporsmal } from "./Quiz";

const knapp =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-300 px-4 py-2.5 hover:border-zinc-500 dark:border-zinc-700";
const hoved =
  "rounded-lg bg-zinc-900 px-5 py-2.5 font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300";

// Flashcards av quizspørsmål: spørsmålet foran, riktig svar og forklaring bak. «Kan den» teller som riktig svar i feilbanken.
export default function Feilkort({ sporsmal, avslutt }: { sporsmal: Sporsmal[]; avslutt: () => void }) {
  const [kort, setKort] = useState(sporsmal);
  const [i, setI] = useState(0);
  const [snudd, setSnudd] = useState(false);
  const [ovMer, setOvMer] = useState<Sporsmal[]>([]);
  const q = kort[i];

  const snu = () => setSnudd((s) => !s);
  const marker = (kan: boolean) => {
    if (!q) return;
    oppdaterFeil(q.id, kan);
    if (!kan) setOvMer((o) => [...o, q]);
    setSnudd(false);
    setI(i + 1);
  };
  const start = (xs: Sporsmal[]) => (setKort(xs), setI(0), setSnudd(false), setOvMer([]));

  useEffect(() => {
    if (!q) return;
    const tast = (e: KeyboardEvent) => {
      if (e.key === " ") {
        e.preventDefault();
        snu();
      } else if (e.key === "ArrowRight") marker(true);
      else if (e.key === "ArrowLeft") marker(false);
    };
    window.addEventListener("keydown", tast);
    return () => window.removeEventListener("keydown", tast);
  });

  if (!q) {
    return (
      <div className="space-y-6">
        <div className="rounded-xl bg-zinc-100 p-6 text-center dark:bg-zinc-900">
          <p className="text-4xl font-semibold tabular-nums">
            {kort.length - ovMer.length} / {kort.length}
          </p>
          <p className="mt-1 text-zinc-600 dark:text-zinc-400">kunne du</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {ovMer.length > 0 && (
            <button onClick={() => start(ovMer)} className={hoved}>
              Øv på de {ovMer.length} du ikke kunne
            </button>
          )}
          <button onClick={avslutt} className={knapp}>
            Tilbake
          </button>
        </div>
      </div>
    );
  }

  const side =
    "flex flex-col justify-center gap-4 rounded-2xl border border-zinc-200 bg-white p-6 [grid-area:1/1] backface-hidden sm:p-8 dark:border-zinc-800 dark:bg-zinc-950";
  const kapittel = <p className="text-sm text-zinc-500">Del {q.del} · {q.kapittelTittel}</p>;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between text-sm text-zinc-500">
        <span className="tabular-nums">
          {i + 1} / {kort.length}
        </span>
        <button onClick={avslutt} className="hover:underline">
          Avslutt
        </button>
      </div>
      <div className="h-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
        <div className="h-full bg-zinc-900 dark:bg-zinc-100" style={{ width: `${(i / kort.length) * 100}%` }} />
      </div>

      <div key={q.id + i} className="perspective-distant">
        <div
          onClick={snu}
          className={`grid min-h-72 cursor-pointer transition-transform duration-500 transform-3d motion-reduce:transition-none ${
            snudd ? "rotate-y-180" : ""
          }`}
        >
          <div className={side} aria-hidden={snudd}>
            <p className="text-lg font-medium leading-relaxed">{q.sporsmal}</p>
            <Oppgave q={q} />
            {kapittel}
          </div>
          <div className={`${side} rotate-y-180`} aria-hidden={!snudd}>
            <p className={`text-xl font-semibold tracking-tight text-emerald-700 dark:text-emerald-400 ${q.mono ? "font-mono" : ""}`}>{q.alternativer[0]}</p>
            <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">{q.forklaring}</p>
            {kapittel}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-[1fr_auto_1fr] gap-3">
        <button onClick={() => marker(false)} className={`${knapp} text-amber-700 dark:text-amber-400`}>
          <ArrowLeft className="size-4" aria-hidden />
          Øv mer
        </button>
        <button onClick={snu} className={knapp} aria-label="Snu kortet">
          <RotateCcw className="size-4" aria-hidden />
        </button>
        <button onClick={() => marker(true)} className={`${knapp} text-emerald-700 dark:text-emerald-400`}>
          Kan den
          <Check className="size-4" aria-hidden />
          <ArrowRight className="size-4 max-sm:hidden" aria-hidden />
        </button>
      </div>
      <p className="text-center text-xs text-zinc-500 max-sm:hidden">Mellomrom snur kortet · ← øv mer · → kan den</p>
    </div>
  );
}
