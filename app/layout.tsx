import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "La Goleta · Cobro rápido",
  description: "Calculadora de cuentas y cambio de La Goleta",
  icons: { icon: "/lagoleta.webp", apple: "/lagoleta.webp" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className="antialiased">
      <body>{children}</body>
    </html>
  );
}
