"use client";

import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

export function ForgotPasswordForm() {
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setNotice("");
    setSubmitting(true);
    try {
      const email = String(new FormData(event.currentTarget).get("email"));
      const redirectTo = `${window.location.origin}/auth/callback?next=%2Freset-password`;
      const { error: authError } = await createClient().auth.resetPasswordForEmail(email, { redirectTo });
      if (authError) throw authError;
      setNotice("If an account exists for that address, a password reset link is on its way.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to send the reset email.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <label className="block text-sm font-semibold text-slate-700">Email address
        <input className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10" name="email" type="email" autoComplete="email" required />
      </label>
      {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      {notice && <p role="status" className="rounded-xl bg-teal-50 p-3 text-sm text-teal-900">{notice}</p>}
      <button disabled={submitting} className="w-full rounded-xl bg-teal-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-900 disabled:opacity-60">{submitting ? "Sending…" : "Send reset link"}</button>
    </form>
  );
}
