"use client";

import Link from "next/link";
import { useState } from "react";
import { sorteringsnokkel, type Begrep } from "@/content/exph0600/kapitler";
import { Avsnitt } from "../Avsnitt";

const bokstav = (term: string) => {
  const c = sorteringsnokkel(term)[0].toUpperCase();
  return /\d/.test(c) ? "#" : c;
};

// Brukes også av personlisten (hva="personer"). Rader med samme term (samme person i flere kapitler) slås sammen.
export default function Ordliste({ begreper, hva = "begreper" }: { begreper: Begrep[]; hva?: string }) {
  const [sok, setSok] = useState("");
  const s = sok.trim().toLowerCase();
  const treff = s
    ? begreper.filter((b) => b.term.toLowerCase().includes(s) || b.forklaring.toLowerCase().includes(s))
    : begreper;
  // Termtreff først, så treff bare i forklaringen.
  if (s) treff.sort((a, b) => Number(!a.term.toLowerCase().includes(s)) - Number(!b.term.toLowerCase().includes(s)));
  const grupper = s ? [["Treff", treff] as const] : [...Map.groupBy(treff, (b) => bokstav(b.sortering ?? b.term))];

  return (
    <div className="space-y-6">
      <div className="sticky top-0 z-10 -mx-4 space-y-3 bg-white/90 px-4 py-3 backdrop-blur dark:bg-zinc-950/90">
        <input
          type="search"
          value={sok}
          onChange={(e) => setSok(e.target.value)}
          placeholder={`Søk blant ${new Set(begreper.map((b) => b.term)).size} ${hva} …`}
          aria-label={`Søk blant ${hva}`}
          className="block w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 dark:border-zinc-700"
        />
        {!s && (
          <nav aria-label="Hopp til bokstav" className="flex flex-wrap gap-x-2 gap-y-1 font-mono text-sm">
            {grupper.map(([b]) => (
              <a key={b} href={`#bokstav-${b}`} className="text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100">
                {b}
              </a>
            ))}
          </nav>
        )}
      </div>

      {treff.length === 0 && <p className="text-zinc-600 dark:text-zinc-400">Ingen {hva} matcher «{sok}».</p>}

      {grupper.map(([b, liste]) => (
        <section key={b} id={`bokstav-${b}`} className="scroll-mt-28 space-y-1">
          <h2 className="font-mono text-sm text-zinc-500">{s ? `${liste.length} treff` : b}</h2>
          <dl className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {[...Map.groupBy(liste, (t) => t.term)].map(([term, rader]) => (
              <div key={term} id={rader[0].anker} className="scroll-mt-28 py-3 sm:grid sm:grid-cols-3 sm:gap-4">
                <dt>
                  <span className="font-medium">{term}</span>
                  {rader[0].ar && <span className="block text-sm text-zinc-400 dark:text-zinc-500">{rader[0].ar}</span>}
                  {rader[0].person && (
                    <Link
                      href={`/exph0600/personer#${rader[0].person.anker}`}
                      className="block text-sm text-zinc-500 hover:underline"
                    >
                      {rader[0].person.navn}
                    </Link>
                  )}
                </dt>
                <dd className="mt-1 space-y-3 text-zinc-700 sm:col-span-2 sm:mt-0 dark:text-zinc-300">
                  {rader.map((t) => (
                    <div key={t.slug} className="space-y-1">
                      <div>
                        <Avsnitt tekst={t.forklaring} />
                      </div>
                      <Link href={`/exph0600/pensum/${t.slug}`} className="inline-block text-sm text-zinc-500 hover:underline">
                        {/^\d+$/.test(t.slug) ? `Kap. ${t.slug}: ` : ""}
                        {t.kapittel}
                      </Link>
                    </div>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
