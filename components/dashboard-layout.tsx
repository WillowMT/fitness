import {
  Sidebar as AppSidebar,
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar";
import { SidebarNav } from "@/components/sidebar-nav";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <SidebarProvider>
      <AppSidebar collapsible="icon" variant="inset">
        <SidebarNav />
      </AppSidebar>

      <SidebarInset className="min-h-screen">
        <main className="mx-auto flex h-full w-full flex-1 flex-col gap-4 px-4 py-4 lg:px-6 lg:py-6">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

