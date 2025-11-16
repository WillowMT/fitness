"use client";

import { useState, useEffect } from "react";
import { TrendingUp } from "lucide-react";
import { Pie, PieChart } from "recharts";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

const chartConfig = {
  workouts: {
    label: "Workouts",
  },
  cardio: {
    label: "Cardio",
    color: "var(--chart-1)",
  },
  strength: {
    label: "Strength",
    color: "var(--chart-2)",
  },
  yoga: {
    label: "Yoga",
    color: "var(--chart-3)",
  },
  running: {
    label: "Running",
    color: "var(--chart-4)",
  },
  other: {
    label: "Other",
    color: "var(--chart-5)",
  },
} satisfies ChartConfig;

export function MonthlyProgress() {
  const [chartData, setChartData] = useState<
    Array<{ type: string; count: number; fill: string; label?: string }>
  >([]);
  const [totalWorkouts, setTotalWorkouts] = useState(0);
  const [percentage, setPercentage] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    calculateMonthlyProgress();
  }, []);

  const calculateMonthlyProgress = async () => {
    try {
      const [workoutsResponse, metricsResponse] = await Promise.all([
        fetch("/api/workouts", {
          cache: "no-store",
        }),
        fetch("/api/metrics?recent=30", {
          cache: "no-store",
        }),
      ]);

      const workoutsData = await workoutsResponse.json();
      const metricsData = await metricsResponse.json();

      const workouts = workoutsData.workouts || [];
      const metrics = metricsData.metrics || [];

      // Filter workouts from last 30 days
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      const recentWorkouts = workouts.filter((w: any) => {
        const workoutDate = new Date(w.date);
        return workoutDate >= thirtyDaysAgo;
      });

      setTotalWorkouts(recentWorkouts.length);

      // Group workouts by type
      const typeCounts: Record<string, number> = {};
      recentWorkouts.forEach((workout: any) => {
        const type = workout.type?.toLowerCase() || "other";
        typeCounts[type] = (typeCounts[type] || 0) + 1;
      });

      // Map to chart data
      const typeMapping: Record<string, string> = {
        cardio: "cardio",
        strength: "strength",
        yoga: "yoga",
        running: "running",
      };

      const chartDataArray = Object.entries(typeCounts)
        .map(([type, count]) => {
          const mappedType = typeMapping[type] || "other";
          return {
            type: mappedType,
            count: count as number,
            fill: `var(--color-${mappedType})`,
            label: chartConfig[mappedType as keyof typeof chartConfig]?.label || mappedType.charAt(0).toUpperCase() + mappedType.slice(1),
          };
        })
        .filter((item) => item.count > 0)
        .sort((a, b) => b.count - a.count);

      setChartData(chartDataArray);

      // Calculate progress based on steps goal
      const goal = 10000;
      const totalSteps = metrics.reduce(
        (sum: number, m: any) => sum + (m.steps || 0),
        0
      );
      const daysWithData = metrics.length || 1;
      const avgDailySteps = totalSteps / daysWithData;
      const progress = Math.min(100, Math.round((avgDailySteps / goal) * 100));
      setPercentage(progress);
    } catch (error) {
      console.error("Error calculating progress:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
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
        <CardContent className="flex items-center justify-center py-8">
          <p className="text-sm text-muted-foreground">Loading...</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="flex flex-col">
      <CardHeader className="items-center pb-0">
        <CardTitle className="text-sm font-semibold">Monthly Progress</CardTitle>
        <CardDescription>Last 30 days</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        {chartData.length > 0 ? (
          <ChartContainer
            config={chartConfig}
            className="mx-auto aspect-square max-h-[200px]"
          >
            <PieChart>
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent nameKey="type" />}
              />
              <Pie
                data={chartData}
                dataKey="count"
                nameKey="type"
                innerRadius={50}
                outerRadius={80}
              />
            </PieChart>
          </ChartContainer>
        ) : (
          <div className="flex items-center justify-center h-[200px]">
            <div className="text-center space-y-2">
              <div className="w-32 h-32 rounded-full border-8 border-muted mx-auto flex items-center justify-center">
                <span className="text-2xl font-semibold text-muted-foreground">
                  0%
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                No workouts this month
              </p>
            </div>
          </div>
        )}
      </CardContent>
      <CardFooter className="flex-col gap-2 text-sm">
        <div className="flex items-center gap-2 leading-none font-medium">
          {totalWorkouts > 0 ? (
            <>
              {totalWorkouts} workout{totalWorkouts !== 1 ? "s" : ""} this month{" "}
              {percentage >= 50 && <TrendingUp className="h-4 w-4" />}
            </>
          ) : (
            "No workouts logged yet"
          )}
        </div>
        <div className="text-muted-foreground leading-none">
          {percentage > 0
            ? `Move goal: ${percentage}% achieved`
            : "Start logging workouts to see your progress"}
        </div>
      </CardFooter>
    </Card>
  );
}

