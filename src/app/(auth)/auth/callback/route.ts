import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

function safeNextPath(value: string | null) {
  return value?.startsWith("/") && !value.startsWith("//") ? value : "/profile";
}

export async function GET(request: NextRequest) {
  const url = request.nextUrl.clone();
  if (!isSupabaseConfigured()) {
    url.pathname = "/login";
    url.search = "?error=Supabase%20authentication%20is%20not%20configured";
    return NextResponse.redirect(url);
  }

  const code = url.searchParams.get("code");
  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      url.pathname = safeNextPath(url.searchParams.get("next"));
      url.search = "";
      return NextResponse.redirect(url);
    }
  }

  url.pathname = "/login";
  url.search = "?error=This%20authentication%20link%20is%20invalid%20or%20expired";
  return NextResponse.redirect(url);
}
