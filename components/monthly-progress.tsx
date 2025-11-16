"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function MonthlyProgress() {
  const [percentage, setPercentage] = useState(0);

  useEffect(() => {
    calculateMonthlyProgress();
  }, []);

  const calculateMonthlyProgress = async () => {
    try {
      const response = await fetch("/api/metrics?recent=30");
      const data = await response.json();
      const metrics = data.metrics || [];
      
      // Calculate average daily steps and compare to goal (10,000 steps/day)
      const goal = 10000;
      const totalSteps = metrics.reduce((sum: number, m: any) => sum + (m.steps || 0), 0);
      const daysWithData = metrics.length || 1;
      const avgDailySteps = totalSteps / daysWithData;
      const progress = Math.min(100, Math.round((avgDailySteps / goal) * 100));
      
      setPercentage(progress);
    } catch (error) {
      console.error("Error calculating progress:", error);
    }
  };

  const degrees = (percentage / 100) * 360;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-sm font-semibold">
            Monthly Progress
          </CardTitle>
        </div>
        <Button variant="ghost" size="icon" className="h-7 w-7 rounded-full">
          <span className="text-xs">•••</span>
        </Button>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-3 pb-6 pt-2">
        <div className="relative flex h-40 w-40 items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-muted" />
          <div
            className="relative flex h-32 w-32 items-center justify-center rounded-full border-[10px] border-muted"
            style={{
              background: `conic-gradient(hsl(var(--primary)) 0deg, hsl(var(--primary)) ${degrees}deg, hsl(var(--muted)) ${degrees}deg)`,
            }}
          >
            <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-background">
              <span className="text-xs text-muted-foreground">Move Goal</span>
              <span className="text-2xl font-semibold">{percentage}%</span>
            </div>
          </div>
        </div>
        <p className="text-center text-xs text-muted-foreground">
          You have achieved{" "}
          <span className="font-semibold">{percentage}%</span> of your move
          goal this month.
        </p>
      </CardContent>
    </Card>
  );
}

