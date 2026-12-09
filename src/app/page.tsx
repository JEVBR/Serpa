"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("Loading...");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/hello")
      .then(async (res) => {
        const data = (await res.json()) as { message?: string; error?: string };
        if (!res.ok) {
          throw new Error(data.error || "Failed to load message");
        }
        if (!data.message) {
          throw new Error("Greeting not found");
        }
        setMessage(data.message);
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : "Failed to load message");
      });
  }, []);

  return (
    <main style={{ fontFamily: "sans-serif", padding: "2rem" }}>
      <h1>{error ? "Error" : message}</h1>
      {error ? <p>{error}</p> : null}
    </main>
  );
}
