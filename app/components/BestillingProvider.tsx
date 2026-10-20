"use client";

import { createContext, useContext, useState } from "react";
import { finnHytte } from "../data/hytter";

export type Reservasjon = {
  id: string;
  slug: string;
  navn: string;
  startdato: string;
  netter: number;
  personer: number;
  pris: number;
};

export type NyReservasjon = {
  slug: string;
  startdato: string;
  netter: number;
  personer: number;
};

type BestillingContextType = {
  reservasjoner: Reservasjon[];
  totalpris: number;
  leggTil: (ny: NyReservasjon) => void;
  fjern: (id: string) => void;
  tomKurv: () => void;
};

const BestillingContext = createContext<BestillingContextType | null>(null);

export default function BestillingProvider({ children }: { children: React.ReactNode }) {
  // Kurven ligger bare i minnet, så den tømmes når siden lastes på nytt.
  const [reservasjoner, setReservasjoner] = useState<Reservasjon[]>([]);

  function leggTil(ny: NyReservasjon) {
    const hytte = finnHytte(ny.slug);
    if (!hytte) return;

    const reservasjon: Reservasjon = {
      ...ny,
      id: crypto.randomUUID(),
      navn: hytte.navn,
      pris: hytte.prisPerNatt * ny.netter * ny.personer,
    };

    setReservasjoner((forrige) => [...forrige, reservasjon]);
  }

  function fjern(id: string) {
    setReservasjoner((forrige) => forrige.filter((r) => r.id !== id));
  }

  function tomKurv() {
    setReservasjoner([]);
  }

  const totalpris = reservasjoner.reduce((sum, r) => sum + r.pris, 0);

  return (
    <BestillingContext.Provider
      value={{ reservasjoner, totalpris, leggTil, fjern, tomKurv }}
    >
      {children}
    </BestillingContext.Provider>
  );
}

export function useBestilling() {
  const context = useContext(BestillingContext);
  if (!context) {
    throw new Error("useBestilling må brukes inne i <BestillingProvider>.");
  }
  return context;
}
