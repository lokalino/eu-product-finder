import { AppShell } from "@/components/AppShell";
import { getAllProducts } from "@/lib/products";

export default async function DashboardPage() {
  const products = await getAllProducts();

  const total = products.length;

  const avgPrice =
    total === 0
      ? 0
      : products.reduce((sum, p) => sum + (p.price || 0), 0) / total;

  const avgTrend =
    total === 0
      ? 0
      : products.reduce(
          (sum, p) => sum + (p.trend_score ?? 0),
          0
        ) / total;

  const topTrending = products
    .slice()
    .sort((a, b) => (b.trend_score ?? 0) - (a.trend_score ?? 0))[0];

  const productsByCountry = products.reduce<Record<string, number>>(
    (acc, p) => {
      const country = p.country || "N/A";
      acc[country] = (acc[country] || 0) + 1;
      return acc;
    },
    {}
  );

  return (
    <AppShell>
      <h1>Dashboard</h1>
      <p style={{ marginTop: "0.5rem", marginBottom: "1.5rem", color: "#9ca3af" }}>
        Pregled EU proizvoda iz baze (Supabase).
      </p>

      {/* Gornji stat cards */}
      <div
        style={{
          display: "grid",
          gap: "1rem",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          marginBottom: "1.5rem",
        }}
      >
        <div
          style={{
            background: "#020617",
            borderRadius: "0.75rem",
            border: "1px solid #1f2937",
            padding: "1rem",
          }}
        >
          <div style={{ fontSize: "0.8rem", color: "#9ca3af" }}>
            Total products
          </div>
          <div style={{ fontSize: "1.8rem", fontWeight: 600 }}>{total}</div>
        </div>

        <div
          style={{
            background: "#020617",
            borderRadius: "0.75rem",
            border: "1px solid #1f2937",
            padding: "1rem",
          }}
        >
          <div style={{ fontSize: "0.8rem", color: "#9ca3af" }}>
            Average price
          </div>
          <div style={{ fontSize: "1.8rem", fontWeight: 600 }}>
            € {avgPrice.toFixed(2)}
          </div>
        </div>

        <div
          style={{
            background: "#020617",
            borderRadius: "0.75rem",
            border: "1px solid #1f2937",
            padding: "1rem",
          }}
        >
          <div style={{ fontSize: "0.8rem", color: "#9ca3af" }}>
            Average trend score
          </div>
          <div style={{ fontSize: "1.8rem", fontWeight: 600 }}>
            {avgTrend.toFixed(1)}
          </div>
        </div>
      </div>

      {/* Bottom section: top product + countries */}
      <div
        style={{
          display: "grid",
          gap: "1rem",
          gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1fr)",
        }}
      >
        <div
          style={{
            background: "#020617",
            borderRadius: "0.75rem",
            border: "1px solid #1f2937",
            padding: "1rem",
          }}
        >
          <h2 style={{ fontSize: "1rem", marginBottom: "0.75rem" }}>
            Top trending product
          </h2>
          {topTrending ? (
            <div>
              <div
                style={{
                  fontWeight: 600,
                  marginBottom: "0.25rem",
                  fontSize: "1.05rem",
                }}
              >
                {topTrending.title}
              </div>
              {topTrending.category && (
                <div style={{ fontSize: "0.85rem", color: "#9ca3af" }}>
                  {topTrending.category}
                </div>
              )}
              <div style={{ marginTop: "0.5rem", fontSize: "0.9rem" }}>
                Price: € {topTrending.price}
              </div>
              {typeof topTrending.trend_score === "number" && (
                <div
                  style={{
                    marginTop: "0.25rem",
                    fontSize: "0.85rem",
                    color: "#9ca3af",
                  }}
                >
                  Trend score: {topTrending.trend_score}
                </div>
              )}
              {topTrending.country && (
                <div
                  style={{
                    marginTop: "0.25rem",
                    fontSize: "0.85rem",
                    color: "#9ca3af",
                  }}
                >
                  Country: {topTrending.country}
                </div>
              )}
            </div>
          ) : (
            <p style={{ color: "#9ca3af" }}>Nema proizvoda.</p>
          )}
        </div>

        <div
          style={{
            background: "#020617",
            borderRadius: "0.75rem",
            border: "1px solid #1f2937",
            padding: "1rem",
          }}
        >
          <h2 style={{ fontSize: "1rem", marginBottom: "0.75rem" }}>
            Products by country
          </h2>
          {Object.keys(productsByCountry).length === 0 ? (
            <p style={{ color: "#9ca3af" }}>Nema podataka.</p>
          ) : (
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                fontSize: "0.9rem",
              }}
            >
              {Object.entries(productsByCountry).map(([country, count]) => (
                <li
                  key={country}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "0.25rem 0",
                    borderBottom: "1px solid #1f2937",
                  }}
                >
                  <span>{country}</span>
                  <span style={{ color: "#9ca3af" }}>{count}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </AppShell>
  );
}
