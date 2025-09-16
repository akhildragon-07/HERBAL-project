import { NextResponse } from "next/server";
import TraceLedger from "@/models/TraceLedger";
import dbConnect from "@/lib/dbConfig";

export async function GET(req: Request, { params }: { params: { batchId: string } }) {
  await dbConnect();
  const history = await TraceLedger.find({ batchId: params.batchId });
  return NextResponse.json(history);
}
