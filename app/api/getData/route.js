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

export async function DELETE(request) {
    try {
        const { id } = await request.json();
        const db = await connectToDatabase();
        await db.execute("DELETE FROM `new_database` WHERE id = ?", [id]);
        await db.end();

        return NextResponse.json({ success: true, message: "Record deleted successfully" });
    } catch (error) {
        console.error("Delete error:", error);
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}

export async function PUT(request) {
    try {
        const { id, name, class: className, age } = await request.json();
        const db = await connectToDatabase();
        await db.execute("UPDATE `new_database` SET name = ?, class = ?, age = ? WHERE id = ?", [name, className, age, id]);
        await db.end();

        return NextResponse.json({ success: true, message: "Record updated successfully" });
    } catch (error) {
        console.error("Update error:", error);
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
