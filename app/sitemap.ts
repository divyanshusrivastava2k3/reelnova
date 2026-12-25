import { MetadataRoute } from "next";

// www is the live host (non-www redirects to it), so the sitemap must
// list www URLs only.
export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = "https://www.reelnova.in";
    const pages: Array<[string, number, MetadataRoute.Sitemap[number]["changeFrequency"]]> = [
        ["", 1, "weekly"],
        ["/instagram-reel-download-kaise-kare", 0.9, "monthly"],
        ["/reel-download-nahi-ho-raha", 0.9, "monthly"],
        ["/discover", 0.7, "monthly"],
        ["/about", 0.6, "monthly"],
        ["/privacy", 0.3, "yearly"],
        ["/terms", 0.3, "yearly"],
    ];
    return pages.map(([path, priority, changeFrequency]) => ({
        url: `${baseUrl}${path}`,
        lastModified: new Date(),
        changeFrequency,
        priority,
    }));
}
