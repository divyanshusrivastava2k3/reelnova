import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import type { Metadata } from "next";

// This page used to be a wall of ~440 keyword links all pointing home,
// which reads as keyword stuffing to search engines and helps no visitor.
// It is now a real guides hub linking to useful pages.
export const metadata: Metadata = {
    title: "Guides - Instagram Reel Download Help",
    description:
        "ReelNova guides: Instagram Reel download kaise kare, download fail hone ke fixes, aur ReelNova ke baare mein jaankari.",
    alternates: { canonical: "/discover" },
};

const GUIDES = [
    {
        href: "/instagram-reel-download-kaise-kare",
        title: "Instagram Reel Download Kaise Kare",
        desc: "Android, iPhone aur PC par bina app aur bina login ke public Reel HD mein save karne ka step-by-step tareeka.",
    },
    {
        href: "/reel-download-nahi-ho-raha",
        title: "Reel Download Nahi Ho Raha? 7 Fixes",
        desc: "Download error, private account, galat link aur iPhone par video na milne jaisi dikkaton ke asaan hal.",
    },
    {
        href: "/about",
        title: "About ReelNova",
        desc: "ReelNova kya hai, kaise kaam karta hai aur hum privacy ko lekar kya karte hain.",
    },
];

export default function DiscoverPage() {
    return (
        <main className="min-h-screen bg-paper text-ink">
            <Navbar />
            <div className="pt-36 pb-20 px-6 max-w-5xl mx-auto">
                <h1 className="font-display font-medium text-4xl md:text-6xl font-semibold mb-6 text-center tracking-tighter">
                    REELNOVA <span className="text-accent italic">GUIDES</span>
                </h1>
                <p className="text-muted text-center mb-14 max-w-2xl mx-auto leading-relaxed">
                    Instagram Reel download karne se judi har dikkat ka hal &mdash;
                    simple bhasha mein, step-by-step.
                </p>
                <div className="grid gap-6 md:grid-cols-3">
                    {GUIDES.map((guide) => (
                        <Link key={guide.href} href={guide.href} className="card-soft rounded-2xl p-8 hover:border-ink transition-all block">
                            <h2 className="font-display font-semibold text-xl font-bold mb-3">{guide.title}</h2>
                            <p className="text-muted leading-relaxed text-sm">{guide.desc}</p>
                            <span className="text-accent font-bold text-sm mt-4 inline-block">Guide padho &rarr;</span>
                        </Link>
                    ))}
                </div>
                <div className="mt-16 text-center">
                    <Link href="/#download" className="inline-flex px-8 py-4 bg-accent text-white font-bold rounded-xl hover:bg-ink transition-colors">
                        Reel Download Karo
                    </Link>
                </div>
            </div>
            <Footer />
        </main>
    );
}
