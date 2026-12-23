import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";

import { Badge } from "@/components/ui/badge";
import { getServiceStatuses } from "@/lib/integrations/status";

export const metadata: Metadata = { title: "Settings" };

async function ServiceList() {
  // Read the settings when the page is opened, not when the app is built.
  // The static demo has no server, so there it is read once, at build time.
  if (process.env.STATIC_DEMO !== "true") await connection();
  return (
    <ul className="divide-y border-y">
      {getServiceStatuses().map((service) => (
        <li key={service.id} className="flex items-start justify-between gap-4 py-4">
          <div>
            <p className="font-medium">{service.name}</p>
            <p className="text-sm text-muted-foreground">{service.purpose}</p>
          </div>
          <Badge variant={service.hasSettings ? "default" : "outline"}>
            {service.hasSettings ? "Settings added" : "Not set up"}
          </Badge>
        </li>
      ))}
    </ul>
  );
}

export default function SettingsPage() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
      <h2 className="mt-8 font-semibold">Services</h2>
      <p className="mt-1 mb-4 text-sm text-muted-foreground">
        Shows whether each service has its keys in .env.local. It doesn&apos;t check that the
        keys work, and signing in to these services isn&apos;t built yet.
      </p>
      <Suspense fallback={<p className="text-sm text-muted-foreground">Checking services…</p>}>
        <ServiceList />
      </Suspense>
    </div>
  );
}
