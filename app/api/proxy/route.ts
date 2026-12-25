import { NextRequest, NextResponse } from "next/server";

// Only proxy Instagram media CDNs. Without this allowlist the endpoint is
// an open proxy anyone can use to fetch arbitrary URLs through our server.
const ALLOWED_HOST_SUFFIXES = [".cdninstagram.com", ".fbcdn.net"];
const ALLOWED_HOSTS = new Set(["instagram.com", "www.instagram.com"]);

function isAllowed(raw: string): URL | null {
    try {
        const parsed = new URL(raw);
        if (parsed.protocol !== "https:") return null;
        const host = parsed.hostname.toLowerCase();
        if (ALLOWED_HOSTS.has(host)) return parsed;
        if (ALLOWED_HOST_SUFFIXES.some((suffix) => host.endsWith(suffix))) return parsed;
        return null;
    } catch {
        return null;
    }
}

export async function GET(req: NextRequest) {
    const url = req.nextUrl.searchParams.get("url");
    if (!url) return new NextResponse("Missing URL", { status: 400 });

    const target = isAllowed(url);
    if (!target) return new NextResponse("URL not allowed", { status: 403 });

    try {
        const headers: Record<string, string> = {
            "User-Agent":
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36",
            Accept: "*/*",
            "Accept-Language": "en-US,en;q=0.9",
            Referer: "https://www.instagram.com/",
        };
        const range = req.headers.get("range");
        if (range) headers["Range"] = range;

        const response = await fetch(target, { headers, redirect: "follow" });
        if (!response.ok && response.status !== 206) {
            return new NextResponse("Failed to fetch media", { status: 502 });
        }

        const resHeaders = new Headers();
        resHeaders.set("Content-Type", response.headers.get("content-type") || "application/octet-stream");
        resHeaders.set("Cache-Control", "public, max-age=86400");
        const contentRange = response.headers.get("content-range");
        const contentLength = response.headers.get("content-length");
        if (contentRange) resHeaders.set("Content-Range", contentRange);
        if (contentLength) resHeaders.set("Content-Length", contentLength);

        return new NextResponse(response.body, { status: response.status, headers: resHeaders });
    } catch {
        return new NextResponse("Error fetching resource", { status: 500 });
    }
}
