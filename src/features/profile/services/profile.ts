import type { CommunityProfile } from "../types/profile";

// Connect profile queries and mutations here when a data provider is configured.
export type ProfileResult = { data: CommunityProfile | null; error: string | null };
