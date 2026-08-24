import type { CSSProperties } from "react";
import { Outlet } from "react-router-dom";
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import AppSidebar from "@/components/ui/appsidebar";
export default function MainLayout() {
  return (
    <TooltipProvider>
      <SidebarProvider style={{ "--sidebar-width": "230px" } as CSSProperties}>
        <AppSidebar />
        <SidebarInset className="student-page-inset">
          <Outlet />
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}
