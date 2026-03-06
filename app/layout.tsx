import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "ProAthlete Hub | Find & Hire Esports Talent",
  description:
    "The premier platform connecting esports athletes with organizations across Valorant, CS2, League of Legends, and 20+ titles. Build your profile, post jobs, discover talent.",
  keywords: "esports jobs, gaming athletes, esports hiring, pro players, esports teams",
  openGraph: {
    title: "ProAthlete Hub",
    description: "Esports hiring platform for gaming athletes & organizations",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
