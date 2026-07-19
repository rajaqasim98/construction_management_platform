import type { Metadata } from "next";
import {
  FolderKanban,
  Users,
  TrendingUp,
  AlertCircle,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  Circle,
  Building2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Dashboard",
};

const stats = [
  {
    label: "Active Projects",
    value: "12",
    change: "+2 this month",
    trend: "up",
    icon: FolderKanban,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    label: "Team Members",
    value: "48",
    change: "+5 this week",
    trend: "up",
    icon: Users,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    label: "On-Track",
    value: "83%",
    change: "+4% vs last month",
    trend: "up",
    icon: TrendingUp,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
  },
  {
    label: "Issues Open",
    value: "7",
    change: "-3 this week",
    trend: "down",
    icon: AlertCircle,
    color: "text-orange-500",
    bg: "bg-orange-500/10",
  },
];

const recentActivity = [
  {
    id: 1,
    type: "completed",
    text: "Foundation inspection passed",
    project: "Tower A – Level 3",
    time: "2h ago",
    icon: CheckCircle2,
    iconColor: "text-emerald-500",
  },
  {
    id: 2,
    type: "progress",
    text: "Concrete pour scheduled",
    project: "Retail Block – Phase 2",
    time: "4h ago",
    icon: Clock,
    iconColor: "text-primary",
  },
  {
    id: 3,
    type: "open",
    text: "Material delivery delayed",
    project: "Highway Extension – Lot 7",
    time: "6h ago",
    icon: Circle,
    iconColor: "text-orange-400",
  },
  {
    id: 4,
    type: "completed",
    text: "Safety briefing conducted",
    project: "Residential Complex – Block B",
    time: "1d ago",
    icon: CheckCircle2,
    iconColor: "text-emerald-500",
  },
  {
    id: 5,
    type: "progress",
    text: "Electrical wiring commenced",
    project: "Office Campus – Building 2",
    time: "1d ago",
    icon: Clock,
    iconColor: "text-primary",
  },
];

const projects = [
  { name: "Tower A – Phase 3", status: "On Track", progress: 72, due: "Sep 15" },
  { name: "Retail Block", status: "At Risk", progress: 41, due: "Aug 30" },
  { name: "Highway Extension", status: "On Track", progress: 88, due: "Oct 02" },
  { name: "Residential Complex", status: "Delayed", progress: 25, due: "Nov 10" },
];

function ProgressBar({ value }: { value: number }) {
  return (
    <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
      <div
        className="h-full bg-primary rounded-full transition-all"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    "On Track": "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    "At Risk": "bg-orange-500/10 text-orange-600 dark:text-orange-400",
    Delayed: "bg-destructive/10 text-destructive",
  };
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium ${colors[status] ?? "bg-muted text-muted-foreground"}`}
    >
      {status}
    </span>
  );
}

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ companySlug: string }>;
}) {
  const { companySlug } = await params;
  const companyName =
    companySlug.charAt(0).toUpperCase() + companySlug.slice(1);

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Good morning 👋
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Here's what's happening at{" "}
            <span className="font-medium text-foreground">{companyName} Construction</span>{" "}
            today.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground bg-muted/60 border border-border rounded-md px-2.5 py-1.5">
            <Building2 className="w-3.5 h-3.5 text-primary" />
            <span className="font-medium">{companySlug}</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="border-border hover:border-primary/30 transition-colors">
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      {stat.label}
                    </p>
                    <p className="text-2xl font-bold mt-1.5 text-foreground">
                      {stat.value}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                      <ArrowUpRight
                        className={`w-3 h-3 ${stat.trend === "up" ? "text-emerald-500" : "text-destructive rotate-90"}`}
                      />
                      {stat.change}
                    </p>
                  </div>
                  <div className={`p-2.5 rounded-lg ${stat.bg} shrink-0`}>
                    <Icon className={`w-4 h-4 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Bottom Grid: Projects + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Projects Table */}
        <Card className="lg:col-span-3 border-border">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-semibold">Active Projects</CardTitle>
              <button className="text-xs text-primary hover:underline font-medium">
                View all →
              </button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border">
              {projects.map((project) => (
                <div key={project.name} className="flex items-center gap-4 px-6 py-3.5 hover:bg-muted/30 transition-colors">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{project.name}</p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <ProgressBar value={project.progress} />
                      <span className="text-xs text-muted-foreground shrink-0">{project.progress}%</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    <StatusBadge status={project.status} />
                    <span className="text-[11px] text-muted-foreground">{project.due}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Activity Feed */}
        <Card className="lg:col-span-2 border-border">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-semibold">Recent Activity</CardTitle>
              <button className="text-xs text-primary hover:underline font-medium">
                View all →
              </button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border">
              {recentActivity.map((activity) => {
                const Icon = activity.icon;
                return (
                  <div key={activity.id} className="flex items-start gap-3 px-5 py-3 hover:bg-muted/30 transition-colors">
                    <Icon className={`w-4 h-4 mt-0.5 shrink-0 ${activity.iconColor}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-foreground leading-snug">
                        {activity.text}
                      </p>
                      <p className="text-[11px] text-muted-foreground mt-0.5 truncate">
                        {activity.project}
                      </p>
                    </div>
                    <span className="text-[11px] text-muted-foreground shrink-0 mt-0.5">
                      {activity.time}
                    </span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
