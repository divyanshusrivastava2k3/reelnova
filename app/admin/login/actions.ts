"use server";

import { cookies } from "next/headers";
import { adminSessionToken } from "@/lib/admin-session";

export async function login(password: string) {
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (!adminPassword) {
        console.error("ADMIN_PASSWORD environment variable is not set!");
        return false;
    }

    if (password === adminPassword) {
        const token = await adminSessionToken();
        if (!token) return false;
        (await cookies()).set("admin_session", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            maxAge: 60 * 60 * 24, // 1 day
            path: "/",
            sameSite: "lax",
        });
        return true;
    }

    return false;
}
