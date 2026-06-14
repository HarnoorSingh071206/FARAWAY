import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FarAway — AI Travel & Transit Intelligence Platform",
  description:
    "Next-generation AI-powered travel planning with real-time flight tracking, intelligent hotel booking, and global logistics optimization. Powered by LangGraph.",
  keywords: ["AI travel", "flight booking", "logistics", "transit", "LangGraph", "travel agent"],
  openGraph: {
    title: "FarAway — AI Travel & Transit Intelligence",
    description: "Plan smarter journeys with AI-powered logistics and transit intelligence.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
