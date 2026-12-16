
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { getEvents } from "@/features/events/services/events";
import type { UdupiEvent } from "@/features/events/types/event";

type EventTab = "general" | "recreational" | "my-events";

export default function EventsPage() {
  const [activeTab, setActiveTab] = useState<EventTab>("general");

  const [events, setEvents] = useState<UdupiEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch events through the service layer
  useEffect(() => {
    let isMounted = true;

    async function loadEvents() {
      try {
        setLoading(true);
        setError("");

        const data = await getEvents();

        if (isMounted) {
          setEvents(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load events."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadEvents();

    return () => {
      isMounted = false;
    };
  }, []);

  const tabs: { id: EventTab; label: string }[] = [
    { id: "general", label: "General Events" },
    { id: "recreational", label: "Recreational" },
    { id: "my-events", label: "My Events" },
  ];

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-5 py-8">

      {/* Heading */}
      <section>
        <h1 className="text-3xl font-bold text-gray-900">
          Events
        </h1>

        <p className="mt-2 text-gray-500">
          Discover, plan and organise events around Udupi.
        </p>
      </section>

      {/* Capsule navigation */}
      <div className="mt-7 mb-9">
        <div className="inline-flex max-w-full flex-wrap gap-1 rounded-full bg-gray-100 p-1">

          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-gray-600 hover:bg-gray-200"
              }`}
            >
              {tab.label}
            </button>
          ))}

        </div>
      </div>

      {/* General Events */}
      {activeTab === "general" && (
        <section>
          <h2 className="text-xl font-semibold text-gray-900">
            General Events
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Events you discover and plan to organise in the future.
          </p>

          <div className="mt-6 rounded-2xl border border-dashed border-gray-300 p-8 text-center">
            <div className="text-4xl">📅</div>

            <h3 className="mt-3 font-semibold text-gray-800">
              Your planned events will appear here
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Discover cultural programmes, festivals,
              performances and community events.
            </p>
          </div>

          {/* Newspaper AI section */}
          <div className="mt-6 rounded-2xl border bg-white p-6 shadow-sm">

            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-blue-50 p-3 text-2xl">
                📰
              </div>

              <div>
                <h3 className="font-semibold text-gray-900">
                  Found an event in a newspaper?
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  Let AI read the article and prepare an event draft.
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-dashed border-gray-300 bg-gray-50 p-6 text-center">
              <div className="text-3xl">📷</div>

              <p className="mt-2 font-medium text-gray-700">
                Newspaper AI upload
              </p>

              <p className="mt-1 text-xs text-gray-500">
                Upload and extract event information with AI.
              </p>

              <span className="mt-3 inline-block rounded-full bg-gray-200 px-3 py-1 text-xs text-gray-600">
                Coming soon
              </span>
            </div>

          </div>
        </section>
      )}

      {/* Recreational Events */}
      {activeTab === "recreational" && (
        
<section className="flex min-h-[400px] flex-col items-center justify-center px-6 text-center">
  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="30"
      height="30"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-gray-400"
    >
      <path d="M12 2v4" />
      <path d="m16.2 7.8 2.8-2.8" />
      <path d="M18 12h4" />
      <path d="m16.2 16.2 2.8 2.8" />
      <path d="M12 18v4" />
      <path d="m7.8 16.2-2.8 2.8" />
      <path d="M2 12h4" />
      <path d="m7.8 7.8-2.8-2.8" />
      <circle cx="12" cy="12" r="4" />
    </svg>
  </div>

  <h3 className="text-lg font-semibold text-gray-500">
    No recreational events yet
  </h3>

  <p className="mt-2 max-w-sm text-sm leading-6 text-gray-400">
    Running, marathons, cycling, sports and outdoor activities
    will appear here when events are available.
  </p>
</section>

      )}

      {/* My Events */}
      {activeTab === "my-events" && (
        <section>
          <h2 className="text-xl font-semibold text-gray-900">
            My Events
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Events you have created and organised.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">

            {/* Create Event Tile */}
            <Link
              href="/events/new"
              className="flex aspect-square flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-gray-300 bg-white transition hover:border-blue-500 hover:bg-blue-50"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-4xl font-light text-white transition hover:scale-105">
                +
              </div>

              <span className="font-semibold text-gray-800">
                Create event
              </span>

              <span className="text-xs text-gray-500">
                Add a new event
              </span>
            </Link>

            {/* Events list */}
            {loading ? (
              <p className="col-span-2 self-center text-sm text-gray-500">
                Loading events...
              </p>
            ) : error ? (
              <p className="col-span-2 self-center text-sm text-red-600">
                {error}
              </p>
            ) : events.length > 0 ? (
              events.map((event) => (
                <Link
                  key={event.id}
                  href={`/events/${event.id}`}
                  className="flex aspect-square flex-col justify-between rounded-2xl border bg-white p-4 transition hover:border-blue-400 hover:shadow-md"
                >
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {event.title}
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                      {event.location}
                    </p>
                  </div>

                  <p className="text-xs text-gray-500">
                    {event.start_date}
                  </p>
                </Link>
              ))
            ) : null}

          </div>
        </section>
      )}

    </main>
  );
}
