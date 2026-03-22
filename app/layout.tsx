import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Maison Atelier",
  description: "Premium fashion-forward storefront homepage template.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
