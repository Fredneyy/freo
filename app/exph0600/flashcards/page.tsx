import type { Metadata } from "next";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { deler, ordliste } from "@/content/exph0600/kapitler";
import { personliste } from "@/content/exph0600/personer";
import Flashcards from "./Flashcards";

export const metadata: Metadata = { title: "Flashcards · EXPH0600" };

export default function FlashcardsSide() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <Link href="/exph0600" className="inline-flex items-center gap-1 text-sm text-zinc-500 hover:underline">
          <ChevronLeft className="size-4" aria-hidden />
          EXPH0600
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight">Flashcards</h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Begrepene fra{" "}
          <Link href="/exph0600/ordliste" className="underline">
            ordlisten
          </Link>{" "}
          og{" "}
          <Link href="/exph0600/personer" className="underline">
            personene
          </Link>{" "}
          som kort. Prøv å svare før du snur, og marker om du kunne det. Til slutt kan du øve på de du ikke kunne. Med
          personer og «Hva hen mente» først øver du på «hvem mente …?».
        </p>
      </header>
      <Flashcards begreper={ordliste} personer={personliste} deler={deler.map((d) => ({ nr: d.nr, tittel: d.tittel }))} />
    </div>
  );
}
