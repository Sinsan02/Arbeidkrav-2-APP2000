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
| `/bestill`       | Bestillingsskjema og handlekurv           |
| `/om`            | Om prosjektet og gruppen                  |
| `/faq`           | Ofte stilte spørsmål                      |
| `/registrer`     | Registrer ny bruker                       |
| `/logg-inn`      | Logg inn med eksisterende bruker          |
| `/favoritter`    | Innlogget brukers favoritthytter          |

## Mappestruktur

```
app/
├── components/   Gjenbrukbare komponenter og tilstand (providere, skjemaer, kort)
├── data/         Hyttedata (hytter.json) og typer (hytter.ts)
├── hytter/       Hytteoversikt og detaljsider ([slug])
├── bestill/      Bestillingsside med skjema og handlekurv
├── logg-inn/     Innlogging
├── registrer/    Registrering
├── favoritter/   Lagrede hytter
├── om/           Om oss-side
├── faq/          FAQ-side
├── globals.css   Felles tema og gjenbrukbare CSS-klasser
├── layout.tsx    Felles oppsett med meny og bunntekst
├── not-found.tsx 404-side
└── page.tsx      Forsiden
public/           Statiske filer
```

## Legge til en hytte

Legg til et nytt objekt i [app/data/hytter.json](app/data/hytter.json). Typen `Hytte` i [app/data/hytter.ts](app/data/hytter.ts) viser hvilke felt hver hytte må ha. Siden for hytta blir laget automatisk ut fra `slug`.

## Tilstand

Appen har to delte tilstander, begge lagt ut med `useContext` i [app/layout.tsx](app/layout.tsx):

| Provider              | Innhold                        | Lagring                              |
| --------------------- | ------------------------------ | ------------------------------------ |
| `AuthProvider`        | Innlogget bruker               | `localStorage`, overlever omlasting  |
| `BestillingProvider`  | Handlekurven, én per bruker    | `localStorage`, overlever omlasting  |

Bestillingssiden er bygd opp slik:

- `Booking` er mor-komponenten. Den eier tilstanden til skjemaet og bestemmer
  om skjemaet vises i det hele tatt (du må være innlogget).
- `BestillingSkjema` eier ingenting selv – felter og `onChange`-funksjoner
  kommer inn som props fra `Booking`.
- `Handlekurv` henter listen fra `BestillingProvider` med `useBestilling()`.

Prisen regnes ut som `prisPerNatt × netter × personer`.

Kurvene ligger i `localStorage` under `turapp-kurv`, med e-post som nøkkel:
`{ "epost": [reservasjon, ...] }`. Provideren leser dem med
`useSyncExternalStore`, på samme måte som `AuthProvider` og `useFavoritter`.
Derfor må `BestillingProvider` ligge inne i `AuthProvider` i layouten.

## Kart

`Kart`-komponenten er foreløpig en plassholder som viser koordinatene. Den kan byttes ut med et kart-API, for eksempel Leaflet eller Mapbox.

## Innlogging

Brukere og innloggingsstatus lagres bare i nettleseren (`localStorage`), via `AuthProvider` i [app/components/AuthProvider.tsx](app/components/AuthProvider.tsx). Passord lagres som SHA-256-hash. Komponenter henter innlogget bruker med `useAuth()`.

Innloggede brukere kan lagre favoritthytter med hjerteknappen på hyttene. Favorittene lagres per bruker i `localStorage` via `useFavoritter()` i [app/components/useFavoritter.ts](app/components/useFavoritter.ts).
