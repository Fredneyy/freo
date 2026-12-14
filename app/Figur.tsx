// Byggeklosser for figurer i HTML/CSS, slik at tekst brytes på mobil og mørk modus fungerer.
import { ArrowDown, ArrowRight, ArrowUp } from "lucide-react";
import type { ReactNode } from "react";

const stil = {
  n: "border-zinc-300 bg-white dark:border-zinc-700 dark:bg-zinc-950",
  a: "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900",
  s: "border-dashed border-zinc-400 text-zinc-600 dark:border-zinc-600 dark:text-zinc-400",
  g: "border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/40",
  r: "border-rose-300 bg-rose-50 dark:border-rose-800 dark:bg-rose-950/40",
};
export type Variant = keyof typeof stil;

export function B({ children, v = "n", className = "" }: { children: ReactNode; v?: Variant; className?: string }) {
  return (
    <div className={`rounded-lg border px-3 py-2 text-center text-sm leading-snug ${stil[v]} ${className}`}>{children}</div>
  );
}
export const S = ({ children }: { children: ReactNode }) => <span className="mt-0.5 block text-xs opacity-75">{children}</span>;
export const Ned = () => <ArrowDown className="mx-auto size-4 shrink-0 text-zinc-400" aria-hidden />;
export const Opp = () => <ArrowUp className="mx-auto size-4 shrink-0 text-zinc-400" aria-hidden />;
export const Hoyre = () => <ArrowRight className="size-4 shrink-0 self-center text-zinc-400" aria-hidden />;
export const Kol = ({ children }: { children: ReactNode }) => <div className="flex flex-col gap-2">{children}</div>;
export const Etikett = ({ children }: { children: ReactNode }) => (
  <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">{children}</p>
);

export type Diagram = { tittel: string; tekst?: string; figur: ReactNode };

export function Figurer({ liste }: { liste?: Diagram[] }) {
  return liste?.map((d) => (
    <figure key={d.tittel} className="space-y-4 rounded-xl border border-zinc-200 p-4 sm:p-5 dark:border-zinc-800">
      <h2 className="font-semibold">{d.tittel}</h2>
      {d.figur}
      {d.tekst && <figcaption className="text-sm text-zinc-600 dark:text-zinc-400">{d.tekst}</figcaption>}
    </figure>
  ));
}
