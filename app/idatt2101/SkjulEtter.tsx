"use client";

import { useSyncExternalStore, type ReactNode } from "react";

const ingenting = () => () => {};

// Skjuler innholdet når `til` (ISO-tid) er passert. Serveren viser alt; klienten skjuler det som er forbi.
export default function SkjulEtter({ til, children }: { til: string; children: ReactNode }) {
  const forbi = useSyncExternalStore(ingenting, () => Date.now() >= new Date(til).getTime(), () => false);
  return forbi ? null : children;
}
