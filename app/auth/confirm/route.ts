import { type NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;

  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type");

  // Only allow the two email flows used by GoBig Studios.
  if (
    !tokenHash ||
    (type !== "invite" && type !== "recovery")
  ) {
    return NextResponse.redirect(
      new URL(
        "/login?error=invalid-or-expired-link",
        request.url
      )
    );
  }

  try {
    // Create a server-side Supabase client.
    // This client saves the verified session into cookies.
    const supabase = await createClient();

    const { error } = await supabase.auth.verifyOtp({
      token_hash: tokenHash,
      type,
    });

    if (error) {
      console.error("Email verification failed:", error.message);

      return NextResponse.redirect(
        new URL(
          "/login?error=invalid-or-expired-link",
          request.url
        )
      );
    }

    // Successful verification: redirect to password setup.
    // The server-side session cookies are preserved.
    return NextResponse.redirect(
      new URL("/set-password", request.url)
    );

  } catch (error) {
    console.error("Confirmation route failed:", error);

    return NextResponse.redirect(
      new URL(
        "/login?error=confirmation-failed",
        request.url
      )
    );
  }
}