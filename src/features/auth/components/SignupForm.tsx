"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

const inputClass = "mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10";

export function SignupForm() {
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setNotice("");
    const form = event.currentTarget;
    const formData = new FormData(form);
    const password = String(formData.get("password"));
    if (password !== String(formData.get("confirmPassword"))) {
      setError("The passwords do not match.");
      return;
    }

    setSubmitting(true);
    try {
      const origin = window.location.origin;
      const { data, error: authError } = await createClient().auth.signUp({
        email: String(formData.get("email")),
        password,
        options: {
          emailRedirectTo: `${origin}/auth/callback?next=%2Fprofile`,
          data: { display_name: String(formData.get("displayName")).trim() },
        },
      });
      if (authError) throw authError;
      if (data.session) {
        router.replace("/profile");
        router.refresh();
      } else {
        form.reset();
        setNotice("Check your email for a verification link to finish creating your account.");
      }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to create your account.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <label className="block text-sm font-semibold text-slate-700">Name
        <input className={inputClass} name="displayName" type="text" autoComplete="name" maxLength={80} required />
      </label>
      <label className="block text-sm font-semibold text-slate-700">Email address
        <input className={inputClass} name="email" type="email" autoComplete="email" required />
      </label>
      <label className="block text-sm font-semibold text-slate-700">Password
        <input className={inputClass} name="password" type="password" autoComplete="new-password" minLength={8} required />
        <span className="mt-1 block text-xs font-normal text-slate-500">Use at least 8 characters.</span>
      </label>
      <label className="block text-sm font-semibold text-slate-700">Confirm password
        <input className={inputClass} name="confirmPassword" type="password" autoComplete="new-password" minLength={8} required />
      </label>
      {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      {notice && <p role="status" className="rounded-xl bg-teal-50 p-3 text-sm text-teal-900">{notice}</p>}
      <button disabled={submitting} className="w-full rounded-xl bg-teal-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-900 disabled:cursor-wait disabled:opacity-60">{submitting ? "Creating account…" : "Create account"}</button>
      <p className="text-center text-sm text-slate-600">Already registered? <Link href="/login" className="font-semibold text-teal-700 hover:text-teal-900">Log in</Link></p>
    </form>
  );
}
