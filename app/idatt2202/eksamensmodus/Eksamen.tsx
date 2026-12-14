"use client";

import { Check, X } from "lucide-react";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { feltRiktig } from "@/content/idatt2202/quiz";
import { oppdaterFeil } from "../feilbank";
import { registrer } from "../quizStats";
import { Forklaring, Modellsvar, Vedlegg } from "../quiz/Oppgave";
import { stokk, type Sporsmal } from "../quiz/Quiz";

const KEY = "freo:idatt2202:eksamen";
const EVENT = "freo-idatt2202-eksamen";

type Svar = number | string[] | string;
type Lagret = {
  start: number;
  slutt: number;
  ids: string[];
  /** Rekkefølgen alternativene vises i (indekser inn i q.alternativer, der 0 er riktig). */
  rekkefolge: Record<string, number[]>;
  svar: Record<string, Svar>;
  huket: Record<string, boolean[]>;
  levert: boolean;
};

const VARIANTER = [
  { navn: "Full eksamen", minutter: 180, skala: 1, tekst: "3 timer, ca. 100 poeng: 20 flervalg, ca. 30 poeng auto-rettet og ca. 30 poeng langsvar." },
  { navn: "Halv eksamen", minutter: 90, skala: 0.5, tekst: "90 minutter, ca. 50 poeng: 10 flervalg, ca. 15 poeng auto-rettet og ca. 15 poeng langsvar." },
];

function les(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

function skriv(l: Lagret | null) {
  try {
    if (l) localStorage.setItem(KEY, JSON.stringify(l));
    else localStorage.removeItem(KEY);
    window.dispatchEvent(new Event(EVENT));
  } catch {}
}

function abonner(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(EVENT, cb);
  };
}

export const poengFor = (q: Sporsmal) => (q.type === "mc" ? 2 : q.type === "fasit" ? (q.poeng ?? 2 * q.felt.length) : q.poeng);

// Vektet trekking uten tilbakelegging (Efraimidis–Spirakis), som i IDATT2101: hvert tema trekkes etter
// eksamensvekten, uansett hvor mange spørsmål det har.
function vektet(xs: Sporsmal[]): Sporsmal[] {
  const perTema = new Map<string, number>();
  for (const q of xs) perTema.set(q.kapittel, (perTema.get(q.kapittel) ?? 0) + 1);
  return xs
    .map((q) => ({ q, k: Math.random() ** (perTema.get(q.kapittel)! / q.vekt) }))
    .sort((a, b) => b.k - a.k)
    .map((x) => x.q);
}

// Tar spørsmål i vektet rekkefølge til poengsummen er nådd, uten å gå mer enn 3 poeng over.
function fyll(xs: Sporsmal[], maal: number) {
  const valgt: Sporsmal[] = [];
  let sum = 0;
  for (const q of vektet(xs)) {
    if (sum >= maal) break;
    if (sum + poengFor(q) > maal + 3) continue;
    valgt.push(q);
    sum += poengFor(q);
  }
  return valgt;
}

export function trekkSett(sporsmal: Sporsmal[], skala: number) {
  const mc = vektet(sporsmal.filter((q) => q.type === "mc")).slice(0, 20 * skala);
  return [...mc, ...fyll(sporsmal.filter((q) => q.type === "fasit"), 30 * skala), ...fyll(sporsmal.filter((q) => q.type === "langsvar"), 30 * skala)];
}

// Poeng for ett spørsmål. Langsvar etter egen avkrysning av kriteriene.
function poengOppnadd(q: Sporsmal, svar: Svar | undefined, huket: boolean[] | undefined) {
  const p = poengFor(q);
  if (q.type === "mc") return svar === 0 ? p : 0;
  if (q.type === "fasit") {
    const s = Array.isArray(svar) ? svar : [];
    return (p * q.felt.filter((f, i) => feltRiktig(s[i] ?? "", f.svar)).length) / q.felt.length;
  }
  return huket ? (p * huket.filter(Boolean).length) / q.kriterier.length : 0;
}

const tid = (ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
};
const avrund = (x: number) => Math.round(x * 10) / 10;
const besvart = (s: Svar | undefined) => (Array.isArray(s) ? s.some((x) => x.trim()) : typeof s === "string" ? s.trim() !== "" : s !== undefined);

const hoved =
  "rounded-lg bg-zinc-900 px-5 py-2.5 font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300";
const sekundar = "rounded-lg border border-zinc-300 px-4 py-2 hover:border-zinc-500 dark:border-zinc-700";
const felt = "block w-full rounded-lg border border-zinc-300 bg-transparent p-3 text-base dark:border-zinc-700";

// To trykk for handlinger som ikke kan angres (ingen confirm-dialog).
function ToTrinn({ tekst, bekreft, onClick, className }: { tekst: string; bekreft: string; onClick: () => void; className: string }) {
  const [sikker, setSikker] = useState(false);
  return (
    <button onClick={() => (sikker ? onClick() : setSikker(true))} onBlur={() => setSikker(false)} className={className}>
      {sikker ? bekreft : tekst}
    </button>
  );
}

export default function Eksamen({ sporsmal }: { sporsmal: Sporsmal[] }) {
  const raw = useSyncExternalStore(abonner, les, () => null);
  const lagret = useMemo<Lagret | null>(() => {
    try {
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }, [raw]);
  // 0 til første effekt: Date.now() under prerender ville gitt serverens tid.
  const [na, setNa] = useState(0);
  const etterId = useMemo(() => new Map(sporsmal.map((q) => [q.id, q])), [sporsmal]);
  const sett = lagret ? lagret.ids.map((id) => etterId.get(id)).filter((q): q is Sporsmal => !!q) : [];

  useEffect(() => {
    if (!lagret || lagret.levert) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- klokka finnes bare i nettleseren
    setNa(Date.now());
    const t = setInterval(() => setNa(Date.now()), 1000);
    return () => clearInterval(t);
  }, [lagret]);

  function lever(l: Lagret) {
    for (const q of sett) {
      if (q.type === "langsvar") continue;
      const fullt = poengOppnadd(q, l.svar[q.id], undefined) === poengFor(q);
      registrer(q.kapittel, fullt);
      oppdaterFeil(q.id, fullt);
    }
    skriv({ ...l, levert: true });
    window.scrollTo({ top: 0 });
  }

  // Tiden er ute: lever automatisk (også hvis siden var lukket da tiden gikk ut).
  useEffect(() => {
    if (lagret && !lagret.levert && na > 0 && na >= lagret.slutt) lever(lagret);
  });

  if (!lagret) {
    return (
      <div className="grid gap-3 sm:grid-cols-2">
        {VARIANTER.map((v) => (
          <button
            key={v.navn}
            onClick={() => {
              const valgt = trekkSett(sporsmal, v.skala);
              const start = Date.now();
              setNa(start);
              skriv({
                start,
                slutt: start + v.minutter * 60_000,
                ids: valgt.map((q) => q.id),
                rekkefolge: Object.fromEntries(valgt.filter((q) => q.type === "mc").map((q) => [q.id, stokk(q.alternativer.map((_, i) => i))])),
                svar: {},
                huket: {},
                levert: false,
              });
              window.scrollTo({ top: 0 });
            }}
            className="rounded-xl border border-zinc-200 p-5 text-left transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600"
          >
            <p className="font-medium">Start {v.navn.toLowerCase()}</p>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{v.tekst}</p>
          </button>
        ))}
      </div>
    );
  }

  const maks = sett.reduce((s, q) => s + poengFor(q), 0);
  const settSvar = (id: string, s: Svar) => skriv({ ...lagret, svar: { ...lagret.svar, [id]: s } });
  const antallBesvart = sett.filter((q) => besvart(lagret.svar[q.id])).length;
  const igjen = lagret.slutt - na;

  const del = (type: Sporsmal["type"]) => {
    const qs = sett.filter((q) => q.type === type);
    return {
      oppnadd: qs.reduce((s, q) => s + poengOppnadd(q, lagret.svar[q.id], lagret.huket[q.id]), 0),
      maks: qs.reduce((s, q) => s + poengFor(q), 0),
    };
  };

  return (
    <div className="space-y-8">
      {lagret.levert ? (
        <section className="space-y-4 rounded-xl bg-zinc-100 p-6 dark:bg-zinc-900">
          <p className="text-4xl font-semibold tabular-nums">
            {avrund(sett.reduce((s, q) => s + poengOppnadd(q, lagret.svar[q.id], lagret.huket[q.id]), 0))} / {maks}
          </p>
          <ul className="space-y-1 text-sm tabular-nums">
            {(
              [
                ["mc", "Flervalg"],
                ["fasit", "Auto-rettet"],
                ["langsvar", "Langsvar (din egen vurdering)"],
              ] as const
            ).map(([t, navn]) => {
              const d = del(t);
              return (
                <li key={t}>
                  {navn}: {avrund(d.oppnadd)} / {d.maks}
                </li>
              );
            })}
          </ul>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Langsvarene teller først når du har krysset av kriteriene under hvert modellsvar. Flervalg og auto-rettede svar du ikke fikk
            fullt på, ligger nå i «Dine lagrede feil» i quizen.
          </p>
          <ToTrinn tekst="Ny prøveeksamen" bekreft="Sikker? Denne besvarelsen slettes" onClick={() => skriv(null)} className={sekundar} />
        </section>
      ) : (
        <div className="sticky top-0 z-10 -mx-4 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 bg-white/95 px-4 py-3 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/95">
          <p className="font-mono text-lg tabular-nums" aria-live="off">
            {na ? tid(igjen) : "–:––:––"}
          </p>
          <p className="text-sm text-zinc-500 tabular-nums">
            {antallBesvart} av {sett.length} besvart · {maks} poeng
          </p>
          <ToTrinn tekst="Lever" bekreft="Bekreft levering" onClick={() => lever(lagret)} className={hoved} />
        </div>
      )}

      <nav aria-label="Oppgaver" className="flex flex-wrap gap-1.5">
        {sett.map((q, i) => {
          const s = lagret.svar[q.id];
          const farge = lagret.levert
            ? poengOppnadd(q, s, lagret.huket[q.id]) === poengFor(q)
              ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40"
              : "border-zinc-300 dark:border-zinc-700"
            : besvart(s)
              ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900"
              : "border-zinc-300 dark:border-zinc-700";
          return (
            <a key={q.id} href={`#o${i + 1}`} className={`min-w-9 rounded-md border px-2 py-1 text-center font-mono text-sm tabular-nums ${farge}`}>
              {i + 1}
            </a>
          );
        })}
      </nav>

      <ol className="space-y-12">
        {sett.map((q, i) => {
          const s = lagret.svar[q.id];
          const p = poengFor(q);
          return (
            <li key={q.id} id={`o${i + 1}`} className="scroll-mt-20 space-y-4">
              <p className="text-sm text-zinc-500">
                Oppgave {i + 1} · {p} poeng
                {lagret.levert && ` · ${q.kapittelTittel} · fikk ${avrund(poengOppnadd(q, s, lagret.huket[q.id]))}`}
              </p>
              <h2 className="text-lg font-medium">{q.sporsmal}</h2>
              <Vedlegg q={q} />

              {q.type === "mc" && (
                <fieldset className="space-y-2">
                  <legend className="sr-only">Velg ett alternativ</legend>
                  {(lagret.rekkefolge[q.id] ?? q.alternativer.map((_, j) => j)).map((orig) => {
                    const farge = !lagret.levert
                      ? "border-zinc-200 dark:border-zinc-800"
                      : orig === 0
                        ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40"
                        : orig === s
                          ? "border-red-400 bg-red-50 dark:bg-red-950/40"
                          : "border-zinc-200 opacity-60 dark:border-zinc-800";
                    return (
                      <label key={orig} className={`flex cursor-pointer gap-3 rounded-xl border p-4 ${farge}`}>
                        <input
                          type="radio"
                          name={q.id}
                          checked={s === orig}
                          disabled={lagret.levert}
                          onChange={() => settSvar(q.id, orig)}
                          className="mt-1"
                        />
                        <span className={q.mono ? "font-mono text-sm leading-6" : ""}>{q.alternativer[orig]}</span>
                      </label>
                    );
                  })}
                </fieldset>
              )}

              {q.type === "fasit" &&
                q.felt.map((f, j) => {
                  const verdier = Array.isArray(s) ? s : q.felt.map(() => "");
                  const v = verdier[j] ?? "";
                  const endre = (ny: string) => settSvar(q.id, verdier.map((x, k) => (k === j ? ny : x)));
                  const riktig = feltRiktig(v, f.svar);
                  return (
                    <label key={f.etikett} className="block space-y-1.5">
                      <span className="flex items-center gap-2 text-sm font-medium">
                        {lagret.levert &&
                          (riktig ? (
                            <Check className="size-4 text-emerald-600 dark:text-emerald-400" aria-label="Riktig" />
                          ) : (
                            <X className="size-4 text-red-600 dark:text-red-400" aria-label="Feil" />
                          ))}
                        {f.etikett}
                      </span>
                      {f.linjer ? (
                        <textarea rows={f.linjer} value={v} disabled={lagret.levert} onChange={(e) => endre(e.target.value)} spellCheck={false} className={`${felt} font-mono`} />
                      ) : (
                        <input value={v} disabled={lagret.levert} onChange={(e) => endre(e.target.value)} spellCheck={false} autoComplete="off" className={`${felt} font-mono`} />
                      )}
                      {lagret.levert && !riktig && (
                        <span className="block whitespace-pre-wrap font-mono text-sm text-emerald-700 dark:text-emerald-400">{f.svar[0]}</span>
                      )}
                    </label>
                  );
                })}

              {q.type === "langsvar" && (
                <>
                  <textarea
                    rows={10}
                    value={typeof s === "string" ? s : ""}
                    disabled={lagret.levert}
                    placeholder="Skriv svaret ditt her."
                    onChange={(e) => settSvar(q.id, e.target.value)}
                    className={`${felt} leading-relaxed`}
                  />
                  {lagret.levert && (
                    <Modellsvar
                      q={q}
                      huket={lagret.huket[q.id] ?? q.kriterier.map(() => false)}
                      setHuket={(h) => skriv({ ...lagret, huket: { ...lagret.huket, [q.id]: h } })}
                    />
                  )}
                </>
              )}

              {lagret.levert && q.type !== "langsvar" && <Forklaring q={q} />}
            </li>
          );
        })}
      </ol>

      {!lagret.levert && (
        <div className="flex flex-wrap gap-3 border-t border-zinc-200 pt-6 dark:border-zinc-800">
          <ToTrinn tekst="Lever besvarelsen" bekreft="Bekreft levering" onClick={() => lever(lagret)} className={hoved} />
          <ToTrinn tekst="Avbryt eksamen" bekreft="Sikker? Svarene slettes" onClick={() => skriv(null)} className={sekundar} />
        </div>
      )}
    </div>
  );
}
