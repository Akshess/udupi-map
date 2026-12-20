
"use client";

import { useState } from "react";

import EventCreationMethod from "@/features/events/components/EventCreationMethod";
import EventForm from "@/features/events/components/EventForm";

import type { ExtractedEvent } from "@/features/newspaper/types/newspaper";
import Link from "next/link";
import { useAuth } from "@/features/auth/components/AuthProvider";

export default function NewEventPage() {
  const { user, loading } = useAuth();
  const [showEventForm, setShowEventForm] = useState(false);
  const [newspaperDraft, setNewspaperDraft] =
    useState<ExtractedEvent | null>(null);

  function handleManualEntry() {
    setNewspaperDraft(null);
    setShowEventForm(true);
  }

  function handleNewspaperDraft(event: ExtractedEvent) {
    setNewspaperDraft(event);
    setShowEventForm(true);
  }

  if (loading) {
    return <main className="mx-auto max-w-3xl p-6 text-sm text-gray-500">Checking your account…</main>;
  }

  if (!user) {
    return (
      <main className="mx-auto max-w-3xl p-6">
        <h1 className="text-3xl font-bold">Create an event</h1>
        <div className="mt-6 rounded-2xl border border-teal-100 bg-teal-50 p-6">
          <h2 className="font-semibold text-teal-950">Log in to share an event</h2>
          <p className="mt-2 text-sm text-teal-900">You can browse events without an account. Sign in to submit an event and its schedules.</p>
          <div className="mt-4 flex gap-3"><Link href="/login?next=%2Fevents%2Fnew" className="rounded-lg bg-teal-800 px-4 py-2 text-sm font-semibold text-white">Log in</Link><Link href="/signup" className="rounded-lg border border-teal-200 bg-white px-4 py-2 text-sm font-semibold text-teal-800">Sign up</Link></div>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-3xl font-bold">Create an event</h1>

      <p className="mt-2 text-gray-600">
        Share an event happening in your community.
      </p>

      <div className="mt-8">
        {!showEventForm ? (
          <EventCreationMethod
            onManualEntry={handleManualEntry}
            onCreateDraft={handleNewspaperDraft}
          />
        ) : (
          <EventForm
            initialDraft={newspaperDraft}
            onBack={() => {
              setShowEventForm(false);
            }}
          />
        )}
      </div>
    </main>
  );
}
