# Tur-appen – Gruppe 3

Arbeidskrav 2 i APP2000. Tur-appen er en nettside for å finne hytter i norsk natur, se hvilke fasiliteter de har og hvor de ligger.

Bygget med [Next.js](https://nextjs.org) (App Router), React, TypeScript og Tailwind CSS.

## Kom i gang

Krever [Node.js](https://nodejs.org) installert.

```bash
npm install
npm run dev
```

Åpne [http://localhost:3000](http://localhost:3000) i nettleseren.

## Skript

| Kommando        | Beskrivelse                          |
| --------------- | ------------------------------------ |
| `npm run dev`   | Starter utviklingsserveren           |
| `npm run build` | Bygger appen for produksjon          |
| `npm run start` | Kjører produksjonsbygget             |
| `npm run lint`  | Sjekker koden med ESLint             |

## Sider

| Rute             | Innhold                                   |
| ---------------- | ----------------------------------------- |
| `/`              | Forside med utvalgte hytter               |
| `/hytter`        | Oversikt over alle hytter                 |
| `/hytter/[slug]` | Detaljside for én hytte, med fakta og kart |
| `/om`            | Om prosjektet og gruppen                  |
| `/faq`           | Ofte stilte spørsmål                      |

## Mappestruktur

```
app/
├── components/   Gjenbrukbare komponenter (Navbar, Footer, HytteKort, Kart)
├── data/         Hyttedata (hytter.json) og typer (hytter.ts)
├── hytter/       Hytteoversikt og detaljsider ([slug])
├── om/           Om oss-side
├── faq/          FAQ-side
├── globals.css   Felles tema og gjenbrukbare CSS-klasser
├── layout.tsx    Felles oppsett med meny og bunntekst
└── page.tsx      Forsiden
public/           Statiske filer
```

## Legge til en hytte

Legg til et nytt objekt i [app/data/hytter.json](app/data/hytter.json). Typen `Hytte` i [app/data/hytter.ts](app/data/hytter.ts) viser hvilke felt hver hytte må ha. Siden for hytta blir laget automatisk ut fra `slug`.

## Kart

`Kart`-komponenten er foreløpig en plassholder som viser koordinatene. Den kan byttes ut med et kart-API, for eksempel Leaflet eller Mapbox.
