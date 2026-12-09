import { type FormEvent } from "react";
import { Link } from "react-router";
import { ArrowRight, Sparkles } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export const RegisterPage = () => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // logic here, later
  };

  return (
    <div className="w-full">
      {/* Heading */}
      <div className="mb-8">
        <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-yellow-400/20 bg-yellow-500/10">
          <Sparkles className="h-5 w-5 text-yellow-300" />
        </div>

        <h2 className="text-3xl font-semibold tracking-tight text-white">
          Create your account
        </h2>

        <p className="mt-2 text-sm leading-6 text-neutral-500">
          Welcome! Enter your details to get started.
        </p>
      </div>

      {/* Google */}
      <button
        type="button"
        className="flex h-11 w-full items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/4 text-sm font-medium text-neutral-200 transition hover:border-white/20 hover:bg-white/8">
        <svg width="18" height="18" viewBox="0 0 48 48">
          <path
            fill="#EA4335"
            d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
          />
          <path
            fill="#4285F4"
            d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.76 7.18l7.73 5.99c4.51-4.16 7.07-10.29 7.07-17.64Z"
          />
          <path
            fill="#FBBC05"
            d="M10.53 28.59a14.4 14.4 0 0 1 0-9.18l-7.98-6.19a24 24 0 0 0 0 21.56l7.98-6.19Z"
          />
          <path
            fill="#34A853"
            d="M24 48c6.48 0 11.93-2.13 15.9-5.81l-7.73-5.99c-2.15 1.45-4.92 2.3-8.17 2.3-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 43.62 14.62 48 24 48Z"
          />
        </svg>
        Continue with Google
      </button>

      {/* Divider */}
      <div className="my-7 flex items-center gap-4">
        <div className="h-px flex-1 bg-white/8" />
        <span className="text-xs text-neutral-600">OR CONTINUE WITH EMAIL</span>
        <div className="h-px flex-1 bg-white/8" />
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Name */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label htmlFor="first" className="text-xs text-neutral-400">
              First name
            </Label>

            <Input
              id="first"
              name="firstName"
              type="text"
              placeholder="John"
              autoComplete="given-name"
              required
              className="h-11 rounded-xl border-white/10 bg-white/4 px-3 text-sm text-white placeholder:text-neutral-600 focus-visible:border-yellow-400 focus-visible:ring-yellow-400/20"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="last" className="text-xs text-neutral-400">
              Last name
            </Label>

            <Input
              id="last"
              name="lastName"
              type="text"
              placeholder="Doe"
              autoComplete="family-name"
              required
              className="h-11 rounded-xl border-white/10 bg-white/4 px-3 text-sm text-white placeholder:text-neutral-600 focus-visible:border-yellow-400 focus-visible:ring-yellow-400/20"
            />
          </div>
        </div>

        {/* Email */}
        <div className="space-y-2">
          <Label htmlFor="email" className="text-xs text-neutral-400">
            Email address
          </Label>

          <Input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
            className="h-11 rounded-xl border-white/10 bg-white/4 px-3 text-sm text-white placeholder:text-neutral-600 focus-visible:border-yellow-400 focus-visible:ring-yellow-400/20"
          />
        </div>

        {/* Password */}
        <div className="space-y-2">
          <Label htmlFor="password" className="text-xs text-neutral-400">
            Password
          </Label>

          <Input
            id="password"
            name="password"
            type="password"
            placeholder="Create a strong password"
            autoComplete="new-password"
            minLength={8}
            required
            className="h-11 rounded-xl border-white/10 bg-white/4 px-3 text-sm text-white placeholder:text-neutral-600 focus-visible:border-yellow-400 focus-visible:ring-yellow-400/20"
          />

          <p className="text-[11px] text-neutral-600">
            Use at least 8 characters.
          </p>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="group mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-button-primary text-sm font-semibold text-black shadow-lg shadow-yellow-950/30 transition duration-300 hover:from-yellow-500 hover:to-yellow-500 hover:shadow-yellow-900/30 active:scale-[0.98]">
          Create account
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </form>

      {/* Sign in */}
      <p className="mt-8 text-center text-sm text-neutral-500">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-medium text-yellow-300 transition hover:text-yellow-200">
          Sign in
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
