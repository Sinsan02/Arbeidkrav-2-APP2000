import type { Hytte } from "../data/hytter";

// All kontakt med Express-API-et går gjennom denne fila.
// Adressen kommer fra .env.local. Reserveverdien gjør at appen virker lokalt
// selv om noen på gruppa ikke har laget .env.local (den er i .gitignore).
const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3030/api";

export type Bruker = {
  navn: string;
  epost: string;
};

export type Bestillingslinje = {
  slug: string;
  fraDato: string;
  tilDato: string;
  personer: number;
};

/** Feil fra API-et, med HTTP-statusen på, slik at kallene kan skille 404 fra resten. */
export class ApiFeil extends Error {
  constructor(melding: string, public status: number) {
    super(melding);
  }
}

// Samme mønster som sendForespørsel() i testklienten (oppgave 3.3):
// én adresse, én feilhåndtering, små funksjoner utenpå.
async function sendForespørsel<T>(sti: string, valg: RequestInit = {}): Promise<T> {
  let res: Response;
  try {
    res = await fetch(API + sti, {
      ...valg,
      headers: {
        "Content-Type": "application/json",
        ...(valg.headers as Record<string, string> | undefined),
      },
    });
  } catch (feil) {
    // Avbrutt av AbortController (komponenten forsvant): send videre urørt.
    if (feil instanceof Error && feil.name === "AbortError") throw feil;
    throw new Error("Får ikke kontakt med tjeneren. Prøv igjen om litt.");
  }

  if (res.status === 204) return null as T;
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new ApiFeil(data?.melding ?? `Forespørselen feilet (HTTP ${res.status}).`, res.status);
  }
  return data as T;
}

export function hentHytter(signal?: AbortSignal) {
  return sendForespørsel<Hytte[]>("/hytter", { signal });
}

/** Returnerer null hvis hytta ikke finnes (404). */
export async function hentHytte(slug: string): Promise<Hytte | null> {
  try {
    return await sendForespørsel<Hytte>(`/hytter/${encodeURIComponent(slug)}`);
  } catch (feil) {
    if (feil instanceof ApiFeil && feil.status === 404) return null;
    throw feil;
  }
}

export function lagreBestilling(epost: string, linjer: Bestillingslinje[]) {
  return sendForespørsel<{ bestillingId: number }>("/bestillinger", {
    method: "POST",
    body: JSON.stringify({ epost, linjer }),
  });
}

// E-post og passordhash sendes i kroppen, aldri i URL-en.
export function loggInn(epost: string, passordHash: string) {
  return sendForespørsel<Bruker>("/innlogging", {
    method: "POST",
    body: JSON.stringify({ epost, passordHash }),
  });
}

export function registrer(navn: string, epost: string, passordHash: string) {
  return sendForespørsel<Bruker>("/brukere", {
    method: "POST",
    body: JSON.stringify({ navn, epost, passordHash }),
  });
}
