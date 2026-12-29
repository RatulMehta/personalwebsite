import type { Metadata, Viewport } from "next";
import { Caveat, Inter, Inter_Tight, JetBrains_Mono } from "next/font/google";
import { Nav } from "@/components/home/Nav";
import { Footer } from "@/components/home/Footer";
import { MiniRatulFloor } from "@/components/chibi/MiniRatulFloor";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  display: "swap",
});
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});
const caveat = Caveat({ variable: "--font-caveat", subsets: ["latin"], display: "swap" });

const title = "Ratul Mehta — Product & Project Manager";
const description =
  "Ratul Mehta is a product & project manager from Gurugram → Waterloo (Wilfrid Laurier MBA ’26) who has led 13 streaming launches & migrations across 10+ device platforms.";

export const metadata: Metadata = {
  metadataBase: new URL("https://ratulmehta.com"),
  title: { default: title, template: "%s · Ratul Mehta" },
  description,
  icons: {
    icon: [{ url: "/favicon.svg?v=2", type: "image/svg+xml" }],
    shortcut: "/favicon.svg?v=2",
    apple: "/favicon.svg?v=2",
  },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Ratul Mehta",
    type: "website",
    images: [
      {
        url: "/portrait.jpg",
        width: 1000,
        height: 1180,
        alt: "Ratul Mehta smiling in a magenta elephant-print kurta",
      },
    ],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/portrait.jpg"] },
};

export const viewport: Viewport = {
  themeColor: "#F7F6F2",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${interTight.variable} ${jetbrainsMono.variable} ${caveat.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col bg-paper font-sans text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          skip to content
        </a>
        <Nav />
        <main id="main" className="flex-1 pb-36">
          {children}
        </main>
        <Footer />
        <MiniRatulFloor />
      </body>
    </html>
  );
}
