"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/+$/, "");

export default function NewEventPage() {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(formEvent: FormEvent<HTMLFormElement>) {
    formEvent.preventDefault();
    setSubmitting(true);
    setError("");

    const form = new FormData(formEvent.currentTarget);
    const payload = {
      title: String(form.get("title") || "").trim(),
      cost: Number(form.get("cost") || 0),
      description: String(form.get("description") || "").trim(),
      organizer: String(form.get("organizer") || "").trim(),
      phone_number: String(form.get("phone_number") || "").trim(),
      email: String(form.get("email") || "").trim(),
      location: String(form.get("location") || "").trim(),
      start_date: String(form.get("start_date") || ""),
      end_date: String(form.get("end_date") || ""),
    };

    try {
      const response = await fetch(`${API_BASE_URL}/events`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new Error(body?.detail || `Event submission failed (${response.status}).`);
      }
      setSubmitted(true);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unable to submit event.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="mx-auto max-w-3xl p-6">
      <Link href="/events" className="text-sm text-blue-600 hover:underline">← Back to events</Link>
      <h1 className="mt-4 text-3xl font-bold">Create an event</h1>
      <p className="mt-2 text-gray-600">Share an event happening in your community.</p>

      {submitted ? (
        <section className="mt-8 rounded-2xl border border-green-200 bg-green-50 p-6" role="status">
          <h2 className="text-xl font-semibold text-green-800">Event submitted</h2>
          <p className="mt-2 text-green-700">Your event was saved successfully.</p>
          <Link href="/events" className="mt-4 inline-block font-semibold text-green-800 underline">Return to events</Link>
        </section>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 space-y-5 rounded-2xl border bg-white p-6 shadow-sm">
          <label className="block text-sm font-medium">Event title
            <input name="title" required maxLength={200} className="mt-1 w-full rounded-lg border px-3 py-2" />
          </label>
          <label className="block text-sm font-medium">Description
            <textarea name="description" required maxLength={1000} rows={4} className="mt-1 w-full rounded-lg border px-3 py-2" />
          </label>
          <label className="block text-sm font-medium">Location
            <input name="location" required maxLength={255} className="mt-1 w-full rounded-lg border px-3 py-2" />
          </label>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-sm font-medium">Start date
              <input name="start_date" type="date" required className="mt-1 w-full rounded-lg border px-3 py-2" />
            </label>
            <label className="block text-sm font-medium">End date
              <input name="end_date" type="date" required className="mt-1 w-full rounded-lg border px-3 py-2" />
            </label>
          </div>
          <label className="block text-sm font-medium">Cost (₹)
            <input name="cost" type="number" min="0" step="0.01" defaultValue="0" required className="mt-1 w-full rounded-lg border px-3 py-2" />
          </label>
          <div className="border-t pt-5">
            <h2 className="font-semibold">Organizer details</h2>
            <label className="mt-4 block text-sm font-medium">Organizer name
              <input name="organizer" required maxLength={100} className="mt-1 w-full rounded-lg border px-3 py-2" />
            </label>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-medium">Phone number
                <input name="phone_number" type="tel" required maxLength={15} className="mt-1 w-full rounded-lg border px-3 py-2" />
              </label>
              <label className="block text-sm font-medium">Email
                <input name="email" type="email" required maxLength={255} className="mt-1 w-full rounded-lg border px-3 py-2" />
              </label>
            </div>
          </div>
          {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          <button type="submit" disabled={submitting} className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60">
            {submitting ? "Submitting…" : "Submit event"}
          </button>
        </form>
      )}
    </main>
  );
}
