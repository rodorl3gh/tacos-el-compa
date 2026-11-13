import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#161616",
};

export const metadata: Metadata = {
  title: "Tacos El Compita | Menú Digital",
  description: "Nuestros Tradicionales Tacos con Papas. Ordena tus tacos favoritos directamente desde tu celular.",
  icons: { icon: "/uploads/catalog/Favicon Tacos El Compita.png" },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Tacos El Compita",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Montserrat:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        {children}
        <script type="module" src="/hero3d.js" />
      </body>
    </html>
  );
}
