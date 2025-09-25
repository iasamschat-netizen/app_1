/*
    /api/auth/login
    Route para login do usuário no sistema
*/

import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import pocketApi from "@/services/pocket/config";

export async function POST(req: Request) {
    const { email, password } = await req.json();

    try {
        const res = await pocketApi.post("/api/admin/login", {
            username: email,
            password: password,
            provider: "users",
            grant_type: "password",
            client_id: process.env.CLIENT_ID,
            client_secret: process.env.CLIENT_SECRET
        });

        (await cookies()).set("refresh_token", res.data.refresh_token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 24 * 7,
        });

        return NextResponse.json({
            access_token: res.data.access_token,
            token_type: res.data.token_type,
            expires_in: res.data.expires_in,
        });
    } catch (error: any) {
        console.error("Erro ao chamar backend Laravel:", error);
        return NextResponse.json(
            { error: "Erro ao fazer login" },
            { status: error.response?.status || 500 }
        );
    }
}