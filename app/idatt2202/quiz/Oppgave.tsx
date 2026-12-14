"use client";

import Link from "next/link";
import { Check, X } from "lucide-react";
import { useEffect, useState } from "react";
import { feltRiktig, type Fasit, type Langsvar } from "@/content/idatt2202/quiz";
import { Avsnitt } from "../Avsnitt";
import Kode from "../Kode";
import type { Sporsmal } from "./Quiz";

const UTKAST = "freo:idatt2202:svar:";
const LANGSVAR_GRENSE = 0.7;

const hoved =
  "rounded-lg bg-zinc-900 px-5 py-2.5 font-medium text-white enabled:hover:bg-zinc-700 disabled:opacity-40 dark:bg-zinc-100 dark:text-zinc-900 dark:enabled:hover:bg-zinc-300";
// text-base: under 16 px zoomer iOS inn når feltet får fokus.
const felt = "block w-full rounded-lg border border-zinc-300 bg-transparent p-3 font-mono text-base dark:border-zinc-700";

// Kode og tabell som hører til et spørsmål. Første rad i tabellen er overskrift.
export function Vedlegg({ q }: { q: Sporsmal }) {
  return (
    <>
      {q.kode && <Kode kode={q.kode} />}
      {q.tabell && (
        <div className="overflow-x-auto">
          <table className="border-collapse font-mono text-sm tabular-nums">
            <thead>
              <tr>
                {q.tabell[0].map((c) => (
                  <th key={c} className="border border-zinc-300 bg-zinc-100 px-3 py-1.5 text-left font-medium dark:border-zinc-700 dark:bg-zinc-900">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {q.tabell.slice(1).map((rad, i) => (
                <tr key={i}>
                  {rad.map((c, j) => (
                    <td key={j} className="border border-zinc-300 px-3 py-1.5 dark:border-zinc-700">
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

export function Forklaring({ q, tittel }: { q: Sporsmal; tittel?: string }) {
  return (
    <div className="rounded-xl bg-zinc-100 p-4 text-sm dark:bg-zinc-900">
      {tittel && <p className="font-medium">{tittel}</p>}
      <p className="mt-1 text-zinc-700 dark:text-zinc-300">{q.forklaring}</p>
      <Link href={`/idatt2202/tema/${q.kapittel}`} className="mt-2 inline-block text-zinc-500 underline">
        Les temaet
      </Link>
    </div>
  );
}

function Flervalg({ q, alternativer, riktig, onSvar }: { q: Sporsmal & { type: "mc" }; alternativer: string[]; riktig: number; onSvar: (andel: number) => void }) {
  const [valgt, setValgt] = useState<number | null>(null);
  const besvart = valgt !== null;
  return (
    <>
      <ul className="space-y-2">
        {alternativer.map((a, i) => {
          const farge = !besvart
            ? "border-zinc-200 hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600"
            : i === riktig
              ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40"
              : i === valgt
                ? "border-red-400 bg-red-50 dark:bg-red-950/40"
                : "border-zinc-200 opacity-60 dark:border-zinc-800";
          return (
            <li key={a}>
              <button
                onClick={() => (setValgt(i), onSvar(i === riktig ? 1 : 0))}
                disabled={besvart}
                className={`flex w-full gap-3 rounded-xl border p-4 text-left transition-colors ${farge}`}
              >
                <span className="font-mono text-zinc-400">{"ABCD"[i]}</span>
                <span className={q.mono ? "font-mono text-sm leading-6" : ""}>{a}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div aria-live="polite">{besvart && <Forklaring q={q} tittel={valgt === riktig ? "Riktig!" : "Ikke helt."} />}</div>
    </>
  );
}

function FasitOppgave({ q, onSvar }: { q: Fasit & Sporsmal; onSvar: (andel: number) => void }) {
  const [svar, setSvar] = useState(() => q.felt.map(() => ""));
  const [sjekket, setSjekket] = useState(false);
  const riktige = q.felt.map((f, i) => feltRiktig(svar[i], f.svar));
  function sjekk() {
    setSjekket(true);
    onSvar(riktige.filter(Boolean).length / q.felt.length);
  }
  return (
    <>
      <div className="space-y-4">
        {q.felt.map((f, i) => {
          const sett = (v: string) => setSvar(svar.map((s, j) => (j === i ? v : s)));
          return (
            <label key={f.etikett} className="block space-y-1.5">
              <span className="flex items-center gap-2 text-sm font-medium">
                {sjekket &&
                  (riktige[i] ? (
                    <Check className="size-4 text-emerald-600 dark:text-emerald-400" aria-label="Riktig" />
                  ) : (
                    <X className="size-4 text-red-600 dark:text-red-400" aria-label="Feil" />
                  ))}
                {f.etikett}
              </span>
              {f.linjer ? (
                <textarea rows={f.linjer} value={svar[i]} onChange={(e) => sett(e.target.value)} disabled={sjekket} spellCheck={false} className={felt} />
              ) : (
                <input
                  value={svar[i]}
                  onChange={(e) => sett(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && !sjekket && sjekk()}
                  disabled={sjekket}
                  spellCheck={false}
                  autoComplete="off"
                  className={felt}
                />
              )}
              {sjekket && !riktige[i] && (
                <span className="block whitespace-pre-wrap font-mono text-sm text-emerald-700 dark:text-emerald-400">{f.svar[0]}</span>
              )}
            </label>
          );
        })}
      </div>
      {sjekket ? (
        <div aria-live="polite">
          <Forklaring
            q={q}
            tittel={riktige.every(Boolean) ? "Riktig!" : `${riktige.filter(Boolean).length} av ${q.felt.length} felt riktig.`}
          />
        </div>
      ) : (
        <button onClick={sjekk} className={hoved}>
          Sjekk svaret
        </button>
      )}
    </>
  );
}

// Modellsvar, eventuell C-kode og kriterier. Brukes også i eksamensmodus etter levering.
export function Modellsvar({ q, huket, setHuket }: { q: Langsvar & Sporsmal; huket: boolean[]; setHuket?: (h: boolean[]) => void }) {
  return (
    <div className="space-y-4 rounded-xl bg-zinc-100 p-5 text-sm dark:bg-zinc-900">
      <p className="font-medium">Modellsvar</p>
      {q.modellkode && <Kode kode={q.modellkode} />}
      {q.modellsvar.split("\n").map((avsnitt) => (
        <div key={avsnitt} className="leading-relaxed text-zinc-700 dark:text-zinc-300">
          <Avsnitt tekst={avsnitt} />
        </div>
      ))}
      <div className="space-y-2">
        <p className="font-medium">
          Kriterier: fikk du med …{" "}
          <span className="font-mono text-zinc-500 tabular-nums">
            {huket.filter(Boolean).length}/{q.kriterier.length}
          </span>
        </p>
        <ul className="space-y-1">
          {q.kriterier.map((k, i) => (
            <li key={k}>
              <label className="flex cursor-pointer gap-2">
                <input
                  type="checkbox"
                  checked={huket[i]}
                  disabled={!setHuket}
                  onChange={() => setHuket?.(huket.map((h, j) => (j === i ? !h : h)))}
                  className="mt-1"
                />
                <span>{k}</span>
              </label>
            </li>
          ))}
        </ul>
      </div>
      <p className="text-zinc-500">{q.forklaring}</p>
    </div>
  );
}

// Utkastet lagres i nettleseren, så det overlever at siden lastes på nytt.
export function Utkast({ id, rader = 10 }: { id: string; rader?: number }) {
  const [tekst, setTekst] = useState("");
  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage finnes bare i nettleseren
      setTekst(localStorage.getItem(UTKAST + id) ?? "");
    } catch {}
  }, [id]);
  return (
    <textarea
      rows={rader}
      value={tekst}
      placeholder="Skriv svaret ditt her, som på eksamen."
      onChange={(e) => {
        setTekst(e.target.value);
        try {
          localStorage.setItem(UTKAST + id, e.target.value);
        } catch {}
      }}
      className="block w-full rounded-lg border border-zinc-300 bg-transparent p-3 text-base leading-relaxed dark:border-zinc-700"
    />
  );
}

function LangsvarOppgave({ q, onSvar }: { q: Langsvar & Sporsmal; onSvar: (andel: number) => void }) {
  const [vis, setVis] = useState(false);
  const [huket, setHuket] = useState(() => q.kriterier.map(() => false));
  const [vurdert, setVurdert] = useState(false);
  const andel = huket.filter(Boolean).length / q.kriterier.length;
  return (
    <>
      <p className="text-sm text-zinc-500">
        {q.poeng} poeng på eksamen. Skriv svaret ditt, se modellsvaret og kryss av kriteriene du fikk med. Minst{" "}
        {LANGSVAR_GRENSE * 100} % teller som riktig.
      </p>
      <Utkast id={q.id} />
      {vis ? (
        <>
          <Modellsvar q={q} huket={huket} setHuket={vurdert ? undefined : setHuket} />
          {!vurdert && (
            <button onClick={() => (setVurdert(true), onSvar(andel >= LANGSVAR_GRENSE ? 1 : andel))} className={hoved}>
              Ferdig vurdert ({Math.round(andel * 100)} %)
            </button>
          )}
        </>
      ) : (
        <button onClick={() => setVis(true)} className={hoved}>
          Vis modellsvar
        </button>
      )}
    </>
  );
}

// Ett quizspørsmål. Kaller onSvar én gang med andelen riktig (0–1) når det er besvart.
export default function Oppgave({
  q,
  alternativer,
  riktig,
  onSvar,
}: {
  q: Sporsmal;
  alternativer: string[];
  riktig: number;
  onSvar: (andel: number) => void;
}) {
  return (
    <>
      <Vedlegg q={q} />
      {q.type === "mc" && <Flervalg q={q} alternativer={alternativer} riktig={riktig} onSvar={onSvar} />}
      {q.type === "fasit" && <FasitOppgave q={q} onSvar={onSvar} />}
      {q.type === "langsvar" && <LangsvarOppgave q={q} onSvar={onSvar} />}
    </>
  );
}
