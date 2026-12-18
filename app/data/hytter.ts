// Typene for hyttedata. Selve dataene kommer nå fra API-et (MySQL),
// se app/lib/api.ts og app/lib/useHytter.ts.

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
