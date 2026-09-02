export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const data = await request.json();

  console.log("Received application:", data);

  return NextResponse.json({
    success: true,
    received: true,
    timestamp: new Date().toISOString(),
  });
}
