import type { CommunityStory } from "../types/story";

// Connect story queries and mutations here when a data provider is configured.
export type StoryResult = { data: CommunityStory[]; error: string | null };
