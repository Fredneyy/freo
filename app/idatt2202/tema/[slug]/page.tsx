import type { Metadata } from "next";
import { BookOpen, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { deler, finnTema, hailperinLenke, temaer } from "@/content/idatt2202/temaer";
import { Avsnitt } from "../../Avsnitt";
import Kode from "../../Kode";
import { Figurer } from "@/app/Figur";
import { diagrammer } from "./diagrammer";

// Alle temaer er forhåndsrendret. params avventes utenfor Suspense slik at ukjente slugs gir ekte 404-status.
export const instant = false;

export function generateStaticParams() {
  return temaer.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/idatt2202/tema/[slug]">): Promise<Metadata> {
  const t = finnTema((await params).slug);
  return { title: t ? `${t.tittel} · IDATT2202` : "Fant ikke tema" };
}

export default async function TemaSide({ params }: PageProps<"/idatt2202/tema/[slug]">) {
  const t = finnTema((await params).slug);
  if (!t) notFound();

  const i = temaer.indexOf(t);
  const forrige = temaer[i - 1];
  const neste = temaer[i + 1];
  const del = deler.find((d) => d.nr === t.del)!;

  return (
    <article className="space-y-10">
      <header className="space-y-2">
        <Link href="/idatt2202/tema" className="inline-flex items-center gap-1 text-sm text-zinc-500 hover:underline">
          <ChevronLeft className="size-4" aria-hidden />
          Temaer · {del.tittel}
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight">{t.tittel}</h1>
        <p className="text-sm text-zinc-500">
          {t.forelesning} · {t.ospp} · Eksamensvekt {t.vekt}/5
        </p>
        {t.hailperin && (
          <div className="space-y-1 text-sm">
            <p className="inline-flex items-center gap-1 text-zinc-500">
              <BookOpen className="size-4" aria-hidden />
              Les mer i Hailperin (åpnes i ny fane):
            </p>
            <ul className="flex flex-wrap gap-x-4 gap-y-1 pl-5">
              {t.hailperin.map((h) => (
                <li key={h.side}>
                  <a href={hailperinLenke(h.side)} target="_blank" rel="noopener noreferrer" className="text-zinc-600 underline dark:text-zinc-400">
                    {h.kapittel}, s. {h.side}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      <section className="rounded-xl bg-zinc-100 p-5 leading-relaxed dark:bg-zinc-900">
        <h2 className="mb-2 text-sm font-medium uppercase tracking-wide text-zinc-500">Kort forklart</h2>
        {t.stikkord && (
          <ul className="mb-4 list-disc space-y-1 border-b border-zinc-300 pb-4 pl-5 dark:border-zinc-700">
            {t.stikkord.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        )}
        <div className="text-zinc-700 dark:text-zinc-300">
          <Avsnitt tekst={t.kjerne} />
        </div>
      </section>

      <Figurer liste={diagrammer[t.slug]} />

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Begreper</h2>
        <dl className="divide-y divide-zinc-200 dark:divide-zinc-800">
          {t.begreper.map(([term, forklaring]) => (
            <div key={term} className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
              <dt className="font-medium">{term}</dt>
              <dd className="mt-1 text-zinc-700 sm:col-span-2 sm:mt-0 dark:text-zinc-300">{forklaring}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-rose-700 dark:text-rose-400">Eksamensfeller</h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-zinc-700 dark:text-zinc-300">
          {t.feller.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </section>

      {t.funksjoner && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Funksjoner og man-sider</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Tallet i parentes er man-seksjonen: <code className="font-mono">man 2 fork</code>. Seksjon 2 er systemkall, 3 er
            biblioteksfunksjoner (libc) og 5 er filformater.
          </p>
          <ul className="divide-y divide-zinc-200 overflow-hidden rounded-xl border border-zinc-200 text-sm dark:divide-zinc-800 dark:border-zinc-800">
            {t.funksjoner.map(([navn, tekst]) => (
              <li key={navn} className="px-4 py-3 sm:grid sm:grid-cols-3 sm:gap-4">
                <span className="font-mono text-zinc-900 dark:text-zinc-100">{navn}</span>
                <span className="mt-1 block text-zinc-700 sm:col-span-2 sm:mt-0 dark:text-zinc-300">{tekst}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {t.kode && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">{t.kode.tittel}</h2>
          <Kode kode={t.kode.kode} />
        </section>
      )}

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Slik er det spurt om på eksamen</h2>
        <ul className="divide-y divide-zinc-200 overflow-hidden rounded-xl border border-zinc-200 text-sm dark:divide-zinc-800 dark:border-zinc-800">
          {t.eksamen.map(([kilde, tekst]) => (
            <li key={kilde + tekst} className="px-4 py-3 sm:grid sm:grid-cols-4 sm:gap-4">
              <span className="font-mono text-zinc-500">{kilde}</span>
              <span className="mt-1 block text-zinc-700 sm:col-span-3 sm:mt-0 dark:text-zinc-300">{tekst}</span>
            </li>
          ))}
        </ul>
        <p className="leading-relaxed">
          <span className="font-medium">Slik svarer du: </span>
          {t.svar}
        </p>
      </section>

      {t.hailperin && (
        <p className="text-xs text-zinc-500">
          Deler av dette temaet bygger på Max Hailperin, <em>Operating Systems and Middleware: Supporting Controlled Interaction</em>,
          rev. 1.2 (2015), lisensiert under{" "}
          <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer" className="underline">
            CC BY-SA 3.0
          </a>
          . Sidetallene er bokas trykte sider.
        </p>
      )}

      <nav className="flex justify-between gap-4 border-t border-zinc-200 pt-6 text-sm dark:border-zinc-800">
        {forrige ? (
          <Link href={`/idatt2202/tema/${forrige.slug}`} className="inline-flex items-center gap-1 hover:underline">
            <ChevronLeft className="size-4 shrink-0" aria-hidden />
            {forrige.tittel}
          </Link>
        ) : (
          <span />
        )}
        {neste && (
          <Link href={`/idatt2202/tema/${neste.slug}`} className="inline-flex items-center gap-1 text-right hover:underline">
            {neste.tittel}
            <ChevronRight className="size-4 shrink-0" aria-hidden />
          </Link>
        )}
      </nav>
    </article>
  );
}
