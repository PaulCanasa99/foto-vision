import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
const outfit = Outfit({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Foto Vision Digital | Estudio de Fotografía Profesional",
  description:
    "Capturando momentos inolvidables. Servicios de fotografía profesional para bodas, retratos y eventos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css"
        />
      </head>
      <body
        className={`${outfit.className} antialiased bg-white text-gray-800`}
      >
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
