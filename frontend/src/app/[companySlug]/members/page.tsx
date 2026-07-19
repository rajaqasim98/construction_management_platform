import type { Metadata } from "next";
import { Users, Mail, MoreHorizontal, Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Team Members" };

const members = [
  { name: "John Doe", email: "admin@keystone.dev", role: "ADMIN", initials: "JD", active: true },
  { name: "Jane Smith", email: "member@keystone.dev", role: "MEMBER", initials: "JS", active: true },
  { name: "Carlos Rivera", email: "carlos@keystone.dev", role: "MANAGER", initials: "CR", active: true },
  { name: "Aisha Patel", email: "aisha@keystone.dev", role: "MEMBER", initials: "AP", active: false },
];

const roleColors: Record<string, string> = {
  ADMIN: "bg-primary/10 text-primary",
  MANAGER: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  MEMBER: "bg-muted text-muted-foreground",
  GUEST: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
};

export default function MembersPage() {
  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Team Members</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage your workspace members and their roles.</p>
        </div>
        <Button size="sm" className="gap-1.5">
          <Users className="w-3.5 h-3.5" />
          Invite Member
        </Button>
      </div>
      <Card className="border-border">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Users className="w-4 h-4 text-primary" />
            {members.length} Members
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-border">
            {members.map((member) => (
              <div key={member.email} className="flex items-center gap-4 px-6 py-4 hover:bg-muted/30 transition-colors">
                <Avatar className="w-9 h-9 shrink-0">
                  <AvatarFallback className="bg-primary/15 text-primary text-xs font-bold">
                    {member.initials}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-foreground">{member.name}</p>
                    {!member.active && (
                      <span className="text-[10px] text-muted-foreground bg-muted rounded-full px-1.5 py-0.5">Inactive</span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                    <Mail className="w-3 h-3" /> {member.email}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full ${roleColors[member.role]}`}>
                    <Shield className="w-3 h-3" />
                    {member.role}
                  </span>
                  <Button variant="ghost" size="icon" className="w-7 h-7 text-muted-foreground">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
