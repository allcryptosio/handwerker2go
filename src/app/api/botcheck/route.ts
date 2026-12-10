import { connection } from "next/server";
import { newChallenge } from "@/lib/botcheck";

export async function GET() {
  await connection();
  return Response.json(await newChallenge(), { headers: { "cache-control": "no-store" } });
}
