import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import {
  createWorkout,
  getUserWorkouts,
  type Workout,
} from "@/lib/workouts";

export async function GET() {
  try {
    const workouts = await getUserWorkouts();
    const response = NextResponse.json({ workouts }, { status: 200 });
    // Set cache headers with tags
    response.headers.set(
      "Cache-Control",
      "public, s-maxage=60, stale-while-revalidate=300"
    );
    return response;
  } catch (error) {
    console.error("Get workouts error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const workout = await createWorkout(body);

    // Revalidate cache
    revalidatePath("/workouts");
    revalidatePath("/");

    return NextResponse.json({ workout }, { status: 201 });
  } catch (error) {
    console.error("Create workout error:", error);
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

