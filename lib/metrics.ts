import { getRedisClient } from "./redis";
import { getCurrentUser } from "./auth";

const REDIS_PREFIX = "fitness";

export interface DailyMetrics {
  userId: string;
  date: string; // YYYY-MM-DD format
  steps?: number;
  energyBurned?: number; // in kilocalories
  heartRate?: number; // beats per minute
  sleepTime?: string; // "H:MM" format
  foodIntake?: number; // in kilocalories
  liquidIntake?: number; // in liters
}

export async function saveDailyMetrics(metrics: Omit<DailyMetrics, "userId">) {
  const user = await getCurrentUser();
  if (!user) throw new Error("Unauthorized");

  const fullMetrics: DailyMetrics = {
    ...metrics,
    userId: user.username,
  };

  const redis = await getRedisClient();
  await redis.set(
    `${REDIS_PREFIX}:metrics:${user.username}:${metrics.date}`,
    JSON.stringify(fullMetrics)
  );

  return fullMetrics;
}

export async function getDailyMetrics(
  date: string
): Promise<DailyMetrics | null> {
  const user = await getCurrentUser();
  if (!user) return null;

  const redis = await getRedisClient();
  const metricsData = await redis.get(
    `${REDIS_PREFIX}:metrics:${user.username}:${date}`
  );

  if (!metricsData) return null;
  return JSON.parse(metricsData) as DailyMetrics;
}

export async function getTodayMetrics(): Promise<DailyMetrics | null> {
  const today = new Date().toISOString().split("T")[0];
  return getDailyMetrics(today);
}

export async function getRecentMetrics(
  days = 7
): Promise<DailyMetrics[]> {
  const user = await getCurrentUser();
  if (!user) return [];

  const redis = await getRedisClient();
  const metrics: DailyMetrics[] = [];
  const today = new Date();

  for (let i = 0; i < days; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split("T")[0];

    const metricsData = await redis.get(
      `${REDIS_PREFIX}:metrics:${user.username}:${dateStr}`
    );

    if (metricsData) {
      metrics.push(JSON.parse(metricsData) as DailyMetrics);
    }
  }

  return metrics;
}

