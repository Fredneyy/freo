"use client";

import { ArrowLeft, ArrowRight, Check, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import type { Begrep } from "@/content/exph0600/kapitler";
import { Avsnitt } from "../Avsnitt";

type Runde = { kort: Begrep[]; i: number; snudd: boolean; kan: Begrep[]; ovMer: Begrep[] };

function stokk<T>(xs: T[]): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const chip = (aktiv: boolean) =>
  `rounded-full border px-3 py-1 text-sm transition-colors ${
    aktiv
      ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900"
      : "border-zinc-300 hover:border-zinc-500 dark:border-zinc-700"
  }`;
const knapp =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-300 px-4 py-2.5 hover:border-zinc-500 dark:border-zinc-700";
const hoved =
  "rounded-lg bg-zinc-900 px-5 py-2.5 font-medium text-white enabled:hover:bg-zinc-700 disabled:opacity-40 dark:bg-zinc-100 dark:text-zinc-900 dark:enabled:hover:bg-zinc-300";

const kapNavn = (b: Begrep) => `${/^\d+$/.test(b.slug) ? `Kap. ${b.slug}: ` : ""}${b.kapittel}`;

export default function Flashcards({
  begreper: alleBegreper,
  personer,
  deler,
}: {
  begreper: Begrep[];
  personer: Begrep[];
  deler: { nr: number; tittel: string }[];
}) {
  const [kortstokk, setKortstokk] = useState<"begreper" | "personer">("begreper");
  const begreper = kortstokk === "personer" ? personer : alleBegreper;
  const [del, setDel] = useState<number | null>(null);
  const [kaps, setKaps] = useState<string[]>([]);
  const [termForst, setTermForst] = useState(true);
  const [runde, setRunde] = useState<Runde | null>(null);

  const utvalg = begreper.filter((b) => (kaps.length ? kaps.includes(b.slug) : del === null || b.del === del));
  const kapitler = [...new Map(begreper.filter((b) => del === null || b.del === del).map((b) => [b.slug, kapNavn(b)]))];

  const start = (kort: Begrep[]) => setRunde({ kort: stokk(kort), i: 0, snudd: false, kan: [], ovMer: [] });

  const kort = runde?.kort[runde.i];
  const snu = () => runde && setRunde({ ...runde, snudd: !runde.snudd });
  const marker = (kan: boolean) =>
    runde &&
    kort &&
    setRunde({
      ...runde,
      i: runde.i + 1,
      snudd: false,
      kan: kan ? [...runde.kan, kort] : runde.kan,
      ovMer: kan ? runde.ovMer : [...runde.ovMer, kort],
    });

  // Tastatur som i Quizlet: mellomrom snur, → kan, ← øv mer.
  useEffect(() => {
    if (!kort) return;
    const tast = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest("input, select, textarea")) return;
      // preventDefault hindrer også at mellomrom trykker på knappen som har fokus.
      if (e.key === " ") {
        e.preventDefault();
        snu();
      } else if (e.key === "ArrowRight") marker(true);
      else if (e.key === "ArrowLeft") marker(false);
    };
    window.addEventListener("keydown", tast);
    return () => window.removeEventListener("keydown", tast);
  });

  if (!runde) {
    return (
      <div className="space-y-6">
        <fieldset className="space-y-2">
          <legend className="text-sm font-medium">Kortstokk</legend>
          <div className="flex gap-2">
            <button className={chip(kortstokk === "begreper")} onClick={() => (setKortstokk("begreper"), setKaps([]))}>
              Begreper
            </button>
            <button className={chip(kortstokk === "personer")} onClick={() => (setKortstokk("personer"), setKaps([]))}>
              Personer
            </button>
          </div>
        </fieldset>

        <fieldset className="space-y-2">
          <legend className="text-sm font-medium">Del</legend>
          <div className="flex flex-wrap gap-2">
            <button className={chip(del === null)} onClick={() => (setDel(null), setKaps([]))}>
              Alle
            </button>
            {deler.map((d) => (
              <button key={d.nr} className={chip(del === d.nr)} onClick={() => (setDel(d.nr), setKaps([]))}>
                {d.nr}. {d.tittel}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="space-y-2">
          <legend className="text-sm font-medium">Kapitler {kaps.length ? `(${kaps.length} valgt)` : `(alle${del ? ` i del ${del}` : ""})`}</legend>
          <div className="flex flex-wrap gap-2">
            {kapitler.map(([slug, navn]) => (
              <button
                key={slug}
                aria-pressed={kaps.includes(slug)}
                className={chip(kaps.includes(slug))}
                onClick={() => setKaps((k) => (k.includes(slug) ? k.filter((s) => s !== slug) : [...k, slug]))}
              >
                {navn}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="space-y-2">
          <legend className="text-sm font-medium">Vis først</legend>
          <div className="flex gap-2">
            <button className={chip(termForst)} onClick={() => setTermForst(true)}>
              {kortstokk === "personer" ? "Person" : "Begrep"}
            </button>
            <button className={chip(!termForst)} onClick={() => setTermForst(false)}>
              {kortstokk === "personer" ? "Hva hen mente" : "Forklaring"}
            </button>
          </div>
        </fieldset>

        <button onClick={() => start(utvalg)} disabled={utvalg.length === 0} className={hoved}>
          Start ({utvalg.length} kort)
        </button>
      </div>
    );
  }

  if (!kort) {
    const { kan, ovMer } = runde;
    return (
      <div className="space-y-6">
        <div className="rounded-xl bg-zinc-100 p-6 text-center dark:bg-zinc-900">
          <p className="text-4xl font-semibold tabular-nums">
            {kan.length} / {runde.kort.length}
          </p>
          <p className="mt-1 text-zinc-600 dark:text-zinc-400">kunne du</p>
        </div>
        {ovMer.length > 0 && (
          <div className="space-y-2">
            <h2 className="font-semibold">Øv mer på</h2>
            <ul className="flex flex-wrap gap-2 text-sm">
              {ovMer.map((b) => (
                <li key={b.slug + b.term} className="rounded-full border border-zinc-300 px-3 py-1 dark:border-zinc-700">
                  {b.term}
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="flex flex-wrap gap-3">
          {ovMer.length > 0 && (
            <button onClick={() => start(ovMer)} className={hoved}>
              Øv på de {ovMer.length} du ikke kunne
            </button>
          )}
          <button onClick={() => start(runde.kort)} className={knapp}>
            Alle kortene igjen
          </button>
          <button onClick={() => setRunde(null)} className={knapp}>
            Velg andre kort
          </button>
        </div>
      </div>
    );
  }

  const forside = termForst ? (
    <p className="text-2xl font-semibold tracking-tight">{kort.term}</p>
  ) : (
    <div className="leading-relaxed">
      <Avsnitt tekst={kort.forklaring} />
    </div>
  );
  const bakside = termForst ? (
    <div className="leading-relaxed">
      <Avsnitt tekst={kort.forklaring} />
    </div>
  ) : (
    <p className="text-2xl font-semibold tracking-tight">{kort.term}</p>
  );
  const side = "flex flex-col justify-center gap-4 rounded-2xl border border-zinc-200 bg-white p-6 [grid-area:1/1] backface-hidden sm:p-8 dark:border-zinc-800 dark:bg-zinc-950";

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between text-sm text-zinc-500">
        <span className="tabular-nums">
          {runde.i + 1} / {runde.kort.length}
        </span>
        <button onClick={() => setRunde(null)} className="hover:underline">
          Avslutt
        </button>
      </div>
      <div className="h-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
        <div className="h-full bg-zinc-900 dark:bg-zinc-100" style={{ width: `${(runde.i / runde.kort.length) * 100}%` }} />
      </div>

      {/* key: nytt kort starter med forsiden opp, uten å animere tilbake og røpe svaret. */}
      <div key={kort.slug + kort.term} className="perspective-distant">
        <div
          onClick={snu}
          className={`grid min-h-72 cursor-pointer transition-transform duration-500 transform-3d motion-reduce:transition-none ${
            runde.snudd ? "rotate-y-180" : ""
          }`}
        >
          <div className={side} aria-hidden={runde.snudd}>
            {forside}
            <p className="text-sm text-zinc-500">{kapNavn(kort)}</p>
          </div>
          <div className={`${side} rotate-y-180`} aria-hidden={!runde.snudd}>
            {bakside}
            <p className="text-sm text-zinc-500">{kapNavn(kort)}</p>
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
      <p className="text-center text-xs text-zinc-500 max-sm:hidden">
        Mellomrom snur kortet · ← øv mer · → kan den
      </p>
    </div>
  );
}
