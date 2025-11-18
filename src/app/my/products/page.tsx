"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { supabase } from "@/lib/supabaseClient";

type Product = {
  id: string;
  title: string;
  description: string | null;
  price: number;
  image_url: string | null;
  category: string | null;
  country: string | null;
  trend_score: number | null;
  supplier_link: string | null;
};

type UserProductItem = {
  id: string;
  product_id: string;
};

export default function MyProductsPage() {
  const [items, setItems] = useState<UserProductItem[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  async function loadUser() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setIsAuthenticated(false);
      setLoading(false);
      return;
    }

    setIsAuthenticated(true);

    // 1. Fetch user_products
    const res = await fetch("/api/user-products");
    const json = await res.json();
    const userItems = (json.items || []) as UserProductItem[];
    setItems(userItems);

    // 2. Extract product IDs
    const productIds = userItems.map((i) => i.product_id);

    // 3. If empty
    if (productIds.length === 0) {
      setProducts([]);
      setLoading(false);
      return;
    }

    // 4. Fetch real products
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .in("id", productIds);

    if (error) {
      console.error("Error fetching products:", error);
      setProducts([]);
      setLoading(false);
      return;
    }

    setProducts(data || []);
    setLoading(false);
  }

  async function removeItem(userProductId: string) {
    await fetch(`/api/user-products/${userProductId}`, {
      method: "DELETE",
    });

    // Reload
    loadUser();
  }

  function exportCSV() {
    if (products.length === 0) return;

    const header = [
      "id",
      "title",
      "price",
      "category",
      "country",
      "trend_score",
      "supplier_link",
      "description",
    ];

    const rows = products.map((p) => [
      p.id,
      p.title,
      p.price,
      p.category ?? "",
      p.country ?? "",
      p.trend_score ?? "",
      p.supplier_link ?? "",
      // da ne razbije CSV, zamenjujemo nove redove razmakom
      (p.description ?? "").replace(/\r?\n/g, " "),
    ]);

    const all = [header, ...rows];

    const csv = all
      .map((row) =>
        row
          .map((cell) => {
            const str = String(cell ?? "");
            // escape dvostruke navodnike
            const escaped = str.replace(/"/g, '""');
            return `"${escaped}"`;
          })
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "my-products.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    URL.revokeObjectURL(url);
  }

  useEffect(() => {
    loadUser();
  }, []);

  if (!isAuthenticated && !loading) {
    return (
      <AppShell>
        <h1>My Products</h1>
        <p style={{ color: "#9ca3af" }}>You need to log in.</p>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <h1>My Products</h1>

      {loading ? (
        <p style={{ color: "#9ca3af" }}>Loading...</p>
      ) : products.length === 0 ? (
        <p style={{ color: "#9ca3af" }}>You don't have saved products yet.</p>
      ) : (
        <>
          {/* Export dugme */}
          <div
            style={{
              margin: "0.75rem 0 1rem 0",
              display: "flex",
              justifyContent: "flex-end",
            }}
          >
            <button
              onClick={exportCSV}
              style={{
                padding: "0.5rem 1.2rem",
                borderRadius: "999px",
                border: "1px solid #4b5563",
                background: "#111827",
                color: "white",
                cursor: "pointer",
                fontSize: "0.9rem",
              }}
            >
              Export CSV
            </button>
          </div>

          <div
            style={{
              display: "grid",
              gap: "1rem",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            }}
          >
            {items.map((item) => {
              const p = products.find((x) => x.id === item.product_id);
              if (!p) return null;

              return (
                <div
                  key={item.id}
                  style={{
                    background: "#020617",
                    border: "1px solid #1f2937",
                    borderRadius: "0.75rem",
                    padding: "1rem",
                  }}
                >
                  {p.image_url && (
                    <img
                      src={p.image_url}
                      alt={p.title}
                      style={{
                        width: "100%",
                        borderRadius: "0.5rem",
                        marginBottom: "0.75rem",
                        objectFit: "cover",
                        maxHeight: "180px",
                      }}
                    />
                  )}

                  <div
                    style={{
                      fontWeight: 600,
                      marginBottom: "0.25rem",
                      fontSize: "1rem",
                    }}
                  >
                    {p.title}
                  </div>

                  <div style={{ color: "#9ca3af", fontSize: "0.85rem" }}>
                    {p.category}
                  </div>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginTop: "0.75rem",
                      fontSize: "0.9rem",
                    }}
                  >
                    <span>€ {p.price}</span>
                    {typeof p.trend_score === "number" && (
                      <span
                        style={{
                          border: "1px solid #1f2937",
                          padding: "0.1rem 0.5rem",
                          borderRadius: "999px",
                        }}
                      >
                        Trend: {p.trend_score}
                      </span>
                    )}
                  </div>

                  {p.supplier_link && (
                    <a
                      href={p.supplier_link}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        display: "inline-block",
                        marginTop: "0.75rem",
                        fontSize: "0.85rem",
                        color: "#60a5fa",
                        textDecoration: "underline",
                      }}
                    >
                      Supplier link
                    </a>
                  )}

                  <button
                    onClick={() => removeItem(item.id)}
                    style={{
                      marginTop: "0.75rem",
                      padding: "0.4rem 0.9rem",
                      background: "#7f1d1d",
                      color: "white",
                      borderRadius: "0.5rem",
                      border: "1px solid #b91c1c",
                      cursor: "pointer",
                      fontSize: "0.8rem",
                      width: "100%",
                    }}
                  >
                    Remove
                  </button>
                </div>
              );
            })}
          </div>
        </>
      )}
    </AppShell>
  );
}
