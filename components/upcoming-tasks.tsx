"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

interface Task {
  id: string;
  title: string;
  time: string;
  date: string;
  done: boolean;
}

export function UpcomingTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    loadUpcomingWorkouts();
  }, []);

  const loadUpcomingWorkouts = async () => {
    try {
      const response = await fetch("/api/workouts");
      const data = await response.json();
      const workouts = data.workouts || [];
      
      // Convert workouts to tasks for today and tomorrow
      const today = new Date();
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);
      
      const todayStr = today.toISOString().split("T")[0];
      const tomorrowStr = tomorrow.toISOString().split("T")[0];
      
      const upcomingTasks: Task[] = [];
      
      workouts.forEach((workout: any) => {
        const workoutDate = new Date(workout.date).toISOString().split("T")[0];
        if (workoutDate === todayStr || workoutDate === tomorrowStr) {
          const date = new Date(workout.date);
          upcomingTasks.push({
            id: workout.id,
            title: workout.name,
            time: date.toLocaleTimeString("en-US", {
              hour: "numeric",
              minute: "2-digit",
            }),
            date: date.toLocaleDateString("en-US", {
              month: "2-digit",
              day: "2-digit",
              year: "numeric",
            }),
            done: false,
          });
        }
      });
      
      // Limit to 3 most recent
      setTasks(upcomingTasks.slice(0, 3));
    } catch (error) {
      console.error("Error loading tasks:", error);
    }
  };

  if (tasks.length === 0) {
    return (
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-sm font-semibold">
              Upcoming Tasks
            </CardTitle>
          </div>
          <Button variant="ghost" size="icon" className="h-7 w-7 rounded-full">
            <span className="text-xs">•••</span>
          </Button>
        </CardHeader>
        <CardContent className="pb-4">
          <p className="text-center text-xs text-muted-foreground py-4">
            No upcoming workouts scheduled
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-sm font-semibold">Upcoming Tasks</CardTitle>
        </div>
        <Button variant="ghost" size="icon" className="h-7 w-7 rounded-full">
          <span className="text-xs">•••</span>
        </Button>
      </CardHeader>
      <CardContent className="space-y-3 pb-4">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="flex w-full items-center gap-3 rounded-2xl bg-muted/60 px-3 py-3 text-left transition hover:bg-muted"
          >
            <Checkbox checked={task.done} className="mt-0.5 h-4 w-4 rounded-full" />
            <div className="flex flex-1 items-center justify-between gap-3">
              <div>
                <div className="text-sm font-semibold">{task.title}</div>
                <div className="text-[11px] text-muted-foreground">
                  {task.time} • {task.date}
                </div>
              </div>
              {task.done ? (
                <Badge
                  variant="secondary"
                  className="rounded-full text-[10px] font-medium"
                >
                  Done
                </Badge>
              ) : (
                <Badge
                  variant="secondary"
                  className="rounded-full text-[10px] font-medium"
                >
                  Next
                </Badge>
              )}
            </div>
          </div>
        ))}
        <Separator className="my-1" />
        <Button
          variant="ghost"
          size="sm"
          className="h-7 w-full justify-center text-xs font-medium"
        >
          View all tasks
        </Button>
      </CardContent>
    </Card>
  );
}

