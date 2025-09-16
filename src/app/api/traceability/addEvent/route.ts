import { NextResponse } from "next/server";
import TraceLedger from "@/models/TraceLedger";
import dbConnect from "@/lib/dbConfig";

export async function POST(req: Request) {
  await dbConnect();
  const data = await req.json();
  const newEvent = await TraceLedger.create(data);
  return NextResponse.json(newEvent);
}
