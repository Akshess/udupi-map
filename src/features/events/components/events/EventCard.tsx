
import Link from "next/link";
import { UdupiEvent } from "@/features/events/types/event";

function formatDate(dateStr: string) {
  const [year, month, day] = dateStr.split("-").map(Number);

  return new Date(year, month - 1, day).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatTime(time?: string | null) {
  if (!time) return null;

  const [hours, minutes] = time.split(":").map(Number);

  return new Date(2000, 0, 1, hours, minutes).toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function EventCard({
  event,
}: {
  event: UdupiEvent;
}) {
  const isFree = Number(event.cost) === 0;

  return (
    <Link
      href={`/events/${event.id}`}
      className="block rounded-2xl border bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            {event.organizer}
          </span>

          <h3 className="mt-3 text-xl font-semibold text-gray-900">
            {event.title}
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            📍 {event.location}
          </p>
        </div>

        <div className="shrink-0 rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
          {isFree ? "Free" : `₹${Number(event.cost).toLocaleString("en-IN")}`}
        </div>
      </div>

      {/* Description */}
      <p className="mt-4 line-clamp-3 text-sm text-gray-600">
        {event.description}
      </p>

      {/* Event dates */}
      <div className="mt-5 flex items-center gap-2 text-sm text-gray-600">
        <span>📅</span>
        <span>
          {formatDate(event.start_date)}
          {event.start_date !== event.end_date &&
            ` – ${formatDate(event.end_date)}`}
        </span>
      </div>

      {/* Schedules */}
      {event.schedules?.length > 0 && (
        <div className="mt-4 border-t pt-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
            Schedule
          </p>

          <div className="space-y-2">
            {event.schedules.slice(0, 3).map((schedule) => (
              <div
                key={schedule.id}
                className="flex items-center justify-between text-sm"
              >
                <span className="text-gray-700">
                  {formatDate(schedule.date)}
                </span>

                <span className="text-gray-500">
                  {schedule.is_all_day
                    ? "All day"
                    : schedule.start_time
                      ? `${formatTime(schedule.start_time)}${
                          schedule.end_time
                            ? ` – ${formatTime(schedule.end_time)}`
                            : ""
                        }`
                      : "Time TBA"}
                </span>
              </div>
            ))}

            {event.schedules.length > 3 && (
              <p className="text-xs text-blue-600">
                +{event.schedules.length - 3} more sessions
              </p>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="mt-5 flex items-center justify-between border-t pt-4">
        <span className="text-xs text-gray-500">
          Organized by {event.organizer}
        </span>

        <span className="text-sm font-semibold text-blue-600">
          View details →
        </span>
      </div>
    </Link>
  );
}
