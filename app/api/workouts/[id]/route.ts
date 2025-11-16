import { NextRequest, NextResponse } from "next/server";
import {
  getWorkout,
  updateWorkout,
  deleteWorkout,
} from "@/lib/workouts";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const workout = await getWorkout(id);
    if (!workout) {
      return NextResponse.json({ error: "Workout not found" }, { status: 404 });
    }
    return NextResponse.json({ workout }, { status: 200 });
  } catch (error) {
    console.error("Get workout error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const workout = await updateWorkout(id, body);
    return NextResponse.json({ workout }, { status: 200 });
  } catch (error) {
    console.error("Update workout error:", error);
    if (error instanceof Error && error.message === "Workout not found") {
      return NextResponse.json({ error: "Workout not found" }, { status: 404 });
    }
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await deleteWorkout(id);
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Delete workout error:", error);
    if (error instanceof Error && error.message === "Workout not found") {
      return NextResponse.json({ error: "Workout not found" }, { status: 404 });
    }
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

