import Emner, { type Emne } from "./Emner";

const emner: Emne[] = [
  {
    href: "/exph0600",
    kode: "EXPH0600",
    navn: "Examen philosophicum for ingeniørfag",
    eksamen: "2026-12-09T09:00:00+01:00",
    info: "Eksamen 9. desember 2026",
  },
  {
    href: "/idatt2101",
    kode: "IDATT2101",
    navn: "Algoritmer og datastrukturer",
    eksamen: "2026-12-12T09:00:00+01:00",
    info: "Eksamen 12. desember 2026",
  },
  {
    href: "/idatt2202",
    kode: "IDATT2202",
    navn: "Operativsystemer",
    eksamen: "2026-12-19T09:00:00+01:00",
    info: "Eksamen 19. desember 2026",
  },
];

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Øv til eksamen</h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Konsolidert pensum og øvingsoppgaver for NTNU-emner. Velg et emne.
        </p>
      </section>

      <Emner emner={emner} />
    </div>
  );
}
