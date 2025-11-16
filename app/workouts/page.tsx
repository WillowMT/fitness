import { AuthWrapper } from "@/components/auth-wrapper";
import { DashboardLayout } from "@/components/dashboard-layout";
import { WorkoutsContent } from "@/components/workouts-content";

export default function WorkoutsPage() {
  return (
    <AuthWrapper>
      <DashboardLayout>
        <WorkoutsContent />
      </DashboardLayout>
    </AuthWrapper>
  );
}


