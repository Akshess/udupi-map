
"use client";

import { useState } from "react";
import Link from "next/link";

import NewspaperUploader from "@/features/newspaper/components/NewsPaperUploader";
import type { ExtractedEvent } from "@/features/newspaper/types/newspaper";

interface Props {
  onCreateDraft: (event: ExtractedEvent) => void;
  onManualEntry: () => void;
}

export default function EventCreationMethod({
  onCreateDraft,
  onManualEntry,
}: Props) {
  const [method, setMethod] = useState<"manual" | "newspaper" | null>(null);

  return (
    <div className="space-y-6">

      {/* Creation method selection */}
      {!method && (
        <div>
          <Link
            href="/events"
            className="mb-6 inline-block text-sm text-blue-600 hover:underline"
          >
            ← Back to events
          </Link>

          <h2 className="text-xl font-semibold text-gray-900">
            How would you like to create your event?
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Choose a method to get started.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">

            {/* Manual Entry */}
            <button
              type="button"
              onClick={() => {
                setMethod("manual");
                onManualEntry();
              }}
              className="rounded-xl border border-gray-200 p-6 text-left transition hover:border-blue-500 hover:bg-blue-50"
            >
              <div className="text-3xl">✍️</div>

              <h3 className="mt-3 font-semibold text-gray-900">
                Manual Entry
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Enter event details yourself using the event form.
              </p>
            </button>

            {/* Newspaper AI */}
            <button
              type="button"
              onClick={() => setMethod("newspaper")}
              className="rounded-xl border border-gray-200 p-6 text-left transition hover:border-blue-500 hover:bg-blue-50"
            >
              <div className="text-3xl">📰</div>

              <h3 className="mt-3 font-semibold text-gray-900">
                Newspaper AI
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Upload a newspaper clipping and let AI extract event details.
              </p>

              <span className="mt-3 inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                AI Powered
              </span>
            </button>

          </div>
        </div>
      )}

      {/* Newspaper AI uploader */}
      {method === "newspaper" && (
        <div>
          <button
            type="button"
            onClick={() => setMethod(null)}
            className="mb-4 text-sm text-blue-600 hover:underline"
          >
            ← Back to creation methods
          </button>

          <h2 className="text-xl font-semibold text-gray-900">
              Upload a newspaper clipping
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Let AI extract event details from the newspaper. You can
              review and edit them before publishing.
            </p>

          <NewspaperUploader
            onCreateDraft={(event) => {
              onCreateDraft(event);
              setMethod("manual");
            }}
          />
        </div>
      )}

    </div>
  );
}
