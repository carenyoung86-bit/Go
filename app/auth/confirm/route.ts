import { createServerClient } from "@supabase/ssr";
import type { EmailOtpType } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;

  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;
  const code = searchParams.get("code");

  let destination = "/login?error=invalid-invitation";

  if (
    !tokenHash && !code
  ) {
    return NextResponse.redirect(
      new URL(destination, origin)
    );
  }

  if (
    tokenHash &&
    type &&
    !["invite", "recovery", "signup", "email", "magiclink"].includes(type)
  ) {
    return NextResponse.redirect(
      new URL(destination, origin)
    );
  }

  // Create the redirect before verification so Supabase
  // session cookies can be attached to this exact response.
  const response = NextResponse.redirect(
    new URL("/set-password", origin)
  );

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },

        setAll(cookiesToSet, headers) {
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

  let error: { message: string } | null = null;

  if (tokenHash && type) {
    const result = await supabase.auth.verifyOtp({
      token_hash: tokenHash,
      type,
    });

    error = result.error;

    if (!error && type !== "invite" && type !== "recovery") {
      response.headers.set(
        "Location",
        new URL("/login?confirmed=1", origin).toString()
      );
    }
  } else if (code) {
    const result =
      await supabase.auth.exchangeCodeForSession(code);

    error = result.error;
  }

  if (error) {
    return NextResponse.redirect(
      new URL("/login?error=invalid-invitation", origin)
    );
  }

  return response;
}