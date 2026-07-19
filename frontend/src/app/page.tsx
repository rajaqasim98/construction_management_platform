import { redirect } from "next/navigation";

/**
 * Root page: Redirect authenticated users to their workspace dashboard.
 * In production this would check auth session and redirect accordingly.
 */
export default function RootPage() {
  // Placeholder: redirect to the demo workspace
  redirect("/acme/dashboard");
}
