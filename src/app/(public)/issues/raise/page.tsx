import Link from "next/link";
import { IssueForm } from "@/features/issues/components/IssueForm";

export default function RaiseIssuePage() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-12">
      <Link href="/issues" className="text-sm font-medium text-teal-700 hover:text-teal-900">← Community issues</Link>
      <h1 className="mt-4 text-3xl font-bold text-slate-900">Raise a community issue</h1>
      <p className="mt-3 text-slate-600">Describe the concern and where it is so the community can understand what needs attention.</p>
      <div className="mt-7"><IssueForm /></div>
    </section>
  );
}
