"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setLoading(true);
    setMessage("");
    setSuccess(false);

    try {
      const supabase = createClient();

      const { error } =
        await supabase.auth.resetPasswordForEmail(
          email.trim(),
          {
            redirectTo: `${window.location.origin}/auth/confirm`,
          }
        );

      if (error) {
        setMessage(error.message);
      } else {
        setSuccess(true);
        setMessage(
          "If an account exists for this email, a password reset email will be sent."
        );
      }
    } catch {
      setMessage("Unable to send the request. Please try again.");
    }

    setLoading(false);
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
          <span>ACCOUNT RECOVERY</span>
          <h1>Forgot your password?</h1>
          <p>
            Enter your administrator email address and
            we'll send you a password reset link.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <label htmlFor="email">Email address</label>

          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="admin@example.com"
            autoComplete="email"
            required
          />

          {message && (
            <div
              className={success ? "login-success" : "login-error"}
              role="status"
            >
              {message}
            </div>
          )}

          <button type="submit" disabled={loading}>
            {loading ? "Sending..." : "Send reset link"}
          </button>
        </form>

        <div className="forgot-back">
          <a href="/login">← Back to login</a>
        </div>

        <div className="login-bottom">
          GoBig Studios Control Center
        </div>
      </section>
    </main>
  );
}