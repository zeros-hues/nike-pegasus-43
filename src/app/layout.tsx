import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nike Pegasus 43 — Road Running Shoes | Nike",
  description:
    "Nike Pegasus 43 Road Running Shoes (Black/White-Volt, HV7521-001). Responsive ReactX cushioning and dual Air Zoom units.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full bg-[#F5F5F5] text-[#111111] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
