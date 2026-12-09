import type { FormEvent } from "react";
import { Link } from "react-router";
import { Paths } from "@/routes/paths";
import { AuthCard, AuthField, AuthSubmitButton } from "../AuthCard";

export const RegisterPage = () => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <AuthCard
      title="Create your account"
      description="It only takes a minute."
      footer={
        <p>
          Already have an account?{" "}
          <Link
            to={Paths.LOGIN}
            className="font-medium text-button-primary underline underline-offset-4">
            Log in
          </Link>
        </p>
      }>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <AuthField
          label="Full name"
          name="fullName"
          type="text"
          autoComplete="name"
          placeholder="Your full name"
          required
        />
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
          autoComplete="new-password"
          placeholder="At least 8 characters"
          minLength={8}
          required
        />
        <AuthSubmitButton>Create account</AuthSubmitButton>
      </form>
    </AuthCard>
  );
};
