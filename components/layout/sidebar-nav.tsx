"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import logo from "@/public/logo.svg";
import {
  isActivePath,
  mainNavigation,
  settingsNavigation,
  type NavItem,
} from "@/lib/navigation";
import { cn } from "@/lib/utils";

function SidebarLink({ item, onNavigate }: { item: NavItem; onNavigate?: () => void }) {
  const active = isActivePath(usePathname(), item.href);
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium outline-none hover:bg-sidebar-accent/60 focus-visible:ring-2 focus-visible:ring-sidebar-ring",
        active && "bg-sidebar-accent text-sidebar-accent-foreground",
      )}
    >
      <Icon className="size-4 shrink-0" aria-hidden />
      {item.title}
    </Link>
  );
}

/** Sidebar contents, shared by the desktop sidebar and the mobile menu. */
export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <div className="flex h-16 items-center gap-2.5 px-5">
        <Image src={logo} alt="" width={30} height={30} unoptimized />
        <span className="text-base font-semibold text-sidebar-accent-foreground">
          AdminFlow AI
        </span>
      </div>
      <nav aria-label="Main" className="flex flex-1 flex-col gap-0.5 overflow-y-auto px-3 py-2">
        {mainNavigation.map((item) => (
          <SidebarLink key={item.href} item={item} onNavigate={onNavigate} />
        ))}
        <div className="mt-auto border-t border-sidebar-border pt-2">
          <SidebarLink item={settingsNavigation} onNavigate={onNavigate} />
        </div>
      </nav>
    </div>
  );
}
