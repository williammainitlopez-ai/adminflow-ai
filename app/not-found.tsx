import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-xl px-6 py-24">
      <h1 className="text-2xl font-semibold tracking-tight">This page doesn&apos;t exist</h1>
      <p className="mt-2 text-muted-foreground">Check the address, or start from the dashboard.</p>
      <Button asChild className="mt-6">
        <Link href="/">Go to dashboard</Link>
      </Button>
    </main>
  );
}
