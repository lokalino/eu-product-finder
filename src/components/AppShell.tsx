"use client";

import { ReactNode, useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

type AppShellProps = {
  children: ReactNode;
};

type SimpleUser = {
  email: string | null;
};

export function AppShell({ children }: AppShellProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<SimpleUser | null>(null);
  const [loadingUser, setLoadingUser] = useState(true);

  useEffect(() => {
    async function loadUser() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        setUser({ email: user.email ?? null });
      } else {
        setUser(null);
      }
      setLoadingUser(false);
    }

    loadUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser({ email: session.user.email ?? null });
      } else {
        setUser(null);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/auth/login");
  }

  const navLinkStyle = (href: string) => ({
    padding: "0.4rem 0.8rem",
    borderRadius: "999px",
    textDecoration: "none" as const,
    fontSize: "0.9rem",
    border: "1px solid #1f2937",
    background: pathname === href ? "#1f2937" : "transparent",
    color: "white",
  });

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#020617",
        color: "white",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* TOP BAR */}
      <header
        style={{
          borderBottom: "1px solid #111827",
          padding: "0.75rem 1.25rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
          }}
        >
          <a
            href="/"
            style={{
              fontWeight: 700,
              fontSize: "1.1rem",
              textDecoration: "none",
              color: "white",
            }}
          >
            EU Product Finder
          </a>
          <nav
            style={{
              display: "flex",
              gap: "0.5rem",
              alignItems: "center",
            }}
          >
            <a href="/products" style={navLinkStyle("/products")}>
              Products
            </a>
            <a href="/my/products" style={navLinkStyle("/my/products")}>
              My products
            </a>
            <a href="/dashboard" style={navLinkStyle("/dashboard")}>
              Dashboard
            </a>
            <a
              href="/admin/products/new"
              style={navLinkStyle("/admin/products/new")}
            >
              New product
            </a>
          </nav>
        </div>

        {/* AUTH INFO */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            fontSize: "0.9rem",
          }}
        >
          {loadingUser ? (
            <span style={{ color: "#9ca3af" }}>Loading...</span>
          ) : user ? (
            <>
              <span
                style={{
                  color: "#9ca3af",
                  maxWidth: "180px",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {user.email}
              </span>
              <button
                onClick={handleLogout}
                style={{
                  padding: "0.35rem 0.9rem",
                  borderRadius: "999px",
                  border: "1px solid #4b5563",
                  background: "#111827",
                  color: "white",
                  cursor: "pointer",
                  fontSize: "0.85rem",
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <a
                href="/auth/login"
                style={{
                  padding: "0.35rem 0.9rem",
                  borderRadius: "999px",
                  border: "1px solid #1f2937",
                  textDecoration: "none",
                  color: "white",
                  fontSize: "0.85rem",
                }}
              >
                Login
              </a>
              <a
                href="/auth/register"
                style={{
                  padding: "0.35rem 0.9rem",
                  borderRadius: "999px",
                  border: "1px solid #1d4ed8",
                  textDecoration: "none",
                  color: "white",
                  fontSize: "0.85rem",
                  background: "#1d4ed8",
                }}
              >
                Register
              </a>
            </>
          )}
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main
        style={{
          flex: 1,
          padding: "1.5rem",
          maxWidth: "1200px",
          width: "100%",
          margin: "0 auto",
        }}
      >
        {children}
      </main>
    </div>
  );
}
