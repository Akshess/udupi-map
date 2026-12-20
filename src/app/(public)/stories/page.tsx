import Link from "next/link";
import { BookOpenIcon, MapPinIcon, SparklesIcon } from "@heroicons/react/24/outline";
import { FloatingWriteStoryButton, StorySignInPrompt } from "@/features/stories/components/StoryActions";

const topics = ["Culture", "Food", "Places", "People", "Everyday Udupi"];

export default function StoriesPage() {
  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[#fbfaf8]">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
          <Link href="/" className="hover:text-teal-800">Home</Link><span className="mx-2 text-slate-300">/</span><span className="text-slate-700">Stories</span>
        </nav>

        <header className="mt-8 border-b border-slate-200 pb-8 sm:mt-10 sm:pb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-800">Udupi voices</p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-medium leading-tight tracking-tight text-slate-900 sm:text-5xl">Stories from the place we call home.</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">Personal essays, local discoveries, and moments from life in Udupi.</p>
          <StorySignInPrompt />
        </header>

        <div className="grid gap-10 py-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-16 lg:py-10">
          <section aria-labelledby="story-feed-title" className="min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <h2 id="story-feed-title" className="font-serif text-xl font-semibold text-slate-900">Stories for you</h2>
              <span className="text-sm text-slate-500">Udupi</span>
            </div>
            <div role="status" className="py-16 text-center sm:py-20">
              <BookOpenIcon aria-hidden="true" className="mx-auto h-8 w-8 text-slate-400" />
              <h3 className="mt-4 font-serif text-xl font-semibold text-slate-900">The next story is waiting to be told.</h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">Community stories will appear here when story publishing and feed services are connected.</p>
            </div>
          </section>

          <aside className="space-y-6 lg:border-l lg:border-slate-200 lg:pl-8">
            <section>
              <div className="flex items-center gap-2 text-slate-800"><SparklesIcon aria-hidden="true" className="h-5 w-5 text-teal-700" /><h2 className="text-sm font-semibold">Explore topics</h2></div>
              <div className="mt-4 flex flex-wrap gap-2">
                {topics.map((topic) => <span key={topic} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">{topic}</span>)}
              </div>
            </section>
            <section className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-2 text-slate-800"><MapPinIcon aria-hidden="true" className="h-5 w-5 text-teal-700" /><h2 className="text-sm font-semibold">Rooted in Udupi</h2></div>
              <p className="mt-2 text-sm leading-6 text-slate-600">A reading space for the people, places, and ideas that make this coast home.</p>
            </section>
          </aside>
        </div>
      </div>
      <FloatingWriteStoryButton />
    </main>
  );
}
