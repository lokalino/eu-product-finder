import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EU Product Finder",
  description: "Winning product finder for EU dropshippers",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
