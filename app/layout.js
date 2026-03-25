import { Orbitron, Space_Grotesk } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-human-display",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-human-sans",
});

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "AI Business System for Local Service Businesses | HumanAI",
  description:
    "HumanAI builds AI websites, voice agents, and CRM growth systems that help local businesses capture leads, automate bookings, and scale faster.",
  keywords: [
    "AI website for local business",
    "AI voice agent for small business",
    "AI CRM system",
    "business automation platform",
    "AI for restaurants salons mechanics",
  ],
  openGraph: {
    title: "AI Business System for Local Service Businesses | HumanAI",
    description:
      "HumanAI builds AI websites, voice agents, and CRM growth systems that help local businesses capture leads, automate bookings, and scale faster.",
    images: [
      {
        url: "/logo.webp",
        width: 256,
        height: 256,
        alt: "HumanAI logo",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Business System for Local Service Businesses | HumanAI",
    description:
      "HumanAI builds AI websites, voice agents, and CRM growth systems that help local businesses capture leads, automate bookings, and scale faster.",
    images: ["/logo.webp"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${spaceGrotesk.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
