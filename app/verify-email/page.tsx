"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type VerificationType = "invite" | "recovery";

export default function VerifyEmailPage() {
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [type, setType] = useState<VerificationType>("invite");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requestedType = params.get("type");

    if (
      requestedType !== "invite" &&
      requestedType !== "recovery"
    ) {
      setMessage("Invalid verification request.");
      return;
    }

    setType(requestedType);
    setReady(true);
  }, []);

  async function handleVerify(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setMessage("");

    const cleanEmail = email.trim().toLowerCase();
    const cleanToken = token.trim().replace(/\s/g, "");

    if (!/^\d{6}$/.test(cleanToken)) {
      setMessage("Enter the 6-digit code from your email.");
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();

      const { data, error } = await supabase.auth.verifyOtp({
        email: cleanEmail,
        token: cleanToken,
        type,
      });

      if (error) {
        setMessage(error.message);
        setLoading(false);
        return;
      }

      if (!data.session || !data.user) {
        setMessage("Verification completed but no login session was created. Request a new code.");
        setLoading(false);
        return;
      }

      window.location.replace("/set-password");
    } catch {
      setMessage("Unable to verify your code. Please try again.");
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
          <span>EMAIL VERIFICATION</span>

          <h1>
            {type === "invite"
              ? "Accept your invitation."
              : "Verify your password reset."}
          </h1>

          <p>
            Enter your email address and the 6-digit verification
            code sent to your inbox.
          </p>
        </div>

        {ready ? (
          <form onSubmit={handleVerify} className="login-form">

            <label htmlFor="email">Email address</label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="your@email.com"
              autoComplete="email"
              required
            />

            <label htmlFor="token">6-digit verification code</label>

            <input
              id="token"
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={token}
              onChange={(event) =>
                setToken(event.target.value.replace(/\D/g, "").slice(0, 6))
              }
              placeholder="000000"
              autoComplete="one-time-code"
              required
            />

            {message && (
              <div className="login-error" role="alert">
                {message}
              </div>
            )}

            <button type="submit" disabled={loading}>
              {loading ? "Verifying..." : "Verify email"}
            </button>

          </form>
        ) : (
          <div className="login-error">{message}</div>
        )}

        <div className="login-bottom">
          GoBig Studios Control Center
        </div>

      </section>
    </main>
  );
}