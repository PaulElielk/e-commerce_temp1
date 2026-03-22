"use client";

import { useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabaseClient";

const inputBase =
  "w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]";

export function AuthForm() {
  const [signInEmail, setSignInEmail] = useState("");
  const [signInPassword, setSignInPassword] = useState("");
  const [signUpFirstName, setSignUpFirstName] = useState("");
  const [signUpLastName, setSignUpLastName] = useState("");
  const [signUpEmail, setSignUpEmail] = useState("");
  const [signUpPassword, setSignUpPassword] = useState("");
  const [signInMessage, setSignInMessage] = useState("");
  const [signUpMessage, setSignUpMessage] = useState("");

  const handleSignIn = async () => {
    setSignInMessage("");
    let supabase;
    try {
      supabase = getSupabaseBrowserClient();
    } catch (error) {
      const message = error instanceof Error ? error.message : "Supabase is not configured.";
      setSignInMessage(message);
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({
      email: signInEmail,
      password: signInPassword,
    });
    if (error) {
      setSignInMessage(error.message);
      return;
    }
    setSignInMessage("Signed in. You can now access your account.");
  };

  const handleSignUp = async () => {
    setSignUpMessage("");
    let supabase;
    try {
      supabase = getSupabaseBrowserClient();
    } catch (error) {
      const message = error instanceof Error ? error.message : "Supabase is not configured.";
      setSignUpMessage(message);
      return;
    }

    const { error } = await supabase.auth.signUp({
      email: signUpEmail,
      password: signUpPassword,
      options: {
        data: {
          first_name: signUpFirstName,
          last_name: signUpLastName,
        },
      },
    });
    if (error) {
      setSignUpMessage(error.message);
      return;
    }
    setSignUpMessage("Account created. Check your email to confirm.");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="reveal rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-elevated)] p-6 shadow-[var(--shadow-soft)]">
        <h2 className="font-display text-3xl tracking-tight">Sign In</h2>
        <p className="mt-2 text-sm text-[var(--color-muted)]">
          Access saved looks and order history.
        </p>
        <div className="mt-6 space-y-4">
          <input
            className={inputBase}
            placeholder="Email address"
            type="email"
            value={signInEmail}
            onChange={(event) => setSignInEmail(event.target.value)}
          />
          <input
            className={inputBase}
            placeholder="Password"
            type="password"
            value={signInPassword}
            onChange={(event) => setSignInPassword(event.target.value)}
          />
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs uppercase tracking-[0.16em] text-[var(--color-muted)]">
          <label className="flex items-center gap-2">
            <input type="checkbox" className="h-4 w-4 accent-[var(--color-accent-strong)]" />
            Remember me
          </label>
          <button type="button" className="underline underline-offset-4">
            Forgot password
          </button>
        </div>
        <button
          type="button"
          className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-[var(--color-text)] px-6 py-3 text-sm uppercase tracking-[0.08em] text-[var(--color-surface)] transition duration-300 hover:bg-[var(--color-accent-strong)]"
          onClick={handleSignIn}
        >
          Sign In
        </button>
        {signInMessage ? (
          <p className="mt-3 text-xs uppercase tracking-[0.16em] text-[var(--color-muted)]">
            {signInMessage}
          </p>
        ) : null}
      </div>

      <div className="reveal rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-soft)]">
        <h2 className="font-display text-3xl tracking-tight">Create Account</h2>
        <p className="mt-2 text-sm text-[var(--color-muted)]">
          Join for early access and personalized edits.
        </p>
        <div className="mt-6 space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <input
              className={inputBase}
              placeholder="First name"
              value={signUpFirstName}
              onChange={(event) => setSignUpFirstName(event.target.value)}
            />
            <input
              className={inputBase}
              placeholder="Last name"
              value={signUpLastName}
              onChange={(event) => setSignUpLastName(event.target.value)}
            />
          </div>
          <input
            className={inputBase}
            placeholder="Email address"
            type="email"
            value={signUpEmail}
            onChange={(event) => setSignUpEmail(event.target.value)}
          />
          <input
            className={inputBase}
            placeholder="Create password"
            type="password"
            value={signUpPassword}
            onChange={(event) => setSignUpPassword(event.target.value)}
          />
        </div>
        <label className="mt-6 flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-[var(--color-muted)]">
          <input type="checkbox" className="h-4 w-4 accent-[var(--color-accent-strong)]" />
          Email me about new drops
        </label>
        <button
          type="button"
          className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-[var(--color-text)] px-6 py-3 text-sm uppercase tracking-[0.08em] text-[var(--color-surface)] transition duration-300 hover:bg-[var(--color-accent-strong)]"
          onClick={handleSignUp}
        >
          Create Account
        </button>
        {signUpMessage ? (
          <p className="mt-3 text-xs uppercase tracking-[0.16em] text-[var(--color-muted)]">
            {signUpMessage}
          </p>
        ) : null}
      </div>
    </div>
  );
}
