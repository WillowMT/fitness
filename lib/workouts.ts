import { getRedisClient } from "./redis";
import { getCurrentUser } from "./auth";

const REDIS_PREFIX = "fitness";

export interface Workout {
  id: string;
  userId: string;
  name: string;
  type: string;
  duration: number; // in minutes
  calories?: number;
  notes?: string;
  date: string; // ISO date string
  exercises?: Exercise[];
}

export interface Exercise {
  name: string;
  sets?: number;
  reps?: number;
  weight?: number;
  duration?: number;
}

export async function createWorkout(workout: Omit<Workout, "id" | "userId">) {
  const user = await getCurrentUser();
  if (!user) throw new Error("Unauthorized");

  const workoutId = crypto.randomUUID();
  const fullWorkout: Workout = {
    ...workout,
    id: workoutId,
    userId: user.username,
  };

  const redis = await getRedisClient();
  await redis.set(
    `${REDIS_PREFIX}:workout:${workoutId}`,
    JSON.stringify(fullWorkout)
  );
  
  // Add to user's workout list
  await redis.sAdd(`${REDIS_PREFIX}:user:${user.username}:workouts`, workoutId);
  
  // Add to date index for quick lookup
  const dateKey = workout.date.split("T")[0];
  await redis.sAdd(`${REDIS_PREFIX}:workouts:date:${dateKey}`, workoutId);

  return fullWorkout;
}

export async function getWorkout(workoutId: string): Promise<Workout | null> {
  const user = await getCurrentUser();
  if (!user) throw new Error("Unauthorized");

  const redis = await getRedisClient();
  const workoutData = await redis.get(`${REDIS_PREFIX}:workout:${workoutId}`);
  if (!workoutData) return null;

  const workout = JSON.parse(workoutData) as Workout;
  if (workout.userId !== user.username) return null;

  return workout;
}

export async function getUserWorkouts(
  limit = 50
): Promise<Workout[]> {
  const user = await getCurrentUser();
  if (!user) return [];

  const redis = await getRedisClient();
  const workoutIds = await redis.sMembers(
    `${REDIS_PREFIX}:user:${user.username}:workouts`
  );

  const workouts: Workout[] = [];
  for (const id of workoutIds.slice(0, limit)) {
    const workoutData = await redis.get(`${REDIS_PREFIX}:workout:${id}`);
    if (workoutData) {
      workouts.push(JSON.parse(workoutData) as Workout);
    }
  }

  return workouts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export async function updateWorkout(
  workoutId: string,
  updates: Partial<Omit<Workout, "id" | "userId">>
) {
  const workout = await getWorkout(workoutId);
  if (!workout) throw new Error("Workout not found");

  const updatedWorkout: Workout = { ...workout, ...updates };
  const redis = await getRedisClient();
  await redis.set(
    `${REDIS_PREFIX}:workout:${workoutId}`,
    JSON.stringify(updatedWorkout)
  );

  return updatedWorkout;
}

export async function deleteWorkout(workoutId: string) {
  const workout = await getWorkout(workoutId);
  if (!workout) throw new Error("Workout not found");

  const redis = await getRedisClient();
  await redis.del(`${REDIS_PREFIX}:workout:${workoutId}`);
  await redis.sRem(
    `${REDIS_PREFIX}:user:${workout.userId}:workouts`,
    workoutId
  );

  const dateKey = workout.date.split("T")[0];
  await redis.sRem(`${REDIS_PREFIX}:workouts:date:${dateKey}`, workoutId);
}

