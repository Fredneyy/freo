import type { Metadata } from "next";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { deler, temaer } from "@/content/idatt2202/temaer";

export const metadata: Metadata = { title: "Temaer · IDATT2202" };

const prikker = (n: number) => "●".repeat(n) + "○".repeat(5 - n);

export default function Temaer() {
  return (
    <div className="space-y-10">
      <section className="space-y-2">
        <Link href="/idatt2202" className="inline-flex items-center gap-1 text-sm text-zinc-500 hover:underline">
          <ChevronLeft className="size-4" aria-hidden />
          IDATT2202
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight">Temaer</h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Øvingsguide per tema, på engelsk som eksamen: kort forklaring, begreper med forelesningens definisjoner, eksamensfeller,
          syscalls og libc-funksjoner med man-seksjon, og hvordan temaet er spurt om i 2023–2025. Prikkene viser hvor mye
          temaet har teller på eksamen (●●●●● = mye hvert år).
        </p>
      </section>

      {deler.map((d) => (
        <section key={d.nr} className="space-y-3">
          <h2 className="text-lg font-semibold">
            {d.nr}. {d.tittel}
          </h2>
          <ul className="divide-y divide-zinc-200 overflow-hidden rounded-xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
            {temaer
              .filter((t) => t.del === d.nr)
              .map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/idatt2202/tema/${t.slug}`}
                    className="flex items-baseline justify-between gap-3 px-4 py-3 hover:bg-zinc-50 dark:hover:bg-zinc-900"
                  >
                    <span>{t.tittel}</span>
                    <span className="shrink-0 text-xs tracking-widest text-zinc-400" aria-label={`Eksamensvekt ${t.vekt} av 5`}>
                      {prikker(t.vekt)}
                    </span>
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
