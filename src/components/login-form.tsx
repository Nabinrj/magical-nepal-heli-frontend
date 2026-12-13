"use client";

import { useState } from "react";
import { LogIn } from "lucide-react";

export default function LoginForm() {
  const [sent, setSent] = useState(false);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <div className="form-field" style={{ marginBottom: 14 }}>
        <label htmlFor="login-email">Email address</label>
        <input id="login-email" name="email" type="email" placeholder="you@email.com" required />
      </div>
      <div className="form-field">
        <label htmlFor="login-password">Password</label>
        <input id="login-password" name="password" type="password" placeholder="••••••••" required />
      </div>
      <button type="submit" className="form-submit" style={{ width: "100%", marginTop: 18 }}>
        Sign in <LogIn size={15} />
      </button>
      {sent && (
        <p className="form-success" role="status">
          Account login is not enabled in this preview. Please contact us directly to manage a booking or
          request partner access.
        </p>
      )}
      <div className="auth-links">
        <span>Forgot password?</span>
        <span>Need an account? Ask our team.</span>
      </div>
      <div className="auth-divider" />
      <div className="auth-alt">
        <span>Booking as a guest?</span>
        <a href="/plan-your-trip" style={{ color: "var(--blue)", fontWeight: 800 }}>Plan your trip →</a>
      </div>
    </form>
  );
}
