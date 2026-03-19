import { LoginForm } from "@/features/auth/components/login-form";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="jira-shell">
      <div className="jira-card">
        <h2 className="jira-page-title">Login to Your Account</h2>
        <p className="jira-subtext">
          Use your workspace credentials to continue.
        </p>
        <LoginForm />
        <p className="jira-muted">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="jira-link">
            Register here.
          </Link>
        </p>
      </div>
    </div>
  );
}
