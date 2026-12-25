import type { Metadata } from "next";
import HomeContent from "./HomeContent";
import { HOME_FAQS } from "@/lib/faqs";

export const metadata: Metadata = {
    title: "Instagram Reel Downloader - Download Reels in HD Free | ReelNova",
    description:
        "Download public Instagram Reels in HD free with ReelNova. Paste the Reel link, preview and save the video without a watermark, app or login. Works on Android, iPhone and PC.",
    alternates: { canonical: "/" },
};

// Honest structured data only: no invented ratings or review counts.
// FAQ entries match the questions visible on the page (lib/faqs.ts).
const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "WebApplication",
            name: "ReelNova - Instagram Reel Downloader",
            url: "https://www.reelnova.in/",
            applicationCategory: "UtilitiesApplication",
            operatingSystem: "Android, iOS, Windows, macOS",
            offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
            description:
                "Free browser tool to download public Instagram Reels in HD by pasting the Reel link. No app install or login required.",
        },
        {
            "@type": "FAQPage",
            mainEntity: HOME_FAQS.map((faq) => ({
                "@type": "Question",
                name: faq.q,
                acceptedAnswer: { "@type": "Answer", text: faq.a },
            })),
        },
    ],
};

export default function Home() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <HomeContent />
        </>
    );
}
