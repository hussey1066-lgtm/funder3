import { NextResponse } from "next/server";

const mockOffers = [
  {
    id: "off_001",
    buyerId: "buy_001",
    buyerName: "John Smith",
    propertyId: "prop_001",
    offerAmount: 950000,
    depositAmount: 95000,
    settlementDays: 30,
    buyerScore: 92,
    status: "PENDING",
  },
  {
    id: "off_002",
    buyerId: "buy_002",
    buyerName: "Sarah Jones",
    propertyId: "prop_001",
    offerAmount: 975000,
    depositAmount: 100000,
    settlementDays: 45,
    buyerScore: 88,
    status: "PENDING",
  },
];

export async function GET() {
  return NextResponse.json(mockOffers);
}

export async function POST(req: Request) {
  const body = await req.json();

  const newOffer = {
    id: `off_${Date.now()}`,
    buyerId: body.buyerId,
    buyerName: body.buyerName,
    propertyId: body.propertyId,
    offerAmount: body.offerAmount,
    depositAmount: body.depositAmount,
    settlementDays: body.settlementDays,
    buyerScore: body.buyerScore ?? 80,
    status: "PENDING",
    createdAt: new Date().toISOString(),
  };

  return NextResponse.json({
    success: true,
    offer: newOffer,
  });
}
