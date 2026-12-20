"use client";

import Link from "next/link";
import { useAuth } from "@/features/auth/hooks/useAuth";

export function PostComposer() {
  const { isAuthenticated, loading } = useAuth();

  return (
    <section aria-labelledby="composer-title" className="border-b border-slate-100 bg-white p-4 sm:p-6">
      <div className="flex items-start gap-3">
        <div aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-teal-50 text-lg font-semibold text-teal-800">U</div>
        <div className="min-w-0 flex-1">
          <h2 id="composer-title" className="text-base font-semibold text-slate-900">What’s happening in Udupi?</h2>
          <p className="mt-1 inline-flex rounded-full bg-teal-50 px-2.5 py-1 text-xs font-medium text-teal-800">Posting to Udupi Community</p>
          <textarea aria-label="Write a community post" disabled={!isAuthenticated || loading} rows={3} placeholder="Share an update, ask a question, or start a conversation…" className="mt-4 w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10 disabled:bg-slate-50 disabled:text-slate-500" />
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-slate-500">Posts are public. Don’t include private contact or account details.</p>
            {isAuthenticated ? (
              <button type="button" disabled aria-describedby="post-backend-note" className="rounded-full bg-teal-800 px-5 py-2 text-sm font-semibold text-white opacity-50">Post</button>
            ) : (
              <Link href="/login?next=%2Fcommunity" className="rounded-full bg-teal-800 px-5 py-2 text-sm font-semibold text-white transition hover:bg-teal-900">Sign in to post</Link>
            )}
          </div>
          <p id="post-backend-note" className="mt-2 text-xs text-slate-500">{isAuthenticated ? "Posting will be enabled when the authenticated community API is connected." : "You can browse the community without signing in."}</p>
        </div>
      </div>
    </section>
  );
}
