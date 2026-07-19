import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";

export const metadata: Metadata = {
  title: {
    default: "Keystone — Construction Operating System",
    template: "%s | Keystone",
  },
  description:
    "Keystone is the enterprise Construction Operating System for modern construction companies. Manage projects, teams, procurement, and finances in one unified platform.",
  keywords: [
    "construction management",
    "construction OS",
    "project management",
    "construction software",
    "SaaS",
  ],
  authors: [{ name: "Keystone" }],
  creator: "Keystone",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Keystone",
    title: "Keystone — Construction Operating System",
    description:
      "The enterprise Construction Operating System for modern construction companies.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0f11" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <body className={GeistSans.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
