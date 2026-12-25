"use client";

import Script from "next/script";

interface NativeAdProps {
    className?: string;
}

export default function NativeAd({ className = "" }: NativeAdProps) {
    return (
        <div className={`w-full relative ${className}`}>
            <div className="eyebrow text-muted mb-2">
                Sponsored
            </div>
            <div className="w-full overflow-hidden flex justify-center py-4 min-h-[120px] card-soft rounded-xl relative">
                <Script
                    src="https://pl28654114.effectivegatecpm.com/929fbca3748158ec1add6d9a58acae86/invoke.js"
                    strategy="lazyOnload"
                    data-cfasync="false"
                    async
                />
                <div id="container-929fbca3748158ec1add6d9a58acae86" className="relative z-10"></div>
            </div>
        </div>
    );
}
