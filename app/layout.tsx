import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap"
});

export const metadata: Metadata = {
  title: "ZXforge | Precision Fabrication & 3D Printing in Nairobi",
  description:
    "Nairobi-based fabrication and 3D print studio for medical models, prototyping, laser engraving, acrylic design, signage, and bespoke custom products.",
  metadataBase: new URL("https://zxforge.studio"),
  openGraph: {
    title: "ZXforge | Precision crafted. Creatively engineered.",
    description:
      "Precision fabrication, medical 3D printing, laser work, prototyping, acrylic design, signage, and bespoke production in Nairobi.",
    url: "https://zxforge.studio",
    siteName: "ZXforge",
    locale: "en_KE",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={cn(inter.variable, spaceGrotesk.variable, "font-sans antialiased")}>
        {children}
      </body>
    </html>
  );
}
