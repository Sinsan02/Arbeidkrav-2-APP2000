"use client";

import { createContext, useContext, useSyncExternalStore } from "react";
import * as api from "../lib/api";
import type { Bruker } from "../lib/api";

export type { Bruker };

// Brukerne ligger nå i MySQL (tabellen Bruker) og sjekkes av API-et.
// I localStorage lagrer vi bare HVEM som er innlogget ({ navn, epost }).
// Det er sesjonstilstand i klienten, og passer med at API-et er tilstandsløst.
const INNLOGGET_NOKKEL = "turapp-innlogget";
const ENDRING_EVENT = "turapp-auth-endret";

type AuthContextType = {
  bruker: Bruker | null;
  registrer: (navn: string, epost: string, passord: string) => Promise<void>;
  loggInn: (epost: string, passord: string) => Promise<void>;
  loggUt: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

// SHA-256 i nettleseren, slik at passordet aldri sendes i klartekst til API-et.
// (Leksjon 10: bytt til bcrypt på tjenersiden.)
async function hashPassord(passord: string): Promise<string> {
  const data = new TextEncoder().encode(passord);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function lesBruker(raa: string | null): Bruker | null {
  if (!raa) return null;
  try {
    const b = JSON.parse(raa);
    return typeof b?.navn === "string" && typeof b?.epost === "string" ? b : null;
  } catch {
    return null; // f.eks. gammelt format fra før API-et
  }
}

function settInnlogget(bruker: Bruker | null) {
  if (bruker) {
    localStorage.setItem(INNLOGGET_NOKKEL, JSON.stringify(bruker));
  } else {
    localStorage.removeItem(INNLOGGET_NOKKEL);
  }
  window.dispatchEvent(new Event(ENDRING_EVENT));
}

// Lytter både på endringer i denne fanen og i andre faner ("storage").
function abonner(callback: () => void) {
  window.addEventListener(ENDRING_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(ENDRING_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const raa = useSyncExternalStore(
    abonner,
    () => localStorage.getItem(INNLOGGET_NOKKEL),
    () => null,
  );
  const bruker = lesBruker(raa);

  async function registrer(navn: string, epost: string, passord: string) {
    const ny = await api.registrer(navn.trim(), epost.trim().toLowerCase(), await hashPassord(passord));
    settInnlogget(ny);
  }

  async function loggInn(epost: string, passord: string) {
    const funnet = await api.loggInn(epost.trim().toLowerCase(), await hashPassord(passord));
    settInnlogget(funnet);
  }

  function loggUt() {
    settInnlogget(null);
  }

  return (
    <AuthContext.Provider value={{ bruker, registrer, loggInn, loggUt }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth må brukes inne i <AuthProvider>.");
  }
  return context;
}
