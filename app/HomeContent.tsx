import Link from "next/link";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import DownloadForm from "@/components/DownloadForm";
import Footer from "@/components/Footer";
import Features from "@/components/Features";
import { HOME_FAQS } from "@/lib/faqs";

// Server component: only the download form needs client JavaScript.
export default function HomeContent() {
    return (
        <main className="min-h-screen bg-paper text-ink">
            <Navbar />
            <Hero />

            <section id="download" className="max-w-6xl mx-auto px-5 sm:px-8 scroll-mt-24">
                <DownloadForm />
            </section>

            <section className="max-w-6xl mx-auto px-5 sm:px-8 py-20">
                <div className="grid md:grid-cols-[1fr_2fr] gap-8 md:gap-16 border-t border-line pt-14">
                    <h2 className="font-display text-4xl sm:text-5xl font-medium tracking-tight leading-tight">
                        How it <em className="italic text-accent">works</em>
                    </h2>
                    <ol>
                        {[
                            ["Copy the link", "Open the Reel in Instagram, tap Share, then Copy link."],
                            ["Paste it above", "Drop the link into the box and tap Download. The Paste button does it in one tap on mobile."],
                            ["Save in HD", "Check the preview, then save the MP4 to your gallery or downloads folder."],
                        ].map(([title, desc], i) => (
                            <li key={title} className="flex gap-6 py-6 border-b border-line first:pt-0">
                                <span className="font-display italic text-2xl text-accent leading-none pt-1">
                                    {String(i + 1).padStart(2, "0")}
                                </span>
                                <div>
                                    <h3 className="font-semibold text-lg">{title}</h3>
                                    <p className="text-muted leading-relaxed mt-1">{desc}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
                <p className="text-muted mt-10">
                    Hindi mein guide chahiye?{" "}
                    <Link href="/instagram-reel-download-kaise-kare" className="text-accent font-semibold underline underline-offset-4">
                        Instagram Reel download kaise kare
                    </Link>{" "}
                    padho. Download fail ho raha hai to{" "}
                    <Link href="/reel-download-nahi-ho-raha" className="text-accent font-semibold underline underline-offset-4">
                        ye 7 fixes
                    </Link>{" "}
                    try karo.
                </p>
            </section>

            <Features />

            <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-8">
                <div className="grid md:grid-cols-[1fr_2fr] gap-8 md:gap-16 border-t border-line pt-14">
                    <div>
                        <p className="eyebrow text-accent">Questions</p>
                        <h2 className="font-display text-4xl sm:text-5xl font-medium tracking-tight mt-4 leading-tight">
                            Before you <em className="italic">ask</em>
                        </h2>
                        <p className="text-muted leading-relaxed mt-5 max-w-sm">
                            ReelNova is a free online Instagram Reel downloader for
                            Android, iPhone, Windows and Mac. It works with public
                            Reels only, and only download content you own or have
                            permission to keep.
                        </p>
                    </div>
                    <div>
                        {HOME_FAQS.map((faq) => (
                            <details key={faq.q} className="faq border-b border-line group">
                                <summary className="flex items-center justify-between gap-6 py-5 font-semibold text-[17px]">
                                    {faq.q}
                                    <span className="faq-plus font-display text-2xl text-accent leading-none" aria-hidden="true">+</span>
                                </summary>
                                <p className="text-muted leading-relaxed pb-6 pr-10">{faq.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
