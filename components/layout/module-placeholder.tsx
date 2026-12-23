import Link from "next/link";

import { Button } from "@/components/ui/button";

interface ModulePlaceholderProps {
  title: string;
  description: string;
  planned: string[];
}

/** Stand-in for a page whose module has not been built yet. */
export function ModulePlaceholder({ title, description, planned }: ModulePlaceholderProps) {
  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      <p className="mt-2 text-muted-foreground">{description}</p>
      <div className="mt-8 border-l-4 border-primary pl-5">
        <h2 className="font-semibold">This page isn&apos;t built yet</h2>
        <p className="mt-1 text-sm text-muted-foreground">When it is, you&apos;ll be able to:</p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm">
          {planned.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <Button asChild variant="outline" className="mt-8">
        <Link href="/">Back to dashboard</Link>
      </Button>
    </div>
  );
}
