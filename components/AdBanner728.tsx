import Script from "next/script";

interface AdBanner728Props {
    className?: string;
}

export default function AdBanner728({ className = "" }: AdBanner728Props) {
    return (
        <div className={`w-full max-w-5xl mx-auto px-4 sm:px-6 mb-12 relative hidden md:block ${className}`}>
            <div className="eyebrow text-muted mb-2">
                Advertisement
            </div>
            <div className="w-full flex justify-center py-6 min-h-[100px] card-soft rounded-xl relative">
                <div className="relative z-10 flex justify-center items-center">
                    <Script id="adsterra-728-config" strategy="lazyOnload">
                        {`
                            atOptions = {
                                'key' : '85457682a222323a7c5c2a6f485c9eb0',
                                'format' : 'iframe',
                                'height' : 90,
                                'width' : 728,
                                'params' : {}
                            };
                        `}
                    </Script>
                    <Script
                        src="https://www.highperformanceformat.com/85457682a222323a7c5c2a6f485c9eb0/invoke.js"
                        strategy="lazyOnload"
                    />
                </div>
            </div>
        </div>
    );
}
