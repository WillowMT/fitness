"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, ArrowRight } from "lucide-react";

interface RecentWorkout {
  id: string;
  name: string;
  type: string;
  date: string;
}

export function UpcomingTasks() {
  const [recentWorkouts, setRecentWorkouts] = useState<RecentWorkout[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRecentWorkouts();
  }, []);

  const loadRecentWorkouts = async () => {
    try {
      const response = await fetch("/api/workouts", {
        cache: "no-store",
      });
      const data = await response.json();
      const workouts = data.workouts || [];

      // Get upcoming workouts (future dates) and recent past workouts
      const now = new Date();
      now.setHours(0, 0, 0, 0);

      const upcoming: RecentWorkout[] = [];
      const recent: RecentWorkout[] = [];

      workouts.forEach((workout: any) => {
        const workoutDate = new Date(workout.date);
        workoutDate.setHours(0, 0, 0, 0);

        const workoutData = {
          id: workout.id,
          name: workout.name,
          type: workout.type,
          date: workout.date,
        };

        if (workoutDate >= now) {
          upcoming.push(workoutData);
        } else {
          recent.push(workoutData);
        }
      });

      // Sort upcoming by date (soonest first), recent by date (most recent first)
      upcoming.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
      recent.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

      // Combine: show up to 2 upcoming, then fill with recent to total of 4
      const combined = [
        ...upcoming.slice(0, 2),
        ...recent.slice(0, 4 - Math.min(upcoming.length, 2))
      ];

      setRecentWorkouts(combined.slice(0, 4));
    } catch (error) {
      console.error("Error loading workouts:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const workoutDate = new Date(date);
    workoutDate.setHours(0, 0, 0, 0);

    const diffTime = workoutDate.getTime() - today.getTime();
    const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Tomorrow";
    if (diffDays === -1) return "Yesterday";
    if (diffDays > 0) return `In ${diffDays} days`;

    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  const isUpcoming = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    date.setHours(0, 0, 0, 0);
    return date >= today;
  };

  if (loading) {
    return (
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-sm font-semibold">Recent Workouts</CardTitle>
        </CardHeader>
        <CardContent className="pb-4">
          <p className="text-center text-xs text-muted-foreground py-4">
            Loading...
          </p>
        </CardContent>
      </Card>
    );
  }

  if (recentWorkouts.length === 0) {
    return (
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-sm font-semibold">Recent Workouts</CardTitle>
        </CardHeader>
        <CardContent className="pb-4">
          <p className="text-center text-xs text-muted-foreground py-4">
            No workouts yet
          </p>
          <Link href="/workouts">
            <Button variant="outline" size="sm" className="w-full mt-2">
              Add Workout
            </Button>
          </Link>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <CardTitle className="text-sm font-semibold">Recent Workouts</CardTitle>
        <Link href="/workouts">
          <Button variant="ghost" size="sm" className="h-7 text-xs">
            View All
            <ArrowRight className="ml-1 h-3 w-3" />
          </Button>
        </Link>
      </CardHeader>
      <CardContent className="flex-1 pb-4">
        <div className="space-y-2 max-h-[280px] overflow-y-auto pr-1">
          {recentWorkouts.map((workout) => (
            <Link
              key={workout.id}
              href="/workouts"
              className="block"
            >
              <div className="flex items-center gap-2 rounded-lg bg-muted/60 px-2.5 py-2 text-left transition hover:bg-muted group">
                <Calendar className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold truncate">
                    {workout.name}
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px] text-muted-foreground">
                      {formatDate(workout.date)}
                    </span>
                    {isUpcoming(workout.date) && (
                      <Badge
                        variant="secondary"
                        className="rounded-full text-[9px] font-medium px-1.5 py-0 h-4"
                      >
                        Upcoming
                      </Badge>
                    )}
                  </div>
                </div>
                <Badge
                  variant="outline"
                  className="text-[10px] shrink-0 group-hover:bg-background"
                >
                  {workout.type}
                </Badge>
              </div>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
