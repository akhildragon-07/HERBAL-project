import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/dbconfig/connection";
import HerbBatch from "@/models/HerbBatch";

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const batches = await HerbBatch.find().sort({ createdAt: -1 });

    return NextResponse.json({ success: true, batches });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}
