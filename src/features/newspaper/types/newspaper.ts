
export interface ExtractedEvent {
  title: string;
  description: string;
  event_date: string;
  start_time: string;
  end_time: string;
  venue: string;
  organizer: string;
  category: string;
  source_text: string;
}

export interface NewspaperExtractionResponse {
  success: boolean;
  extracted_text: string;
  events: ExtractedEvent[];
  message?: string;
}

export interface NewspaperUploadState {
  loading: boolean;
  error: string | null;
  result: NewspaperExtractionResponse | null;
}
