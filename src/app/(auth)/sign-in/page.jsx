"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FiArrowLeft, FiBookOpen, FiEye, FiEyeOff } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

const SignInForm = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/";

  const handleSignIn = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);
    const { email, password } = Object.fromEntries(formData.entries());

    const trimmedEmail = email?.trim();

    if (!trimmedEmail || !password) {
      return toast.error("Please fill in both email and password.");
    }

    try {
      setLoading(true);

      const { data, error } = await authClient.signIn.email({
        email,
        password,
        callbackURL: callbackUrl,
      });

      if (error) {
        return toast.error(
          error.message || "Invalid email or password. Please try again!",
        );
      }

      if (data) {
        toast.success("Signed in successfully!");
        form.reset();
        router.replace(callbackUrl);
        router.refresh();
      }
    } catch (error) {
      toast.error(error?.message || "Something went wrong! Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = () => {
    toast.success("Google Sign In feature is coming soon!");
  };

  return (
    <section className="flex min-h-screen items-center justify-center px-4 py-8 sm:py-12">
      <div className="w-full max-w-md rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-lg sm:p-8 dark:border-[#343A46] dark:bg-[#1E222A]">
        {/* Logo and Heading */}
        <div className="text-center">
          <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-xl bg-[#059669] text-white">
            <FiBookOpen className="size-7" />
          </div>

          <h1 className="text-xl font-bold sm:text-2xl dark:text-white">
            Welcome{" "}
            <span className="text-[#059669] dark:text-[#34D399]">Back</span>
          </h1>

          <p className="section-text mt-2">
            Sign in to your{" "}
            <span className="font-semibold text-[#059669] dark:text-[#34D399]">
              MentorLagbe
            </span>{" "}
            account.
          </p>
        </div>

        {/* Sign In Form */}
        <form onSubmit={handleSignIn} className="mt-6 space-y-4">
          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Email Address
            </label>

            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
              className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none focus:border-[#059669] dark:border-[#343A46] dark:bg-[#161920] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#34D399]"
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Password
            </label>

            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                placeholder="Enter your password"
                className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2.5 pr-10 text-sm text-slate-800 placeholder:text-slate-400 outline-none focus:border-[#059669] dark:border-[#343A46] dark:bg-[#161920] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#34D399]"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-[#059669] dark:hover:text-[#34D399]"
              >
                {showPassword ? (
                  <FiEyeOff className="size-5" />
                ) : (
                  <FiEye className="size-5" />
                )}
              </button>
            </div>

            {/* Forget Password */}
            <div className="mt-1.5 flex justify-end">
              <button
                type="button"
                onClick={() =>
                  toast.success("Forgot password feature coming soon!")
                }
                className="cursor-pointer text-xs font-medium text-[#059669] hover:underline dark:text-[#34D399]"
              >
                Forget Password?
              </button>
            </div>
          </div>

          {/* Sign In Button */}
          <button
            type="submit"
            disabled={loading}
            className="custom-btn btn-original w-full py-2.5 text-sm disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        {/* Divider */}
        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-[#E2E8F0] dark:bg-[#343A46]"></div>

          <span className="text-xs text-slate-400">OR</span>

          <div className="h-px flex-1 bg-[#E2E8F0] dark:bg-[#343A46]"></div>
        </div>

        {/* Google Sign In */}
        <button
          type="button"
          onClick={handleGoogleSignIn}
          className="custom-btn flex w-full items-center justify-center gap-2 rounded-lg border border-[#E2E8F0] bg-white py-2.5 text-sm text-slate-700 transition-colors hover:border-[#059669] dark:border-[#343A46] dark:bg-[#1E222A] dark:text-slate-300 dark:hover:border-[#34D399]"
        >
          <FcGoogle className="size-5" />
          Continue with Google
        </button>

        {/* Sign Up Link */}
        <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
          Don&apos;t have an account?{" "}
          <Link
            href={
              callbackUrl !== "/"
                ? `/sign-up?callbackUrl=${encodeURIComponent(callbackUrl)}`
                : "/sign-up"
            }
            className="font-semibold text-[#059669] hover:underline dark:text-[#34D399]"
          >
            Sign Up
          </Link>
        </p>

        {/* Back to Home */}
        <div className="mt-4 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition-colors hover:text-[#059669] dark:text-slate-400 dark:hover:text-[#34D399]"
          >
            <FiArrowLeft className="size-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

const SignInPage = () => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center text-sm text-slate-500 dark:text-slate-400">
          Loading...
        </div>
      }
    >
      <SignInForm />
    </Suspense>
  );
};

export default SignInPage;