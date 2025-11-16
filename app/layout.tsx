import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mi Organizador",
  description: "Tu suite para la gestión de equipos con rutas",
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
