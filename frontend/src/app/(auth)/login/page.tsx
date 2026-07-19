import type { Metadata } from "next";
import Link from "next/link";
import { HardHat, ArrowRight, Building2, Shield, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const metadata: Metadata = {
  title: "Sign in — Keystone",
  description: "Sign in to your Keystone workspace",
};

const features = [
  { icon: Building2, text: "Multi-company workspace management" },
  { icon: Shield, text: "Enterprise-grade security & RBAC" },
  { icon: Zap, text: "Real-time project intelligence" },
];

export default function LoginPage() {
  return (
    <div className="flex min-h-screen">
      {/* Left Panel – Branding */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 bg-sidebar border-r border-border relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-primary/8 blur-3xl" />
        </div>

        {/* Logo */}
        <div className="relative flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary shadow-lg shadow-primary/30">
            <HardHat className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <span className="text-xl font-bold text-foreground tracking-tight">Keystone</span>
            <p className="text-xs text-muted-foreground font-medium">Construction OS</p>
          </div>
        </div>

        {/* Headline */}
        <div className="relative space-y-6">
          <h2 className="text-3xl font-bold text-foreground leading-tight">
            The Operating System
            <br />
            <span className="text-gradient">for Construction.</span>
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
            Unify your projects, teams, procurement, and finances in one powerful platform
            built for modern construction enterprises.
          </p>
          <div className="space-y-3">
            {features.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
                  <Icon className="w-3.5 h-3.5 text-primary" />
                </div>
                <span className="text-sm text-muted-foreground">{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <p className="relative text-xs text-muted-foreground">
          © {new Date().getFullYear()} Keystone Technologies Inc. All rights reserved.
        </p>
      </div>

      {/* Right Panel – Login Form */}
      <div className="flex flex-1 flex-col justify-center items-center px-6 py-12 lg:px-16">
        {/* Mobile Logo */}
        <div className="flex lg:hidden items-center gap-2.5 mb-10">
          <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-primary">
            <HardHat className="w-4.5 h-4.5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold tracking-tight">Keystone</span>
        </div>

        <div className="w-full max-w-sm space-y-8">
          {/* Header */}
          <div className="space-y-1.5">
            <h1 className="text-2xl font-bold tracking-tight">Welcome back</h1>
            <p className="text-sm text-muted-foreground">
              Sign in to your workspace to continue.
            </p>
          </div>

          {/* Form */}
          <form className="space-y-4" action="/acme/dashboard">
            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-xs font-medium">
                Work Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="john@company.com"
                className="h-10 text-sm"
                autoComplete="email"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-xs font-medium">
                  Password
                </Label>
                <button
                  type="button"
                  className="text-xs text-primary hover:underline font-medium"
                >
                  Forgot password?
                </button>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                className="h-10 text-sm"
                autoComplete="current-password"
              />
            </div>

            <Button type="submit" className="w-full h-10 gap-2 font-medium">
              Sign in
              <ArrowRight className="w-4 h-4" />
            </Button>
          </form>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-background px-3 text-muted-foreground">
                New to Keystone?
              </span>
            </div>
          </div>

          {/* Sign up link */}
          <div className="text-center">
            <Link
              href="/signup"
              className="text-sm font-medium text-primary hover:underline"
            >
              Create your workspace →
            </Link>
          </div>

          {/* Demo hint */}
          <div className="rounded-lg border border-border bg-muted/40 p-3.5">
            <p className="text-xs font-medium text-foreground mb-1">Demo Credentials</p>
            <p className="text-xs text-muted-foreground">
              Email: <span className="font-mono text-foreground">admin@keystone.dev</span>
            </p>
            <p className="text-xs text-muted-foreground">
              Password: <span className="font-mono text-foreground">password123</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
