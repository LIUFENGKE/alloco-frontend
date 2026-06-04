import type { Metadata } from "next";
import { Atkinson_Hyperlegible, Inter } from "next/font/google";
import "./globals.css";
import AppFooter from "@/components/app-footer";
import AppHeader from "@/components/app-header";
import ScrollProgressBar from "@/components/shared/scroll-progress-bar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const atkinsonHyperlegible = Atkinson_Hyperlegible({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-atkinson",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Alloco | Institutional Onchain ETP OS",
  description:
    "Alloco turns assets and investment ideas into compliant, investable Onchain ETPs.",

  openGraph: {
    title: "Alloco | Institutional Onchain ETP OS",
    description:
      "Alloco turns assets and investment ideas into compliant, investable Onchain ETPs.",
    url: "https://alloco.xyz/",
    type: "website",
    images: [
      {
        url: "https://alloco.xyz/preview-image.jpg",
        alt: "Alloco Website",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Alloco | Institutional Onchain ETP OS",
    description:
      "Alloco turns assets and investment ideas into compliant, investable Onchain ETPs.",
    site: "@alloco_fi",
    images: ["https://alloco.xyz/preview-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${atkinsonHyperlegible.variable}`}>
      
      <body className="font-main">
        <ScrollProgressBar />
        <AppHeader />
        <main>{children}</main>
        <AppFooter />
      </body>
    </html>
  );
}
