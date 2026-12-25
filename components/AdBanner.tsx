import Script from "next/script";

interface AdBannerProps {
    className?: string;
}

export default function AdBanner({ className = "" }: AdBannerProps) {
    return (
        <div className={`w-full max-w-5xl mx-auto px-6 mb-12 relative ${className}`}>
            <div className="eyebrow text-muted mb-2">
                Advertisement
            </div>
            <div className="w-full overflow-hidden flex justify-center py-6 min-h-[120px] card-soft rounded-xl relative">
                <div className="relative z-10">
                    <Script id="adsterra-banner-config" strategy="lazyOnload">
                        {`
                            atOptions = {
                                'key' : '668179bf872a8c1de3720b7b81fe0fd8',
                                'format' : 'iframe',
                                'height' : 250,
                                'width' : 300,
                                'params' : {}
                            };
                        `}
                    </Script>
                    <Script
                        src="https://www.highperformanceformat.com/668179bf872a8c1de3720b7b81fe0fd8/invoke.js"
                        strategy="lazyOnload"
                    />
                </div>
            </div>
        </div>
    );
}
