import Link from "next/link";
import { LoginForm } from "@/features/auth/components/LoginForm";

type LoginPageProps = {
  searchParams: Promise<{ next?: string; message?: string; error?: string }>;
};

function safeNextPath(value?: string) {
  return value?.startsWith("/") && !value.startsWith("//") ? value : "/profile";
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const nextPath = safeNextPath(params.next);

  return (
    <main className="flex flex-1 items-center justify-center bg-slate-50 px-4 py-12">
      <section className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">Welcome back</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Log in</h1>
        <p className="mt-2 text-sm text-slate-600">Sign in to your Udupi Map account.</p>
        {params.message && <p role="status" className="mt-5 rounded-xl bg-teal-50 p-3 text-sm text-teal-900">{params.message}</p>}
        {params.error && <p role="alert" className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-800">{params.error}</p>}
        <div className="mt-6"><LoginForm nextPath={nextPath} /></div>
        <p className="mt-6 text-center text-sm text-slate-600">New to Udupi Map? <Link href="/signup" className="font-semibold text-teal-700 hover:text-teal-900">Create an account</Link></p>
      </section>
    </main>
  );
}
