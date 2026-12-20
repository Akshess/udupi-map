"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ChatBubbleLeftRightIcon,
  MegaphoneIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline";
import { CommunityTabs, type CommunityTab } from "@/features/community/components/CommunityTabs";
import { PostComposer } from "@/features/community/components/PostComposer";
import { PostCard } from "@/features/community/components/PostCard";
import type { CommunityPost } from "@/features/community/types/community";

const posts: CommunityPost[] = [];

export default function CommunityPage() {
  const [activeTab, setActiveTab] = useState<CommunityTab>("community");

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-white">
      <div className="mx-auto min-h-[calc(100vh-4rem)] max-w-[1600px] px-4 py-7 sm:px-7 sm:py-10 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <header className="flex flex-wrap items-start justify-between gap-5">
            <div>
              <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
                <Link href="/" className="hover:text-teal-800">Home</Link>
                <span className="mx-2 text-slate-300">/</span>
                <span className="text-slate-700">Community</span>
              </nav>
              <h1 className="mt-5 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Udupi Community</h1>
              <p className="mt-2 max-w-2xl text-base leading-7 text-slate-600">News, questions, and ideas from people and groups across Udupi.</p>
            </div>
            <Link href="/issues/raise" className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-amber-200 px-4 py-2.5 text-sm font-semibold text-amber-900 transition hover:bg-amber-50">
              <MegaphoneIcon aria-hidden="true" className="h-4 w-4" /> Report a Civic Issue
            </Link>
          </header>

          <section aria-label="About the community feed" className="mt-8 flex items-center gap-4 rounded-2xl bg-sky-50 px-5 py-5 sm:px-7">
            <span className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-sky-700 shadow-sm sm:flex">
              <ChatBubbleLeftRightIcon aria-hidden="true" className="h-7 w-7" />
            </span>
            <div>
              <h2 className="font-semibold leading-6 text-sky-950">Stay up to date with news from across Udupi.</h2>
              <p className="mt-1 text-sm leading-6 text-sky-900/80">Community announcements and local voices will appear here. You can browse without signing in.</p>
            </div>
          </section>

          <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px]">
            <section aria-label="Community feed" className="min-w-0">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                <CommunityTabs active={activeTab} onChange={setActiveTab} />
                <div id="composer"><PostComposer /></div>
                {posts.length ? posts.map((post) => <PostCard key={post.id} post={post} />) : (
                  <div role="status" className="px-6 py-14 text-center sm:py-16">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                      <MegaphoneIcon aria-hidden="true" className="h-6 w-6" />
                    </div>
                    <h2 className="mt-4 text-lg font-semibold text-slate-900">No community posts yet</h2>
                    <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">The feed will show real member updates and community announcements when the community service is connected.</p>
                  </div>
                )}
              </div>
            </section>

            <aside className="space-y-4">
              <section className="rounded-xl border border-slate-200 bg-white p-5">
                <h2 className="text-sm font-semibold text-slate-900">About this space</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">A shared place for residents, local groups, and clubs to connect around Udupi.</p>
                <div className="mt-4 flex items-start gap-2 text-xs leading-5 text-slate-500">
                  <ShieldCheckIcon aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                  <span>Public posts are visible to everyone. Keep personal contact details private.</span>
                </div>
              </section>
              <section className="rounded-xl border border-slate-200 bg-white p-5">
                <h2 className="text-sm font-semibold text-slate-900">Clubs</h2>
                <p className="mt-1.5 text-sm leading-5 text-slate-500">Club spaces and memberships are coming soon.</p>
              </section>
            </aside>
          </div>
        </div>
      </div>
    </main>
  );
}
