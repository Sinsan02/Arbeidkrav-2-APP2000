import type { Metadata } from "next";
import LoggInnSkjema from "../components/LoggInnSkjema";

export const metadata: Metadata = {
  title: "Logg inn – Tur-appen",
};

export default function LoggInn() {
  return (
    <main className="side max-w-md">
      <h1 className="tittel">Logg inn</h1>
      <p className="ingress mt-2">Velkommen tilbake!</p>
      <LoggInnSkjema />
    </main>
  );
}
