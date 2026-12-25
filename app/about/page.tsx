import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AdBanner from "@/components/AdBanner";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About",
    description:
        "ReelNova is a free browser tool to download public Instagram Reels in HD, made in India by SPD. No app, no login, no watermark added.",
    alternates: { canonical: "/about" },
};

export default function About() {
    return (
        <main className="min-h-screen bg-paper text-ink">
            <Navbar />
            <article className="pt-36 pb-20 px-5 sm:px-8 max-w-3xl mx-auto">
                <p className="eyebrow text-accent">About</p>
                <h1 className="font-display text-5xl sm:text-6xl font-medium tracking-tight mt-5 leading-[1.05]">
                    A small tool, made because saving a Reel should be{" "}
                    <em className="italic text-accent">simple.</em>
                </h1>
                <p className="text-lg text-muted leading-relaxed mt-8">
                    ReelNova started with a familiar frustration: you find a Reel
                    worth keeping, and Instagram gives you no clean way to save it
                    to your gallery. So we built the smallest possible answer.
                    Paste a public Reel link, preview it, save the MP4. That is
                    the whole product.
                </p>

                <h2 className="font-display text-3xl font-semibold mt-14 mb-4">What we will not do</h2>
                <ul className="space-y-3 text-muted leading-relaxed list-disc pl-6">
                    <li>Ask for your Instagram password. Ever. Any downloader that does is not safe.</li>
                    <li>Promise private-account downloads. Only public links work here.</li>
                    <li>Add our watermark, fake ratings, or fake download buttons.</li>
                </ul>

                <div className="my-12">
                    <AdBanner />
                </div>

                <h2 className="font-display text-3xl font-semibold mt-4 mb-4">How it is built</h2>
                <p className="text-muted leading-relaxed">
                    ReelNova runs on Next.js and is served from the edge, so the
                    page opens quickly even on a slow mobile connection. It is
                    free to use and supported by ads. Please only download your
                    own content or videos you have permission to keep, and credit
                    the creator when you share.
                </p>
                <p className="mt-10">
                    <Link href="/#download" className="inline-flex rounded-xl bg-ink text-paper px-7 py-3.5 font-bold hover:bg-accent transition-colors">
                        Try the downloader
                    </Link>
                </p>
            </article>
            <Footer />
        </main>
    );
}
