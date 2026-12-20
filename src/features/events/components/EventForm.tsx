
"use client";

import { FormEvent, ChangeEvent, useState } from "react";
import Link from "next/link";

import { createEvent } from "@/features/events/services/events";
import { createClient } from "@/lib/supabase/client";

import type {
  EventCreate,
  EventScheduleCreate,
} from "@/features/events/types/event";

import type { ExtractedEvent } from "@/features/newspaper/types/newspaper";

interface Props {
  initialDraft?: ExtractedEvent | null;
  onBack: () => void;
}

interface ScheduleForm extends EventScheduleCreate {
  localId: number;
}

interface EventFormData {
  title: string;
  description: string;
  location: string;
  cost: string;
  organizer: string;
  phone_number: string;
  email: string;
}

interface EventSocialLink {
  id: number;
  name: string;
  url: string;
}

const INITIAL_FORM: EventFormData = {
  title: "",
  description: "",
  location: "",
  cost: "0",
  organizer: "",
  phone_number: "",
  email: "",
};

const MAX_IMAGES = 5;
const MAX_IMAGE_SIZE = 10 * 1024 * 1024;

const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

export default function EventForm({ initialDraft, onBack }: Props) {
  const extractedDate =
    /^\d{4}-\d{2}-\d{2}$/.test(initialDraft?.event_date || "")
      ? initialDraft!.event_date
      : "";

  const [formData, setFormData] = useState<EventFormData>({
    ...INITIAL_FORM,
    title: initialDraft?.title || "",
    description: initialDraft?.description || "",
    location: initialDraft?.venue || "",
    organizer: initialDraft?.organizer || "",
  });

  const [startDate, setStartDate] = useState(extractedDate);
  const [endDate, setEndDate] = useState(extractedDate);

  const [schedules, setSchedules] = useState<ScheduleForm[]>([
    {
      localId: 1,
      date: extractedDate,
      start_time: initialDraft?.start_time || "",
      end_time: initialDraft?.end_time || "",
      is_all_day: !initialDraft?.start_time,
    },
  ]);

  const [eventImages, setEventImages] = useState<File[]>([]);
  const [socialLinks, setSocialLinks] = useState<EventSocialLink[]>([]);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Update event information
  function updateField(field: keyof EventFormData, value: string) {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  // Add schedule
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

  // Remove schedule
  function removeSchedule(localId: number) {
    setSchedules((prev) =>
      prev.filter((schedule) => schedule.localId !== localId)
    );
  }

  // Update schedule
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

  // Handle image selection
  function handleImageUpload(e: ChangeEvent<HTMLInputElement>) {
    const selectedFiles = Array.from(e.target.files || []);

    if (selectedFiles.length === 0) return;

    const remainingSlots = MAX_IMAGES - eventImages.length;

    if (selectedFiles.length > remainingSlots) {
      setError(`You can upload a maximum of ${MAX_IMAGES} images.`);
      e.target.value = "";
      return;
    }

    for (const file of selectedFiles) {
      if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
        setError("Only JPG, PNG and WEBP images are allowed.");
        e.target.value = "";
        return;
      }

      if (file.size > MAX_IMAGE_SIZE) {
        setError(`${file.name} exceeds the 10 MB image size limit.`);
        e.target.value = "";
        return;
      }
    }

    setEventImages((prev) => [...prev, ...selectedFiles]);
    setError("");
    e.target.value = "";
  }

  // Remove selected image
  function removeImage(index: number) {
    setEventImages((prev) =>
      prev.filter((_, i) => i !== index)
    );
  }

  // Add an official/social link
  function addSocialLink() {
    setSocialLinks((prev) => [
      ...prev,
      {
        id: Date.now() + Math.random(),
        name: "",
        url: "",
      },
    ]);
  }

  // Update a social link
  function updateSocialLink(
    id: number,
    field: "name" | "url",
    value: string
  ) {
    setSocialLinks((prev) =>
      prev.map((link) =>
        link.id === id
          ? { ...link, [field]: value }
          : link
      )
    );
  }

  // Remove a social link
  function removeSocialLink(id: number) {
    setSocialLinks((prev) =>
      prev.filter((link) => link.id !== id)
    );
  }

  // Validate optional links
  function validateSocialLinks(): boolean {
    for (const link of socialLinks) {
      const name = link.name.trim();
      const url = link.url.trim();

      // Both fields must be filled if either is provided
      if ((name && !url) || (!name && url)) {
        setError(
          "Please provide both the link name and URL for every link you add."
        );
        return false;
      }

      if (url) {
        try {
          const parsedUrl = new URL(url);

          if (
            parsedUrl.protocol !== "http:" &&
            parsedUrl.protocol !== "https:"
          ) {
            throw new Error("Invalid protocol");
          }
        } catch {
          setError(
            `Please enter a valid URL for "${name || "your link"}". Include https://`
          );
          return false;
        }
      }
    }

    return true;
  }

  // Submit event
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (!startDate || !endDate) {
      setError("Please select the event start and end dates.");
      return;
    }

    if (endDate < startDate) {
      setError("End date cannot be before start date.");
      return;
    }

    if (!formData.title.trim() || !formData.description.trim()) {
      setError("Please provide an event title and description.");
      return;
    }

    if (schedules.length === 0) {
      setError("Please add at least one event schedule.");
      return;
    }

    // Validate schedules
    for (const schedule of schedules) {
      if (!schedule.date) {
        setError("Please select a date for every schedule.");
        return;
      }

      if (schedule.date < startDate || schedule.date > endDate) {
        setError(
          "Schedule dates must fall within the event date range."
        );
        return;
      }

      if (!schedule.is_all_day) {
        if (!schedule.start_time) {
          setError(
            "Please provide a start time or select All day."
          );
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

    if (!validateSocialLinks()) {
      return;
    }

    // Existing event API payload
    const payload: EventCreate = {
      title: formData.title.trim(),
      description: formData.description.trim(),
      location: formData.location.trim(),
      cost: Number(formData.cost || 0),
      organizer: formData.organizer.trim(),
      phone_number: formData.phone_number.trim(),
      email: formData.email.trim(),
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
      const { data: { session }, error: sessionError } = await createClient().auth.getSession();
      if (sessionError) throw sessionError;
      if (!session?.access_token) throw new Error("Please log in before submitting an event.");
      await createEvent(payload, session.access_token);
      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to submit event."
      );
    } finally {
      setSubmitting(false);
    }
  }

  // Success screen
  if (submitted) {
    return (
      <section className="rounded-2xl border border-green-200 bg-green-50 p-6">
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
    );
  }

  return (
    <div className="space-y-6">

      {/* Back navigation */}
      <button
        type="button"
        onClick={onBack}
        className="text-sm text-blue-600 hover:underline"
      >
        ← Back to creation methods
      </button>

      {/* Newspaper AI extraction message */}
      {initialDraft && (
        <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
          <p className="font-semibold text-blue-900">
            Newspaper AI extraction complete!
          </p>

          <p className="mt-1 text-sm text-blue-700">
            Review and edit the extracted details before submitting.
          </p>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-2xl border bg-white p-6 shadow-sm"
      >

        {/* EVENT INFORMATION */}
        <section className="space-y-4">
          <h2 className="text-lg font-semibold">
            Event information
          </h2>

          <label className="block text-sm font-medium">
            Event title

            <input
              required
              maxLength={200}
              value={formData.title}
              onChange={(e) =>
                updateField("title", e.target.value)
              }
              className="mt-1 w-full rounded-lg border px-3 py-2"
            />
          </label>

          <label className="block text-sm font-medium">
            Description

            <textarea
              required
              maxLength={1000}
              rows={4}
              value={formData.description}
              onChange={(e) =>
                updateField("description", e.target.value)
              }
              className="mt-1 w-full rounded-lg border px-3 py-2"
            />
          </label>

          <label className="block text-sm font-medium">
            Location

            <input
              value={formData.location}
              onChange={(e) =>
                updateField("location", e.target.value)
              }
              className="mt-1 w-full rounded-lg border px-3 py-2"
            />
          </label>

          <label className="block text-sm font-medium">
            Cost (₹)

            <input
              type="number"
              min="0"
              step="0.01"
              value={formData.cost}
              onChange={(e) =>
                updateField("cost", e.target.value)
              }
              className="mt-1 w-full rounded-lg border px-3 py-2"
            />
          </label>
        </section>

        {/* EVENT PHOTOS */}
        <section className="space-y-4 border-t pt-5">
          <div>
            <h2 className="text-lg font-semibold">
              Event photos
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Add photos or posters to help people discover your event.
              You can upload up to 5 images.
            </p>
          </div>

          <div className="rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-6 text-center">
            <div className="text-3xl">📷</div>

            <p className="mt-2 font-medium text-gray-800">
              Upload event images
            </p>

            <p className="mt-1 text-sm text-gray-500">
              JPG, PNG or WEBP · Maximum 10 MB per image
            </p>

            <label
              className={`mt-4 inline-block rounded-lg px-5 py-2.5 text-sm font-semibold text-white ${
                eventImages.length >= MAX_IMAGES
                  ? "cursor-not-allowed bg-gray-400"
                  : "cursor-pointer bg-blue-600 hover:bg-blue-700"
              }`}
            >
              + Choose images

              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                multiple
                disabled={eventImages.length >= MAX_IMAGES}
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>

            <p className="mt-2 text-xs text-gray-400">
              {eventImages.length}/{MAX_IMAGES} images selected
            </p>
          </div>

          {eventImages.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-sm font-semibold">
                Selected images
              </h3>

              {eventImages.map((file, index) => (
                <div
                  key={`${file.name}-${index}`}
                  className="flex items-center justify-between gap-3 rounded-lg border p-3"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="text-xl">🖼️</span>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">
                        {file.name}
                      </p>

                      <p className="text-xs text-gray-500">
                        {(file.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="shrink-0 text-sm font-medium text-red-600 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* EVENT DURATION */}
        <section className="space-y-4 border-t pt-5">
          <h2 className="text-lg font-semibold">
            Event duration
          </h2>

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

        {/* EVENT SCHEDULES */}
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
                  checked={schedule.is_all_day ?? false}
                  onChange={(e) =>
                    updateSchedule(
                      schedule.localId,
                      "is_all_day",
                      e.target.checked
                    )
                  }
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

        {/* ORGANIZER DETAILS */}
        <section className="space-y-4 border-t pt-5">
          <h2 className="text-lg font-semibold">
            Organizer details
          </h2>

          <label className="block text-sm font-medium">
            Organizer name

            <input
              required
              maxLength={100}
              value={formData.organizer}
              onChange={(e) =>
                updateField("organizer", e.target.value)
              }
              className="mt-1 w-full rounded-lg border px-3 py-2"
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium">
              Phone number

              <input
                type="tel"
                maxLength={15}
                value={formData.phone_number}
                onChange={(e) =>
                  updateField("phone_number", e.target.value)
                }
                className="mt-1 w-full rounded-lg border px-3 py-2"
              />
            </label>

            <label className="block text-sm font-medium">
              Email

              <input
                type="email"
                maxLength={255}
                value={formData.email}
                onChange={(e) =>
                  updateField("email", e.target.value)
                }
                className="mt-1 w-full rounded-lg border px-3 py-2"
              />
            </label>
          </div>
        </section>

        {/* OFFICIAL LINKS */}
        <section className="space-y-4 border-t pt-5">
          <div>
            <h2 className="text-lg font-semibold">
              Official links
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Share your website, social media profiles, ticket booking
              page or other event-related links.
            </p>

            <p className="mt-1 text-xs text-gray-400">
              All links are optional.
            </p>
          </div>

          {socialLinks.map((link, index) => (
            <div
              key={link.id}
              className="space-y-3 rounded-xl border bg-gray-50 p-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold">
                  Link {index + 1}
                </h3>

                <button
                  type="button"
                  onClick={() => removeSocialLink(link.id)}
                  className="text-sm font-medium text-red-600 hover:underline"
                >
                  Remove
                </button>
              </div>

              <label className="block text-sm font-medium">
                Link name

                <input
                  type="text"
                  placeholder="e.g. Official website, Instagram, X"
                  maxLength={100}
                  value={link.name}
                  onChange={(e) =>
                    updateSocialLink(
                      link.id,
                      "name",
                      e.target.value
                    )
                  }
                  className="mt-1 w-full rounded-lg border bg-white px-3 py-2"
                />
              </label>

              <label className="block text-sm font-medium">
                URL

                <input
                  type="url"
                  placeholder="https://example.com"
                  value={link.url}
                  onChange={(e) =>
                    updateSocialLink(
                      link.id,
                      "url",
                      e.target.value
                    )
                  }
                  className="mt-1 w-full rounded-lg border bg-white px-3 py-2"
                />
              </label>
            </div>
          ))}

          <button
            type="button"
            onClick={addSocialLink}
            className="inline-flex items-center gap-2 rounded-lg border border-blue-600 px-4 py-2.5 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
          >
            <span className="text-lg">+</span>
            Add a link
          </button>
        </section>

        {/* ERROR MESSAGE */}
        {error && (
          <p
            role="alert"
            className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        {/* SUBMIT */}
        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Submitting..." : "Submit event"}
        </button>
      </form>
    </div>
  );
}
