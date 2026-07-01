import "./globals.css";
import ScreenEffects from "@/components/ScreenEffects";

export const metadata = {
  title: "Portafolio personal",
  description: "Portafolio de proyectos — desarrollo web y herramientas con Python.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+SC:wght@500;600&family=Space+Grotesk:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="grain-overlay antialiased">
        <ScreenEffects />
        {children}
      </body>
    </html>
  );
}
