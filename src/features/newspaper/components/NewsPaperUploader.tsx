
"use client";

import { useState } from "react";

import NewspaperCapture from "./NewspaperCapture";
import ImagePreview from "./ImagePreview";
import OCRResult from "./OCRResult";
import EventExtractionForm from "./EventExtractionForm";

import { extractNewspaperEvents } from "../services/newspaperService";

import type { ExtractedEvent } from "../types/newspaper";

interface NewspaperUploaderProps {
  onCreateDraft: (event: ExtractedEvent) => void;
}

export default function NewspaperUploader({
  onCreateDraft,
}: NewspaperUploaderProps) {

  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [extractedText, setExtractedText] = useState("");
  const [events, setEvents] = useState<ExtractedEvent[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);
    setError("");
    setExtractedText("");
    setEvents([]);
    setSelectedIndex(0);
  };

  const handleRemove = () => {
    setFile(null);
    setError("");
    setExtractedText("");
    setEvents([]);
    setSelectedIndex(0);
  };

  const handleProcess = async () => {
    if (!file) return;

    setLoading(true);
    setError("");
    setEvents([]);
    setExtractedText("");

    try {
      const result = await extractNewspaperEvents(file);

      setExtractedText(result.extracted_text || "");
      setEvents(result.events || []);

      if (!result.success) {
        setError(result.message || "Extraction was unsuccessful.");
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleEventChange = (updated: ExtractedEvent) => {
    setEvents((previous) =>
      previous.map((event, index) =>
        index === selectedIndex ? updated : event
      )
    );
  };

  return (
    <div className="space-y-6">

      {!file && (
        <NewspaperCapture
          onFileSelect={handleFileSelect}
        />
      )}

      {file && (
        <ImagePreview
          file={file}
          onRemove={handleRemove}
          onProcess={handleProcess}
          loading={loading}
        />
      )}

      {loading && (
        <div className="rounded-lg bg-blue-50 p-5
                        text-center text-sm text-blue-700">
          <div className="mb-2 animate-spin text-2xl">
            ⏳
          </div>
          Reading newspaper and extracting event
          information...
        </div>
      )}

      {error && (
        <div role="alert" className="rounded-lg
                     border border-red-200 bg-red-50
                     p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {extractedText && (
        <OCRResult text={extractedText} />
      )}

      {events.length > 0 && (
        <div className="space-y-4">

          <div>
            <h3 className="text-lg font-semibold">
              Detected Events ({events.length})
            </h3>

            <p className="text-sm text-gray-500">
              Select an event to review its details.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {events.map((event, index) => (
              <button
                key={index}
                onClick={() => setSelectedIndex(index)}
                className={`rounded-lg border px-4 py-2
                  text-sm ${
                    selectedIndex === index
                      ? "border-blue-600 bg-blue-50 text-blue-700"
                      : "border-gray-200 bg-white text-gray-700"
                  }`}
              >
                Event {index + 1}
              </button>
            ))}
          </div>

          <EventExtractionForm
            event={events[selectedIndex]}
            onChange={handleEventChange}
            onCreateDraft={onCreateDraft}
          />

        </div>
      )}

      {extractedText && events.length === 0 && !loading && (
        <div className="rounded-lg bg-yellow-50 p-4
                        text-sm text-yellow-800">
          No events were detected. You can try another
          newspaper image.
        </div>
      )}

    </div>
  );
}
