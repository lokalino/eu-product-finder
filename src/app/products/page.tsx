"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/AppShell";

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

const PAGE_SIZE = 12;

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [country, setCountry] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("newest");

  const [page, setPage] = useState(1);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  async function fetchProducts(pageToLoad: number, reset: boolean) {
    const params = new URLSearchParams();
    if (search) params.set("q", search);
    if (country) params.set("country", country);
    if (category) params.set("category", category);
    if (sort) params.set("sort", sort);
    params.set("page", String(pageToLoad));
    params.set("pageSize", String(PAGE_SIZE));

    const url = `/api/products?${params.toString()}`;

    const res = await fetch(url);
    const json = await res.json();

    const newProducts = (json.products || []) as Product[];

    if (reset) {
      setProducts(newProducts);
    } else {
      setProducts((prev) => [...prev, ...newProducts]);
    }

    // ako smo dobili manje od PAGE_SIZE → nema više
    setHasMore(newProducts.length === PAGE_SIZE);
  }

  // initial + search/filter/sort promene → reset na page 1
  useEffect(() => {
    async function load() {
      setIsInitialLoading(true);
      setPage(1);
      await fetchProducts(1, true);
      setIsInitialLoading(false);
    }
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, country, category, sort]);

  async function handleLoadMore() {
    if (!hasMore || isLoadingMore) return;

    const nextPage = page + 1;
    setIsLoadingMore(true);
    await fetchProducts(nextPage, false);
    setPage(nextPage);
    setIsLoadingMore(false);
  }

  return (
    <AppShell>
      <h1>Products</h1>

      {/* SEARCH + FILTERS */}
      <div
        style={{
          margin: "1rem 0",
          display: "flex",
          gap: "0.75rem",
          flexWrap: "wrap",
        }}
      >
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "0.5rem",
            borderRadius: "0.5rem",
            border: "1px solid #1f2937",
            background: "#0f172a",
            color: "white",
            flex: "1",
            minWidth: "200px",
          }}
        />

        <select
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          style={{
            padding: "0.5rem",
            borderRadius: "0.5rem",
            border: "1px solid #1f2937",
            background: "#0f172a",
            color: "white",
          }}
        >
          <option value="">All Countries</option>
          <option value="DE">DE</option>
          <option value="AT">AT</option>
          <option value="NL">NL</option>
        </select>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{
            padding: "0.5rem",
            borderRadius: "0.5rem",
            border: "1px solid #1f2937",
            background: "#0f172a",
            color: "white",
          }}
        >
          <option value="">All categories</option>
          <option value="Home Office">Home Office</option>
          <option value="Home Decor">Home Decor</option>
          <option value="Electronics">Electronics</option>
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          style={{
            padding: "0.5rem",
            borderRadius: "0.5rem",
            border: "1px solid #1f2937",
            background: "#0f172a",
            color: "white",
          }}
        >
          <option value="newest">Newest</option>
          <option value="price_asc">Price ↑</option>
          <option value="price_desc">Price ↓</option>
          <option value="trend_desc">Trend ↓</option>
          <option value="trend_asc">Trend ↑</option>
        </select>
      </div>

      {isInitialLoading ? (
        <p style={{ color: "#9ca3af" }}>Loading products...</p>
      ) : products.length === 0 ? (
        <p style={{ color: "#9ca3af" }}>Nema proizvoda za zadate filtere.</p>
      ) : (
        <>
          {/* PRODUCT LIST */}
          <div
            style={{
              display: "grid",
              gap: "1rem",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            }}
          >
            {products.map((p) => (
              <div
                key={p.id}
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

                <div
                  style={{
                    marginTop: "0.5rem",
                    fontSize: "0.8rem",
                    color: "#9ca3af",
                  }}
                >
                  {p.country && <>Country: {p.country}</>}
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
              </div>
            ))}
          </div>

          {/* LOAD MORE */}
          <div
            style={{
              marginTop: "1.5rem",
              display: "flex",
              justifyContent: "center",
            }}
          >
            {hasMore ? (
              <button
                onClick={handleLoadMore}
                disabled={isLoadingMore}
                style={{
                  padding: "0.6rem 1.4rem",
                  borderRadius: "999px",
                  border: "1px solid #374151",
                  background: "#111827",
                  color: "white",
                  cursor: isLoadingMore ? "default" : "pointer",
                  fontSize: "0.9rem",
                }}
              >
                {isLoadingMore ? "Loading..." : "Load more"}
              </button>
            ) : (
              <p style={{ color: "#6b7280", fontSize: "0.85rem" }}>
                Nema više proizvoda.
              </p>
            )}
          </div>
        </>
      )}
    </AppShell>
  );
}
