"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

interface ImagePreviewProps {
  file: File;
  onRemove: () => void;
  onProcess: () => void;
  loading?: boolean;
}

export default function ImagePreview({
  file,
  onRemove,
  onProcess,
  loading = false,
}: ImagePreviewProps) {
  const [preview, setPreview] = useState("");

  useEffect(() => {
    const reader = new FileReader();

    reader.onload = () => {
      setPreview(typeof reader.result === "string" ? reader.result : "");
    };

    reader.onerror = () => setPreview("");
    reader.readAsDataURL(file);

    return () => reader.abort();
  }, [file]);

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-gray-800">Image Preview</h3>
          <p className="text-xs text-gray-500">{file.name}</p>
        </div>

        <button
          onClick={onRemove}
          disabled={loading}
          className="text-sm font-medium text-red-600 hover:text-red-700"
        >
          Remove
        </button>
      </div>

      {preview && (
        <Image
          src={preview}
          alt="Newspaper preview"
          width={1200}
          height={800}
          unoptimized
          className="max-h-[450px] h-auto w-full rounded-lg bg-gray-50 object-contain"
        />
      )}

      <button
        onClick={onProcess}
        disabled={loading}
        className="mt-5 w-full rounded-lg bg-blue-600 px-4 py-3 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "Processing newspaper..." : "Extract Event Information"}
      </button>
    </div>
  );
}
