import Link from "next/link";
import Image from "next/image";

const LINKS = [
    { label: "Guides", href: "/discover" },
    { label: "Hindi Guide", href: "/instagram-reel-download-kaise-kare" },
    { label: "About", href: "/about" },
];

export default function Navbar() {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-paper/90 backdrop-blur-sm border-b border-line">
            <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
                <Link href="/" className="flex items-center gap-2.5 flex-shrink-0" aria-label="ReelNova home">
                    <Image src="/logo.svg" alt="" width={34} height={34} className="rounded-[9px]" />
                    <span className="font-display text-[22px] font-semibold tracking-tight">ReelNova</span>
                </Link>
                <nav className="hidden sm:flex items-center gap-7 text-sm font-medium text-muted" aria-label="Main">
                    {LINKS.map((link) => (
                        <Link key={link.href} href={link.href} className="hover:text-ink transition-colors">
                            {link.label}
                        </Link>
                    ))}
                </nav>
                <Link
                    href="/#download"
                    className="px-4 py-2 rounded-full bg-ink text-paper text-sm font-semibold hover:bg-accent transition-colors whitespace-nowrap"
                >
                    Download a Reel
                </Link>
            </div>
        </header>
    );
}
