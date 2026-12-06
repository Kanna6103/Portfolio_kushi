import type { Metadata } from "next";
import localFont from "next/font/local";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const clashDisplay = localFont({
  src: [
    {
      path: "../../public/fonts/ClashDisplay-Extralight.otf",
      weight: "200",
      style: "normal",
    },
    {
      path: "../../public/fonts/ClashDisplay-Light.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/ClashDisplay-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/ClashDisplay-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/ClashDisplay-Semibold.otf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/ClashDisplay-Bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-clash",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Riya Sharma | Video Editor, Cinematographer & Visual Creator",
  description:
    "Official portfolio of Riya Sharma — Video Editor, Videographer, and Visual Creator. Capturing light, framing motion, and high-retention content.",
  keywords: [
    "Video Editor",
    "Videographer",
    "Photographer",
    "Content Creator",
    "Cinematographer",
    "Commercial Filmmaking",
    "Riya Sharma Portfolio",
  ],
  authors: [{ name: "Riya Sharma" }],
  openGraph: {
    title: "Riya Sharma | Video Editor, Cinematographer & Visual Creator",
    description: "I help brands and creators stand out through cinematic videography, sharp photography, high-retention edits, and strategy-driven content.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light">
      <body
        className={`${clashDisplay.variable} font-sans antialiased bg-[#fff] text-zinc-900 selection:bg-purple-600 selection:text-white`}
      >
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
