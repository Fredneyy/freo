"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

export type Emne = { href: string; kode: string; navn: string; eksamen: string; info: string };

const ingenting = () => () => {};
const FIRE_TIMER = 4 * 3_600_000;

// Neste eksamen først; avholdte eksamener nederst. Sorteres i nettleseren, siden siden ellers bygges med datoen fra build.
export default function Emner({ emner }: { emner: Emne[] }) {
  const na = useSyncExternalStore(ingenting, () => Math.floor(Date.now() / 60_000) * 60_000, () => null);
  const ferdig = (e: Emne) => na !== null && Date.parse(e.eksamen) + FIRE_TIMER < na;
  const sortert = [...emner].sort((a, b) => Number(ferdig(a)) - Number(ferdig(b)) || Date.parse(a.eksamen) - Date.parse(b.eksamen));

  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {sortert.map((e) => (
        <li key={e.kode}>
          <Link
            href={e.href}
            className={`block rounded-xl border border-zinc-200 p-5 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600 ${
              ferdig(e) ? "opacity-60" : ""
            }`}
          >
            <p className="font-mono text-sm text-zinc-500">{e.kode}</p>
            <p className="mt-1 font-medium">{e.navn}</p>
            <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
              {e.info}
              {ferdig(e) && " · avholdt"}
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
