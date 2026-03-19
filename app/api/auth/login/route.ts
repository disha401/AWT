import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { encrypt } from "@/lib/auth";

export const dynamic = 'force-dynamic';


export async function POST(request: Request) {
    try {
        const { email, password } = await request.json();

        const user = await (prisma as any).users.findUnique({
            where: { email },
            include: { faculty: true }
        });

        if (!user) {
            return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
        }

        // Determine display name based on role and faculty record
        let displayName = user.name || "User";
        if (user.role === 'ADMIN' && !user.name) displayName = "Admin";
        else if (user.role === 'APPROVER' && !user.name) displayName = "Approver";
        else if (user.faculty?.name) displayName = user.faculty.name;
        else if (user.role === 'FACULTY' && !user.name) displayName = "Faculty";

        // Create the session
        const expires = new Date(Date.now() + 2 * 60 * 60 * 1000); // 2 hours
        const session = await encrypt({
            user_id: user.user_id,
            email: user.email,
            role: user.role,
            faculty_id: user.faculty?.faculty_id ?? null,
            name: displayName,
            expires
        });

        // Save the session in a cookie
        const response = NextResponse.json({
            success: true,
            role: user.role
        });

        response.cookies.set("session", session, {
            expires,
            httpOnly: true,
            path: "/",
            sameSite: "lax"
        });

        return response;
    } catch (error) {
        console.error("Login error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}
