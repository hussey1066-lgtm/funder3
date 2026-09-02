export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { name, email, phone, method } = body;

    if (!name || !email || !phone || !method) {
      return NextResponse.json(
        { success: false, error: "missing fields" },
        { status: 400 }
      );
    }

    // Path to store details.json in project root
    const filePath = path.join(process.cwd(), "details.json");

    let existing: any[] = [];

    // Load existing details if file exists
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, "utf8");
      existing = JSON.parse(raw || "[]");
    }

    // Add new entry
    existing.push({
      name,
      email,
      phone,
      method,
      timestamp: new Date().toISOString(),
    });

    // Save back to file
    fs.writeFileSync(filePath, JSON.stringify(existing, null, 2));

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: "server error" },
      { status: 500 }
    );
  }
}
