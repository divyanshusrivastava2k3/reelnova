import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Instagram Reel Download Kaise Kare - Free HD, Bina App Ke",
    description:
        "Instagram Reel download kaise kare? Android, iPhone aur PC par bina app aur bina login ke public Reel HD mein save karne ka asaan step-by-step tareeka.",
    alternates: { canonical: "/instagram-reel-download-kaise-kare" },
    openGraph: {
        title: "Instagram Reel Download Kaise Kare - Free HD, Bina App Ke",
        description: "Public Instagram Reel ko Android, iPhone aur PC par HD mein save karne ki poori guide.",
        url: "/instagram-reel-download-kaise-kare",
        type: "article",
    },
};

const STEPS = [
    ["Reel kholo", "Instagram app mein woh public Reel kholo jise tum save karna chahte ho. Dhyaan rahe, private account ki Reel download nahi hogi."],
    ["Link copy karo", "Reel ke right side wale Share (paper plane) icon par tap karo, phir 'Copy link' wala option chuno. Link clipboard mein copy ho jayega."],
    ["ReelNova par paste karo", "Browser mein reelnova.in kholo aur copy kiya hua link upar wale box mein paste karo. Mobile par 'Paste' button dabane se link apne aap aa jayega."],
    ["Download dabao", "Download button dabao. Kuch seconds mein video ka preview dikhega taaki tum confirm kar sako ki sahi Reel aayi hai."],
    ["Gallery mein save karo", "'Save to Gallery' dabate hi MP4 file download ho jayegi. Android par ye Downloads/Gallery mein milegi. iPhone par pehle Files app ke Downloads folder mein ja sakti hai, wahan se 'Save Video' karke Photos mein le aao."],
];

export default function Page() {
    return (
        <main className="min-h-screen bg-paper text-ink">
            <Navbar />
            <article className="pt-36 pb-20 px-6 max-w-3xl mx-auto">
                <h1 className="font-display font-medium text-4xl md:text-5xl font-semibold tracking-tighter mb-6">
                    Instagram Reel Download <span className="text-accent italic">Kaise Kare?</span>
                </h1>
                <p className="text-[#4A463F] text-lg leading-relaxed mb-10">
                    Koi achhi Reel mili aur use gallery mein save karna hai? Instagram
                    app mein direct download ka option har Reel par nahi milta, lekin
                    ReelNova se tum kisi bhi <strong className="text-ink">public Reel</strong> ko
                    bina app install kiye aur bina login kiye HD quality mein download
                    kar sakte ho. Neeche Android, iPhone aur PC &mdash; teeno ke liye
                    poora tareeka diya hai.
                </p>

                <div className="card-soft rounded-2xl p-6 mb-12 text-center">
                    <p className="text-[#4A463F] mb-4">Link ready hai? Seedha downloader par jao:</p>
                    <Link href="/#download" className="inline-flex px-8 py-3 bg-accent text-white font-bold rounded-xl hover:bg-ink transition-colors">
                        Reel Download Karo &mdash; Free
                    </Link>
                </div>

                <h2 className="font-display font-semibold text-3xl font-semibold mb-8">Step-by-step tareeka</h2>
                <ol className="space-y-6 mb-14">
                    {STEPS.map(([title, desc], i) => (
                        <li key={title} className="card-soft rounded-2xl p-6 flex gap-5">
                            <span className="text-3xl font-semibold text-accent italic flex-shrink-0">{i + 1}</span>
                            <div>
                                <h3 className="text-xl font-bold mb-2">{title}</h3>
                                <p className="text-muted leading-relaxed">{desc}</p>
                            </div>
                        </li>
                    ))}
                </ol>

                <h2 className="font-display font-semibold text-3xl font-semibold mb-6">PC / Laptop par Reel download kaise karein</h2>
                <p className="text-muted leading-relaxed mb-6">
                    Computer par instagram.com kholo, Reel par click karo aur browser ke
                    address bar se link copy karo (link kuch aisa dikhega:
                    instagram.com/reel/XXXXXXX/). Phir ReelNova khol kar link paste karo
                    aur Download dabao. Video MP4 file ke roop mein tumhare Downloads
                    folder mein save ho jayegi.
                </p>

                <h2 className="font-display font-semibold text-3xl font-semibold mb-6">Dhyaan rakhne wali baatein</h2>
                <ul className="list-disc pl-6 space-y-3 text-muted leading-relaxed mb-14">
                    <li><strong className="text-ink">Sirf public Reel:</strong> private account, deleted post ya restricted content download nahi hoga.</li>
                    <li><strong className="text-ink">Password kabhi mat do:</strong> ReelNova login nahi mangta. Jo website Instagram password mange, woh fake ho sakti hai &mdash; turant band kar do.</li>
                    <li><strong className="text-ink">Quality:</strong> video utni hi quality mein milegi jitni Instagram us Reel ke liye deta hai. ReelNova apna watermark nahi lagata.</li>
                    <li><strong className="text-ink">Copyright:</strong> sirf apni Reel ya jinki permission ho wahi download karo. Dusre creator ki Reel ko apne naam se repost karna galat hai aur account par strike aa sakta hai.</li>
                </ul>

                <h2 className="font-display font-semibold text-3xl font-semibold mb-6">Aksar puche jaane wale sawal</h2>
                <div className="space-y-4 mb-12">
                    {[
                        ["Kya ye bilkul free hai?", "Haan, ReelNova free hai aur ads se chalta hai. Koi account ya payment nahi chahiye."],
                        ["Reel download nahi ho rahi, kya karu?", "Link dobara Share menu se copy karke try karo aur check karo ki account public hai. Phir bhi dikkat ho to hamari troubleshooting guide dekho."],
                        ["Kya bina watermark ke download hoga?", "ReelNova apna koi watermark ya logo nahi jodta. Video waisi hi milegi jaisi creator ne post ki thi."],
                    ].map(([q, a]) => (
                        <div key={q} className="card-soft rounded-2xl p-6">
                            <h3 className="text-lg font-bold text-accent mb-2">{q}</h3>
                            <p className="text-muted leading-relaxed">{a}</p>
                        </div>
                    ))}
                </div>

                <p className="text-muted">
                    Download fail ho raha hai?{" "}
                    <Link href="/reel-download-nahi-ho-raha" className="text-accent hover:underline">
                        Reel download nahi ho raha &mdash; 7 fixes
                    </Link>{" "}
                    wali guide padho, ya seedha{" "}
                    <Link href="/#download" className="text-accent hover:underline">downloader</Link> try karo.
                </p>
            </article>
            <Footer />
        </main>
    );
}
