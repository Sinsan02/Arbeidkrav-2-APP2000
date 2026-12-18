"use client";

import { useEffect, useState } from "react";
import type { Hytte } from "../data/hytter";
import { hentHytter } from "./api";

// Henter hyttene fra API-et når komponenten vises første gang.
// Effekten kan ikke selv være async (React forventer en opprydningsfunksjon
// tilbake, ikke et promise), så vi kjører en async-funksjon inni den.
export function useHytter() {
  const [hytter, setHytter] = useState<Hytte[]>([]);
  const [laster, setLaster] = useState(true);
  const [feil, setFeil] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      try {
        setHytter(await hentHytter(controller.signal));
      } catch (e) {
        if (e instanceof Error && e.name !== "AbortError") setFeil(e.message);
      } finally {
        if (!controller.signal.aborted) setLaster(false);
      }
    })();
    // Opprydding: avbryt kallet hvis komponenten forsvinner før svaret kommer.
    return () => controller.abort();
  }, []); // [] = bare ved første visning

  return { hytter, laster, feil };
}
