import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { getRedisClient } from "./redis";

const SESSION_EXPIRY = 60 * 60 * 24 * 7; // 7 days
const REDIS_PREFIX = "fitness";

export interface User {
  username: string;
  passwordHash: string;
  name?: string;
}

export async function createUser(
  username: string,
  password: string,
  name?: string
): Promise<User> {
  const passwordHash = await bcrypt.hash(password, 10);
  const user: User = {
    username,
    passwordHash,
    name,
  };

  const redis = await getRedisClient();
  await redis.set(`${REDIS_PREFIX}:user:${username}`, JSON.stringify(user));
  return user;
}

export async function getUser(username: string): Promise<User | null> {
  const redis = await getRedisClient();
  const userData = await redis.get(`${REDIS_PREFIX}:user:${username}`);
  if (!userData) return null;
  return JSON.parse(userData) as User;
}

export async function verifyPassword(
  username: string,
  password: string
): Promise<boolean> {
  const user = await getUser(username);
  if (!user) return false;
  return bcrypt.compare(password, user.passwordHash);
}

export async function createSession(username: string): Promise<string> {
  const sessionId = crypto.randomUUID();
  const redis = await getRedisClient();
  await redis.setEx(
    `${REDIS_PREFIX}:session:${sessionId}`,
    SESSION_EXPIRY,
    username
  );
  return sessionId;
}

export async function getSession(
  sessionId: string
): Promise<string | null> {
  const redis = await getRedisClient();
  return redis.get(`${REDIS_PREFIX}:session:${sessionId}`);
}

export async function deleteSession(sessionId: string): Promise<void> {
  const redis = await getRedisClient();
  await redis.del(`${REDIS_PREFIX}:session:${sessionId}`);
}

export async function getCurrentUser(): Promise<User | null> {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get("session")?.value;
  if (!sessionId) return null;

  const username = await getSession(sessionId);
  if (!username) return null;

  return getUser(username);
}

