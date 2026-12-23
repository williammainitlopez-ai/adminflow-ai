"use client";

import { usePathname } from "next/navigation";

import { DemoIndicator } from "@/components/layout/demo-indicator";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { findNavItem } from "@/lib/navigation";

export function AppHeader({ demoMode }: { demoMode: boolean }) {
  const title = findNavItem(usePathname())?.title ?? "AdminFlow AI";
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b bg-background px-4 sm:px-6 lg:px-8">
      <MobileNav />
      <p className="truncate text-sm font-medium text-muted-foreground">{title}</p>
      <div className="ml-auto flex h-full items-center gap-2 sm:gap-4">
        {demoMode && <DemoIndicator />}
        <ThemeToggle />
      </div>
    </header>
  );
}
