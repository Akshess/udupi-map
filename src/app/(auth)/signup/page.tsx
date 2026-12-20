import { SignupForm } from "@/features/auth/components/SignupForm";

export default function SignupPage() {
  return (
    <main className="flex flex-1 items-center justify-center bg-slate-50 px-4 py-12">
      <section className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">Join the community</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Create an account</h1>
        <p className="mt-2 text-sm text-slate-600">Create an account to take part in Udupi Map.</p>
        <div className="mt-6"><SignupForm /></div>
        <p className="mt-5 text-center text-xs text-slate-500">We’ll send an email verification link before activating your account.</p>
      </section>
    </main>
  );
}
