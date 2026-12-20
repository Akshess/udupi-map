"use client";

import Link from "next/link";
import { useAuth } from "./AuthProvider";
import { SignOutButton } from "./SignOutButton";

export function UserMenu() {
  const { user, loading } = useAuth();
  if (loading) return <span className="h-9 w-24 animate-pulse rounded-full bg-gray-100" aria-label="Checking account" />;
  if (!user) return <Link href="/login" className="text-sm font-medium text-teal-700">Log in</Link>;

  const name = typeof user.user_metadata.display_name === "string"
    ? user.user_metadata.display_name
    : user.email ?? "Profile";

  return (
    <div className="flex items-center gap-3">
      <Link href="/profile" className="text-sm font-medium text-teal-700">{name}</Link>
      <SignOutButton />
    </div>
  );
}
