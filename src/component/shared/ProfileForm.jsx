"use client";

import React from "react";
import { authClient } from "@/lib/auth-client";
import {
  FiCamera,
  FiUser,
  FiMail,
  FiPhone,
  FiFileText,
  FiSave,
  FiShield,
  FiCreditCard,
} from "react-icons/fi";
import Image from "next/image";

const ProfielForm = () => {
  const { data: session } = authClient.useSession();

  return (
    <section className="mx-auto w-full max-w-6xl space-y-8">
      {/* Page Heading */}
      <div className="text-center">
        <h1 className="section-heading">Account Profile</h1>

        <p className="section-text mt-2">
          Manage your personal information and account details.
        </p>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-3">
        {/* Left Profile Card */}
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 dark:border-[#343A46] dark:bg-[#1E222A]">
          {/* Avatar */}
          <div className="flex flex-col items-center text-center">
            <div className="relative">
              {session?.user?.image ? (
                <Image
                  src={session.user.image}
                  alt="Profile"
                  width={112}
                  height={112}
                  className="h-28 w-28 rounded-full border-4 border-[#ECFDF5] object-cover dark:border-[#343A46]"
                />
              ) : (
                <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-[#ECFDF5] bg-[#D1FAE5] text-4xl font-bold text-[#047857] dark:border-[#343A46] dark:bg-[#14201C] dark:text-[#34D399]">
                  {session?.user?.name?.trim().slice(0, 2).toUpperCase()}
                </div>
              )}

              <button
                type="button"
                aria-label="Upload Avatar"
                className="absolute bottom-0 right-0 flex h-9 w-9 items-center justify-center rounded-full bg-[#059669] text-white hover:bg-[#047857]"
              >
                <FiCamera size={18} />
              </button>
            </div>

            <h2 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
              {session?.user?.name}
            </h2>

            <p className="mt-1 break-all text-sm text-slate-600 dark:text-slate-400">
              {session?.user?.email}
            </p>

            <button
              type="button"
              className="custom-btn btn-outline-custom mt-4 px-5 py-2 text-sm"
            >
              Upload Avatar
            </button>
          </div>

          {/* Account Details */}
          <div className="mt-6 space-y-3 border-t border-[#E2E8F0] pt-5 dark:border-[#343A46]">
            {/* Account Role */}
            <div className="flex items-center gap-3 rounded-lg bg-[#ECFDF5] p-3 dark:bg-[#14201C]">
              <FiShield
                size={22}
                className="shrink-0 text-[#047857] dark:text-[#34D399]"
              />

              <div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Account Role
                </p>

                <p className="font-semibold capitalize text-[#047857] dark:text-[#34D399]">
                  {session?.user?.role}
                </p>
              </div>
            </div>

            {/* Subscription Plan */}
            <div className="flex items-center gap-3 rounded-lg bg-[#F8FAFC] p-3 dark:bg-[#0F1016]">
              <FiCreditCard
                size={22}
                className="shrink-0 text-slate-600 dark:text-slate-400"
              />

              <div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Subscription
                </p>

                <p className="font-semibold text-slate-900 dark:text-white">
                  Free Plan
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form Card */}
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 dark:border-[#343A46] dark:bg-[#1E222A] md:p-8 lg:col-span-2">
          {/* Form Heading */}
          <div className="mb-6 border-b border-[#E2E8F0] pb-5 dark:border-[#343A46]">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Personal Information
            </h2>

            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Update your personal details below.
            </p>
          </div>

          {/* Form Fields */}
          <div className="space-y-5">
            {/* Full Name */}
            <div className="space-y-2">
              <label
                htmlFor="fullName"
                className="font-medium text-slate-700 dark:text-slate-200"
              >
                Full Name
              </label>

              <div className="relative">
                <FiUser
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#059669]"
                  size={18}
                />

                <input
                  id="fullName"
                  type="text"
                  defaultValue={session?.user?.name}
                  placeholder="Enter your full name"
                  className="w-full rounded-[7px] border border-[#E2E8F0] bg-transparent py-3 pl-11 pr-4 text-slate-900 outline-none focus:border-[#059669] dark:border-[#343A46] dark:text-white"
                />
              </div>
            </div>

            {/* Email Address */}
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="font-medium text-slate-700 dark:text-slate-200"
              >
                Email Address
              </label>

              <div className="relative">
                <FiMail
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  size={18}
                />

                <input
                  id="email"
                  type="email"
                  value={session?.user?.email || ""}
                  readOnly
                  className="w-full cursor-not-allowed rounded-[7px] border border-[#E2E8F0] bg-slate-100 py-3 pl-11 pr-4 text-slate-500 outline-none dark:border-[#343A46] dark:bg-[#0F1016]"
                />
              </div>
            </div>

            {/* Phone Number */}
            <div className="space-y-2">
              <label
                htmlFor="phone"
                className="font-medium text-slate-700 dark:text-slate-200"
              >
                Phone Number
              </label>

              <div className="relative">
                <FiPhone
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#059669]"
                  size={18}
                />

                <input
                  id="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  className="w-full rounded-[7px] border border-[#E2E8F0] bg-transparent py-3 pl-11 pr-4 text-slate-900 outline-none focus:border-[#059669] dark:border-[#343A46] dark:text-white"
                />
              </div>
            </div>

            {/* Bio */}
            <div className="space-y-2">
              <label
                htmlFor="bio"
                className="font-medium text-slate-700 dark:text-slate-200"
              >
                Bio / Academic Background
              </label>

              <div className="relative">
                <FiFileText
                  className="absolute left-4 top-4 text-[#059669]"
                  size={18}
                />

                <textarea
                  id="bio"
                  rows={5}
                  placeholder="Write about your academic background..."
                  className="w-full resize-y rounded-[7px] border border-[#E2E8F0] bg-transparent py-3 pl-11 pr-4 text-slate-900 outline-none focus:border-[#059669] dark:border-[#343A46] dark:text-white"
                />
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="mt-6 flex justify-end border-t border-[#E2E8F0] pt-5 dark:border-[#343A46]">
            <button
              type="button"
              className="custom-btn btn-original flex items-center gap-2 px-6 py-3"
            >
              <FiSave size={18} />
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfielForm;
