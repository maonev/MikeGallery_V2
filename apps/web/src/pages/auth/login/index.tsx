import type { FormEvent } from "react";
import { Link } from "react-router";
import { Paths } from "@/routes/paths";
import { AuthCard, AuthField, AuthSubmitButton } from "../AuthCard";

export const LoginPage = () => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <AuthCard
      title="Welcome back"
      description="Log in to continue."
      footer={
        <p>
          Don&rsquo;t have an account?{" "}
          <Link
            to={Paths.REGISTER}
            className="font-medium text-button-primary underline underline-offset-4">
            Register
          </Link>
        </p>
      }>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <AuthField
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          required
        />
        <AuthField
          label="Password"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="Your password"
          required
        />
        <AuthSubmitButton>Log in</AuthSubmitButton>
      </form>
    </AuthCard>
  );
};
