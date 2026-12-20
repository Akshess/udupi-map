import { redirect } from "next/navigation";
import { ResetPasswordForm } from "@/features/auth/components/ResetPasswordForm";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default async function ResetPasswordPage() {
  if (!isSupabaseConfigured()) {
    return <AuthSetupMessage />;
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?error=Open%20the%20password%20reset%20link%20from%20your%20email");

  return (
    <main className="flex flex-1 items-center justify-center bg-slate-50 px-4 py-12">
      <section className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">Account recovery</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Choose a new password</h1>
        <p className="mt-2 text-sm text-slate-600">Use at least eight characters.</p>
        <div className="mt-6"><ResetPasswordForm /></div>
      </section>
    </main>
  );
}

function AuthSetupMessage() {
  return <main className="mx-auto max-w-md px-5 py-16 text-sm text-slate-600">Set the Supabase public environment variables to enable password reset.</main>;
}
