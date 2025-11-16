import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";

export async function AuthWrapper({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return <>{children}</>;
}

