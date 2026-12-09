import { type FormEvent } from "react";
import { Link } from "react-router";
import { ArrowRight, LockKeyhole } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export const LoginPage = () => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // connect db later here
  };

  return (
    <div className="w-full">
      {/* Heading */}
      <div className="mb-9">
        <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-button-primary/20 bg-button-primary/8">
          <LockKeyhole className="h-5 w-5 text-button-primary" />
        </div>

        <h2 className="text-3xl font-semibold tracking-tight text-white">
          Welcome back.
        </h2>

        <p className="mt-2 text-sm leading-6 text-neutral-500">
          Enter your credentials to access your account.
        </p>
      </div>

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Email */}
        <div className="space-y-2">
          <Label
            htmlFor="email"
            className="text-xs font-medium text-neutral-400">
            Email address
          </Label>

          <Input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
            className="h-12 rounded-xl border-white/10 bg-white/4 px-4 text-sm text-white placeholder:text-neutral-600 focus-visible:border-button-primary/60 focus-visible:ring-button-primary/20"
          />
        </div>

        {/* Password */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label
              htmlFor="password"
              className="text-xs font-medium text-neutral-400">
              Password
            </Label>

            {/* Connect to your forgot password route later */}
          </div>

          <Input
            id="password"
            name="password"
            type="password"
            placeholder="Enter your password"
            autoComplete="current-password"
            required
            className="h-12 rounded-xl border-white/10 bg-white/4 px-4 text-sm text-white placeholder:text-neutral-600 focus-visible:border-button-primary/60 focus-visible:ring-button-primary/20"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="group mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-button-primary text-sm font-semibold text-black shadow-lg shadow-button-primary/10 transition-all duration-300 hover:bg-[#ffe86c] hover:shadow-button-primary/20 active:scale-[0.98]">
          Sign in
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </form>

      {/* Register */}
      <p className="mt-8 text-center text-sm text-neutral-500">
        Don't have an account?{" "}
        <Link
          to="/register"
          className="font-semibold text-button-primary transition hover:text-[#ffe986]">
          Create account
        </Link>
      </p>

      {/* Footer */}
      <div className="mt-10 border-t border-white/6 pt-5 text-center">
        <p className="text-[11px] tracking-wide text-neutral-600">
          PROTECTED & SECURED BY SUPABASE
        </p>
      </div>
    </div>
  );
};
