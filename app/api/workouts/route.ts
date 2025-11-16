import { NextRequest, NextResponse } from "next/server";
import {
  createWorkout,
  getUserWorkouts,
  type Workout,
} from "@/lib/workouts";

export async function GET() {
  try {
    const workouts = await getUserWorkouts();
    return NextResponse.json({ workouts }, { status: 200 });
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

