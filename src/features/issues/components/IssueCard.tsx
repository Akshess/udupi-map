import type { CommunityIssue } from "../types/issue";

export function IssueCard({ issue }: { issue: CommunityIssue }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5">
      <h2 className="font-semibold text-slate-900">{issue.title}</h2>
      <p className="mt-2 text-sm text-slate-600">{issue.description}</p>
    </article>
  );
}
