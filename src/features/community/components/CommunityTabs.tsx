"use client";

export type CommunityTab = "community" | "clubs";

export function CommunityTabs({ active, onChange }: { active: CommunityTab; onChange: (tab: CommunityTab) => void }) {
  return (
    <div role="tablist" aria-label="Community sections" className="flex items-center gap-1 border-b border-slate-200 bg-white px-4 sm:px-6">
      <button type="button" role="tab" aria-selected={active === "community"} onClick={() => onChange("community")} className={`border-b-2 px-4 py-3 text-sm font-semibold transition ${active === "community" ? "border-teal-700 text-teal-800" : "border-transparent text-slate-500 hover:text-slate-800"}`}>Community</button>
      <button type="button" role="tab" aria-selected={false} disabled aria-label="Clubs, coming soon" className="inline-flex cursor-not-allowed items-center gap-2 border-b-2 border-transparent px-4 py-3 text-sm font-semibold text-slate-400">
        Clubs <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500">Coming Soon</span>
      </button>
    </div>
  );
}
