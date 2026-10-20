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
  hoydeMeter: number;
  fasiliteter: string[];
  koordinater: Koordinater;
};

export const hytter: Hytte[] = [
  {
    slug: "fjellhytta",
    navn: "Fjellhytta",
    sted: "Jotunheimen",
    beskrivelse:
      "Koselig hytte høyt til fjells med utsikt mot Norges høyeste topper. Perfekt utgangspunkt for toppturer.",
    sengeplasser: 12,
    hoydeMeter: 1350,
    fasiliteter: ["Vedovn", "Gasskomfyr", "Utedo", "Tørkerom"],
    koordinater: { lat: 61.6363, lng: 8.3125 },
  },
  {
    slug: "skogstua",
    navn: "Skogstua",
    sted: "Nordmarka",
    beskrivelse:
      "Rolig hytte midt i skogen, kort vei fra byen. Fine stier for både gåturer og skiturer.",
    sengeplasser: 6,
    hoydeMeter: 420,
    fasiliteter: ["Vedovn", "Strøm", "Badstue"],
    koordinater: { lat: 60.0365, lng: 10.6589 },
  },
  {
    slug: "sjobua",
    navn: "Sjøbua",
    sted: "Lofoten",
    beskrivelse:
      "Gammel sjøbu ved havet med egen brygge. Fiske, kajakk og midnattssol rett utenfor døra.",
    sengeplasser: 8,
    hoydeMeter: 5,
    fasiliteter: ["Brygge", "Robåt", "Strøm", "Dusj"],
    koordinater: { lat: 68.2341, lng: 14.5636 },
  },
];

export function finnHytte(slug: string): Hytte | undefined {
  return hytter.find((hytte) => hytte.slug === slug);
}
