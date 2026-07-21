import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Schema from "@/components/Schema";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ConvertWeb3 - Ethereum Unit Converter & Crypto Pricing",
  description: "The ultimate Web3 & Crypto Conversion Micro-SaaS platform. Convert Wei to Gwei to Ether, and view live crypto-to-fiat conversion rates.",
  alternates: {
    canonical: "https://convertweb3.com",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <Schema />
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossOrigin="anonymous"></script>
      </head>
      <body
        className={`${inter.variable} ${outfit.variable} font-sans antialiased bg-slate-950 text-slate-200 min-h-screen flex flex-col`}
      >
        <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            <h1 className="text-xl font-bold font-outfit text-emerald-400 tracking-tight">ConvertWeb3</h1>
            <nav aria-label="Main Navigation">
              <ul className="flex space-x-6 text-sm font-medium">
                <li><a href="#converter" className="hover:text-emerald-400 transition-colors focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-sm">Converter</a></li>
                <li><a href="#faq" className="hover:text-emerald-400 transition-colors focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-sm">FAQ</a></li>
              </ul>
            </nav>
          </div>
        </header>
        
        {children}

        <footer className="mt-auto border-t border-slate-800 py-8 bg-slate-900">
          <div className="container mx-auto px-4 text-center text-sm text-slate-400">
            <p>&copy; {new Date().getFullYear()} ConvertWeb3. All rights reserved.</p>
            <p className="mt-2 text-slate-500">Not financial advice. Data provided for informational purposes only.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
