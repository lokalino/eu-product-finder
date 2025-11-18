"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { supabase } from "@/lib/supabaseClient";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);

    if (!email || !password) {
      setMessage("Email i lozinka su obavezni.");
      return;
    }

    setLoading(true);

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Uspešno ulogovan.");
      // npr. vodi na dashboard
      router.push("/dashboard");
    }

    setLoading(false);
  }

  return (
    <AppShell>
      <h1>Login</h1>
      <p style={{ color: "#9ca3af", marginBottom: "1rem" }}>
        Uloguj se da bi pristupio admin alatima.
      </p>

      <form
        onSubmit={handleSubmit}
        style={{
          maxWidth: "400px",
          display: "flex",
          flexDirection: "column",
          gap: "0.75rem",
        }}
      >
        <div>
          <label style={{ display: "block", marginBottom: "0.25rem" }}>
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "100%",
              padding: "0.5rem",
              borderRadius: "0.5rem",
              border: "1px solid #1f2937",
              background: "#0f172a",
              color: "white",
            }}
          />
        </div>

        <div>
          <label style={{ display: "block", marginBottom: "0.25rem" }}>
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: "100%",
              padding: "0.5rem",
              borderRadius: "0.5rem",
              border: "1px solid #1f2937",
              background: "#0f172a",
              color: "white",
            }}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            marginTop: "0.75rem",
            padding: "0.6rem 1.2rem",
            borderRadius: "0.75rem",
            border: "none",
            background: loading ? "#4b5563" : "#2563eb",
            color: "white",
            fontWeight: 600,
            cursor: loading ? "default" : "pointer",
          }}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        {message && (
          <p
            style={{
              marginTop: "0.5rem",
              color: message.toLowerCase().includes("greška")
                ? "#f97373"
                : "#4ade80",
            }}
          >
            {message}
          </p>
        )}

        <a
          href="/auth/register"
          style={{
            marginTop: "0.5rem",
            fontSize: "0.85rem",
            color: "#60a5fa",
            textDecoration: "underline",
          }}
        >
          Nemaš nalog? Register
        </a>
      </form>
    </AppShell>
  );
}
