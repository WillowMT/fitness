import { AuthWrapper } from "@/components/auth-wrapper";
import { DashboardLayout } from "@/components/dashboard-layout";
import { SidebarTrigger } from "@/components/ui/sidebar";

export default function WorkoutsPage() {
  return (
    <AuthWrapper>
      <DashboardLayout>
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <SidebarTrigger className="md:hidden" />
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">Workouts</h1>
              <p className="text-sm text-muted-foreground">
                Plan and review your workouts here. You can wire this page up to your
                workout data or routines next.
              </p>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </AuthWrapper>
  );
}


