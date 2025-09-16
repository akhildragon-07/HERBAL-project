import { NextResponse } from "next/server";
import HerbBatch from "@/models/HerbBatch";
import dbConnect from "@/lib/dbConfig";

export async function POST(req: Request) {
  await dbConnect();
  const data = await req.json();
  const newBatch = await HerbBatch.create(data);
  return NextResponse.json(newBatch);
}
