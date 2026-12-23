"use client";

import { Button } from "@/components/ui/button";

export default function WorkspaceError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-semibold tracking-tight">This page couldn&apos;t load</h1>
      <p className="mt-2 text-muted-foreground">
        Try again. If it keeps happening, the terminal running the app shows the cause.
      </p>
      <Button onClick={() => retry()} className="mt-6">
        Try again
      </Button>
    </div>
  );
}
