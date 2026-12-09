import { NextResponse, type NextRequest } from "next/server";
import { asSystem } from "@/lib/db";
import { normalizeAffiliateCode } from "@/lib/affiliate";

/** Empfehlungslink: zählt den Klick und leitet mit Code auf die Seite für Betriebe (ohne Cookie) */
export async function GET(req: NextRequest, { params }: { params: Promise<{ code: string }> }) {
  const code = normalizeAffiliateCode((await params).code);
  const base = process.env.BETTER_AUTH_URL ?? req.nextUrl.origin;
  const ok = code
    ? await asSystem(async (db) => (await db.query("update affiliates set clicks = clicks + 1 where code = $1 and status = 'active' returning id", [code])).rowCount === 1).catch(() => false)
    : false;
  return NextResponse.redirect(new URL(ok ? `/partner?code=${code}` : "/partner", base), 307);
}
