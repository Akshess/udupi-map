"use client";

import { useState, type FormEvent } from "react";

const fieldClassName = "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10";

export default function ContactPage() {
  const [notice, setNotice] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("Your message form is complete. Message delivery hasn’t been connected yet.");
  }

  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-5 py-10 sm:px-6 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      <div className="pt-2">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">Get in touch</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Contact us</h1>
        <p className="mt-4 max-w-md text-base leading-7 text-slate-600">
          Have a question, suggestion, or feedback about Go Udupi? Send us a message using the form.
        </p>
        <div className="mt-8 rounded-2xl border border-teal-100 bg-teal-50 p-5">
          <p className="font-semibold text-teal-950">We’d love to hear from you</p>
          <p className="mt-1 text-sm leading-6 text-teal-900/80">Share a few details and tell us how we can help.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block text-sm font-semibold text-slate-700">
            Name <span className="text-rose-600">*</span>
            <input name="name" type="text" autoComplete="name" required maxLength={100} placeholder="Your name" className={fieldClassName} />
          </label>
          <label className="block text-sm font-semibold text-slate-700">
            Email address <span className="text-rose-600">*</span>
            <input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" className={fieldClassName} />
          </label>
        </div>
        <label className="mt-5 block text-sm font-semibold text-slate-700">
          Phone number
          <input name="phone" type="tel" autoComplete="tel" maxLength={30} placeholder="Your phone number (optional)" className={fieldClassName} />
        </label>
        <label className="mt-5 block text-sm font-semibold text-slate-700">
          Description <span className="text-rose-600">*</span>
          <textarea name="description" required rows={6} maxLength={3000} placeholder="How can we help?" className={`${fieldClassName} resize-y`} />
        </label>
        <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button type="submit" className="inline-flex items-center justify-center rounded-xl bg-teal-800 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800">
            Send message
          </button>
          <p className="text-xs text-slate-500"><span className="text-rose-600">*</span> Required fields</p>
        </div>
        {notice && <p role="status" className="mt-4 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900">{notice}</p>}
      </form>
    </section>
  );
}
