import {
  BarChart3,
  Building2,
  CalendarDays,
  FileText,
  LayoutDashboard,
  ListChecks,
  Mail,
  Settings,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
}

export const mainNavigation: NavItem[] = [
  { title: "Dashboard", href: "/", icon: LayoutDashboard },
  { title: "Email", href: "/email", icon: Mail },
  { title: "Calendar", href: "/calendar", icon: CalendarDays },
  { title: "Tasks", href: "/tasks", icon: ListChecks },
  { title: "Departments", href: "/departments", icon: Building2 },
  { title: "Documents", href: "/documents", icon: FileText },
  { title: "Reports", href: "/reports", icon: BarChart3 },
  { title: "Assistant", href: "/assistant", icon: Sparkles },
];

export const settingsNavigation: NavItem = {
  title: "Settings",
  href: "/settings",
  icon: Settings,
};

export function isActivePath(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function findNavItem(pathname: string): NavItem | undefined {
  return [...mainNavigation, settingsNavigation].find((item) =>
    isActivePath(pathname, item.href),
  );
}
