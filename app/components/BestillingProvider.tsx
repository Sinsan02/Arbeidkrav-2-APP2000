"use client";

import { createContext, useContext, useSyncExternalStore } from "react";
import { lagreBestilling } from "../lib/api";
import { useAuth } from "./AuthProvider";

// Kurven er fortsatt klienttilstand i localStorage, per bruker:
// { "epost": [reservasjon, ...] }. Først når brukeren fullfører, sendes den til
// API-et og lagres i MySQL (Bestilling + Bestillingslinje).
const KURV_NOKKEL = "turapp-kurv";
const ENDRING_EVENT = "turapp-kurv-endret";

export type Reservasjon = {
  id: string;
  slug: string;
  navn: string;
  startdato: string;
  netter: number;
  personer: number;
  // Bare et anslag til visning. Tjeneren henter den ekte prisen fra databasen.
  pris: number;
};

export type NyReservasjon = {
  slug: string;
  navn: string;
  prisPerNatt: number;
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
  fullfor: () => Promise<number>;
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

// "2027-02-01" + 3 netter -> "2027-02-04". Regnes i UTC så tidssonen ikke flytter datoen.
function plussDager(iso: string, dager: number) {
  const dato = new Date(`${iso}T00:00:00Z`);
  dato.setUTCDate(dato.getUTCDate() + dager);
  return dato.toISOString().slice(0, 10);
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

  function leggTil({ prisPerNatt, ...ny }: NyReservasjon) {
    if (!bruker) return;

    const reservasjon: Reservasjon = {
      ...ny,
      id: crypto.randomUUID(),
      pris: prisPerNatt * ny.netter * ny.personer,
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

  // Sender kurven til API-et. Kurven tømmes FØRST når tjeneren har svart 201,
  // slik at brukeren ikke mister den hvis noe går galt.
  async function fullfor() {
    if (!bruker) throw new Error("Du må være logget inn for å bestille.");
    const linjer = reservasjoner.map((r) => ({
      slug: r.slug,
      fraDato: r.startdato,
      tilDato: plussDager(r.startdato, r.netter),
      personer: r.personer,
    }));
    const { bestillingId } = await lagreBestilling(bruker.epost, linjer);
    tomKurv();
    return bestillingId;
  }

  const totalpris = reservasjoner.reduce((sum, r) => sum + r.pris, 0);

  return (
      <BestillingContext.Provider
          value={{ reservasjoner, totalpris, leggTil, fjern, tomKurv, fullfor }}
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
