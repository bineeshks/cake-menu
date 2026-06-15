import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { CakeProvider } from "@/context/CakeContext";
import { ClientLayout } from "@/components/layout/ClientLayout";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Bake Hub | Premium Cakes",
  description: "Experience luxury in every bite. Artisanal cakes and premium desserts handcrafted with passion.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-[var(--color-cream)] text-[var(--color-matte-black)]">
        <CakeProvider>
          <ClientLayout>
            {children}
          </ClientLayout>
        </CakeProvider>
      </body>
    </html>
  );
}
