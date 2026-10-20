"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "./AuthProvider";

export default function RegistrerSkjema() {
  const { registrer } = useAuth();
  const router = useRouter();
  const [navn, setNavn] = useState("");
  const [epost, setEpost] = useState("");
  const [passord, setPassord] = useState("");
  const [bekreftPassord, setBekreftPassord] = useState("");
  const [feil, setFeil] = useState("");
  const [sender, setSender] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFeil("");

    if (passord.length < 6) {
      setFeil("Passordet må være minst 6 tegn.");
      return;
    }
    if (passord !== bekreftPassord) {
      setFeil("Passordene er ikke like.");
      return;
    }

    setSender(true);
    try {
      await registrer(navn, epost, passord);
      router.push("/");
    } catch (err) {
      setFeil(err instanceof Error ? err.message : "Noe gikk galt.");
      setSender(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="kort mt-8 space-y-5 p-6 sm:p-8">
      <div>
        <label htmlFor="navn" className="etikett">Navn</label>
        <input
          id="navn"
          type="text"
          required
          autoComplete="name"
          value={navn}
          onChange={(e) => setNavn(e.target.value)}
          className="felt"
        />
      </div>
      <div>
        <label htmlFor="epost" className="etikett">E-post</label>
        <input
          id="epost"
          type="email"
          required
          autoComplete="email"
          value={epost}
          onChange={(e) => setEpost(e.target.value)}
          className="felt"
        />
      </div>
      <div>
        <label htmlFor="passord" className="etikett">Passord</label>
        <input
          id="passord"
          type="password"
          required
          minLength={6}
          autoComplete="new-password"
          value={passord}
          onChange={(e) => setPassord(e.target.value)}
          className="felt"
        />
      </div>
      <div>
        <label htmlFor="bekreft-passord" className="etikett">Bekreft passord</label>
        <input
          id="bekreft-passord"
          type="password"
          required
          autoComplete="new-password"
          value={bekreftPassord}
          onChange={(e) => setBekreftPassord(e.target.value)}
          className="felt"
        />
      </div>

      {feil && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {feil}
        </p>
      )}

      <button type="submit" disabled={sender} className="knapp w-full justify-center disabled:opacity-60">
        {sender ? "Registrerer …" : "Registrer deg"}
      </button>

      <p className="text-center text-sm text-tekst-dempet">
        Har du allerede en bruker?{" "}
        <Link href="/logg-inn" className="lenke">
          Logg inn
        </Link>
      </p>
    </form>
  );
}
