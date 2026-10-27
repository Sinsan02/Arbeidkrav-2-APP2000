"use client";

import { createContext, useContext, useSyncExternalStore } from "react";
import { finnHytte } from "../data/hytter";
import { useAuth } from "./AuthProvider";

// Kurver lagres i nettleseren, per bruker: { "epost": [reservasjon, ...] }
const KURV_NOKKEL = "turapp-kurv";
const ENDRING_EVENT = "turapp-kurv-endret";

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

type AlleKurver = Record<string, Reservasjon[]>;

type BestillingContextType = {
  reservasjoner: Reservasjon[];
  totalpris: number;
  leggTil: (ny: NyReservasjon) => void;
  fjern: (id: string) => void;
  tomKurv: () => void;
};

const BestillingContext = createContext<BestillingContextType | null>(null);

function hentAlle(): AlleKurver {
  try {
    return JSON.parse(localStorage.getItem(KURV_NOKKEL) ?? "{}");
  } catch {
    return {};
  }
}

function lagre(alle: AlleKurver) {
  localStorage.setItem(KURV_NOKKEL, JSON.stringify(alle));
  window.dispatchEvent(new Event(ENDRING_EVENT));
}

function abonner(callback: () => void) {
  window.addEventListener(ENDRING_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(ENDRING_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export default function BestillingProvider({ children }: { children: React.ReactNode }) {
  const { bruker } = useAuth();
  // Rå streng som snapshot, så React kan sammenligne den direkte
  const raa = useSyncExternalStore(
      abonner,
      () => localStorage.getItem(KURV_NOKKEL),
      () => null,
  );

  const reservasjoner: Reservasjon[] =
      bruker && raa ? (hentAlle()[bruker.epost] ?? []) : [];

  function leggTil(ny: NyReservasjon) {
    if (!bruker) return;
    const hytte = finnHytte(ny.slug);
    if (!hytte) return;

    const reservasjon: Reservasjon = {
      ...ny,
      id: crypto.randomUUID(),
      navn: hytte.navn,
      pris: hytte.prisPerNatt * ny.netter * ny.personer,
    };

    const alle = hentAlle();
    alle[bruker.epost] = [...(alle[bruker.epost] ?? []), reservasjon];
    lagre(alle);
  }

  function fjern(id: string) {
    if (!bruker) return;
    const alle = hentAlle();
    alle[bruker.epost] = (alle[bruker.epost] ?? []).filter((r) => r.id !== id);
    lagre(alle);
  }

  function tomKurv() {
    if (!bruker) return;
    const alle = hentAlle();
    delete alle[bruker.epost];
    lagre(alle);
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
