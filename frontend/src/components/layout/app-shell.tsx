import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";
import { TooltipProvider } from "@/components/ui/tooltip";

interface AppShellProps {
  children: React.ReactNode;
  companySlug: string;
  companyName: string;
  pageTitle?: string;
}

export function AppShell({
  children,
  companySlug,
  companyName,
  pageTitle,
}: AppShellProps) {
  return (
    <TooltipProvider delay={0}>
      <div className="flex h-screen overflow-hidden bg-background">
        {/* Sidebar */}
        <Sidebar companySlug={companySlug} companyName={companyName} />

        {/* Main content */}
        <div className="flex flex-col flex-1 overflow-hidden min-w-0">
          <Topbar companySlug={companySlug} pageTitle={pageTitle} />
          <main className="flex-1 overflow-y-auto scrollbar-thin">
            {children}
          </main>
        </div>
      </div>
    </TooltipProvider>
  );
}
