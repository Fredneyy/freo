import type { Metadata } from "next";
import { BookOpen, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { bokLenke, deler, finnTema, temaer } from "@/content/idatt2101/temaer";
import { Avsnitt } from "../../Avsnitt";

// Alle temaer er forhåndsrendret. params avventes utenfor Suspense slik at ukjente slugs gir ekte 404-status.
export const instant = false;

export function generateStaticParams() {
  return temaer.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/idatt2101/tema/[slug]">): Promise<Metadata> {
  const t = finnTema((await params).slug);
  return { title: t ? `${t.tittel} · IDATT2101` : "Fant ikke tema" };
}

export default async function TemaSide({ params }: PageProps<"/idatt2101/tema/[slug]">) {
  const t = finnTema((await params).slug);
  if (!t) notFound();

  const i = temaer.indexOf(t);
  const forrige = temaer[i - 1];
  const neste = temaer[i + 1];
  const del = deler.find((d) => d.nr === t.del)!;

  return (
    <article className="space-y-10">
      <header className="space-y-2">
        <Link href="/idatt2101/tema" className="inline-flex items-center gap-1 text-sm text-zinc-500 hover:underline">
          <ChevronLeft className="size-4" aria-hidden />
          Temaer · {del.tittel}
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight">{t.tittel}</h1>
        <p className="text-sm text-zinc-500">
          Forelesning: {t.forelesning} · Eksamensvekt {t.vekt}/5
        </p>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {t.side ? (
            <a
              href={bokLenke(t)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-zinc-600 underline dark:text-zinc-400"
            >
              <BookOpen className="size-4" aria-hidden />
              Les mer i boka: {t.kapittel}, s. {t.side}
            </a>
          ) : (
            <span className="inline-flex items-center gap-1 text-zinc-500">
              <BookOpen className="size-4" aria-hidden />
              Står ikke i boka, se forelesningen
            </span>
          )}
          <Link href={`/idatt2101/quiz?tema=${t.slug}`} className="text-zinc-600 underline dark:text-zinc-400">
            Quiz på dette temaet
          </Link>
        </div>
      </header>

      <section className="rounded-xl bg-zinc-100 p-5 leading-relaxed dark:bg-zinc-900">
        <h2 className="mb-2 text-sm font-medium uppercase tracking-wide text-zinc-500">Kort forklart</h2>
        <div>
          <Avsnitt tekst={t.kjerne} />
        </div>
      </section>

      {t.kjoretider && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Kjøretider</h2>
          <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
            <table className="w-full text-left text-sm">
              <thead className="bg-zinc-50 text-zinc-500 dark:bg-zinc-900">
                <tr>
                  <th className="px-3 py-2 font-medium">Algoritme</th>
                  <th className="px-3 py-2 font-medium">Best</th>
                  <th className="px-3 py-2 font-medium">Snitt</th>
                  <th className="px-3 py-2 font-medium">Verst</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {t.kjoretider.map(([navn, ...k]) => (
                  <tr key={navn}>
                    <td className="px-3 py-2">{navn}</td>
                    {k.map((x, j) => (
                      <td key={j} className="whitespace-nowrap px-3 py-2 font-mono text-xs">
                        {x}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {t.merk && <p className="text-sm text-zinc-600 dark:text-zinc-400">{t.merk}</p>}
        </section>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <Liste tittel="Når brukes det?" punkter={t.nar} farge="text-emerald-700 dark:text-emerald-400" />
        <Liste tittel="Typiske feller" punkter={t.feller} farge="text-rose-700 dark:text-rose-400" />
      </div>

      {t.kode && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">{t.kode.tittel}</h2>
          <pre className="overflow-x-auto rounded-xl bg-zinc-100 p-4 text-sm leading-relaxed dark:bg-zinc-900">
            <code>{t.kode.kode}</code>
          </pre>
        </section>
      )}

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
        <p className="text-xs text-zinc-500">
          «Eldre» er oppgaver som er gjengitt i studentenes cheatsheet, uten årstall.
        </p>
      </section>

      <nav className="flex justify-between gap-4 border-t border-zinc-200 pt-6 text-sm dark:border-zinc-800">
        {forrige ? (
          <Link href={`/idatt2101/tema/${forrige.slug}`} className="inline-flex items-center gap-1 hover:underline">
            <ChevronLeft className="size-4 shrink-0" aria-hidden />
            {forrige.tittel}
          </Link>
        ) : (
          <span />
        )}
        {neste && (
          <Link href={`/idatt2101/tema/${neste.slug}`} className="inline-flex items-center gap-1 text-right hover:underline">
            {neste.tittel}
            <ChevronRight className="size-4 shrink-0" aria-hidden />
          </Link>
        )}
      </nav>
    </article>
  );
}

function Liste({ tittel, punkter, farge }: { tittel: string; punkter: string[]; farge: string }) {
  return (
    <section>
      <h2 className={`font-semibold ${farge}`}>{tittel}</h2>
      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-zinc-700 dark:text-zinc-300">
        {punkter.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </section>
  );
}
