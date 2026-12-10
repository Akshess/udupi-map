
"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

import { EventScheduleCreate } from "@/features/events/types/event";

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL ||
  "https://udupi-map-backend.onrender.com"
).replace(/\/+$/, "");

interface ScheduleForm extends EventScheduleCreate {
  localId: number;
}

export default function NewEventPage() {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [schedules, setSchedules] = useState<ScheduleForm[]>([
    {
      localId: 1,
      date: "",
      start_time: "",
      end_time: "",
      is_all_day: false,
    },
  ]);

  function addSchedule() {
    setSchedules((prev) => [
      ...prev,
      {
        localId: Date.now(),
        date: "",
        start_time: "",
        end_time: "",
        is_all_day: false,
      },
    ]);
  }

  function removeSchedule(localId: number) {
    setSchedules((prev) =>
      prev.filter((schedule) => schedule.localId !== localId)
    );
  }

  function updateSchedule(
    localId: number,
    field: keyof EventScheduleCreate,
    value: string | boolean | null
  ) {
    setSchedules((prev) =>
      prev.map((schedule) =>
        schedule.localId === localId
          ? { ...schedule, [field]: value }
          : schedule
      )
    );
  }

  async function handleSubmit(formEvent: FormEvent<HTMLFormElement>) {
    formEvent.preventDefault();

    setError("");

    const form = new FormData(formEvent.currentTarget);

    if (endDate < startDate) {
      setError("End date cannot be before start date.");
      return;
    }

    if (schedules.length === 0) {
      setError("Please add at least one event schedule.");
      return;
    }

    for (const schedule of schedules) {
      if (!schedule.date) {
        setError("Please select a date for every schedule.");
        return;
      }

      if (schedule.date < startDate || schedule.date > endDate) {
        setError("Schedule dates must fall within the event date range.");
        return;
      }

      if (!schedule.is_all_day) {
        if (!schedule.start_time) {
          setError("Please provide a start time or select All day.");
          return;
        }

        if (
          schedule.end_time &&
          schedule.end_time <= schedule.start_time
        ) {
          setError("End time must be later than start time.");
          return;
        }
      }
    }

    const payload = {
      title: String(form.get("title") || "").trim(),
      cost: Number(form.get("cost") || 0),
      description: String(form.get("description") || "").trim(),
      organizer: String(form.get("organizer") || "").trim(),
      phone_number: String(form.get("phone_number") || "").trim(),
      email: String(form.get("email") || "").trim(),
      location: String(form.get("location") || "").trim(),
      start_date: startDate,
      end_date: endDate,

      schedules: schedules.map((schedule) => ({
        date: schedule.date,
        start_time: schedule.is_all_day
          ? null
          : schedule.start_time || null,
        end_time: schedule.is_all_day
          ? null
          : schedule.end_time || null,
        is_all_day: schedule.is_all_day,
      })),
    };

    setSubmitting(true);

    try {
      const response = await fetch(`${API_BASE_URL}/events/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const body = await response.json().catch(() => null);

        throw new Error(
          body?.detail
            ? typeof body.detail === "string"
              ? body.detail
              : JSON.stringify(body.detail)
            : `Event submission failed (${response.status}).`
        );
      }

      setSubmitted(true);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Unable to submit event."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="mx-auto max-w-3xl p-6">
      <Link
        href="/events"
        className="text-sm text-blue-600 hover:underline"
      >
        ← Back to events
      </Link>

      <h1 className="mt-4 text-3xl font-bold">Create an event</h1>

      <p className="mt-2 text-gray-600">
        Share an event happening in your community.
      </p>

      {submitted ? (
        <section
          className="mt-8 rounded-2xl border border-green-200 bg-green-50 p-6"
          role="status"
        >
          <h2 className="text-xl font-semibold text-green-800">
            Event submitted successfully!
          </h2>

          <p className="mt-2 text-green-700">
            Your event and schedules have been saved.
          </p>

          <Link
            href="/events"
            className="mt-4 inline-block font-semibold text-green-800 underline"
          >
            Return to events
          </Link>
        </section>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-6 rounded-2xl border bg-white p-6 shadow-sm"
        >
          {/* Event Information */}

          <section className="space-y-4">
            <h2 className="text-lg font-semibold">Event information</h2>

            <label className="block text-sm font-medium">
              Event title
              <input
                name="title"
                required
                maxLength={200}
                className="mt-1 w-full rounded-lg border px-3 py-2"
              />
            </label>

            <label className="block text-sm font-medium">
              Description
              <textarea
                name="description"
                required
                maxLength={1000}
                rows={4}
                className="mt-1 w-full rounded-lg border px-3 py-2"
              />
            </label>

            <label className="block text-sm font-medium">
              Location
              <input
                name="location"
                required
                maxLength={255}
                className="mt-1 w-full rounded-lg border px-3 py-2"
              />
            </label>

            <label className="block text-sm font-medium">
              Cost (₹)
              <input
                name="cost"
                type="number"
                min="0"
                step="0.01"
                defaultValue="0"
                required
                className="mt-1 w-full rounded-lg border px-3 py-2"
              />
            </label>
          </section>

          {/* Event Duration */}

          <section className="space-y-4 border-t pt-5">
            <h2 className="text-lg font-semibold">Event duration</h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium">
                Start date
                <input
                  type="date"
                  required
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="mt-1 w-full rounded-lg border px-3 py-2"
                />
              </label>

              <label className="block text-sm font-medium">
                End date
                <input
                  type="date"
                  required
                  min={startDate || undefined}
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="mt-1 w-full rounded-lg border px-3 py-2"
                />
              </label>
            </div>
          </section>

          {/* Event Schedules */}

          <section className="space-y-4 border-t pt-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold">
                  Event schedules
                </h2>
                <p className="text-sm text-gray-500">
                  Add individual dates and timings.
                </p>
              </div>

              <button
                type="button"
                onClick={addSchedule}
                className="shrink-0 rounded-lg border border-blue-600 px-3 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-50"
              >
                + Add date
              </button>
            </div>

            {schedules.map((schedule, index) => (
              <div
                key={schedule.localId}
                className="space-y-4 rounded-xl border bg-gray-50 p-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">
                    Schedule {index + 1}
                  </h3>

                  {schedules.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeSchedule(schedule.localId)}
                      className="text-sm font-medium text-red-600 hover:underline"
                    >
                      Remove
                    </button>
                  )}
                </div>

                <label className="block text-sm font-medium">
                  Schedule date
                  <input
                    type="date"
                    required
                    min={startDate || undefined}
                    max={endDate || undefined}
                    value={schedule.date}
                    onChange={(e) =>
                      updateSchedule(
                        schedule.localId,
                        "date",
                        e.target.value
                      )
                    }
                    className="mt-1 w-full rounded-lg border bg-white px-3 py-2"
                  />
                </label>

                <label className="flex items-center gap-2 text-sm font-medium">
                  <input
                    type="checkbox"
                    checked={schedule.is_all_day}
                    onChange={(e) =>
                      updateSchedule(
                        schedule.localId,
                        "is_all_day",
                        e.target.checked
                      )
                    }
                    className="h-4 w-4"
                  />
                  All-day event
                </label>

                {!schedule.is_all_day && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block text-sm font-medium">
                      Start time
                      <input
                        type="time"
                        value={schedule.start_time || ""}
                        onChange={(e) =>
                          updateSchedule(
                            schedule.localId,
                            "start_time",
                            e.target.value
                          )
                        }
                        className="mt-1 w-full rounded-lg border bg-white px-3 py-2"
                      />
                    </label>

                    <label className="block text-sm font-medium">
                      End time
                      <input
                        type="time"
                        value={schedule.end_time || ""}
                        onChange={(e) =>
                          updateSchedule(
                            schedule.localId,
                            "end_time",
                            e.target.value
                          )
                        }
                        className="mt-1 w-full rounded-lg border bg-white px-3 py-2"
                      />
                    </label>
                  </div>
                )}
              </div>
            ))}
          </section>

          {/* Organizer Details */}

          <section className="space-y-4 border-t pt-5">
            <h2 className="text-lg font-semibold">Organizer details</h2>

            <label className="block text-sm font-medium">
              Organizer name
              <input
                name="organizer"
                required
                maxLength={100}
                className="mt-1 w-full rounded-lg border px-3 py-2"
              />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium">
                Phone number
                <input
                  name="phone_number"
                  type="tel"
                  required
                  maxLength={15}
                  className="mt-1 w-full rounded-lg border px-3 py-2"
                />
              </label>

              <label className="block text-sm font-medium">
                Email
                <input
                  name="email"
                  type="email"
                  required
                  maxLength={255}
                  className="mt-1 w-full rounded-lg border px-3 py-2"
                />
              </label>
            </div>
          </section>

          {/* Error */}

          {error && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
            >
              {error}
            </p>
          )}

          {/* Submit */}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "Submitting..." : "Submit event"}
          </button>
        </form>
      )}
    </main>
  );
}
