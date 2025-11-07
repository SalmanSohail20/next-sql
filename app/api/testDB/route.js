// /app/api/testDB/route.js
import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";

export async function GET() {
    try {
        const db = await connectToDatabase();
        // Run a simple query to test connection
        const [rows] = await db.query("SELECT 1 + 1 AS result");
        await db.end();

        return NextResponse.json({
            success: true,
            message: "Database connected successfully!",
            testResult: rows[0].result,
        });
    } catch (error) {
        console.error("Connection failed:", error);
        return NextResponse.json({
            success: false,
            message: "Database connection failed",
            error: error.message,
        });
    }
}
