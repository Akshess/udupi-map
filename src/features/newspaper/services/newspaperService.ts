
import type { NewspaperExtractionResponse } from "../types/newspaper";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function extractNewspaperEvents(
  file: File
): Promise<NewspaperExtractionResponse> {
  if (!API_URL) {
    throw new Error("Backend API URL is not configured.");
  }

  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(
    `${API_URL}/newspaper/extract`,
    {
      method: "POST",
      body: formData,
    }
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);

    throw new Error(
      errorData?.detail ||
      errorData?.message ||
      "Failed to process newspaper image."
    );
  }

  return response.json();
}
