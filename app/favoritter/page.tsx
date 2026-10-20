import type { Metadata } from "next";
import FavorittListe from "../components/FavorittListe";

export const metadata: Metadata = {
  title: "Mine favoritter – Tur-appen",
};

export default function Favoritter() {
  return (
    <main className="side">
      <h1 className="tittel">Mine favoritter</h1>
      <p className="ingress mt-2">Hyttene du har lagret.</p>
      <FavorittListe />
    </main>
  );
}
