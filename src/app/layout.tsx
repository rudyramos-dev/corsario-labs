import type { Metadata } from "next";
import { Fraunces, Albert_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
});

const albertSans = Albert_Sans({
  variable: "--font-albert",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://corsariolabs.mx"),
  title: "Corsario Labs — Consultoría de Software en Campeche, México",
  description:
    "Consultoría mexicana de software con base en Campeche. Desarrollo web, apps móviles, software a la medida, cloud y transformación digital. Navegamos contigo de la idea al puerto.",
  keywords: [
    "consultoría de software",
    "desarrollo de software",
    "Campeche",
    "México",
    "desarrollo web",
    "apps móviles",
  ],
  openGraph: {
    title: "Corsario Labs — Software que conquista mares digitales",
    description:
      "Consultoría de software en Campeche, México. De la idea al puerto: web, móvil, cloud y software a la medida.",
    locale: "es_MX",
    type: "website",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${fraunces.variable} ${albertSans.variable} ${jetbrainsMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="grain min-h-full flex flex-col">{children}</body>
    </html>
  );
}
