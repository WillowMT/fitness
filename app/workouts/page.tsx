import { AuthWrapper } from "@/components/auth-wrapper";
import { DashboardLayout } from "@/components/dashboard-layout";
import { WorkoutsContent } from "@/components/workouts-content";

export const revalidate = 60; // Revalidate every 60 seconds, but also on-demand via revalidatePath

export default function WorkoutsPage() {
  return (
    <AuthWrapper>
      <DashboardLayout>
        <WorkoutsContent />
      </DashboardLayout>
    </AuthWrapper>
  );
}


