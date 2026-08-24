import type { AdminUser } from "../types/admin";

// Replace this endpoint with your backend URL or an environment-based API client.
export async function getAdminUsers(): Promise<AdminUser[]> {
  const response = await fetch("/api/admin/users");

  if (!response.ok) {
    throw new Error("Unable to load admin users.");
  }

  return (await response.json()) as AdminUser[]; 
}
