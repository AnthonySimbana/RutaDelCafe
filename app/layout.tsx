import type { Metadata } from "next";
import { Fraunces, Space_Mono, Inter } from "next/font/google";
import { AuthProvider } from "@/hooks/useAuth";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["500", "600", "700", "900"],
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  variable: "--font-space-mono",
  weight: ["400", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "El Pasaporte del Café · Quito",
  description:
    "Nuestro recorrido por las 19 cafeterías de La Mariscal y La Floresta: visitas, calificaciones y recuerdos.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={`${fraunces.variable} ${spaceMono.variable} ${inter.variable} font-sans paper-texture`}>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
