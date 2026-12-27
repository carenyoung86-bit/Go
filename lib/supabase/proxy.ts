import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },

        setAll(cookiesToSet, headers) {
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value);
          });

          response = NextResponse.next({ request });

          cookiesToSet.forEach(({ name, value, options }) => {
            response.cookies.set(name, value, options);
          });

          Object.entries(headers).forEach(([key, value]) => {
            response.headers.set(key, value);
          });
        },
      },
    }
  );

  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;

  const pathname = request.nextUrl.pathname;

  // These pages must be accessible without an active session.
  // The password page still requires a valid Supabase session
  // before updateUser() can change any password.
  const publicRoutes = [
    "/login",
    "/forgot-password",
    "/set-password",
  ];

  const isPublic =
    publicRoutes.includes(pathname) ||
    pathname.startsWith("/auth/");

  // Redirect unauthenticated visitors to login.
  if (!claims && !isPublic) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", pathname);

    const redirect = NextResponse.redirect(url);

    response.cookies.getAll().forEach((cookie) => {
      redirect.cookies.set(cookie);
    });

    return redirect;
  }

  // Check database permissions for protected pages.
  if (claims && !isPublic) {
    const userId = String(claims.sub ?? "");

    const { data: profile } = await supabase
      .from("profiles")
      .select("role, is_active")
      .eq("id", userId)
      .maybeSingle();

    const allowed =
      profile?.is_active === true &&
      ["admin", "viewer"].includes(profile.role);

    if (!allowed) {
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      url.searchParams.set("reason", "not-approved");

      const redirect = NextResponse.redirect(url);

      response.cookies.getAll().forEach((cookie) => {
        redirect.cookies.set(cookie);
      });

      return redirect;
    }
  }

  return response;
}