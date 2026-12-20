"use client";

import dynamic from "next/dynamic";

const LocalAreaMap = dynamic(() => import("./LocalAreaMap"), {
  ssr: false,
  loading: () => <div className="h-full min-h-[360px] w-full animate-pulse bg-gray-100" />,
});

export default function LocalAreaMapClient() {
  return <LocalAreaMap />;
}
