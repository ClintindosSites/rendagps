import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";

import Header from "./components/Header";
import Footer from "./components/Footer";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = "https://rendagps.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Renda GPS | Finanças Pessoais, Renda Extra e Investimentos",
    template: "%s | Renda GPS",
  },

  description:
    "Aprenda a organizar suas finanças, aumentar sua renda e investir melhor. Confira artigos, ferramentas financeiras, cursos e dicas de empreendedorismo.",

  applicationName: "Renda GPS",

  authors: [{ name: "Renda GPS", url: siteUrl }],

  creator: "Renda GPS",
  publisher: "Renda GPS",

  category: "Finanças e Educação Financeira",

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: "Renda GPS",

    title: "Renda GPS | O caminho para sua evolução financeira",

    description:
      "Conhecimento e ferramentas para organizar suas finanças, aumentar sua renda e construir um futuro financeiro melhor.",

    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Renda GPS - Educação Financeira",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Renda GPS | O caminho para sua evolução financeira",

    description:
      "Aprenda sobre finanças pessoais, renda extra, investimentos e empreendedorismo.",

    images: ["/opengraph-image.png"],
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#064e3b",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body className="min-h-screen flex flex-col bg-background text-foreground font-sans antialiased">
        <Header />

        <div className="flex-1">{children}</div>

        <Footer />
      </body>
    </html>
  );
}
