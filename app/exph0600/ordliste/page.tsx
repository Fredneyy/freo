import type { Metadata } from "next";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { ordlisteMedPersoner } from "@/content/exph0600/personer";
import Ordliste from "./Ordliste";

export const metadata: Metadata = { title: "Ordliste · EXPH0600" };

export default function OrdlisteSide() {
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <Link href="/exph0600" className="inline-flex items-center gap-1 text-sm text-zinc-500 hover:underline">
          <ChevronLeft className="size-4" aria-hidden />
          EXPH0600
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight">Ordliste</h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Alle nøkkelbegreper fra pensum i alfabetisk rekkefølge, med lenke til kapitlet de hører til. Øv på dem med{" "}
          <Link href="/exph0600/flashcards" className="underline">
            flashcards
          </Link>
          .
        </p>
      </header>
      <Ordliste begreper={ordlisteMedPersoner} />
    </div>
  );
}
