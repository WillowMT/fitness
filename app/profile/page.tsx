import { AuthWrapper } from "@/components/auth-wrapper";
import { DashboardLayout } from "@/components/dashboard-layout";
import { ProfileContent } from "@/components/profile-content";

export default function ProfilePage() {
    return (
        <AuthWrapper>
            <DashboardLayout>
                <ProfileContent />
            </DashboardLayout>
        </AuthWrapper>
    );
}
