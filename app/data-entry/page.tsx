import { AuthWrapper } from "@/components/auth-wrapper";
import { DashboardLayout } from "@/components/dashboard-layout";
import { DataEntryContent } from "@/components/data-entry-content";

export const revalidate = 60; // Revalidate every 60 seconds, but also on-demand via revalidatePath

export default function DataEntryPage() {
  return (
    <AuthWrapper>
      <DashboardLayout>
        <DataEntryContent />
      </DashboardLayout>
    </AuthWrapper>
  );
}

