import { deler as alleDeler, finnTema } from "@/content/idatt2101/temaer";
import { quiz } from "@/content/idatt2101/quiz";
import type { Sporsmal } from "./Quiz";

export const sporsmal: Sporsmal[] = quiz.map((q) => {
  const t = finnTema(q.kapittel);
  if (!t) throw new Error(`Ukjent tema i quiz: ${q.kapittel}`);
  return { ...q, del: t.del, kapittelTittel: t.tittel, vekt: t.vekt };
});

export const deler = alleDeler.map((d) => ({ nr: d.nr, tittel: d.tittel }));
