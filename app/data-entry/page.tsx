import { AuthWrapper } from "@/components/auth-wrapper";
import { DashboardLayout } from "@/components/dashboard-layout";
import { DataEntryContent } from "@/components/data-entry-content";

export default function DataEntryPage() {
  return (
    <AuthWrapper>
      <DashboardLayout>
        <DataEntryContent />
      </DashboardLayout>
    </AuthWrapper>
  );
}

