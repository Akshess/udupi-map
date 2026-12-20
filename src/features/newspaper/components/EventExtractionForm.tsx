
"use client";

import type { ExtractedEvent } from "../types/newspaper";

interface EventExtractionFormProps {
  event: ExtractedEvent;
  onChange: (event: ExtractedEvent) => void;
  onCreateDraft: (event: ExtractedEvent) => void;
}

export default function EventExtractionForm({
  event,
  onChange,
  onCreateDraft,
}: EventExtractionFormProps) {

  const updateField = (
    field: keyof ExtractedEvent,
    value: string
  ) => {
    onChange({
      ...event,
      [field]: value,
    });
  };

  const fields = [
    { label: "Event Title", key: "title" },
    { label: "Description", key: "description" },
    { label: "Date", key: "event_date", type: "date" },
    { label: "Start Time", key: "start_time", type: "time" },
    { label: "End Time", key: "end_time", type: "time" },
    { label: "Venue", key: "venue" },
    { label: "Organizer", key: "organizer" },
    { label: "Category", key: "category" },
  ] as const;

  return (
    <div className="rounded-xl border border-gray-200
                    bg-white p-5">

      <div className="mb-5">
        <h3 className="text-lg font-semibold text-gray-900">
          Review Extracted Event
        </h3>

        <p className="mt-1 text-sm text-gray-500">
          AI-generated information may not be completely
          accurate. Review before creating a draft.
        </p>
      </div>

      <div className="space-y-4">

        {fields.map(({ label, key, ...field }) => (
          <div key={key}>
            <label className="mb-1 block text-sm
                              font-medium text-gray-700">
              {label}
            </label>

            {key === "description" ? (
              <textarea
                value={event[key]}
                onChange={(e) =>
                  updateField(key, e.target.value)
                }
                rows={4}
                className="w-full rounded-lg border
                           border-gray-300 p-3 text-sm
                           focus:border-blue-500
                           focus:outline-none"
              />
            ) : (
              <input
                type={"type" in field ? field.type : "text"}
                value={event[key]}
                onChange={(e) =>
                  updateField(key, e.target.value)
                }
                className="w-full rounded-lg border
                           border-gray-300 p-3 text-sm
                           focus:border-blue-500
                           focus:outline-none"
              />
            )}
          </div>
        ))}

        <div>
          <label className="mb-1 block text-sm
                            font-medium text-gray-700">
            Original Newspaper Text
          </label>

          <textarea
            value={event.source_text}
            readOnly
            rows={3}
            className="w-full rounded-lg border
                       border-gray-200 bg-gray-50
                       p-3 text-sm text-gray-500"
          />
        </div>

      </div>

      <button
        onClick={() => onCreateDraft(event)}
        disabled={!event.title.trim()}
        className="mt-6 w-full rounded-lg bg-blue-600
                   px-4 py-3 font-medium text-white
                   hover:bg-blue-700 disabled:opacity-50"
      >
        Create Event Draft
      </button>

    </div>
  );
}
