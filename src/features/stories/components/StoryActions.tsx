"use client";

import Link from "next/link";
import { PlusIcon } from "@heroicons/react/24/outline";
import { useAuth } from "@/features/auth/hooks/useAuth";

export function FloatingWriteStoryButton() {
  const { user, loading } = useAuth();
  if (!user || loading) return null;

  return (
    <Link href="/stories/your-story" aria-label="Write your story" title="Write your story" className="fixed bottom-6 right-6 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-teal-800 text-white shadow-lg shadow-teal-900/20 transition hover:-translate-y-0.5 hover:bg-teal-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-800 sm:bottom-8 sm:right-8">
      <PlusIcon aria-hidden="true" className="h-7 w-7" />
    </Link>
  );
}

export function StorySignInPrompt() {
  const { user, loading } = useAuth();
  if (user || loading) return null;

  return (
    <p className="mt-5 text-sm text-slate-600">
      Want to share a local story? <Link href="/login?next=%2Fstories%2Fyour-story" className="font-semibold text-teal-800 underline underline-offset-4">Log in to write</Link>
    </p>
  );
}
