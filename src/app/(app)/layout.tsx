import { AppShell } from "@/components/layout/app-shell";
import { Toaster } from "sonner";

export default function AppGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppShell>
      {children}
      <Toaster richColors position="top-right" />
    </AppShell>
  );
}
