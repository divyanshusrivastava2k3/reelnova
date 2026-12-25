export default function Hero() {
    return (
        <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-36 sm:pt-44 pb-10">
            <p className="eyebrow text-accent flex items-center gap-3">
                <span className="inline-block w-10 h-px bg-accent" aria-hidden="true" />
                Instagram Reel Downloader
            </p>
            <h1 className="font-display font-medium tracking-tight leading-[1.02] text-[44px] sm:text-7xl lg:text-[86px] mt-6 max-w-4xl">
                Save that Reel.
                <br />
                Watch it <em className="italic text-accent">anytime.</em>
            </h1>
            <div className="mt-8 flex flex-col md:flex-row md:items-end gap-6 md:gap-16">
                <p className="text-lg text-muted leading-relaxed max-w-xl">
                    Paste the link of any public Instagram Reel and download the
                    video in HD, straight from your browser. No app to install,
                    no account, and we never ask for your password.
                </p>
                <ul className="flex md:flex-col gap-x-6 gap-y-1.5 text-sm font-semibold whitespace-nowrap">
                    <li>Free, always</li>
                    <li>No watermark added</li>
                    <li>Android, iPhone &amp; PC</li>
                </ul>
            </div>
        </section>
    );
}
