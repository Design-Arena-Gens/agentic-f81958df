import type { Metadata } from "next";
import { Playfair_Display, Sora } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Providers } from "@/components/providers";
import { CartDrawer } from "@/components/cart-drawer";

const sora = Sora({
  variable: "--font-satoshi",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-neue",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Meridian Atelier | Technical luxury for modern wardrobes",
  description:
    "Discover Meridian Atelier — premium apparel blending architectural tailoring with performance-grade fabrics.",
  keywords: [
    "clothing",
    "ecommerce",
    "fashion",
    "performance wear",
    "luxury",
    "Meridian Atelier",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${sora.variable} ${playfair.variable}`}>
        <Providers>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">
              <div className="mx-auto max-w-6xl space-y-16 px-6 py-16">{children}</div>
            </main>
            <Footer />
          </div>
          <CartDrawer />
        </Providers>
      </body>
    </html>
  );
}
