import Link from "next/link";

export function AuthPrompt({ message = "Log in to continue." }: { message?: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <p className="text-sm text-slate-700">{message}</p>
      <Link href="/login" className="mt-2 inline-flex text-sm font-semibold text-teal-700 hover:text-teal-900">Log in →</Link>
    </div>
  );
}
