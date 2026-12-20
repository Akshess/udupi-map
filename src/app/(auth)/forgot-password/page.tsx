import Link from "next/link";
import { ForgotPasswordForm } from "@/features/auth/components/ForgotPasswordForm";

export default function ForgotPasswordPage() {
  return (
    <main className="flex flex-1 items-center justify-center bg-slate-50 px-4 py-12">
      <section className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">Account recovery</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Reset your password</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">Enter the email address for your account. If it’s registered, we’ll send a secure reset link.</p>
        <div className="mt-6"><ForgotPasswordForm /></div>
        <Link href="/login" className="mt-5 inline-flex text-sm font-semibold text-teal-700 hover:text-teal-900">Back to log in</Link>
      </section>
    </main>
  );
}
