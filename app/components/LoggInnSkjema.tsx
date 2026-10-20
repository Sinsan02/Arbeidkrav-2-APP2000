"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "./AuthProvider";

export default function LoggInnSkjema() {
  const { loggInn } = useAuth();
  const router = useRouter();
  const [epost, setEpost] = useState("");
  const [passord, setPassord] = useState("");
  const [feil, setFeil] = useState("");
  const [sender, setSender] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFeil("");
    setSender(true);
    try {
      await loggInn(epost, passord);
      router.push("/");
    } catch (err) {
      setFeil(err instanceof Error ? err.message : "Noe gikk galt.");
      setSender(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="kort mt-8 space-y-5 p-6 sm:p-8">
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
          autoComplete="current-password"
          value={passord}
          onChange={(e) => setPassord(e.target.value)}
          className="felt"
        />
      </div>

      {feil && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {feil}
        </p>
      )}

      <button type="submit" disabled={sender} className="knapp w-full justify-center disabled:opacity-60">
        {sender ? "Logger inn …" : "Logg inn"}
      </button>

      <p className="text-center text-sm text-tekst-dempet">
        Har du ikke bruker?{" "}
        <Link href="/registrer" className="lenke">
          Registrer deg
        </Link>
      </p>
    </form>
  );
}
