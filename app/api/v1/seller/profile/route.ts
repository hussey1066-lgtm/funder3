import { NextResponse } from "next/server";

const mockSeller = {
  id: "sel_001",
  firstName: "John",
  lastName: "Smith",
  email: "john@example.com",
  mobile: "+447700900123",
  address: "London",
  timelineToSell: "3 months",
  reasonForSale: "Relocation",
};

export async function GET() {
  return NextResponse.json(mockSeller);
}

export async function POST(req: Request) {
  const body = await req.json();

  return NextResponse.json({
    success: true,
    seller: {
      id: `sel_${Date.now()}`,
      ...body,
    },
  });
}

export async function PUT(req: Request) {
  const body = await req.json();

  return NextResponse.json({
    success: true,
    seller: {
      ...mockSeller,
      ...body,
    },
  });
}
