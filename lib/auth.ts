import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
export async function getUserAndProfile() {
  const supabase = await createClient();
  if (!supabase) return { user: null, profile: null, supabase: null };
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { user: null, profile: null, supabase };
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle();
  return { user, profile, supabase };
}
export async function requireUser() {
  const ctx = await getUserAndProfile();
  if (!ctx.user) redirect("/auth/login");
  return ctx;
}
export async function requireAdmin() {
  const ctx = await requireUser();
  if (ctx.profile?.role !== "admin") redirect("/");
  return ctx;
}
