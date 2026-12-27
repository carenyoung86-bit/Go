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
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    let active = true;

    async function checkSession() {
      try {
        const supabase = createClient();

        const { data, error } = await supabase.auth.getUser();

        if (!active) return;

        if (error || !data.user) {
          setMessage(
            "Your link is invalid, expired, or already used. Request a new email."
          );
        } else {
          setEmail(data.user.email ?? "");
          setValidSession(true);
        }
      } catch {
        if (active) {
          setMessage("Unable to verify your account. Try again.");
        }
      }

      if (active) setChecking(false);
    }

    void checkSession();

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

      const { error: signOutError } =
        await supabase.auth.signOut();

      if (signOutError) {
        setComplete(true);
        setMessage(
          "Your password has been updated. Please sign out before logging in again."
        );
        setLoading(false);
        return;
      }

      window.location.replace("/login?password-updated=1");
    } catch {
      setMessage("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  async function finishLogin() {
    const supabase = createClient();
    await supabase.auth.signOut();
    window.location.replace("/login?password-updated=1");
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
          <span>ACCOUNT SECURITY</span>
          <h1>Create your password.</h1>
          <p>
            Set up your GoBig Studios account password below.
          </p>
        </div>

        {checking ? (
          <p>Checking your invitation...</p>
        ) : validSession && !complete ? (
          <form onSubmit={handleSubmit} className="login-form">
            <label htmlFor="email">Account email</label>

            <input
              id="email"
              type="email"
              value={email}
              readOnly
            />

            <label htmlFor="password">New password</label>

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
              Confirm new password
            </label>

            <input
              id="confirm-password"
              type="password"
              value={confirmPassword}
              onChange={(event) =>
                setConfirmPassword(event.target.value)
              }
              placeholder="Enter password again"
              autoComplete="new-password"
              required
            />

            {message && (
              <div className="login-error" role="alert">
                {message}
              </div>
            )}

            <button type="submit" disabled={loading}>
              {loading ? "Saving password..." : "Save password"}
            </button>
          </form>
        ) : complete ? (
          <>
            <div className="login-success">{message}</div>
            <button
              className="password-finish-button"
              onClick={finishLogin}
            >
              Continue to login
            </button>
          </>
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