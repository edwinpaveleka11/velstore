import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Cart from "@/components/Cart";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "VelStore - Premium E-Commerce Store",
  description: "Discover premium products across electronics, fashion, sports, and home categories. Shop with confidence.",
  keywords: "e-commerce, online shopping, electronics, fashion, sports equipment",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
          <Cart />
        </div>
      </body>
    </html>
  );
}