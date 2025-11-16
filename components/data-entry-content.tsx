"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Waves, Zap, Heart, Moon, Apple, Droplet } from "lucide-react";

export function DataEntryContent() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split("T")[0],
    steps: "",
    energyBurned: "",
    heartRate: "",
    sleepTime: "",
    foodIntake: "",
    liquidIntake: "",
  });

  useEffect(() => {
    loadTodayData();
  }, []);

  const loadTodayData = async () => {
    try {
      const today = new Date().toISOString().split("T")[0];
      const response = await fetch(`/api/metrics?date=${today}`, {
        cache: "no-store",
      });
      const data = await response.json();
      if (data.metrics) {
        setFormData({
          date: data.metrics.date || today,
          steps: data.metrics.steps?.toString() || "",
          energyBurned: data.metrics.energyBurned?.toString() || "",
          heartRate: data.metrics.heartRate?.toString() || "",
          sleepTime: data.metrics.sleepTime || "",
          foodIntake: data.metrics.foodIntake?.toString() || "",
          liquidIntake: data.metrics.liquidIntake?.toString() || "",
        });
      }
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const metrics = {
        date: formData.date,
        steps: formData.steps ? parseInt(formData.steps) : undefined,
        energyBurned: formData.energyBurned
          ? parseInt(formData.energyBurned)
          : undefined,
        heartRate: formData.heartRate ? parseInt(formData.heartRate) : undefined,
        sleepTime: formData.sleepTime || undefined,
        foodIntake: formData.foodIntake
          ? parseInt(formData.foodIntake)
          : undefined,
        liquidIntake: formData.liquidIntake
          ? parseFloat(formData.liquidIntake)
          : undefined,
      };

      await fetch("/api/metrics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(metrics),
      });

      router.refresh();
      alert("Data saved successfully!");
    } catch (error) {
      console.error("Error saving data:", error);
      alert("Error saving data. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-sm text-muted-foreground">Loading...</p>
      </div>
    );
  }

  const metrics = [
    {
      id: "steps",
      label: "Steps",
      icon: Waves,
      value: formData.steps,
      onChange: (value: string) =>
        setFormData({ ...formData, steps: value }),
      placeholder: "6485",
      type: "number",
    },
    {
      id: "energyBurned",
      label: "Energy Burned",
      icon: Zap,
      value: formData.energyBurned,
      onChange: (value: string) =>
        setFormData({ ...formData, energyBurned: value }),
      placeholder: "1425",
      type: "number",
      unit: "kcal",
    },
    {
      id: "heartRate",
      label: "Heart Rate",
      icon: Heart,
      value: formData.heartRate,
      onChange: (value: string) =>
        setFormData({ ...formData, heartRate: value }),
      placeholder: "125",
      type: "number",
      unit: "bpm",
    },
    {
      id: "sleepTime",
      label: "Sleep Time",
      icon: Moon,
      value: formData.sleepTime,
      onChange: (value: string) =>
        setFormData({ ...formData, sleepTime: value }),
      placeholder: "8:15",
      type: "text",
      unit: "hours",
    },
    {
      id: "foodIntake",
      label: "Food Intake",
      icon: Apple,
      value: formData.foodIntake,
      onChange: (value: string) =>
        setFormData({ ...formData, foodIntake: value }),
      placeholder: "2115",
      type: "number",
      unit: "kcal",
    },
    {
      id: "liquidIntake",
      label: "Liquid Intake",
      icon: Droplet,
      value: formData.liquidIntake,
      onChange: (value: string) =>
        setFormData({ ...formData, liquidIntake: value }),
      placeholder: "3.5",
      type: "number",
      unit: "liters",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <SidebarTrigger className="md:hidden" />
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Log Daily Data
          </h1>
          <p className="text-sm text-muted-foreground">
            Record your daily fitness metrics and activities
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Daily Metrics</CardTitle>
          <CardDescription>
            Enter your fitness data for the selected date
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) =>
                  setFormData({ ...formData, date: e.target.value })
                }
                required
              />
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {metrics.map((metric) => {
                const Icon = metric.icon;
                return (
                  <div key={metric.id} className="space-y-2">
                    <Label htmlFor={metric.id} className="flex items-center gap-2">
                      <Icon className="h-4 w-4" />
                      {metric.label}
                      {metric.unit && (
                        <span className="text-xs text-muted-foreground">
                          ({metric.unit})
                        </span>
                      )}
                    </Label>
                    <Input
                      id={metric.id}
                      type={metric.type}
                      value={metric.value}
                      onChange={(e) => metric.onChange(e.target.value)}
                      placeholder={metric.placeholder}
                    />
                  </div>
                );
              })}
            </div>

            <div className="flex justify-end">
              <Button type="submit" disabled={saving} size="lg">
                {saving ? "Saving..." : "Save Data"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

