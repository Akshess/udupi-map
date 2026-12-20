
"use client";

interface NewspaperCaptureProps {
  onFileSelect: (file: File) => void;
  disabled?: boolean;
}

export default function NewspaperCapture({
  onFileSelect,
  disabled = false,
}: NewspaperCaptureProps) {
  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      event.target.value = "";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      alert("Image size must be below 10 MB.");
      event.target.value = "";
      return;
    }

    onFileSelect(file);
    event.target.value = "";
  };

  return (
    <div className="flex flex-col items-center justify-center
                    rounded-xl border-2 border-dashed
                    border-gray-300 bg-gray-50 p-8
                    text-center">

      <div className="mb-3 text-4xl">📷</div>

      <h3 className="font-semibold text-gray-800">
        Upload Newspaper Image
      </h3>

      <p className="mt-2 text-sm text-gray-500">
        Upload a newspaper clipping or capture it
        using your camera.
      </p>

      <div className="mt-5 flex flex-wrap justify-center gap-3">

        <label className={`cursor-pointer rounded-lg
          bg-blue-600 px-5 py-2.5 text-sm font-medium
          text-white hover:bg-blue-700
          ${disabled ? "pointer-events-none opacity-50" : ""}`}>

          Choose from Gallery

          <input
            type="file"
            accept="image/*"
            className="hidden"
            disabled={disabled}
            onChange={handleChange}
          />
        </label>

        <label className={`cursor-pointer rounded-lg
          border border-gray-300 bg-white px-5 py-2.5
          text-sm font-medium text-gray-700
          hover:bg-gray-100
          ${disabled ? "pointer-events-none opacity-50" : ""}`}>

          Take Photo

          <input
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            disabled={disabled}
            onChange={handleChange}
          />
        </label>

      </div>

      <p className="mt-4 text-xs text-gray-400">
        JPG, PNG or WEBP · Maximum 10 MB
      </p>
    </div>
  );
}
