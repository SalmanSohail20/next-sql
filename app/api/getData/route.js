// /app/api/getData/route.js
import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";

export async function GET() {
    try {
        const db = await connectToDatabase();
        const [rows] = await db.execute("SELECT * FROM `new_database`");
        await db.end();

        return NextResponse.json({ success: true, data: rows });
    } catch (error) {
        console.error("Database error:", error);
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
