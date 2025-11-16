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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, Edit } from "lucide-react";

interface Workout {
  id: string;
  name: string;
  type: string;
  duration: number;
  calories?: number;
  notes?: string;
  date: string;
}

export function WorkoutsContent() {
  const router = useRouter();
  const [allWorkouts, setAllWorkouts] = useState<Workout[]>([]);
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingWorkout, setEditingWorkout] = useState<Workout | null>(null);
  const [displayLimit, setDisplayLimit] = useState(12);
  const [formData, setFormData] = useState({
    name: "",
    type: "",
    duration: "",
    calories: "",
    notes: "",
    date: new Date().toISOString().split("T")[0],
  });

  useEffect(() => {
    loadWorkouts();
  }, []);

  const loadWorkouts = async () => {
    try {
      const response = await fetch("/api/workouts", {
        cache: "no-store",
      });
      const data = await response.json();
      const sorted = (data.workouts || []).sort(
        (a: Workout, b: Workout) =>
          new Date(b.date).getTime() - new Date(a.date).getTime()
      );
      setAllWorkouts(sorted);
      setWorkouts(sorted.slice(0, displayLimit));
    } catch (error) {
      console.error("Error loading workouts:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const workoutData = {
        name: formData.name,
        type: formData.type,
        duration: parseInt(formData.duration) || 0,
        calories: formData.calories ? parseInt(formData.calories) : undefined,
        notes: formData.notes || undefined,
        date: new Date(formData.date).toISOString(),
      };

      if (editingWorkout) {
        await fetch(`/api/workouts/${editingWorkout.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(workoutData),
        });
      } else {
        await fetch("/api/workouts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(workoutData),
        });
      }

      setIsDialogOpen(false);
      setEditingWorkout(null);
      resetForm();
      await loadWorkouts();
      router.refresh();
    } catch (error) {
      console.error("Error saving workout:", error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this workout?")) return;

    try {
      await fetch(`/api/workouts/${id}`, { method: "DELETE" });
      await loadWorkouts();
      router.refresh();
    } catch (error) {
      console.error("Error deleting workout:", error);
    }
  };

  const handleEdit = (workout: Workout) => {
    setEditingWorkout(workout);
    setFormData({
      name: workout.name,
      type: workout.type,
      duration: workout.duration.toString(),
      calories: workout.calories?.toString() || "",
      notes: workout.notes || "",
      date: new Date(workout.date).toISOString().split("T")[0],
    });
    setIsDialogOpen(true);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      type: "",
      duration: "",
      calories: "",
      notes: "",
      date: new Date().toISOString().split("T")[0],
    });
  };

  const workoutTypes = [
    "Cardio",
    "Strength",
    "Yoga",
    "Running",
    "Cycling",
    "Swimming",
    "HIIT",
    "Other",
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <SidebarTrigger className="md:hidden" />
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Workouts</h1>
            <p className="text-sm text-muted-foreground">
              Track and manage your workout sessions
            </p>
          </div>
        </div>
        <Dialog
          open={isDialogOpen}
          onOpenChange={(open) => {
            setIsDialogOpen(open);
            if (!open) {
              setEditingWorkout(null);
              resetForm();
            }
          }}
        >
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Workout
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingWorkout ? "Edit Workout" : "Add New Workout"}
              </DialogTitle>
              <DialogDescription>
                Record your workout details and track your progress
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Workout Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Morning Run"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="type">Type *</Label>
                  <Input
                    id="type"
                    list="workout-types"
                    value={formData.type}
                    onChange={(e) =>
                      setFormData({ ...formData, type: e.target.value })
                    }
                    placeholder="Cardio"
                    required
                  />
                  <datalist id="workout-types">
                    {workoutTypes.map((type) => (
                      <option key={type} value={type} />
                    ))}
                  </datalist>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="date">Date *</Label>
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
                <div className="space-y-2">
                  <Label htmlFor="duration">Duration (minutes) *</Label>
                  <Input
                    id="duration"
                    type="number"
                    value={formData.duration}
                    onChange={(e) =>
                      setFormData({ ...formData, duration: e.target.value })
                    }
                    placeholder="30"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="calories">Calories Burned</Label>
                  <Input
                    id="calories"
                    type="number"
                    value={formData.calories}
                    onChange={(e) =>
                      setFormData({ ...formData, calories: e.target.value })
                    }
                    placeholder="300"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) =>
                    setFormData({ ...formData, notes: e.target.value })
                  }
                  placeholder="How did you feel? Any observations?"
                  rows={3}
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setIsDialogOpen(false);
                    setEditingWorkout(null);
                    resetForm();
                  }}
                >
                  Cancel
                </Button>
                <Button type="submit">
                  {editingWorkout ? "Update" : "Create"} Workout
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <p className="text-sm text-muted-foreground">Loading workouts...</p>
        </div>
      ) : workouts.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-sm text-muted-foreground mb-4">
              No workouts yet. Start tracking your fitness journey!
            </p>
            <Button onClick={() => setIsDialogOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Add Your First Workout
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {allWorkouts.length} workout{allWorkouts.length !== 1 ? "s" : ""} total
              {allWorkouts.length > displayLimit && ` (showing ${displayLimit})`}
            </p>
            <div className="flex gap-2">
              <select
                className="h-9 rounded-md border border-input bg-background px-3 text-sm"
                onChange={(e) => {
                  const sorted = [...allWorkouts];
                  if (e.target.value === "date-desc") {
                    sorted.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
                  } else if (e.target.value === "date-asc") {
                    sorted.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
                  } else if (e.target.value === "type") {
                    sorted.sort((a, b) => a.type.localeCompare(b.type));
                  }
                  setAllWorkouts(sorted);
                  setWorkouts(sorted.slice(0, displayLimit));
                }}
              >
                <option value="date-desc">Newest First</option>
                <option value="date-asc">Oldest First</option>
                <option value="type">By Type</option>
              </select>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {workouts.map((workout) => (
            <Card key={workout.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-lg">{workout.name}</CardTitle>
                    <CardDescription>
                      {new Date(workout.date).toLocaleDateString()}
                    </CardDescription>
                  </div>
                  <Badge variant="secondary">{workout.type}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Duration</span>
                  <span className="font-medium">{workout.duration} min</span>
                </div>
                {workout.calories && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Calories</span>
                    <span className="font-medium">{workout.calories} kcal</span>
                  </div>
                )}
                {workout.notes && (
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {workout.notes}
                  </p>
                )}
                <div className="flex gap-2 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => handleEdit(workout)}
                  >
                    <Edit className="mr-2 h-3 w-3" />
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => handleDelete(workout.id)}
                  >
                    <Trash2 className="mr-2 h-3 w-3" />
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        {allWorkouts.length > displayLimit && (
          <div className="flex justify-center pt-4">
            <Button
              variant="outline"
              onClick={() => setDisplayLimit(displayLimit + 12)}
            >
              Load More ({allWorkouts.length - displayLimit} remaining)
            </Button>
          </div>
        )}
        </div>
      )}
    </div>
  );
}

