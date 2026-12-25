import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-ink text-paper mt-24">
            <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
                <p className="font-display text-5xl sm:text-6xl font-medium tracking-tight">
                    ReelNova<span className="text-accent">.</span>
                </p>
                <p className="text-paper/60 mt-4 max-w-md leading-relaxed">
                    A free browser tool to save public Instagram Reels in HD.
                    Made in India by SPD.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-10 mt-14 text-sm">
                    <div>
                        <h2 className="eyebrow text-paper/50 mb-4">Guides</h2>
                        <ul className="space-y-2.5 text-paper/80">
                            <li><Link className="hover:text-paper" href="/instagram-reel-download-kaise-kare">Reel download kaise kare</Link></li>
                            <li><Link className="hover:text-paper" href="/reel-download-nahi-ho-raha">Download nahi ho raha? Fixes</Link></li>
                            <li><Link className="hover:text-paper" href="/discover">All guides</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h2 className="eyebrow text-paper/50 mb-4">Site</h2>
                        <ul className="space-y-2.5 text-paper/80">
                            <li><Link className="hover:text-paper" href="/#download">Reel downloader</Link></li>
                            <li><Link className="hover:text-paper" href="/about">About</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h2 className="eyebrow text-paper/50 mb-4">Legal</h2>
                        <ul className="space-y-2.5 text-paper/80">
                            <li><Link className="hover:text-paper" href="/privacy">Privacy Policy</Link></li>
                            <li><Link className="hover:text-paper" href="/terms">Terms of Service</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-paper/15 mt-14 pt-8 flex flex-col sm:flex-row justify-between gap-4 text-xs text-paper/50 leading-relaxed">
                    <p>&copy; {new Date().getFullYear()} ReelNova</p>
                    <p className="max-w-xl">
                        Not affiliated with Instagram or Meta. Only download content
                        you own or have permission to save, and respect the
                        creator&apos;s copyright.
                    </p>
                </div>
            </div>
        </footer>
    );
}
