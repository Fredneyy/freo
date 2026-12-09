"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState, useSyncExternalStore } from "react";
import type { QuizSporsmal } from "@/content/idatt2101/quiz";
import { abonnerFeil, fjernFeil, lesFeilRaw, oppdaterFeil, parseFeil, RIKTIG_PA_RAD, tomFeil } from "../feilbank";
import { registrer } from "../quizStats";
import Feilkort from "./Feilkort";
import Oppgave from "./Oppgave";

export type Sporsmal = QuizSporsmal & { del: number; kapittelTittel: string; vekt: number };

type Runde = {
  items: { q: Sporsmal; alternativer: string[]; riktig: number }[];
  svar: (number | null)[];
  i: number;
};

function stokk<T>(xs: T[]): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Eksamensmodus: hvert tema trekkes i forhold til eksamensvekten, uansett hvor mange spørsmål det har.
// Vektet trekking uten tilbakelegging (Efraimidis–Spirakis): nøkkel u^(1/w), ta de n største.
function trekkVektet(xs: Sporsmal[], n: number): Sporsmal[] {
  const perTema = new Map<string, number>();
  for (const q of xs) perTema.set(q.kapittel, (perTema.get(q.kapittel) ?? 0) + 1);
  return xs
    .map((q) => ({ q, k: Math.random() ** (perTema.get(q.kapittel)! / q.vekt) }))
    .sort((a, b) => b.k - a.k)
    .slice(0, n)
    .map((x) => x.q);
}

const TYPER = [
  ["alle", "Alle"],
  ["begrep", "Begreper"],
  ["kjoretid", "Kjøretid"],
  ["tracing", "Tracing"],
  ["valg", "Velg struktur/algoritme"],
] as const;

const chip = (aktiv: boolean) =>
  `rounded-full border px-3 py-1 text-sm transition-colors ${
    aktiv
      ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900"
      : "border-zinc-300 hover:border-zinc-500 dark:border-zinc-700"
  }`;

export default function Quiz({
  sporsmal,
  deler,
  eksamensmodus = false,
}: {
  sporsmal: Sporsmal[];
  deler: { nr: number; tittel: string }[];
  eksamensmodus?: boolean;
}) {
  const tema = useSearchParams().get("tema");
  const [del, setDel] = useState<number | null>(null);
  const [kaps, setKaps] = useState<string[]>(() => (tema && sporsmal.some((q) => q.kapittel === tema) ? [tema] : []));
  const [antall, setAntall] = useState(eksamensmodus ? 20 : 10);
  const [type, setType] = useState<(typeof TYPER)[number][0]>("alle");
  const [runde, setRunde] = useState<Runde | null>(null);
  const [kort, setKort] = useState<Sporsmal[] | null>(null);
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
    const items = (eksamensmodus ? trekkVektet(fra, n) : stokk(fra).slice(0, n))
      .map((q) => {
        const rekkefolge = stokk(q.alternativer.map((_, i) => i));
        return { q, alternativer: rekkefolge.map((i) => q.alternativer[i]), riktig: rekkefolge.indexOf(0) };
      });
    setRunde({ items, svar: items.map(() => null), i: 0 });
  }

  if (kort) return <Feilkort sporsmal={kort} avslutt={() => setKort(null)} />;

  const feilKnapper = (xs: Sporsmal[]) => (
    <>
      <button onClick={() => start(xs, xs.length)} className="rounded-lg bg-zinc-900 px-4 py-2 font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300">
        Quiz på {xs.length === 1 ? "feilen" : `de ${xs.length} feilene`}
      </button>
      <button onClick={() => setKort(stokk(xs))} className="rounded-lg border border-zinc-300 px-4 py-2 hover:border-zinc-500 dark:border-zinc-700">
        Øv som flashcards
      </button>
    </>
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
              Alt du har bommet på i quizen: {lagredeFeil.length} spørsmål fra{" "}
              {new Set(lagredeFeil.map((q) => q.kapittel)).size} temaer. Et spørsmål forsvinner etter {RIKTIG_PA_RAD} riktige
              på rad (i quizen eller «Kan den» på kortet).
            </p>
            <div className="flex flex-wrap gap-3">{feilKnapper(lagredeFeil)}</div>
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

        {!eksamensmodus && (
          <>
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
          </>
        )}

        <fieldset className="space-y-2">
          <legend className="text-sm font-medium">Antall spørsmål</legend>
          <div className="flex gap-2">
            {(eksamensmodus ? [10, 20, 40] : [5, 10, 20, 1000]).map((n) => (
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

  const ferdig = runde.i >= runde.items.length;
  const poeng = runde.items.filter((it, i) => runde.svar[i] === it.riktig).length;

  if (ferdig) {
    const feil = runde.items.filter((it, i) => runde.svar[i] !== it.riktig);
    return (
      <div className="space-y-6">
        <div className="rounded-xl bg-zinc-100 p-6 text-center dark:bg-zinc-900">
          <p className="text-4xl font-semibold tabular-nums">
            {poeng} / {runde.items.length}
          </p>
          <p className="mt-1 text-zinc-600 dark:text-zinc-400">riktige svar</p>
        </div>
        {feil.length > 0 && (
          <div className="space-y-3">
            <h2 className="font-semibold">Disse bør du lese mer på</h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">Lagret i «Dine lagrede feil» på quizsiden, så du kan øve på dem senere.</p>
            <div className="flex flex-wrap gap-3">{feilKnapper(feil.map((it) => it.q))}</div>
            <ul className="space-y-3">
              {feil.map(({ q }) => (
                <li key={q.id} className="rounded-xl border border-zinc-200 p-4 text-sm dark:border-zinc-800">
                  <p className="font-medium">{q.sporsmal}</p>
                  <p className={`mt-1 text-emerald-700 dark:text-emerald-400 ${q.mono ? "font-mono" : ""}`}>{q.alternativer[0]}</p>
                  <Link href={`/idatt2101/tema/${q.kapittel}`} className="mt-2 inline-block text-zinc-500 underline">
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
          <button
            onClick={() => setRunde(null)}
            className="rounded-lg bg-zinc-900 px-4 py-2 font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900"
          >
            Ny runde
          </button>
        </div>
      </div>
    );
  }

  const it = runde.items[runde.i];
  const valgt = runde.svar[runde.i];
  const besvart = valgt !== null;

  function svar(i: number) {
    if (besvart || !runde) return;
    registrer(it.q.kapittel, i === it.riktig);
    oppdaterFeil(it.q.id, i === it.riktig);
    setRunde({ ...runde, svar: runde.svar.map((s, j) => (j === runde.i ? i : s)) });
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
        Del {it.q.del} · {it.q.kapittelTittel}
      </p>
      <h2 className="text-lg font-medium">{it.q.sporsmal}</h2>
      <Oppgave q={it.q} />

      <ul className="space-y-2">
        {it.alternativer.map((a, i) => {
          const farge = !besvart
            ? "border-zinc-200 hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600"
            : i === it.riktig
              ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40"
              : i === valgt
                ? "border-red-400 bg-red-50 dark:bg-red-950/40"
                : "border-zinc-200 opacity-60 dark:border-zinc-800";
          return (
            <li key={a}>
              <button
                onClick={() => svar(i)}
                disabled={besvart}
                className={`flex w-full gap-3 rounded-xl border p-4 text-left transition-colors ${farge}`}
              >
                <span className="font-mono text-zinc-400">{"ABCD"[i]}</span>
                <span className={it.q.mono ? "font-mono text-sm leading-6" : ""}>{a}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <div aria-live="polite">
        {besvart && (
          <div className="space-y-4">
            <div className="rounded-xl bg-zinc-100 p-4 text-sm dark:bg-zinc-900">
              <p className="font-medium">{valgt === it.riktig ? "Riktig!" : "Ikke helt."}</p>
              <p className="mt-1 text-zinc-700 dark:text-zinc-300">{it.q.forklaring}</p>
              <Link href={`/idatt2101/tema/${it.q.kapittel}`} className="mt-2 inline-block text-zinc-500 underline">
                Les temaet
              </Link>
            </div>
            <button
              autoFocus
              onClick={() => setRunde({ ...runde, i: runde.i + 1 })}
              className="rounded-lg bg-zinc-900 px-5 py-2.5 font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900"
            >
              {runde.i + 1 < runde.items.length ? "Neste" : "Se resultat"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
