import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "ShopEase - Your One-Stop E-Commerce Store",
    template: "%s | ShopEase",
  },
  description:
    "Discover amazing products at unbeatable prices. Shop electronics, fashion, home goods, and more with free shipping on orders over ₹500.",
  keywords: [
    "e-commerce",
    "online shopping",
    "electronics",
    "fashion",
    "home goods",
    "India",
  ],
  authors: [{ name: "ShopEase" }],
  creator: "ShopEase",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://shopease.com",
    title: "ShopEase - Your One-Stop E-Commerce Store",
    description: "Discover amazing products at unbeatable prices.",
    siteName: "ShopEase",
  },
  twitter: {
    card: "summary_large_image",
    title: "ShopEase - Your One-Stop E-Commerce Store",
    description: "Discover amazing products at unbeatable prices.",
    creator: "@shopease",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
