import { ShieldCheck, Zap, Video, Smartphone } from "lucide-react";

const features = [
    {
        icon: Video,
        title: "HD, as posted",
        description:
            "You get the quality Instagram serves for that Reel, and ReelNova adds no watermark or logo of its own.",
    },
    {
        icon: Zap,
        title: "Preview in seconds",
        description:
            "Paste the link, see the video preview, then save. No queue, no account, no app to install.",
    },
    {
        icon: ShieldCheck,
        title: "No login, ever",
        description:
            "We never ask for your Instagram password. Only public Reel links work here.",
    },
    {
        icon: Smartphone,
        title: "Every device",
        description:
            "Runs in the browser on Android, iPhone, Windows and Mac. On iPhone, saves land in Files first.",
    },
];

export default function Features() {
    return (
        <section className="max-w-6xl mx-auto px-5 sm:px-8 py-20">
            <p className="eyebrow text-accent">Why ReelNova</p>
            <h2 className="font-display text-4xl sm:text-5xl font-medium tracking-tight mt-4 max-w-2xl">
                A small tool that does <em className="italic">one thing</em> properly.
            </h2>
            <div className="grid sm:grid-cols-2 mt-12 border-t border-l border-line">
                {features.map((feature) => (
                    <div key={feature.title} className="border-b border-r border-line p-8 bg-[#FFFDF8]/60">
                        <feature.icon className="w-6 h-6 text-accent" strokeWidth={1.8} />
                        <h3 className="font-display text-2xl font-semibold mt-5">{feature.title}</h3>
                        <p className="text-muted leading-relaxed mt-2">{feature.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
