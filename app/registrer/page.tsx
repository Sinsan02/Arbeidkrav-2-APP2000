import type { Metadata } from "next";
import RegistrerSkjema from "../components/RegistrerSkjema";

export const metadata: Metadata = {
  title: "Registrer deg – Tur-appen",
};

export default function Registrer() {
  return (
    <main className="side max-w-md">
      <h1 className="tittel">Registrer deg</h1>
      <p className="ingress mt-2">
        Lag en bruker for å lagre favoritthyttene dine.
      </p>
      <RegistrerSkjema />
    </main>
  );
}
