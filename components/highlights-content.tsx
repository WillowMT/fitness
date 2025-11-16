"use client";

import { useState, useEffect } from "react";
import { Waves, Zap, Heart, Moon, Apple, Droplet } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MonthlyProgress } from "@/components/monthly-progress";
import { UpcomingTasks } from "@/components/upcoming-tasks";

function HeartIcon() {
  return (
    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-50 text-sky-500">
      <span className="text-base">♥</span>
    </div>
  );
}

function MoonIcon() {
  return (
    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-50 text-sky-500">
      <span className="text-base">☾</span>
    </div>
  );
}

function ForkIcon() {
  return (
    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-50 text-sky-500">
      <span className="text-base">🍽</span>
    </div>
  );
}

function DropletIcon() {
  return (
    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-50 text-sky-500">
      <span className="text-base">💧</span>
    </div>
  );
}

interface Metrics {
  steps?: number;
  energyBurned?: number;
  heartRate?: number;
  sleepTime?: string;
  foodIntake?: number;
  liquidIntake?: number;
}

export function HighlightsContent() {
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTodayMetrics();
  }, []);

  const loadTodayMetrics = async () => {
    try {
      const response = await fetch("/api/metrics", {
        cache: "no-store",
      });
      const data = await response.json();
      setMetrics(data.metrics || null);
    } catch (error) {
      console.error("Error loading metrics:", error);
    } finally {
      setLoading(false);
    }
  };

  const highlights = [
    {
      label: "Steps",
      value: metrics?.steps?.toLocaleString() || "0",
      unit: "Steps",
      icon: Waves,
    },
    {
      label: "Energy Burned",
      value: metrics?.energyBurned?.toLocaleString() || "0",
      unit: "Kilocalories",
      icon: Zap,
    },
    {
      label: "Heart Rate",
      value: metrics?.heartRate?.toString() || "0",
      unit: "Beats Per Minute",
      icon: HeartIcon,
    },
    {
      label: "Sleep Time",
      value: metrics?.sleepTime || "0:00",
      unit: "Hours",
      icon: MoonIcon,
    },
    {
      label: "Food Intake",
      value: metrics?.foodIntake?.toLocaleString() || "0",
      unit: "Kilocalories",
      icon: ForkIcon,
    },
    {
      label: "Liquid Intake",
      value: metrics?.liquidIntake?.toString() || "0",
      unit: "Liters",
      icon: DropletIcon,
    },
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(260px,1fr)] lg:items-start">
      <Card className="border-0 bg-muted/40 shadow-none">
        <CardHeader className="flex flex-row items-center justify-between px-6">
          <div>
            <CardTitle className="text-base font-semibold">
              Today&apos;s Highlights
            </CardTitle>
            <CardDescription>Track your daily progress.</CardDescription>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="hidden rounded-full text-xs sm:inline-flex"
          >
            • • •
          </Button>
        </CardHeader>
        <CardContent className="px-6 pb-6">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <p className="text-sm text-muted-foreground">Loading...</p>
            </div>
          ) : (
            <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {highlights.map((item) => (
                <Card key={item.label}>
                  <CardContent className="flex items-start gap-3 px-4 py-4">
                    <div className="pt-1">
                      <item.icon />
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs font-medium text-muted-foreground">
                        {item.label}
                      </div>
                      <div className="text-2xl font-semibold tracking-tight">
                        {item.value}
                      </div>
                      <div className="text-[11px] text-muted-foreground">
                        {item.unit}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </section>
          )}
        </CardContent>
      </Card>

      <div className="flex flex-col gap-4 lg:gap-6">
        <div className="flex-shrink-0">
          <MonthlyProgress />
        </div>
        <div className="flex-shrink-0 min-h-0">
          <UpcomingTasks />
        </div>
      </div>
    </div>
  );
}

