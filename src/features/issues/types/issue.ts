export interface CommunityIssue {
  id: string;
  title: string;
  description: string;
  category: IssueCategory;
  location?: { latitude: number; longitude: number };
  locationDescription?: string;
  photographUrls: string[];
  createdAt: string;
  anonymous: boolean;
  status: IssueStatus;
  /** Must be omitted from public issue responses for anonymous reports. */
  reporterId?: string;
}

export type IssueCategory =
  | "roads-transport"
  | "water-drainage"
  | "waste-cleanliness"
  | "street-lighting"
  | "public-safety"
  | "other";

export type IssueStatus = "submitted" | "under-review" | "in-progress" | "resolved";

export interface CommunityIssueCreate {
  title: string;
  description: string;
  category: IssueCategory;
  locationDescription: string;
  photographFiles: File[];
  anonymous: boolean;
}
