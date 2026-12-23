import "@fontsource-variable/public-sans/wght.css";
import "./globals.css";

import type { Metadata } from "next";

import { ThemeProvider } from "@/components/layout/theme-provider";

export const metadata: Metadata = {
  title: { default: "AdminFlow AI", template: "%s | AdminFlow AI" },
  description: "Email, calendar, tasks and documents for administrative teams, in one place.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
