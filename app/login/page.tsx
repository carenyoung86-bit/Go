"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function SetPasswordPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);
  const [message, setMessage] = useState("");
  const [validSession, setValidSession] = useState(false);

  useEffect(() => {
    let active = true;

    async function checkInvitation() {
      const supabase = createClient();
      const { data, error } = await supabase.auth.getUser();

      if (!active) return;

      if (error || !data.user) {
        setMessage(
          "This invitation link is invalid, expired, or already used. Please request a new invitation."
        );
      } else {
        setEmail(data.user.email ?? "");
        setValidSession(true);
      }

      setChecking(false);
    }

    void checkInvitation();

    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setMessage("");
 
    if (password.length < 8) {
      setMessage("Your password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Your passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.updateUser({
        password,
      });

      if (error) {
        setMessage(error.message);
        setLoading(false);
        return;
      }

      // End the invitation session so the user
      // must sign in with their newly created password.
      await supabase.auth.signOut();

      window.location.replace("/login?password-set=1");
    } catch {
      setMessage("Something went wrong. Please try again.");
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
          <span>ACCOUNT SETUP</span>
          <h1>Create your password.</h1>
          <p>
            Finish setting up your GoBig Studios administrator account.
          </p>
        </div>

        {checking ? (
          <p>Checking your invitation...</p>
        ) : validSession ? (
          <form onSubmit={handleSubmit} className="login-form">
            <label htmlFor="email">Invited email address</label>
            <input
              id="email"
              type="email"
              value={email}
              readOnly
            />

            <label htmlFor="password">Create password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="At least 8 characters"
              autoComplete="new-password"
              minLength={8}
              required
            />

            <label htmlFor="confirm-password">
              Confirm password
            </label>
            <input
              id="confirm-password"
              type="password"
              value={confirmPassword}
              onChange={(event) =>
                setConfirmPassword(event.target.value)
              }
              placeholder="Enter your password again"
              autoComplete="new-password"
              required
            />

            {message && (
              <div className="login-error" role="alert">
                {message}
              </div>
            )}

            <button type="submit" disabled={loading}>
              {loading ? "Saving password..." : "Create password"}
            </button>
          </form>
        ) : (
          <div className="login-error" role="alert">
            {message}
          </div>
        )}

        <div className="login-bottom">
          Secure account setup for GoBig Studios.
        </div>
      </section>
    </main>
  );
}