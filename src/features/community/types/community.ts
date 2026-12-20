export type CommunityPostKind = "member" | "community" | "club";

export interface CommunityPostAuthor {
  id: string;
  displayName: string;
  username?: string;
  avatarUrl?: string;
}

export interface ClubSummary {
  id: string;
  name: string;
  slug: string;
  avatarUrl?: string;
}

export interface ClubMembership {
  id: string;
  clubId: string;
  memberId: string;
  role: "member" | "moderator" | "admin";
  joinedAt: string;
}

export interface CommunityPost {
  id: string;
  kind: CommunityPostKind;
  author: CommunityPostAuthor;
  /** Set for official Udupi Community announcements. */
  communityName?: string;
  /** Set for club posts. Cross-posts to the main feed retain the member author. */
  club?: ClubSummary;
  /** Member who published a club post to the main community feed. */
  publishedBy?: CommunityPostAuthor;
  title?: string;
  text: string;
  imageUrls: string[];
  createdAt: string;
  likeCount: number;
  commentCount: number;
  viewerHasLiked: boolean;
}

export interface CommunityPostCreate {
  title?: string;
  text: string;
  imageFiles: File[];
  destination: "community";
}

export interface ClubPostCreate extends Omit<CommunityPostCreate, "destination"> {
  destination: "club";
  clubId: string;
}

export interface CommunityFeedPage {
  posts: CommunityPost[];
  nextCursor: string | null;
}
