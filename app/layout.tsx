import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-sans" });
const fraunces = Fraunces({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-display",
    axes: ["opsz", "SOFT", "WONK"],
});

// The live site is served on www (reelnova.in redirects to www), so every
// canonical / Open Graph / sitemap URL must use www too. Pointing Google at
// a redirecting non-www URL was splitting the site's signals.
const SITE_URL = "https://www.reelnova.in";

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: "Instagram Reel Downloader - Download Reels in HD Free | ReelNova",
        template: "%s | ReelNova",
    },
    description:
        "Download public Instagram Reels in HD free with ReelNova. Paste the Reel link, preview and save the video without a watermark, app or login. Works on Android, iPhone and PC.",
    authors: [{ name: "SPD" }],
    robots: {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
    icons: {
        icon: [
            { url: "/favicon.ico", sizes: "any" },
            { url: "/icon.png", type: "image/png", sizes: "192x192" },
            { url: "/favicon.svg", type: "image/svg+xml" },
        ],
        shortcut: ["/favicon.ico"],
        apple: [{ url: "/icon.png", type: "image/png", sizes: "180x180" }],
    },
    openGraph: {
        title: "Instagram Reel Downloader - Download Reels in HD Free | ReelNova",
        description:
            "Paste a public Instagram Reel link and save the video in HD. Free, no watermark added, no app and no login.",
        url: SITE_URL,
        siteName: "ReelNova",
        locale: "en_IN",
        images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "ReelNova - Instagram Reel Downloader" }],
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Instagram Reel Downloader - Download Reels in HD Free | ReelNova",
        description: "Save public Instagram Reels in HD from your browser. No app, no login.",
        images: ["/og-image.png"],
    },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en">
            <body className={`${inter.variable} ${fraunces.variable} font-sans bg-paper text-ink antialiased`}>
                {children}
                <Analytics />
                {/* Ad script loads after the page is idle instead of competing
                    with the downloader on first paint. */}
                <Script
                    src="https://pl28651930.effectivegatecpm.com/c9/57/3f/c9573fbac4860f1b251eae62942f2eed.js"
                    strategy="lazyOnload"
                />
            </body>
        </html>
    );
}
