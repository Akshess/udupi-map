import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { SignOutButton } from "@/features/auth/components/SignOutButton";

type ProfileRow = { id: string; display_name: string | null };

export default async function ProfilePage() {
  if (!isSupabaseConfigured()) {
    return <main className="mx-auto max-w-3xl px-5 py-16"><h1 className="text-3xl font-bold text-slate-900">Profile</h1><p className="mt-3 text-slate-600">Configure Supabase to enable account profiles.</p></main>;
  }

  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) redirect("/login?next=%2Fprofile");

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, display_name")
    .eq("id", user.id)
    .maybeSingle<ProfileRow>();

  const displayName = profile?.display_name || user.user_metadata.display_name || "Udupi Map member";

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-slate-50 px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-3xl">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">Your account</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Profile</h1>
          </div>
          <SignOutButton />
        </header>
        <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-50 text-2xl font-bold text-teal-800">{displayName.slice(0, 1).toUpperCase()}</div>
            <div>
              <h2 className="text-xl font-semibold text-slate-900">{displayName}</h2>
              <p className="mt-1 text-sm text-slate-600">{user.email}</p>
            </div>
          </div>
          <p className="mt-6 rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">Your account is verified and signed in. Profile information is loaded for your own account; public profile details are not shown here.</p>
        </section>
      </div>
    </main>
  );
}
