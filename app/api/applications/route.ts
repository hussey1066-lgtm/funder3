export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
import applicationCreatedTemplate from "@/lib/email/templates/applicationCreated";
import adminNotificationTemplate from "@/lib/email/templates/adminNotification";

export async function POST(req: Request) {
  const data = await req.json();

  const appId = data?.id ?? "UNKNOWN";

  // Generate email bodies
  const userEmailBody = applicationCreatedTemplate(appId);
  const adminEmailBody = adminNotificationTemplate(appId);

  // TODO: integrate your real email sending logic here
  console.log("User email:", userEmailBody);
  console.log("Admin email:", adminEmailBody);

  return NextResponse.json({ status: "ok", id: appId });
}
