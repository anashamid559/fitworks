import { redirectBasedOnRole } from "utils/server-side-helper";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
export function middleware(request: NextRequest) {
  let hasAccess: any = redirectBasedOnRole(request, request.nextUrl.pathname);

  if (!hasAccess.isAutherized && hasAccess.path !== request.nextUrl.pathname) {
    return NextResponse.redirect(new URL(hasAccess.path, request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    //"/general/affiliated-gyms",
   

    "/auth/login",
    "/auth/sign-up",
    "/auth/forgot-password",
    "/auth/reset-password",
    "/auth/expired-link",

  
    "/dashbaord/chat",
    "/dashbaord/gym-management",
    "/dashbaord/gym-management/:path*",
    "/dashbaord/profile-settings",
    "/dashbaord/subscriptions",


    "/dashbaord/services/nutrition",
    "/dashbaord/services/nutrition/plan/:path*",
    "/dashbaord/services/workout",
    "/dashbaord/services/workout/plan/:path*",
    "/dashbaord/services/workout/program/:path*",
  ],
};
