import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Portugal National Football Team | Road to FIFA World Cup 2026",
  description: "Experience the premium campaign showcase of the Portugal National Football Team on their quest for glory in the FIFA World Cup 2026. Track player stats, squad details, tactical pitch formations, and the legendary journey of Cristiano Ronaldo.",
  keywords: [
    "Portugal Football Team",
    "Cristiano Ronaldo",
    "CR7 Journey",
    "Portugal Squad 2026",
    "FIFA World Cup 2026",
    "Seleção das Quinas",
    "Football Campaign"
  ],
  authors: [{ name: "Seleção Fans" }],
  openGraph: {
    title: "Portugal | Road to FIFA World Cup 2026",
    description: "Track player statistics, fixtures, tactical pitches, and the legend of CR7 for World Cup 2026.",
    type: "website",
    locale: "en_US"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-navy-dark text-slate-100 font-sans selection:bg-portugal-red selection:text-white">
        {children}
      </body>
    </html>
  );
}
