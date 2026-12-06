import type { Metadata } from "next";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { personliste } from "@/content/exph0600/personer";
import Ordliste from "../ordliste/Ordliste";

export const metadata: Metadata = { title: "Personer · EXPH0600" };

export default function PersonerSide() {
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <Link href="/exph0600" className="inline-flex items-center gap-1 text-sm text-zinc-500 hover:underline">
          <ChevronLeft className="size-4" aria-hidden />
          EXPH0600
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight">Personer</h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Alle sentrale personer i pensum, sortert på etternavn. Dukker en person opp i flere kapitler, står det hva hen
          mener i hvert av dem.
        </p>
      </header>
      <Ordliste begreper={personliste} hva="personer" />
    </div>
  );
}
