"use client";

import { useState } from "react";
import { useLogin } from "../hooks/use-login.hook";

export function LoginForm() {
  const { mutate, isPending, isError, error } = useLogin();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    mutate({ email, password });
  }

  return (
    <form onSubmit={handleSubmit} className="jira-form">
      <div>
        <label className="jira-label" htmlFor="login-email">
          Email
        </label>
        <input
          id="login-email"
          className="jira-input"
          placeholder="name@company.com"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <div>
        <label className="jira-label" htmlFor="login-password">
          Password
        </label>
        <input
          id="login-password"
          className="jira-input"
          type="password"
          placeholder="Enter your password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      {isError && (
        <p className="jira-error">{error?.message || "Login failed"}</p>
      )}

      <button
        disabled={isPending}
        className="jira-button-primary"
        type="submit"
      >
        {isPending ? "Logging in..." : "Login"}
      </button>
    </form>
  );
}
