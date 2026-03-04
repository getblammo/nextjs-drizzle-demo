"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function handleOAuth(provider: string) {
    await signIn(provider, { callbackUrl: "/dashboard" });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const form = new FormData(e.currentTarget);

    const result = await signIn("credentials", {
      email: form.get("email"),
      password: form.get("password"),
      redirect: false,
    });

    if (result?.error) {
      setError("Invalid email or password");
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div className="container">
      <h1>Login</h1>

      <div className="oauth-buttons">
        <button
          type="button"
          className="oauth-btn oauth-btn-google"
          onClick={() => handleOAuth("google")}
        >
          Sign in with Google
        </button>
        <button
          type="button"
          className="oauth-btn oauth-btn-github"
          onClick={() => handleOAuth("github")}
        >
          Sign in with GitHub
        </button>
      </div>

      <div className="divider">or</div>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required />
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" required />
        </div>
        <button type="submit">Sign In</button>
        {error && <p className="error">{error}</p>}
      </form>
      <p style={{ marginTop: "1rem" }}>
        Don&apos;t have an account? <a href="/signup">Sign up</a>
      </p>
    </div>
  );
}
