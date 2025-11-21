import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Virality Clip Agent",
  description:
    "Autonomous agent that detects viral videos across platforms and generates ready-to-publish short-form clips.",
  metadataBase: new URL("https://agentic-8bd90b93.vercel.app"),
  openGraph: {
    title: "Virality Clip Agent",
    description:
      "Cross-platform viral video monitor that crafts high-converting short-form clips automatically.",
    url: "https://agentic-8bd90b93.vercel.app",
    siteName: "Virality Clip Agent",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Virality Clip Agent",
    description:
      "Monitor viral content, extract the best 60-second hooks, and publish instantly.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="app-shell">{children}</div>
      </body>
    </html>
  );
}
