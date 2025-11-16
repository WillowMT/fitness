import { AuthWrapper } from "@/components/auth-wrapper";

export default function ProfilePage() {
    return (
        <AuthWrapper>
            <main className="flex min-h-screen items-center justify-center px-4 py-8">
                <div className="w-full max-w-3xl space-y-3">
                    <h1 className="text-2xl font-semibold tracking-tight">Profile</h1>
                    <p className="text-sm text-muted-foreground">
                        Manage your personal information, goals, and preferences here.
                    </p>
                </div>
            </main>
        </AuthWrapper>
    );
}


