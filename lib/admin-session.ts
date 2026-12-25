// Admin session token = HMAC-SHA256(ADMIN_PASSWORD, fixed message).
// Works in both Node (login action) and Edge (middleware) via Web Crypto.
const MESSAGE = "reelnova-admin-session-v1";

export async function adminSessionToken(): Promise<string | null> {
    const password = process.env.ADMIN_PASSWORD;
    if (!password) return null;
    const key = await crypto.subtle.importKey(
        "raw",
        new TextEncoder().encode(password),
        { name: "HMAC", hash: "SHA-256" },
        false,
        ["sign"]
    );
    const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(MESSAGE));
    return Array.from(new Uint8Array(signature))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
}

export async function isValidAdminSession(cookieValue: string | undefined): Promise<boolean> {
    if (!cookieValue) return false;
    const expected = await adminSessionToken();
    if (!expected || cookieValue.length !== expected.length) return false;
    let diff = 0;
    for (let i = 0; i < expected.length; i++) diff |= cookieValue.charCodeAt(i) ^ expected.charCodeAt(i);
    return diff === 0;
}
