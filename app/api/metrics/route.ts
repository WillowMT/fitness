import { NextRequest, NextResponse } from "next/server";
import {
  saveDailyMetrics,
  getTodayMetrics,
  getRecentMetrics,
  getDailyMetrics,
} from "@/lib/metrics";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const date = searchParams.get("date");
    const recent = searchParams.get("recent");

    if (recent) {
      const days = parseInt(recent) || 7;
      const metrics = await getRecentMetrics(days);
      return NextResponse.json({ metrics }, { status: 200 });
    }

    if (date) {
      const metrics = await getDailyMetrics(date);
      return NextResponse.json({ metrics }, { status: 200 });
    }

    const metrics = await getTodayMetrics();
    return NextResponse.json({ metrics }, { status: 200 });
  } catch (error) {
    console.error("Get metrics error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const metrics = await saveDailyMetrics(body);
    return NextResponse.json({ metrics }, { status: 201 });
  } catch (error) {
    console.error("Save metrics error:", error);
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

