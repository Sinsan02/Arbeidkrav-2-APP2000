"use client";

import { createContext, useContext, useSyncExternalStore } from "react";

// Alt lagres i nettleseren (localStorage). Ingen server er involvert, så dette
// er kun ment for demo – passordene hashes, men kan fortsatt leses av alle som
// har tilgang til nettleseren.
const BRUKERE_NOKKEL = "turapp-brukere";
const INNLOGGET_NOKKEL = "turapp-innlogget";
const ENDRING_EVENT = "turapp-auth-endret";

type LagretBruker = {
  navn: string;
  epost: string;
  passordHash: string;
};

export type Bruker = {
  navn: string;
  epost: string;
};

type AuthContextType = {
  bruker: Bruker | null;
  registrer: (navn: string, epost: string, passord: string) => Promise<void>;
  loggInn: (epost: string, passord: string) => Promise<void>;
  loggUt: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

function hentBrukere(): LagretBruker[] {
  try {
    return JSON.parse(localStorage.getItem(BRUKERE_NOKKEL) ?? "[]");
  } catch {
    return [];
  }
}

async function hashPassord(passord: string): Promise<string> {
  const data = new TextEncoder().encode(passord);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function settInnlogget(epost: string | null) {
  if (epost) {
    localStorage.setItem(INNLOGGET_NOKKEL, epost);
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
  const innloggetEpost = useSyncExternalStore(
    abonner,
    () => localStorage.getItem(INNLOGGET_NOKKEL),
    () => null,
  );

  const lagret = innloggetEpost
    ? hentBrukere().find((b) => b.epost === innloggetEpost)
    : undefined;
  const bruker = lagret ? { navn: lagret.navn, epost: lagret.epost } : null;

  async function registrer(navn: string, epost: string, passord: string) {
    const brukere = hentBrukere();
    const normalisertEpost = epost.trim().toLowerCase();
    if (brukere.some((b) => b.epost === normalisertEpost)) {
      throw new Error("Det finnes allerede en bruker med denne e-posten.");
    }
    brukere.push({
      navn: navn.trim(),
      epost: normalisertEpost,
      passordHash: await hashPassord(passord),
    });
    localStorage.setItem(BRUKERE_NOKKEL, JSON.stringify(brukere));
    settInnlogget(normalisertEpost);
  }

  async function loggInn(epost: string, passord: string) {
    const normalisertEpost = epost.trim().toLowerCase();
    const funnet = hentBrukere().find((b) => b.epost === normalisertEpost);
    if (!funnet || funnet.passordHash !== (await hashPassord(passord))) {
      throw new Error("Feil e-post eller passord.");
    }
    settInnlogget(normalisertEpost);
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
