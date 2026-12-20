"use client";
import React from "react";


interface OCRResultProps {
  text: string;
}

export default function OCRResult({ text }: OCRResultProps) {
  const [expanded, setExpanded] = React.useState(false);

  if (!text) return null;

  return (
    <div className="rounded-xl border border-gray-200
                    bg-white p-5">

      <div className="mb-3 flex items-center
                      justify-between">

        <h3 className="font-semibold text-gray-800">
          Extracted Newspaper Text
        </h3>

        <button
          onClick={() => setExpanded(!expanded)}
          className="text-sm text-blue-600"
        >
          {expanded ? "Show less" : "Show all"}
        </button>
      </div>

      <div className="rounded-lg bg-gray-50 p-4
                      text-sm leading-7 text-gray-700
                      whitespace-pre-wrap">
        {expanded ? text : text.slice(0, 500)}
        {!expanded && text.length > 500 && "..."}
      </div>
    </div>
  );
}
