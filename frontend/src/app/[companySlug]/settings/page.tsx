import type { Metadata } from "next";
import { Settings, Building2, Bell, Shield, Database } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const metadata: Metadata = { title: "Settings" };

const settingsSections = [
  {
    id: "workspace",
    title: "Workspace",
    description: "Manage your company workspace settings",
    icon: Building2,
  },
  {
    id: "notifications",
    title: "Notifications",
    description: "Configure notification preferences",
    icon: Bell,
  },
  {
    id: "security",
    title: "Security",
    description: "Authentication and access control",
    icon: Shield,
  },
  {
    id: "integrations",
    title: "Integrations",
    description: "Connect third-party services",
    icon: Database,
  },
];

export default async function SettingsPage({
  params,
}: {
  params: Promise<{ companySlug: string }>;
}) {
  const { companySlug } = await params;
  const companyName = companySlug.charAt(0).toUpperCase() + companySlug.slice(1);

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <Settings className="w-5 h-5 text-primary" />
          Settings
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Manage your workspace configuration and preferences.
        </p>
      </div>

      {/* Workspace Profile */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Building2 className="w-4 h-4 text-primary" />
            Workspace Profile
          </CardTitle>
          <CardDescription className="text-xs">
            Update your workspace name and public-facing details.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="company-name" className="text-xs font-medium">Company Name</Label>
              <Input
                id="company-name"
                defaultValue={`${companyName} Construction`}
                className="h-9 text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="workspace-slug" className="text-xs font-medium">Workspace URL</Label>
              <div className="flex items-center h-9 rounded-md border border-input bg-muted/40 px-3 text-sm gap-1">
                <span className="text-muted-foreground text-xs">keystone.build/</span>
                <span className="font-medium text-foreground">{companySlug}</span>
              </div>
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="company-description" className="text-xs font-medium">Description</Label>
            <Input
              id="company-description"
              placeholder="A brief description of your company..."
              className="h-9 text-sm"
            />
          </div>
          <div className="flex justify-end pt-1">
            <Button size="sm">Save Changes</Button>
          </div>
        </CardContent>
      </Card>

      {/* Settings Navigation Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {settingsSections.slice(1).map((section) => {
          const Icon = section.icon;
          return (
            <Card
              key={section.id}
              className="border-border cursor-pointer hover:border-primary/30 hover:bg-muted/30 transition-colors"
            >
              <CardContent className="p-4 flex items-start gap-3">
                <div className="p-2 rounded-md bg-primary/10 shrink-0">
                  <Icon className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{section.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{section.description}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Danger Zone */}
      <Card className="border-destructive/30">
        <CardHeader>
          <CardTitle className="text-sm font-semibold text-destructive">Danger Zone</CardTitle>
          <CardDescription className="text-xs">
            These actions are irreversible. Please proceed with caution.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between py-2">
            <div>
              <p className="text-sm font-medium">Delete Workspace</p>
              <p className="text-xs text-muted-foreground">
                Permanently delete this workspace and all its data.
              </p>
            </div>
            <Button variant="destructive" size="sm">
              Delete
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
