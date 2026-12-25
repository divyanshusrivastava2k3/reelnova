import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Instagram Reel Download Nahi Ho Raha? 7 Asaan Fixes",
    description:
        "Instagram Reel download fail ho raha hai ya error aa raha hai? Private account, galat link, slow net samet 7 common wajah aur unke fix step-by-step.",
    alternates: { canonical: "/reel-download-nahi-ho-raha" },
    openGraph: {
        title: "Instagram Reel Download Nahi Ho Raha? 7 Asaan Fixes",
        description: "Reel download error ki 7 common wajah aur unke fix.",
        url: "/reel-download-nahi-ho-raha",
        type: "article",
    },
};

const FIXES = [
    ["1. Account private to nahi hai?", "Sabse common wajah yahi hai. Private account ki Reel, deleted post aur age-restricted content koi bhi downloader fetch nahi kar sakta &mdash; ReelNova bhi nahi. Reel ko Instagram mein khol kar dekho: agar bina follow kiye video chal rahi hai, tabhi woh public hai."],
    ["2. Link sahi format mein hai?", "Sahi link instagram.com/reel/ se shuru hota hai. Profile ka link, story ka link ya sirf username paste karne se download nahi hoga. Reel kholo, Share dabao aur 'Copy link' se fresh link lo."],
    ["3. Share text ke saath link paste kiya?", "Kabhi-kabhi copy karne par link ke aage-peeche extra text aa jata hai. ReelNova ab paste kiye gaye text mein se asli Instagram link khud nikaal leta hai, lekin phir bhi behtar hai ki sirf link hi paste karo."],
    ["4. Net slow ya beech mein kata?", "Video fetch hone mein kuch seconds lagte hain. Slow 4G par error aa sakta hai. Wi-Fi ya achhe signal par dobara try karo, aur download ke time page band mat karo."],
    ["5. Browser purana hai ya in-app browser hai?", "Instagram/WhatsApp ke andar khulne wale browser mein download aksar block ho jata hai. Link copy karke Chrome ya Safari mein reelnova.in kholo aur wahan paste karo."],
    ["6. iPhone par video Photos mein nahi dikh rahi?", "iPhone par download pehle Files app ke Downloads folder mein ja sakta hai. Files kholo, video par tap karo, Share dabao aur 'Save Video' chuno &mdash; video Photos mein aa jayegi."],
    ["7. Phir bhi error aa raha hai?", "Ek-do minute ruk kar wahi link dobara try karo, ya koi dusri public Reel test karo. Agar dusri Reel chal jaye to dikkat usi ek post mein hai (private/deleted/restricted). Agar koi bhi Reel na chale to kuch der baad try karo &mdash; server side par temporary dikkat ho sakti hai."],
];

export default function Page() {
    return (
        <main className="min-h-screen bg-paper text-ink">
            <Navbar />
            <article className="pt-36 pb-20 px-6 max-w-3xl mx-auto">
                <h1 className="font-display font-medium text-4xl md:text-5xl font-semibold tracking-tighter mb-6">
                    Reel Download Nahi Ho Raha? <span className="text-accent italic">7 Fixes</span>
                </h1>
                <p className="text-[#4A463F] text-lg leading-relaxed mb-12">
                    Link paste kiya, Download dabaya, aur error aa gaya? Ghabrao mat &mdash;
                    zyadatar cases mein wajah in 7 cheezon mein se ek hoti hai. Ek-ek karke
                    check karo, phir dobara try karo.
                </p>
                <div className="space-y-6 mb-14">
                    {FIXES.map(([title, desc]) => (
                        <section key={title} className="card-soft rounded-2xl p-6">
                            <h2 className="font-display font-semibold text-xl font-bold mb-2">{title}</h2>
                            <p className="text-muted leading-relaxed" dangerouslySetInnerHTML={{ __html: desc }} />
                        </section>
                    ))}
                </div>
                <div className="card-soft rounded-2xl p-6 text-center mb-10">
                    <p className="text-[#4A463F] mb-4">Fix ho gaya? Ab Reel download karo:</p>
                    <Link href="/#download" className="inline-flex px-8 py-3 bg-accent text-white font-bold rounded-xl hover:bg-ink transition-colors">
                        Downloader Par Jao
                    </Link>
                </div>
                <p className="text-muted">
                    Pehli baar download kar rahe ho?{" "}
                    <Link href="/instagram-reel-download-kaise-kare" className="text-accent hover:underline">
                        Instagram Reel download kaise kare
                    </Link>{" "}
                    wali poori guide padho.
                </p>
            </article>
            <Footer />
        </main>
    );
}
