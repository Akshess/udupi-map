
import Link from "next/link";
import { notFound } from "next/navigation";

import { getEventById } from "@/features/events/services/events";

function formatDate(dateStr: string) {
  const [year, month, day] = dateStr.split("-").map(Number);

  return new Date(year, month - 1, day).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatTime(time?: string | null) {
  if (!time) return "Time TBA";

  const [hours, minutes] = time.split(":").map(Number);

  return new Date(2000, 0, 1, hours, minutes).toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
  });
}

export default async function EventDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const eventId = Number(id);

  if (!Number.isInteger(eventId) || eventId <= 0) {
    notFound();
  }

  let event;

  try {
    event = await getEventById(eventId);
  } catch {
    notFound();
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <Link
        href="/events"
        className="text-sm text-blue-600 hover:underline"
      >
        ← Back to events
      </Link>

      <div className="mt-6 rounded-2xl border bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-blue-600">
              {event.organizer}
            </p>

            <h1 className="mt-2 text-3xl font-bold text-gray-900">
              {event.title}
            </h1>

            <p className="mt-3 text-gray-500">
              📍 {event.location}
            </p>
          </div>

          <span className="rounded-full bg-green-100 px-4 py-2 font-semibold text-green-700">
            {Number(event.cost) === 0
              ? "Free"
              : `₹${Number(event.cost).toLocaleString("en-IN")}`}
          </span>
        </div>

        <div className="mt-8 border-t pt-6">
          <h2 className="text-lg font-semibold">About this event</h2>

          <p className="mt-3 whitespace-pre-line leading-7 text-gray-600">
            {event.description}
          </p>
        </div>

        <div className="mt-8 border-t pt-6">
          <h2 className="text-lg font-semibold">Event duration</h2>

          <p className="mt-3 text-gray-600">
            {formatDate(event.start_date)}
            {event.start_date !== event.end_date &&
              ` – ${formatDate(event.end_date)}`}
          </p>
        </div>

        <div className="mt-8 border-t pt-6">
          <h2 className="text-lg font-semibold">Schedules</h2>

          <div className="mt-4 space-y-4">
            {event.schedules?.length ? (
              event.schedules.map((schedule) => (
                <div
                  key={schedule.id}
                  className="rounded-xl bg-gray-50 p-4"
                >
                  <p className="font-medium text-gray-900">
                    {formatDate(schedule.date)}
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    {schedule.is_all_day
                      ? "All day"
                      : `${formatTime(schedule.start_time)}${
                          schedule.end_time
                            ? ` – ${formatTime(schedule.end_time)}`
                            : ""
                        }`}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500">
                No schedules available.
              </p>
            )}
          </div>
        </div>

        <div className="mt-8 border-t pt-6">
          <h2 className="text-lg font-semibold">Organizer details</h2>

          <p className="mt-3 text-gray-600">
            {event.organizer}
          </p>

          {event.email && (
            <p className="mt-2 text-sm text-gray-500">
              Email: {event.email}
            </p>
          )}

          {event.phone_number && (
            <p className="mt-1 text-sm text-gray-500">
              Phone: {event.phone_number}
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
