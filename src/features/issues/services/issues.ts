import type { CommunityIssue } from "../types/issue";

// Connect issue queries and mutations here when a data provider is configured.
export type IssueResult = { data: CommunityIssue | null; error: string | null };
