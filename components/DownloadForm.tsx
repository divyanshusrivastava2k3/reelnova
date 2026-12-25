"use client";

import { useState } from "react";
import { ArrowRight, Loader2, AlertCircle, Download, ClipboardPaste } from "lucide-react";
import Image from "next/image";
import NativeAd from "./NativeAd";

export default function DownloadForm() {
    const [url, setUrl] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [result, setResult] = useState<any>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        // Share text often wraps the URL; pull the real Instagram link out.
        const match = url.match(/https?:\/\/[^\s]*instagram\.com\/[^\s]+/i);
        if (!match) {
            setError("Please paste a valid Instagram Reel link, for example instagram.com/reel/...");
            return;
        }
        setError("");
        setResult(null);
        setLoading(true);
        try {
            const response = await fetch("/api/download", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ url: match[0] }),
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.error || "Failed to download");
            setResult(data);
        } catch (err: any) {
            setError(err.message || "Failed to fetch reel. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handlePaste = async () => {
        try {
            const text = await navigator.clipboard.readText();
            if (text) {
                setUrl(text.trim());
                setError("");
            }
        } catch {
            setError("Clipboard access was blocked. Long-press the box and tap Paste instead.");
        }
    };

    const handleSave = async (e: React.MouseEvent<HTMLButtonElement>) => {
        const btn = e.currentTarget;
        const original = btn.innerHTML;
        try {
            btn.disabled = true;
            btn.textContent = "Downloading...";
            const response = await fetch(result.videoUrl);
            const blob = await response.blob();
            const objectUrl = window.URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = objectUrl;
            a.download = `reelnova-${Date.now()}.mp4`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(objectUrl);
            a.remove();
        } catch {
            window.open(result.videoUrl, "_blank");
        } finally {
            btn.disabled = false;
            btn.innerHTML = original;
        }
    };

    return (
        <div className="card-paper rounded-2xl p-5 sm:p-8">
            <form onSubmit={handleSubmit}>
                <label htmlFor="reel-url" className="eyebrow text-muted">
                    Paste your Reel link
                </label>
                <div className="mt-3 flex flex-col sm:flex-row gap-3">
                    <input
                        id="reel-url"
                        type="url"
                        inputMode="url"
                        autoComplete="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        placeholder="https://www.instagram.com/reel/..."
                        className="flex-1 min-w-0 rounded-xl border-[1.5px] border-ink bg-white px-5 py-4 text-base sm:text-lg placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                    {!url && (
                        <button
                            type="button"
                            onClick={handlePaste}
                            className="rounded-xl border-[1.5px] border-ink px-5 py-4 font-semibold hover:bg-sand transition-colors flex items-center justify-center gap-2"
                        >
                            <ClipboardPaste className="w-5 h-5" /> Paste
                        </button>
                    )}
                    <button
                        type="submit"
                        disabled={loading || !url}
                        className="rounded-xl bg-accent text-white px-7 py-4 font-bold hover:bg-ink disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                    >
                        {loading ? (
                            <>
                                <Loader2 className="w-5 h-5 animate-spin" /> Fetching...
                            </>
                        ) : (
                            <>
                                Download <ArrowRight className="w-5 h-5" />
                            </>
                        )}
                    </button>
                </div>
            </form>

            {error && (
                <div role="alert" className="mt-4 flex items-start gap-2.5 rounded-xl border border-accent/40 bg-accent/5 px-4 py-3 text-[#9A3412]">
                    <AlertCircle className="w-5 h-5 flex-shrink-0 mt-px" />
                    <span className="text-sm font-medium leading-relaxed">{error}</span>
                </div>
            )}

            <p className="mt-4 text-[13px] text-muted">
                Public Reels only. No login and no password &mdash; never enter your
                Instagram password on a downloader site.
            </p>

            {result && (
                <div className="mt-8 border-t border-line pt-8 flex flex-col sm:flex-row gap-7">
                    <div className="relative aspect-[9/16] w-44 flex-shrink-0 overflow-hidden rounded-xl border-[1.5px] border-ink bg-ink">
                        <video
                            src={result.videoUrl}
                            controls
                            playsInline
                            crossOrigin="anonymous"
                            className="h-full w-full object-cover"
                            poster={result.thumbnail}
                        />
                    </div>
                    <div className="min-w-0">
                        <div className="flex items-center gap-3">
                            {result.authorAvatar && (
                                <Image
                                    src={result.authorAvatar}
                                    alt=""
                                    width={40}
                                    height={40}
                                    unoptimized
                                    className="rounded-full border border-line object-cover"
                                />
                            )}
                            <p className="font-display text-2xl font-semibold truncate">{result.author}</p>
                        </div>
                        <p className="text-muted text-sm leading-relaxed mt-3 line-clamp-3">{result.title}</p>
                        <button
                            onClick={handleSave}
                            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-ink text-paper px-7 py-3.5 font-bold hover:bg-accent transition-colors"
                        >
                            <Download className="w-5 h-5" /> Save to Gallery
                        </button>
                        <p className="text-xs text-muted mt-3">
                            iPhone par file pehle Files app ke Downloads mein ja sakti hai.
                        </p>
                    </div>
                </div>
            )}

            <div className="mt-8">
                <NativeAd />
            </div>
        </div>
    );
}
