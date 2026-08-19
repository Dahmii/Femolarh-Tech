import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";
import WhatsAppButton from "@/components/WhatsAppButton";
import { BUSINESS } from "@/lib/data";

// Fonts are loaded via a <link> tag below instead of next/font/google so the
// production build doesn't require network access to fonts.googleapis.com at
// build time. The browser fetches them at runtime as normal web fonts, with
// the CSS variables in globals.css providing system-font fallbacks if the
// request is blocked (e.g. on a locked-down corporate network).

export const metadata = {
  title: "FemolarhTech — Brand New & Premium UK-Used Devices",
  description:
    "Shop brand new and premium UK-used iPhones, Samsung phones, laptops, and electronics at FemolarhTech, Computer Village, Ikeja. Nationwide delivery.",
  keywords: ["femolarhtech", "Phone store", "Ibadan", "Lagos", "Ife", "Ile-Ife", "iphone", "samsung", "laptops", "UK used phones"],
  openGraph: {
    title: "FemolarhTech — Brand New & Premium UK-Used Devices",
    description: BUSINESS.tagline,
    type: "website"
  }
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#08090c"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-ink-950 text-white min-h-screen flex flex-col">
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileNav />
          <WhatsAppButton />
        </CartProvider>
      </body>
    </html>
  );
}
