import {
  ArrowPathRoundedSquareIcon,
  ChatBubbleOvalLeftIcon,
  HeartIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import type { CommunityPost } from "../types/community";

function formatPostIdentity(post: CommunityPost) {
  if (post.kind === "community") {
    return { title: post.communityName ?? "Udupi Community", detail: "Official community post" };
  }
  if (post.kind === "club" && post.club) {
    return {
      title: post.communityName ?? "Udupi Community",
      detail: `${post.club.name} · Posted by ${post.publishedBy?.displayName ?? post.author.displayName}`,
    };
  }
  return { title: post.author.displayName, detail: post.author.username ? `@${post.author.username}` : "Community member" };
}

export function PostCard({ post }: { post: CommunityPost }) {
  const identity = formatPostIdentity(post);
  const kindLabel = post.kind === "club" ? "Club post" : post.kind === "community" ? "Community post" : "Member post";

  return (
    <article className="border-b border-slate-100 bg-white px-4 py-5 sm:px-6" aria-label={kindLabel}>
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-teal-50 text-sm font-bold text-teal-800">
          {post.author.avatarUrl ? <Image src={post.author.avatarUrl} alt="" width={44} height={44} unoptimized className="h-full w-full object-cover" /> : identity.title.slice(0, 1).toUpperCase()}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <p className="font-semibold text-slate-900">{identity.title}</p>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">{kindLabel}</span>
            <span className="text-xs text-slate-500">posted</span>
            <time className="text-xs text-slate-500" dateTime={post.createdAt}>{new Date(post.createdAt).toLocaleDateString()}</time>
          </div>
          {identity.detail && <p className="mt-0.5 text-xs text-slate-500">{identity.detail}</p>}
          {post.title && <h2 className="mt-3 text-xl font-medium leading-snug text-blue-700 sm:text-2xl">{post.title}</h2>}
          <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-800">{post.text}</p>
          {post.imageUrls.length > 0 && (
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {post.imageUrls.map((url) => <Image key={url} src={url} alt="Community post attachment" width={1200} height={900} unoptimized className="max-h-96 w-full rounded-2xl border border-slate-100 object-cover" />)}
            </div>
          )}
          <div className="mt-4 flex max-w-md items-center gap-5 text-sm text-blue-700">
            <button type="button" disabled aria-label={`${post.commentCount} comments; sign in and backend support required`} className="inline-flex items-center gap-1.5 disabled:cursor-not-allowed"><ChatBubbleOvalLeftIcon className="h-4 w-4" />{post.commentCount} comments</button>
            <button type="button" disabled aria-label={`${post.likeCount} likes; sign in and backend support required`} className="inline-flex items-center gap-1.5 disabled:cursor-not-allowed"><HeartIcon className="h-4 w-4" />{post.likeCount}</button>
            <button type="button" disabled aria-label="Sharing will be available with community backend support" className="inline-flex items-center gap-1.5 disabled:cursor-not-allowed"><ArrowPathRoundedSquareIcon className="h-4 w-4" />Share</button>
          </div>
        </div>
      </div>
    </article>
  );
}
