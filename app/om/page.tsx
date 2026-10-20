import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Om oss – Tur-appen",
};

export default function Om() {
  return (
    <main className="side max-w-3xl">
      <h1 className="tittel">Om oss</h1>
      <p className="ingress mt-2">
        Tur-appen er laget av Gruppe 3 som en del av et skoleprosjekt i APP2000.
      </p>
      <p className="mt-6 text-tekst-dempet">
        Målet med appen er å gjøre det enkelt å finne hytter i norsk natur, se
        hvilke fasiliteter de har og hvor de ligger.
      </p>
    </main>
  );
}
