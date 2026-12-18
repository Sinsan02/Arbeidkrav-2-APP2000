import type { Metadata } from "next";
import HytteListe from "../components/HytteListe";

export const metadata: Metadata = {
  title: "Hytter – Tur-appen",
};

export default function Hytter() {
  return (
    <main className="side">
      <h1 className="tittel">Hytter</h1>
      <p className="ingress mt-2">
        Utforsk alle hyttene våre og finn den som passer din tur.
      </p>
      <HytteListe />
    </main>
  );
}
