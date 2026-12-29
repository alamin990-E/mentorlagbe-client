
"use client";

import React, { useState } from "react";
import { authClient } from "@/lib/auth-client";
import {
  FiShield,
  FiCreditCard,
  FiEdit,
  FiPhone,
  FiFileText,
} from "react-icons/fi";
import Image from "next/image";
import EditProfileModal from "./EditProfileModal";

const ProfielForm = () => {
  const { data: session } = authClient.useSession();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);

  const user = session?.user;
  const profileData = profile || user;

  // Get User Profile
  const handleEditProfile = async () => {
    if (!user?.id || loading) return;

    setLoading(true);

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/users/${user.id}`,
        {
          cache: "no-store",
        }
      );

      const result = await res.json();

      if (!res.ok || !result.success) {
        throw new Error(result.message || "Failed to fetch profile!");
      }

      setProfile({
        ...user,
        ...result.user,
        id: user.id,
      });

      setIsModalOpen(true);
    } catch (error) {
      console.error("Profile fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto w-full max-w-6xl space-y-8">
      {/* Page Heading */}
      <div className="text-center">
        <h1 className="section-heading">
          Account{" "}
          <span className="text-[#059669] dark:text-[#34D399]">Profile</span>
        </h1>

        <p className="section-text mt-2">
          Manage your personal information and account details.
        </p>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-3">
        {/* Left Profile Card */}
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 dark:border-[#343A46] dark:bg-[#1E222A]">
          <div className="flex flex-col items-center text-center">
            {/* Profile Image */}
            {profileData?.image ? (
              <Image
                src={profileData.image}
                alt="Profile"
                width={112}
                height={112}
                unoptimized
                className="h-28 w-28 rounded-full border-4 border-[#ECFDF5] object-cover dark:border-[#343A46]"
              />
            ) : (
              <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-[#ECFDF5] bg-[#D1FAE5] text-4xl font-bold text-[#047857] dark:border-[#343A46] dark:bg-[#14201C] dark:text-[#34D399]">
                {profileData?.name
                  ? profileData.name.trim().slice(0, 2).toUpperCase()
                  : "?"}
              </div>
            )}

            {/* Name */}
            <h2 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
              {profileData?.name || "Name not added"}
            </h2>

            {/* Email */}
            <p className="mt-1 break-all text-sm text-slate-600 dark:text-slate-400">
              {profileData?.email || "Email not available"}
            </p>
          </div>

          {/* Account Details */}
          <div className="mt-6 space-y-3 border-t border-[#E2E8F0] pt-5 dark:border-[#343A46]">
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
                  {profileData?.role || "Not assigned"}
                </p>
              </div>
            </div>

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

        {/* Right Profile Card */}
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 dark:border-[#343A46] dark:bg-[#1E222A] md:p-8 lg:col-span-2">
          <div className="mb-6 border-b border-[#E2E8F0] pb-5 dark:border-[#343A46]">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Personal Information
            </h2>

            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Your contact information and academic background.
            </p>
          </div>

          <div className="space-y-6">
            {/* Phone Number */}
            <div>
              <p className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
                <FiPhone className="text-[#059669]" size={17} />
                Phone Number
              </p>

              {profileData?.phone ? (
                <p className="text-base font-semibold text-slate-900 dark:text-white">
                  {profileData.phone}
                </p>
              ) : (
                <p className="text-sm italic text-[#059669] dark:text-[#34D399]">
                  Add your number from Edit Profile
                </p>
              )}
            </div>

            {/* Bio */}
            <div>
              <p className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
                <FiFileText className="text-[#059669]" size={17} />
                Bio / Academic Background
              </p>

              {profileData?.bio ? (
                <p className="whitespace-pre-wrap text-base leading-7 text-slate-700 dark:text-slate-200">
                  {profileData.bio}
                </p>
              ) : (
                <p className="text-sm italic text-[#059669] dark:text-[#34D399]">
                  Add your bio from Edit Profile
                </p>
              )}
            </div>
          </div>

          {/* Edit Button */}
          <div className="mt-6 flex justify-end border-t border-[#E2E8F0] pt-5 dark:border-[#343A46]">
            <button
              type="button"
              onClick={handleEditProfile}
              disabled={loading}
              className="custom-btn btn-original flex items-center gap-2 px-6 py-3 disabled:opacity-60"
            >
              <FiEdit size={18} />
              {loading ? "Loading..." : "Edit Profile"}
            </button>
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {isModalOpen && (
        <EditProfileModal
          profile={profileData}
          onClose={() => setIsModalOpen(false)}
          onSave={(updatedProfile) => setProfile(updatedProfile)}
        />
      )}
    </section>
  );
};

export default ProfielForm;
