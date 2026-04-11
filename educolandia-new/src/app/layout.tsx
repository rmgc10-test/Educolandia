import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

const poppins = Poppins({ 
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Educolândia - A Casa dos Professores Brasileiros",
  description: "Materiais pedagógicos incríveis, conteúdos exclusivos e tudo que você precisa para transformar sua prática docente. Bem-vindo à casa dos professores!",
  keywords: ["educação", "professores", "material pedagógico", "ensino", "escola", "educolândia"],
  authors: [{ name: "Educolândia" }],
  openGraph: {
    title: "Educolândia - A Casa dos Professores",
    description: "Materiais pedagógicos incríveis para professores especiais",
    type: "website",
    locale: "pt_BR",
    siteName: "Educolândia",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased`}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
