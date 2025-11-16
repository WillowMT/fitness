import { Bell } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { AuthWrapper } from "@/components/auth-wrapper";
import { DashboardLayout } from "@/components/dashboard-layout";
import { getCurrentUser } from "@/lib/auth";
import { HighlightsContent } from "@/components/highlights-content";

export const revalidate = 60; // Revalidate every 60 seconds, but also on-demand via revalidatePath

export default async function Home() {
  return (
    <AuthWrapper>
      <DashboardLayout>
        <DashboardContent />
      </DashboardLayout>
    </AuthWrapper>
  );
}

async function DashboardContent() {
  const user = await getCurrentUser();
  const displayName = user?.name || user?.username || "User";

  return (
    <>
      <Header displayName={displayName} />
      <HighlightsContent />
    </>
  );
}

function Header({ displayName }: { displayName: string }) {
  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <header className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <SidebarTrigger className="md:hidden" />
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-slate-900 lg:text-2xl">
            Today&apos;s Highlights
          </h1>
          <p className="text-xs text-slate-400 lg:text-sm">
            All your activity in one place
          </p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          size="icon"
          className="h-9 w-9 rounded-full"
        >
          <Bell className="h-4 w-4" />
        </Button>
        <div className="hidden items-center gap-3 sm:flex">
          <div className="text-right">
            <div className="text-sm font-semibold">{displayName}</div>
            <div className="text-xs text-slate-400">Premium Member</div>
          </div>
          <Avatar className="h-9 w-9">
            <AvatarFallback className="text-xs font-semibold">
              {initials}
            </AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
