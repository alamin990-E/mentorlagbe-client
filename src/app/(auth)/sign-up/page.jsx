"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiArrowLeft, FiBookOpen, FiEye, FiEyeOff } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import toast from "react-hot-toast"; // sonner হলে: import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

const SignUpPage = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Email & Password Sign Up handler
  const handleSignUp = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);
    const { name, email, password, role } = Object.fromEntries(
      formData.entries(),
    );

    try {
      if (!name || !email || !password) {
        return toast.error("Please fill in all required fields.");
      }
      if (password.length < 6) {
        return toast.error("Password must be at least 6 characters long!");
      }
      if (!/[A-Z]/.test(password)) {
        return toast.error(
          "Password must include at least one uppercase letter!",
        );
      }
      if (!/[a-z]/.test(password)) {
        return toast.error(
          "Password must include at least one lowercase letter!",
        );
      }

      setLoading(true);

      const { data, error } = await authClient.signUp.email({
        name,
        email,
        password,
        role,
        callbackURL: "/sign-in",
      });

      if (error) {
        return toast.error(
          error.message?.toLowerCase().includes("already")
            ? "An account with this email already exists. Please sign in!"
            : error.message || "Registration failed. Please try again!",
        );
      }

      if (data) {
        toast.success("Account created successfully! Please sign in.");
        form.reset();
        router.push("/sign-in");
        router.refresh();
      }
    } catch (error) {
      toast.error(error?.message || "Something went wrong! Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Google button placeholder toast
  const handleGoogleSignUp = () => {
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

          <h1 className="whitespace-nowrap text-xl font-bold sm:text-2xl dark:text-white">
            Create Your{" "}
            <span className="text-[#059669] dark:text-[#34D399]">Account</span>
          </h1>

          <p className="section-text mt-2">
            Join{" "}
            <span className="font-semibold text-[#059669] dark:text-[#34D399]">
              MentorLagbe
            </span>{" "}
            as a student or tutor.
          </p>
        </div>

        {/* Sign Up Form */}
        <form onSubmit={handleSignUp} className="mt-6 space-y-4">
          {/* Full Name */}
          <div>
            <label
              htmlFor="name"
              className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Full Name
            </label>

            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder="Enter your full name"
              className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none focus:border-[#059669] dark:border-[#343A46] dark:bg-[#161920] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#34D399]"
            />
          </div>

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

          {/* Role Selection */}
          <div>
            <p className="mb-1.5 text-sm font-medium text-slate-700 dark:text-slate-300">
              Join As
            </p>

            <div className="grid grid-cols-2 gap-3">
              <label className="flex items-center gap-2 rounded-lg border border-[#E2E8F0] p-3 text-sm text-slate-700 dark:border-[#343A46] dark:text-slate-300">
                <input
                  type="radio"
                  name="role"
                  value="student"
                  defaultChecked
                  className="accent-[#059669]"
                />
                Student
              </label>

              <label className="flex items-center gap-2 rounded-lg border border-[#E2E8F0] p-3 text-sm text-slate-700 dark:border-[#343A46] dark:text-slate-300">
                <input
                  type="radio"
                  name="role"
                  value="tutor"
                  className="accent-[#059669]"
                />
                Tutor
              </label>
            </div>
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
                autoComplete="new-password"
                required
                placeholder="Min 6 chars, 1 uppercase & 1 lowercase"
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
          </div>

          {/* Sign Up Button */}
          <button
            type="submit"
            disabled={loading}
            className="custom-btn btn-original w-full py-2.5 text-sm disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Creating Account..." : "Sign Up"}
          </button>
        </form>

        {/* Divider */}
        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-[#E2E8F0] dark:bg-[#343A46]"></div>

          <span className="text-xs text-slate-400">OR</span>

          <div className="h-px flex-1 bg-[#E2E8F0] dark:bg-[#343A46]"></div>
        </div>

        {/* Google Sign Up */}
        <button
          type="button"
          onClick={handleGoogleSignUp}
          className="custom-btn flex w-full items-center justify-center gap-2 rounded-lg border border-[#E2E8F0] bg-white py-2.5 text-sm text-slate-700 transition-colors hover:border-[#059669] dark:border-[#343A46] dark:bg-[#1E222A] dark:text-slate-300 dark:hover:border-[#34D399]"
        >
          <FcGoogle className="size-5" />
          Continue with Google
        </button>

        {/* Sign In Link */}
        <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
          Already have an account?{" "}
          <Link
            href="/sign-in"
            className="font-semibold text-[#059669] hover:underline dark:text-[#34D399]"
          >
            Sign In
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

export default SignUpPage;