import hytteData from "./hytter.json";

export type Koordinater = {
  lat: number;
  lng: number;
};

export type Hytte = {
  slug: string;
  navn: string;
  sted: string;
  beskrivelse: string;
  sengeplasser: number;
  // Pris per person per natt
  prisPerNatt: number;
  hoydeMeter: number;
  fasiliteter: string[];
  koordinater: Koordinater;
};

// Selve dataene ligger i hytter.json. TypeScript sjekker at de passer typen.
export const hytter: Hytte[] = hytteData;

export function finnHytte(slug: string): Hytte | undefined {
  return hytter.find((hytte) => hytte.slug === slug);
}
