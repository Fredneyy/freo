"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState, useSyncExternalStore } from "react";
import type { QuizSporsmal } from "@/content/idatt2202/quiz";
import { abonnerFeil, fjernFeil, lesFeilRaw, oppdaterFeil, parseFeil, RIKTIG_PA_RAD, tomFeil } from "../feilbank";
import { registrer } from "../quizStats";
import Oppgave from "./Oppgave";

export type Sporsmal = QuizSporsmal & { del: number; kapittelTittel: string; vekt: number };

type Item = { q: Sporsmal; alternativer: string[]; riktig: number };
type Runde = { items: Item[]; svar: (number | null)[]; i: number };

export function stokk<T>(xs: T[]): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Stokker alternativene; riktig er indeksen til fasiten (alternativer[0]) etter stokkingen.
export function lagItem(q: Sporsmal): Item {
  if (q.type !== "mc") return { q, alternativer: [], riktig: -1 };
  const rekkefolge = stokk(q.alternativer.map((_, i) => i));
  return { q, alternativer: rekkefolge.map((i) => q.alternativer[i]), riktig: rekkefolge.indexOf(0) };
}

const TYPER = [
  ["alle", "Alle"],
  ["mc", "Flervalg"],
  ["fasit", "Auto-rettet"],
  ["langsvar", "Langsvar"],
] as const;

// Det riktige svaret, kort, til resultatlisten.
function fasittekst(q: Sporsmal) {
  if (q.type === "mc") return q.alternativer[0];
  if (q.type === "fasit") return q.felt.map((f) => (q.felt.length > 1 ? `${f.etikett}: ${f.svar[0]}` : f.svar[0])).join("\n");
  return "Se modellsvaret i quizen.";
}

const chip = (aktiv: boolean) =>
  `rounded-full border px-3 py-1 text-sm transition-colors ${
    aktiv
      ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900"
      : "border-zinc-300 hover:border-zinc-500 dark:border-zinc-700"
  }`;

export default function Quiz({ sporsmal, deler }: { sporsmal: Sporsmal[]; deler: { nr: number; tittel: string }[] }) {
  const tema = useSearchParams().get("tema");
  const [del, setDel] = useState<number | null>(null);
  const [kaps, setKaps] = useState<string[]>(() => (tema && sporsmal.some((q) => q.kapittel === tema) ? [tema] : []));
  const [antall, setAntall] = useState(10);
  const [type, setType] = useState<(typeof TYPER)[number][0]>("alle");
  const [runde, setRunde] = useState<Runde | null>(null);
  const feilbank = parseFeil(useSyncExternalStore(abonnerFeil, lesFeilRaw, () => null));
  const lagredeFeil = sporsmal.filter((q) => q.id in feilbank);

  const avType = sporsmal.filter((q) => type === "alle" || q.type === type);
  const utvalg = avType.filter((q) => (kaps.length ? kaps.includes(q.kapittel) : del === null || q.del === del));
  const kapitler = useMemo(() => {
    const m = new Map<string, string>();
    for (const q of avType) if (del === null || q.del === del) m.set(q.kapittel, q.kapittelTittel);
    return [...m];
  }, [avType, del]);

  function start(fra: Sporsmal[], n = antall) {
    const items = stokk(fra).slice(0, n).map(lagItem);
    setRunde({ items, svar: items.map(() => null), i: 0 });
  }

  const feilKnapp = (xs: Sporsmal[]) => (
    <button onClick={() => start(xs, xs.length)} className="rounded-lg bg-zinc-900 px-4 py-2 font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300">
      Quiz på {xs.length === 1 ? "feilen" : `de ${xs.length} feilene`}
    </button>
  );

  if (!runde) {
    return (
      <div className="space-y-6">
        {lagredeFeil.length > 0 && (
          <section className="space-y-3 rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="font-semibold">Dine lagrede feil</h2>
              <button onClick={tomFeil} className="text-sm text-zinc-500 hover:underline">
                Tøm
              </button>
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Alt du ikke fikk helt riktig: {lagredeFeil.length} spørsmål fra {new Set(lagredeFeil.map((q) => q.kapittel)).size}{" "}
              temaer. Et spørsmål forsvinner etter {RIKTIG_PA_RAD} riktige på rad.
            </p>
            <div className="flex flex-wrap gap-3">{feilKnapp(lagredeFeil)}</div>
            <details>
              <summary className="cursor-pointer text-sm text-zinc-500 hover:underline">Se og rediger spørsmålene</summary>
              <ul className="mt-3 divide-y divide-zinc-200 text-sm dark:divide-zinc-800">
                {lagredeFeil.map((q) => (
                  <li key={q.id} className="flex items-start justify-between gap-3 py-2">
                    <div>
                      <p>{q.sporsmal}</p>
                      <p className="mt-0.5 text-zinc-500">
                        {q.kapittelTittel} · {feilbank[q.id]}/{RIKTIG_PA_RAD} riktige på rad
                      </p>
                    </div>
                    <button onClick={() => fjernFeil(q.id)} className="shrink-0 text-zinc-500 hover:underline">
                      Fjern
                    </button>
                  </li>
                ))}
              </ul>
            </details>
          </section>
        )}

        <fieldset className="space-y-2">
          <legend className="text-sm font-medium">Type</legend>
          <div className="flex flex-wrap gap-2">
            {TYPER.map(([t, navn]) => (
              <button key={t} className={chip(type === t)} onClick={() => (setType(t), setKaps([]))}>
                {navn}
              </button>
            ))}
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
          <legend className="text-sm font-medium">
            Temaer {kaps.length ? `(${kaps.length} valgt)` : `(alle${del ? ` i del ${del}` : ""})`}
          </legend>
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
          <legend className="text-sm font-medium">Antall spørsmål</legend>
          <div className="flex gap-2">
            {[5, 10, 20, 1000].map((n) => (
              <button key={n} className={chip(antall === n)} onClick={() => setAntall(n)}>
                {n === 1000 ? "Alle" : n}
              </button>
            ))}
          </div>
        </fieldset>

        <button
          onClick={() => start(utvalg)}
          disabled={utvalg.length === 0}
          className="rounded-lg bg-zinc-900 px-5 py-2.5 font-medium text-white enabled:hover:bg-zinc-700 disabled:opacity-40 dark:bg-zinc-100 dark:text-zinc-900 dark:enabled:hover:bg-zinc-300"
        >
          Start ({Math.min(antall, utvalg.length)} spørsmål)
        </button>
      </div>
    );
  }

  if (runde.i >= runde.items.length) {
    const poeng = runde.svar.reduce<number>((s, a) => s + (a ?? 0), 0);
    const feil = runde.items.filter((_, i) => runde.svar[i] !== 1);
    return (
      <div className="space-y-6">
        <div className="rounded-xl bg-zinc-100 p-6 text-center dark:bg-zinc-900">
          <p className="text-4xl font-semibold tabular-nums">
            {Math.round(poeng * 10) / 10} / {runde.items.length}
          </p>
          <p className="mt-1 text-zinc-600 dark:text-zinc-400">poeng (delpoeng for oppgaver med flere felt)</p>
        </div>
        {feil.length > 0 && (
          <div className="space-y-3">
            <h2 className="font-semibold">Disse bør du lese mer på</h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">Lagret i «Dine lagrede feil» på quizsiden, så du kan øve på dem senere.</p>
            <div className="flex flex-wrap gap-3">{feilKnapp(feil.map((it) => it.q))}</div>
            <ul className="space-y-3">
              {feil.map(({ q }) => (
                <li key={q.id} className="rounded-xl border border-zinc-200 p-4 text-sm dark:border-zinc-800">
                  <p className="font-medium">{q.sporsmal}</p>
                  <p className={`mt-1 whitespace-pre-wrap text-emerald-700 dark:text-emerald-400 ${q.type === "fasit" || (q.type === "mc" && q.mono) ? "font-mono" : ""}`}>
                    {fasittekst(q)}
                  </p>
                  <Link href={`/idatt2202/tema/${q.kapittel}`} className="mt-2 inline-block text-zinc-500 underline">
                    {q.kapittelTittel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => start(runde.items.map((it) => it.q), runde.items.length)}
            className="rounded-lg border border-zinc-300 px-4 py-2 hover:border-zinc-500 dark:border-zinc-700"
          >
            Samme spørsmål igjen
          </button>
          <button onClick={() => setRunde(null)} className="rounded-lg bg-zinc-900 px-4 py-2 font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900">
            Ny runde
          </button>
        </div>
      </div>
    );
  }

  const it = runde.items[runde.i];
  const besvart = runde.svar[runde.i] !== null;

  function svar(andel: number) {
    if (besvart || !runde) return;
    registrer(it.q.kapittel, andel === 1);
    oppdaterFeil(it.q.id, andel === 1);
    setRunde({ ...runde, svar: runde.svar.map((s, j) => (j === runde.i ? andel : s)) });
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between text-sm text-zinc-500">
        <span className="tabular-nums">
          {runde.i + 1} / {runde.items.length}
        </span>
        <button onClick={() => setRunde(null)} className="hover:underline">
          Avslutt
        </button>
      </div>
      <div className="h-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
        <div className="h-full bg-zinc-900 dark:bg-zinc-100" style={{ width: `${(runde.i / runde.items.length) * 100}%` }} />
      </div>

      <p className="text-sm text-zinc-500">
        Del {it.q.del} · {it.q.kapittelTittel} · {TYPER.find(([t]) => t === it.q.type)?.[1]}
      </p>
      <h2 className="text-lg font-medium">{it.q.sporsmal}</h2>
      {/* key: ny komponent (og blanke felt) for hvert spørsmål */}
      <Oppgave key={`${runde.i}-${it.q.id}`} q={it.q} alternativer={it.alternativer} riktig={it.riktig} onSvar={svar} />

      {besvart && (
        <button
          autoFocus
          onClick={() => setRunde({ ...runde, i: runde.i + 1 })}
          className="rounded-lg bg-zinc-900 px-5 py-2.5 font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900"
        >
          {runde.i + 1 < runde.items.length ? "Neste" : "Se resultat"}
        </button>
      )}
    </div>
  );
}
