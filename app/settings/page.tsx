import { AuthWrapper } from "@/components/auth-wrapper";

export default function SettingsPage() {
  return (
    <AuthWrapper>
      <main className="flex min-h-screen items-center justify-center px-4 py-8">
        <div className="w-full max-w-3xl space-y-3">
          <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
          <p className="text-sm text-muted-foreground">
            Configure notifications, privacy, and app preferences here.
          </p>
        </div>
      </main>
    </AuthWrapper>
  );
}


