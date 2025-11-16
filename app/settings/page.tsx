import { AuthWrapper } from "@/components/auth-wrapper";
import { DashboardLayout } from "@/components/dashboard-layout";
import { SettingsContent } from "@/components/settings-content";

export default function SettingsPage() {
  return (
    <AuthWrapper>
      <DashboardLayout>
        <SettingsContent />
      </DashboardLayout>
    </AuthWrapper>
  );
}
