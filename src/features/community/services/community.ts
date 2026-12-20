import type { CommunityFeedPage, CommunityPostCreate } from "../types/community";

/**
 * Backend integration boundary. No community feed endpoint is currently
 * configured in this project, so this service intentionally performs no request.
 */
export async function getCommunityFeed(): Promise<CommunityFeedPage> {
  throw new Error("Community feed API is not configured.");
}

/** Posting must be authenticated and authorized by the backend. */
export async function createCommunityPost(
  payload: CommunityPostCreate,
): Promise<never> {
  void payload;
  throw new Error("Community posting API and authentication are not configured.");
}
