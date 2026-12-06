import type { Metadata } from "next";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { finnKapittel } from "@/content/exph0600/kapitler";
import { sammenligninger } from "@/content/exph0600/sammenligninger";

export const metadata: Metadata = { title: "Sammenligninger · EXPH0600" };

export default function SammenligningSide() {
  return (
    <div className="space-y-10">
      <header className="space-y-2">
        <Link href="/exph0600" className="inline-flex items-center gap-1 text-sm text-zinc-500 hover:underline">
          <ChevronLeft className="size-4" aria-hidden />
          EXPH0600
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight">Sammenligninger</h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Teorier som ofte drøftes mot hverandre i caseoppgaven, side om side. Bruk radene «Spørsmål i casen» til å
          anvende teoriene, og «Innvending» når du skal drøfte.
        </p>
        <nav className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {sammenligninger.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="text-zinc-500 hover:underline">
              {s.tittel}
            </a>
          ))}
        </nav>
      </header>

      {sammenligninger.map((s) => (
        <section key={s.id} id={s.id} className="scroll-mt-6 space-y-3">
          <h2 className="text-xl font-semibold">{s.tittel}</h2>
          <div className="-mx-4 overflow-x-auto px-4">
            <table className="w-full min-w-[42rem] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-300 dark:border-zinc-700">
                  <td className="w-32 py-2" />
                  {s.teorier.map((t) => (
                    <th key={t} scope="col" className="px-3 py-2 font-semibold">
                      {t}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {s.rader.map(([aspekt, celler]) => (
                  <tr key={aspekt} className="align-top">
                    <th scope="row" className="py-3 pr-3 font-medium text-zinc-500">
                      {aspekt}
                    </th>
                    {celler.map((c, i) => (
                      <td key={i} className="px-3 py-3 leading-relaxed text-zinc-700 dark:text-zinc-300">
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-zinc-500">
            Kapitler:{" "}
            {s.kapitler.map((slug, i) => (
              <span key={slug}>
                {i > 0 && " · "}
                <Link href={`/exph0600/pensum/${slug}`} className="hover:underline">
                  {finnKapittel(slug)!.tittel}
                </Link>
              </span>
            ))}
          </p>
        </section>
      ))}
    </div>
  );
}
