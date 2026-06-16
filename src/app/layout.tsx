import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { siteConfig } from "@/lib/siteConfig";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ballknowledge.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Ball Knowledge - Think You Know Ball? Prove It.",
  description:
    "Ball Knowledge is a competitive football knowledge game where fans beat the clock, climb divisions, complete daily challenges, and prove they are not casuals.",
  icons: {
    icon: "/icons/ball-knowledge-icon-192.png",
    apple: "/icons/ball-knowledge-icon-192.png"
  },
  openGraph: {
    title: "Ball Knowledge - Think You Know Ball? Prove It.",
    description:
      "Beat the clock, climb divisions, complete daily challenges, and prove you are not casual.",
    type: "website",
    images: ["/icons/ball-knowledge-icon-512.png"]
  },
  twitter: {
    card: "summary_large_image",
    title: "Ball Knowledge - Think You Know Ball? Prove It.",
    description:
      "A competitive football knowledge game for real fans. Play the beta in your browser.",
    images: ["/icons/ball-knowledge-icon-512.png"]
  }
};

export const viewport: Viewport = {
  themeColor: "#050A0F",
  colorScheme: "dark"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: siteConfig.appName,
              applicationCategory: "GameApplication",
              operatingSystem: "Web",
              description: metadata.description
            })
          }}
        />
        <Analytics />
      </body>
    </html>
  );
}
