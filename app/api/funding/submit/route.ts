import { NextResponse } from "next/server";

export async function POST(
  request: Request
) {
  try {
    const application =
      await request.json();

    console.log(
      "New Application:",
      application
    );

    const reference =
      "FUND-" +
      Math.floor(
        100000 +
          Math.random() * 900000
      );

    return NextResponse.json({
      success: true,
      reference,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message:
          "Failed to submit application",
      },
      {
        status: 500,
      }
    );
  }
}
