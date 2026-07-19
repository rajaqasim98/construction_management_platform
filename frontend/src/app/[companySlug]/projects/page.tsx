import type { Metadata } from "next";
import { FolderKanban, Plus, Search, MoreHorizontal } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const metadata: Metadata = { title: "Projects" };

const projects = [
  { name: "Tower A – Phase 3", client: "Apex Developers", status: "On Track", progress: 72, budget: "$4.2M", team: 8 },
  { name: "Retail Block East", client: "Metro Holdings", status: "At Risk", progress: 41, budget: "$1.8M", team: 5 },
  { name: "Highway Extension Lot 7", client: "City Authority", status: "On Track", progress: 88, budget: "$12.5M", team: 15 },
  { name: "Residential Complex B", client: "GreenBuild Inc.", status: "Delayed", progress: 25, budget: "$6.1M", team: 11 },
  { name: "Office Campus – Bldg 2", client: "Tech Ventures", status: "On Track", progress: 60, budget: "$3.7M", team: 7 },
];

const statusColors: Record<string, string> = {
  "On Track": "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  "At Risk": "bg-orange-500/10 text-orange-600 dark:text-orange-400",
  "Delayed": "bg-destructive/10 text-destructive",
};

export default function ProjectsPage() {
  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Projects</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {projects.length} active projects across your portfolio.
          </p>
        </div>
        <Button size="sm" className="gap-1.5">
          <Plus className="w-3.5 h-3.5" />
          New Project
        </Button>
      </div>

      {/* Search + Filter */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
          <Input placeholder="Search projects..." className="pl-9 h-9 text-sm" />
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {projects.map((project) => (
          <Card key={project.name} className="border-border hover:border-primary/30 hover:shadow-sm transition-all cursor-pointer">
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2.5 min-w-0">
                  <div className="p-1.5 rounded-md bg-primary/10 shrink-0 mt-0.5">
                    <FolderKanban className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <CardTitle className="text-sm font-semibold leading-snug truncate">
                      {project.name}
                    </CardTitle>
                    <p className="text-xs text-muted-foreground mt-0.5">{project.client}</p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" className="w-6 h-6 text-muted-foreground shrink-0 -mt-0.5">
                  <MoreHorizontal className="w-3.5 h-3.5" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {/* Progress */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-[11px] text-muted-foreground font-medium">Progress</span>
                  <span className="text-[11px] font-semibold text-foreground">{project.progress}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>

              {/* Meta */}
              <div className="flex items-center justify-between pt-0.5">
                <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${statusColors[project.status]}`}>
                  {project.status}
                </span>
                <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
                  <span>{project.budget}</span>
                  <span>{project.team} members</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {/* Add New Project Card */}
        <Card className="border-dashed border-2 border-border hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer flex items-center justify-center min-h-[160px]">
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <div className="p-3 rounded-full bg-muted/60">
              <Plus className="w-5 h-5" />
            </div>
            <p className="text-sm font-medium">New Project</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
