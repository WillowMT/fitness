import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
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

    let metrics;
    if (recent) {
      const days = parseInt(recent) || 7;
      metrics = await getRecentMetrics(days);
    } else if (date) {
      metrics = await getDailyMetrics(date);
    } else {
      metrics = await getTodayMetrics();
    }

    const response = NextResponse.json({ metrics }, { status: 200 });
    // Set cache headers with tags
    response.headers.set(
      "Cache-Control",
      "public, s-maxage=60, stale-while-revalidate=300"
    );
    return response;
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

    // Revalidate cache
    revalidatePath("/");
    revalidatePath("/data-entry");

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

