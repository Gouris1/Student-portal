import {
  BookOpen,
  CalendarDays,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Medal,
  Settings,
  Star,
} from "lucide-react";

import { Link, useLocation, useNavigate } from "react-router-dom";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar";

const menuItems = [
  { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard, },
  { label: "Courses", path: "/courses", icon: BookOpen, },
  { label: "Assignments", path: "/assignments", icon: ClipboardList, },
  { label: "Attendance", path: "/attendance", icon: CalendarDays, },
  { label: "Results", path: "/results", icon: Medal, },
  { label: "Settings", path: "/settings", icon: Settings, },
];

export default function AppSidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <Sidebar
      collapsible="icon"
      className="student-sidebar"
    >
      <SidebarHeader className="sidebar-header">
        <div className="sidebar-brand">
          <div className="brand-icon">
            <Star size={23} />
          </div>
          <div className="brand-copy">
            <h2>Student Portal</h2>
            <p>Academic Dashboard</p>
          </div>
        </div>
        <SidebarTrigger
          className="sidebar-toggle"
          title="Close sidebar"
        />
      </SidebarHeader>
      <SidebarSeparator />
      <SidebarContent className="sidebar-content">
        <SidebarGroup className="p-0">
          <SidebarGroupContent>
            <SidebarMenu className="portal-menu">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive =
                  location.pathname === item.path;
                return (
                  <SidebarMenuItem key={item.label}>
                    <SidebarMenuButton
                      asChild
                      tooltip={item.label}
                      className={`portal-menu-button ${
                        isActive ? "active-menu" : ""
                      }`}
                    >
                      <Link to={item.path}>
                        <Icon />
                        <span>{item.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="sidebar-footer">
        <div className="profile-card">
          <div className="profile-avatar">
            <Star size={20} />
          </div>
          <div className="profile-copy">
            <strong>Gouri Sharma</strong>
            <p>BCA - 6th</p>
          </div>
          <button
            onClick={handleLogout}
            className="logout-icon"
            title="Logout"
          >
            <LogOut size={19} />
          </button>
        </div>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}