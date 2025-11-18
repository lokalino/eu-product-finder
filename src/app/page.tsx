export default function HomePage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "2rem",
        color: "white",
        textAlign: "center",
      }}
    >
      <h1
        style={{
          fontSize: "2.5rem",
          fontWeight: 700,
          marginBottom: "1rem",
        }}
      >
        EU Product Finder
      </h1>

      <p
        style={{
          maxWidth: "500px",
          fontSize: "1.1rem",
          color: "#cbd5e1",
          marginBottom: "2rem",
        }}
      >
        Discover trending products across Europe.  
        Analyze markets, track suppliers, and build your next e-commerce hit.
      </p>

      <div
        style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
      >
        <a
          href="/products"
          style={{
            padding: "0.75rem 1.4rem",
            background: "#1e3a8a",
            borderRadius: "0.5rem",
            color: "white",
            textDecoration: "none",
            fontSize: "1rem",
            border: "1px solid #1e40af",
          }}
        >
          Explore Products
        </a>

        <a
          href="/dashboard"
          style={{
            padding: "0.75rem 1.4rem",
            background: "#1f2937",
            borderRadius: "0.5rem",
            color: "white",
            textDecoration: "none",
            fontSize: "1rem",
            border: "1px solid #374151",
          }}
        >
          Dashboard
        </a>
      </div>
    </div>
  );
}
