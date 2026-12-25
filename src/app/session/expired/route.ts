import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { safeNext } from "@/lib/query";
import { session } from "@/lib/session";

// A page that met a 401 comes here, because only a route handler or an action may delete a cookie.
export async function GET(request: NextRequest) {
  await session.clear();
  redirect(`/login?next=${encodeURIComponent(safeNext(request.nextUrl.searchParams.get("next")))}`);
}
