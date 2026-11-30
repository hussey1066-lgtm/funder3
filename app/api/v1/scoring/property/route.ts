import { NextResponse } from "next/server";

interface PropertyScoreResponse {
  propertyId?: string;
  marketScore: number;
  buyerDemandScore: number;
  pricingScore: number;
  saleLikelihoodScore: number;
  sellerReadinessScore: number;
  generatedAt: string;
}

function generateScores(
  propertyId?: string
): PropertyScoreResponse {
  return {
    propertyId,
    marketScore: 82,
    buyerDemandScore: 91,
    pricingScore: 76,
    saleLikelihoodScore: 88,
    sellerReadinessScore: 95,
    generatedAt: new Date().toISOString(),
  };
}

export async function GET() {
  return NextResponse.json(
    generateScores()
  );
}

export async function POST(
  req: Request
) {
  const body = await req.json();

  return NextResponse.json(
    generateScores(
      body?.propertyId
    )
  );
}
