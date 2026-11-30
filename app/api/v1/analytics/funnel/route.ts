import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    views: 1200,
    matches: 90,
    enquiries: 25,
    viewings: 10,
    offers: 4,
    salesAgreed: 1,

    conversion: {
      viewToMatch: 7.5,
      matchToEnquiry: 27.8,
      enquiryToViewing: 40.0,
      viewingToOffer: 40.0,
      offerToSale: 25.0,
    },

    generatedAt: new Date().toISOString(),
  });
}
