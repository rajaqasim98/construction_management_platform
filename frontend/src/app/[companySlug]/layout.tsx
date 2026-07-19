import { AppShell } from "@/components/layout/app-shell";

interface WorkspaceLayoutProps {
  children: React.ReactNode;
  params: Promise<{ companySlug: string }>;
}

export default async function WorkspaceLayout({
  children,
  params,
}: WorkspaceLayoutProps) {
  const { companySlug } = await params;

  // In production: validate the companySlug against the DB, check user membership
  // For now, derive a display name from the slug
  const companyName =
    companySlug.charAt(0).toUpperCase() + companySlug.slice(1);

  return (
    <AppShell
      companySlug={companySlug}
      companyName={`${companyName} Construction`}
    >
      {children}
    </AppShell>
  );
}
