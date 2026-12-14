import type { Metadata } from "next";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { manLenke, ovinger } from "@/content/idatt2202/ovinger";
import { finnTema } from "@/content/idatt2202/temaer";
import Kode from "../Kode";

export const metadata: Metadata = { title: "C practice · IDATT2202" };

const KOMPILER = "gcc -Wall -Wextra -std=c17 -pthread -o prog prog.c";
const DOCKER = 'docker run --rm -it -v "$PWD":/src -w /src gcc:14 bash';

function Utvid({ tittel, children }: { tittel: string; children: ReactNode }) {
  return (
    <details className="group overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
      <summary className="flex cursor-pointer items-center gap-2 px-4 py-3 text-sm font-medium hover:bg-zinc-50 dark:hover:bg-zinc-900">
        <ChevronRight className="size-4 transition-transform group-open:rotate-90" aria-hidden />
        {tittel}
      </summary>
      <div className="space-y-3 border-t border-zinc-200 p-4 text-sm dark:border-zinc-800">{children}</div>
    </details>
  );
}

export default function COving() {
  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <Link href="/idatt2202" className="inline-flex items-center gap-1 text-sm text-zinc-500 hover:underline">
          <ChevronLeft className="size-4" aria-hidden />
          IDATT2202
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight">C practice</h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Foreleseren anbefaler å skrive og kompilere C-programmer selv, og å øve på å slå opp i man-sidene, fordi eksamen
          legger ved man-sidene og ber deg skrive kode. Her er {ovinger.length} små programmer i samme stil som eksamen og
          øvingene. Skriv løsningen selv først, og slå opp i man-sidene før du åpner hintene.
        </p>
      </header>

      <section className="space-y-3 rounded-xl bg-zinc-100 p-5 text-sm dark:bg-zinc-900">
        <h2 className="font-semibold">Slik kompilerer og kjører du</h2>
        <p className="text-zinc-700 dark:text-zinc-300">Bruk Linux, slik eksamen og løsningene forutsetter:</p>
        <pre className="overflow-x-auto rounded-lg bg-white p-3 font-mono dark:bg-zinc-950">{KOMPILER}</pre>
        <p className="text-zinc-700 dark:text-zinc-300">
          På Mac er <code>gcc</code> egentlig clang med macOS sitt bibliotek: <code>sem_init</code> virker ikke der, og noen
          man-sider avviker. Kjør heller i en Linux-container fra mappen med koden din:
        </p>
        <pre className="overflow-x-auto rounded-lg bg-white p-3 font-mono dark:bg-zinc-950">{DOCKER}</pre>
        <p className="text-zinc-700 dark:text-zinc-300">
          Inne i containeren kan du kompilere med kommandoen over. Man-sider slår du opp på{" "}
          <a href="https://man7.org/linux/man-pages/" target="_blank" rel="noopener noreferrer" className="underline">
            man7.org
          </a>{" "}
          (seksjon 2 er systemkall, 3 er biblioteksfunksjoner). Løsningsforslagene er kompilert med <code>-Werror</code>{" "}
          og kjørt med testinndataene, og utskriften er den som står under hver oppgave.
        </p>
      </section>

      <ol className="space-y-10">
        {ovinger.map((o, i) => {
          const tema = finnTema(o.kapittel);
          const kjoring = ["./prog", ...(o.args ?? [])].join(" ");
          return (
            <li key={o.id} id={o.id} className="scroll-mt-6 space-y-4">
              <div className="space-y-1">
                <p className="text-sm text-zinc-500">
                  Oppgave {i + 1} ·{" "}
                  <Link href={`/idatt2202/tema/${o.kapittel}`} className="underline">
                    {tema?.tittel ?? o.kapittel}
                  </Link>
                </p>
                <h2 className="text-xl font-semibold">{o.tittel}</h2>
              </div>
              <p className="leading-relaxed">{o.oppgave}</p>
              {o.start && <Kode kode={o.start} />}
              <p className="flex flex-wrap items-center gap-2 text-sm">
                <span className="text-zinc-500">Man-sider:</span>
                {o.man.map(([navn, seksjon]) => (
                  <a
                    key={navn}
                    href={manLenke(navn, seksjon)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-zinc-300 px-2.5 py-0.5 font-mono hover:border-zinc-500 dark:border-zinc-700"
                  >
                    {navn}({seksjon})
                  </a>
                ))}
              </p>
              <Utvid tittel={o.hint.length === 1 ? "Hint" : `Hint (${o.hint.length})`}>
                <ul className="list-disc space-y-2 pl-5">
                  {o.hint.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </Utvid>
              <Utvid tittel="Løsningsforslag">
                <Kode kode={o.losning} />
                <p className="text-zinc-500">
                  Testkjøring: <code className="font-mono">{o.inndata ? `printf … | ${kjoring}` : kjoring}</code>
                  {o.inndata && (
                    <>
                      {" "}
                      med inndata <code className="whitespace-pre-wrap font-mono">{JSON.stringify(o.inndata)}</code>
                    </>
                  )}
                </p>
                <pre className="overflow-x-auto rounded-lg bg-zinc-100 p-3 font-mono dark:bg-zinc-900">{o.forventet}</pre>
              </Utvid>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
