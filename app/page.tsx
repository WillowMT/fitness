import Link from "next/link";
import { Bell, Dumbbell, LogOut, Settings, User, Waves, Zap } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import {
  Sidebar as AppSidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { AuthWrapper } from "@/components/auth-wrapper";
import { getCurrentUser } from "@/lib/auth";
import { LogoutButton } from "@/components/logout-button";

const highlights = [
  { label: "Steps", value: "6485", unit: "Steps", icon: Waves },
  { label: "Energy Burned", value: "1425", unit: "Kilocalories", icon: Zap },
  { label: "Heart Rate", value: "125", unit: "Beats Per Minute", icon: HeartIcon },
  { label: "Sleep Time", value: "8:15", unit: "Hours", icon: MoonIcon },
  { label: "Food Intake", value: "2115", unit: "Kilocalories", icon: ForkIcon },
  { label: "Liquid Intake", value: "3.5", unit: "Liters", icon: DropletIcon },
] as const;

const tasks = [
  {
    id: 1,
    title: "Start Workout",
    time: "7:00 AM",
    date: "26.08.2020",
    done: true,
  },
  {
    id: 2,
    title: "Drink Water",
    time: "8:00 AM",
    date: "26.08.2020",
    done: false,
  },
  {
    id: 3,
    title: "Cook Breakfast",
    time: "9:00 AM",
    date: "26.08.2020",
    done: false,
  },
] as const;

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

export default async function Home() {
  return (
    <AuthWrapper>
      <DashboardContent />
    </AuthWrapper>
  );
}

async function DashboardContent() {
  const user = await getCurrentUser();
  const displayName = user?.name || user?.username || "User";

  return (
    <SidebarProvider>
      <AppSidebar collapsible="icon" variant="inset">
        <SidebarHeader>
          <div className="flex items-center gap-2 px-1">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
              <Dumbbell className="h-4 w-4" />
            </div>
            <span className="text-base font-semibold tracking-tight">
              nobu
            </span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel className="text-[11px] uppercase tracking-wide">
              Menu
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild isActive tooltip="Dashboard">
                    <Link href="/">
                      <Waves className="h-4 w-4" />
                      <span>Dashboard</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild tooltip="Workouts">
                    <Link href="/workouts">
                      <Dumbbell className="h-4 w-4" />
                      <span>Workouts</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild tooltip="Profile">
                    <Link href="/profile">
                      <User className="h-4 w-4" />
                      <span>Profile</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild tooltip="Settings">
                    <Link href="/settings">
                      <Settings className="h-4 w-4" />
                      <span>Settings</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <LogoutButton />
        </SidebarFooter>
      </AppSidebar>

      <SidebarInset className="min-h-screen">
        <main className="mx-auto flex h-full w-full flex-1 flex-col gap-4 px-4 py-4 lg:px-6 lg:py-6">
          <Header displayName={displayName} />
          <Highlights />
        </main>
      </SidebarInset>
    </SidebarProvider>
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

function Highlights() {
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
        </CardContent>
      </Card>

      <div className="space-y-4 lg:space-y-6">
        <MonthlyProgress />
        <UpcomingTasks />
      </div>
    </div>
  );
}

function MonthlyProgress() {
  const percentage = 81;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-sm font-semibold">
            Monthly Progress
          </CardTitle>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 rounded-full"
        >
          <span className="text-xs">•••</span>
        </Button>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-3 pb-6 pt-2">
        <div className="relative flex h-40 w-40 items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-muted" />
          <div
            className="relative flex h-32 w-32 items-center justify-center rounded-full border-[10px] border-muted"
            style={{
              background:
                "conic-gradient(hsl(var(--primary)) 0deg, hsl(var(--primary)) 292deg, hsl(var(--muted)) 292deg)",
            }}
          >
            <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-background">
              <span className="text-xs text-muted-foreground">Move Goal</span>
              <span className="text-2xl font-semibold">
                {percentage}%
              </span>
            </div>
          </div>
        </div>
        <p className="text-center text-xs text-muted-foreground">
          You have achieved{" "}
          <span className="font-semibold">{percentage}%</span> of
          your move goal this month.
        </p>
      </CardContent>
    </Card>
  );
}

function UpcomingTasks() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-sm font-semibold">
            Upcoming Tasks
          </CardTitle>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 rounded-full"
        >
          <span className="text-xs">•••</span>
        </Button>
      </CardHeader>
      <CardContent className="space-y-3 pb-4">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="flex w-full items-center gap-3 rounded-2xl bg-muted/60 px-3 py-3 text-left transition hover:bg-muted"
          >
            <Checkbox
              checked={task.done}
              className="mt-0.5 h-4 w-4 rounded-full"
            />
            <div className="flex flex-1 items-center justify-between gap-3">
              <div>
                <div className="text-sm font-semibold">
                  {task.title}
                </div>
                <div className="text-[11px] text-muted-foreground">
                  {task.time} • {task.date}
                </div>
              </div>
              {task.done ? (
                <Badge
                  variant="secondary"
                  className="rounded-full text-[10px] font-medium"
                >
                  Done
                </Badge>
              ) : (
                <Badge
                  variant="secondary"
                  className="rounded-full text-[10px] font-medium"
                >
                  Next
                </Badge>
              )}
            </div>
          </div>
        ))}
        <Separator className="my-1" />
        <Button
          variant="ghost"
          size="sm"
          className="h-7 w-full justify-center text-xs font-medium"
        >
          View all tasks
        </Button>
      </CardContent>
    </Card>
  );
}
