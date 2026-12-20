
export interface EventSchedule {
  id: number;
  event_id: number;
  date: string;
  start_time: string | null;
  end_time: string | null;
  is_all_day: boolean;
}

export interface EventSocialLink {
  id?: number;
  name: string;
  url: string;
}

export interface UdupiEvent {
  id: number;

  title: string;
  cost: number;
  description: string;

  organizer: string;
  phone_number: string | null;
  email: string | null;
  location: string;

  start_date: string;
  end_date: string;

  // Event media and external links
  image_urls: string[];
  social_links: EventSocialLink[];

  created_by: string | null;
  created_at: string;
  updated_at: string;

  schedules: EventSchedule[];
}

// API request types

export interface EventCreate {
  title: string;
  cost: number;
  description: string;
  organizer: string;
  phone_number?: string | null;
  email?: string | null;
  location: string;
  start_date: string;
  end_date: string;

  image_urls?: string[];
  social_links?: EventSocialLink[];

  schedules: EventScheduleCreate[];
}

export interface EventUpdate {
  title?: string;
  cost?: number;
  description?: string;
  organizer?: string;
  phone_number?: string | null;
  email?: string | null;
  location?: string;
  start_date?: string;
  end_date?: string;

  image_urls?: string[];
  social_links?: EventSocialLink[];

  schedules?: EventScheduleCreate[];
}

export interface EventScheduleCreate {
  date: string;
  start_time?: string | null;
  end_time?: string | null;
  is_all_day?: boolean;
}
