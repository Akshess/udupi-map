"use client";

import { useState } from "react";
import type { IssueCategory } from "../types/issue";

const categories: { value: IssueCategory; label: string }[] = [
  { value: "roads-transport", label: "Roads and transport" },
  { value: "water-drainage", label: "Water and drainage" },
  { value: "waste-cleanliness", label: "Waste and cleanliness" },
  { value: "street-lighting", label: "Street lighting" },
  { value: "public-safety", label: "Public safety" },
  { value: "other", label: "Other" },
];

const inputClass = "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10";

export function IssueForm() {
  const [anonymous, setAnonymous] = useState(false);

  return (
    <form className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7" onSubmit={(event) => event.preventDefault()}>
      <div>
        <label htmlFor="issue-category" className="text-sm font-semibold text-slate-700">Issue category <span className="text-rose-600">*</span></label>
        <select id="issue-category" name="category" required defaultValue="" className={inputClass}>
          <option value="" disabled>Select a category</option>
          {categories.map((category) => <option key={category.value} value={category.value}>{category.label}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="issue-title" className="text-sm font-semibold text-slate-700">Short title <span className="text-rose-600">*</span></label>
        <input id="issue-title" name="title" required maxLength={120} placeholder="Briefly describe the issue" className={inputClass} />
      </div>
      <div>
        <label htmlFor="issue-description" className="text-sm font-semibold text-slate-700">Description <span className="text-rose-600">*</span></label>
        <textarea id="issue-description" name="description" required maxLength={3000} rows={5} placeholder="Add details that could help the relevant team understand the issue." className={inputClass} />
      </div>
      <div>
        <label htmlFor="issue-location" className="text-sm font-semibold text-slate-700">Location <span className="text-rose-600">*</span></label>
        <input id="issue-location" name="location" required maxLength={250} placeholder="Area, street, landmark, or address" className={inputClass} />
        <p className="mt-1.5 text-xs text-slate-500">Map pin selection and precise coordinates need backend/map integration.</p>
      </div>
      <div>
        <label htmlFor="issue-photos" className="text-sm font-semibold text-slate-700">Photographs <span className="font-normal text-slate-500">(optional)</span></label>
        <input id="issue-photos" name="photos" type="file" accept="image/*" multiple className="mt-2 block w-full text-sm text-slate-600 file:mr-4 file:rounded-lg file:border-0 file:bg-teal-50 file:px-4 file:py-2 file:font-semibold file:text-teal-800 hover:file:bg-teal-100" />
        <p className="mt-1.5 text-xs text-slate-500">Photo upload and storage need backend support.</p>
      </div>
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
        <label className="flex cursor-pointer items-start gap-3">
          <input type="checkbox" name="anonymous" checked={anonymous} onChange={(event) => setAnonymous(event.target.checked)} className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-teal-700" />
          <span><span className="block text-sm font-semibold text-slate-800">Submit anonymously</span><span className="mt-1 block text-xs leading-5 text-slate-500">Your name and profile must not appear on a public anonymous report. Secure identity handling requires backend enforcement.</span></span>
        </label>
      </div>
      <div className="rounded-xl bg-amber-50 px-4 py-3 text-sm leading-5 text-amber-900">Report submission and status tracking are not connected yet. This form does not send or save your report.</div>
      <button type="submit" disabled className="cursor-not-allowed rounded-xl bg-teal-800 px-5 py-3 text-sm font-semibold text-white opacity-50" title="Issue reporting backend is not configured">Submit report (coming soon)</button>
      <p className="text-xs text-slate-500">Status updates such as under review, in progress, and resolved will require backend support.</p>
    </form>
  );
}
