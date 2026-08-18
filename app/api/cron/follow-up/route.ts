import { NextResponse } from "next/server";
import { requireCronSecret } from "@/lib/env";
import { runFollowupSweep } from "@/lib/followup";

async function handle(request: Request) {
  let expectedSecret: string;
  try {
    expectedSecret = requireCronSecret();
  } catch {
    return NextResponse.json(
      { error: "not_configured", message: "CRON_SECRET is not configured on the server." },
      { status: 500 },
    );
  }

  const header = request.headers.get("authorization");
  if (header !== `Bearer ${expectedSecret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const result = await runFollowupSweep();
  return NextResponse.json(result);
}

export async function GET(request: Request) {
  return handle(request);
}

export async function POST(request: Request) {
  return handle(request);
}
