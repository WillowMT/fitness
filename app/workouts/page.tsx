import { AuthWrapper } from "@/components/auth-wrapper";

export default function WorkoutsPage() {
  return (
    <AuthWrapper>
      <main className="flex min-h-screen items-center justify-center px-4 py-8">
        <div className="w-full max-w-3xl space-y-3">
          <h1 className="text-2xl font-semibold tracking-tight">Workouts</h1>
          <p className="text-sm text-muted-foreground">
            Plan and review your workouts here. You can wire this page up to your
            workout data or routines next.
          </p>
        </div>
      </main>
    </AuthWrapper>
  );
}


