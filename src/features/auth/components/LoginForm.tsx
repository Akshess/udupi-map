"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

const inputClass = "mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10";

export function LoginForm({ nextPath = "/profile" }: { nextPath?: string }) {
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    const formData = new FormData(event.currentTarget);

    try {
      const { error: authError } = await createClient().auth.signInWithPassword({
        email: String(formData.get("email")),
        password: String(formData.get("password")),
      });
      if (authError) throw authError;
      router.replace(nextPath);
      router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to log in.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <label className="block text-sm font-semibold text-slate-700">Email address
        <input className={inputClass} name="email" type="email" autoComplete="email" required />
      </label>
      <label className="block text-sm font-semibold text-slate-700">Password
        <input className={inputClass} name="password" type="password" autoComplete="current-password" required />
      </label>
      <div className="-mt-2 text-right"><Link href="/forgot-password" className="text-sm font-medium text-teal-700 hover:text-teal-900">Forgot password?</Link></div>
      {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      <button disabled={submitting} className="w-full rounded-xl bg-teal-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-900 disabled:cursor-wait disabled:opacity-60">{submitting ? "Logging in…" : "Log in"}</button>
    </form>
  );
}
