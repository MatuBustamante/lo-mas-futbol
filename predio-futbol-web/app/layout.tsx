import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lo+ Futbol | Deporte, torneos y formación",
  description:
    "Conocé nuestras instalaciones, torneos, alquiler de canchas y escuela formativa.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}