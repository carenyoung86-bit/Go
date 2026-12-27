"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type ConfirmationType = "invite" | "recovery";

export default function ConfirmPage() {
  const [tokenHash, setTokenHash] = useState("");
  const [type, setType] = useState<ConfirmationType | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const token = params.get("token_hash");
    const confirmationType = params.get("type");

    if (
      !token ||
      (confirmationType !== "invite" &&
       confirmationType !== "recovery")
    ) {
      setError(
        "This link is invalid or incomplete. Please request a new email."
      );
      return;
    }

    setTokenHash(token);
    setType(confirmationType);
    setReady(true);
  }, []);

  async function handleContinue() {
    if (!tokenHash || !type) return;

    setLoading(true);
    setError("");

    try {
      const supabase = createClient();

      const { data, error } = await supabase.auth.verifyOtp({
        token_hash: tokenHash,
        type,
      });

      if (error || !data.session || !data.user) {
        setError(
          error?.message ||
          "Verification failed. Please request a new email."
        );
        setLoading(false);
        return;
      }

      // The browser Supabase client stores the authenticated
      // session in cookies through @supabase/ssr.

      window.location.replace("/set-password");
    } catch {
      setError("Unable to verify your link. Please try again.");
      setLoading(false);
    }
  }

  return (
    <main className="login-screen">
      <section className="login-card">

        <div className="login-brand">
          <div className="login-logo">G</div>
          <div>
            <strong>GoBig Studios</strong>
            <span>CONTROL CENTER</span>
          </div>
        </div>

        <div className="login-heading">
          <span>SECURE VERIFICATION</span>

          <h1>
            {type === "recovery"
              ? "Reset your password."
              : "Accept your invitation."}
          </h1>

          <p>
            {type === "recovery"
              ? "Verify your password reset request to continue."
              : "Verify your invitation to finish setting up your account."}
          </p>
        </div>

        {error && (
          <div className="login-error" role="alert">
            {error}
          </div>
        )}

        {ready && (
          <div className="login-form">
            <button
              type="button"
              onClick={handleContinue}
              disabled={loading}
            >
              {loading
                ? "Verifying..."
                : type === "recovery"
                  ? "Continue to password reset"
                  : "Accept invitation"}
            </button>
          </div>
        )}

        <div className="login-bottom">
          GoBig Studios Control Center
        </div>

      </section>
    </main>
  );
}