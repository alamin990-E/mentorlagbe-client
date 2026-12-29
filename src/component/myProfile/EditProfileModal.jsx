"use client";

import Image from "next/image";
import React, { useState } from "react";
import { toast } from "react-hot-toast";
import { useUser } from "@/context/UserContext";
import {
  FiUser,
  FiPhone,
  FiFileText,
  FiCamera,
  FiSave,
  FiX,
} from "react-icons/fi";

const EditProfileModal = ({ profile, onClose, onSave }) => {
  const [previewImage, setPreviewImage] = useState("");
  const [loading, setLoading] = useState(false);

  const { setUpdatedUser } = useUser();

  const inputStyle =
    "w-full rounded-[7px] border border-[#E2E8F0] bg-white py-2.5 pl-10 pr-3 text-left text-slate-900 placeholder:text-slate-400 outline-none focus:border-[#059669] dark:border-[#343A46] dark:bg-[#0F1016] dark:text-white dark:placeholder:text-slate-500";

  // Preview of image
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) {
      setPreviewImage("");
      return;
    }

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image!");
      e.target.value = "";
      setPreviewImage("");
      return;
    }

    setPreviewImage(URL.createObjectURL(file));
  };

  // Update profile
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    const form = e.currentTarget;
    setLoading(true);

    try {
      const formDataEntries = new FormData(form);
      const data = Object.fromEntries(formDataEntries.entries());

      let imageUrl = profile?.image || "";

      // Upload image to ImageBB
      if (data.image && data.image.size > 0) {
        const imageData = new FormData();
        imageData.append("image", data.image);

        const imageResponse = await fetch(
          `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`,
          {
            method: "POST",
            body: imageData,
          },
        );

        const imageResult = await imageResponse.json();

        if (!imageResponse.ok || !imageResult.success) {
          toast.error("Image upload failed!");
          return;
        }

        imageUrl = imageResult.data.url;
      }

      // Prepare update data
      const updateData = {
        name: data.name,
        phone: data.phone,
        bio: data.bio,
        image: imageUrl,
      };

      // Update profile API
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/users/${profile.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updateData),
        },
      );

      const result = await res.json();

      if (res.ok && result.success) {
        const updatedProfile = {
          ...profile,
          ...updateData,
        };

        setUpdatedUser(updatedProfile);

        toast.success("Profile updated successfully!");

        onSave?.(updatedProfile);
        onClose();
      } else {
        toast.error(result.message || "Failed to update profile!");
      }
    } catch (error) {
      console.error("Profile update error:", error);
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="max-h-[85vh] w-full max-w-md overflow-y-auto rounded-xl border border-[#E2E8F0] bg-white p-5 text-left shadow-xl dark:border-[#343A46] dark:bg-[#1E222A] sm:p-6">

        {/* Header */}
        <div className="mb-4 flex items-center justify-between border-b border-[#E2E8F0] pb-3 dark:border-[#343A46]">
          <div className="text-left">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Edit Profile
            </h2>

            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Update your personal information.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-full p-2 text-slate-600 hover:bg-slate-100 dark:text-white dark:hover:bg-[#343A46]"
          >
            <FiX size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>

          {/* Profile Image */}
          <div className="mb-4 flex flex-col items-start gap-3">
            <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-2 border-[#059669] bg-[#ECFDF5] dark:bg-[#14201C]">
              {previewImage || profile?.image ? (
                <Image
                  src={previewImage || profile.image}
                  alt="Profile Preview"
                  width={96}
                  height={96}
                  unoptimized
                  className="h-full w-full object-cover"
                />
              ) : (
                <FiUser size={38} className="text-[#059669]" />
              )}
            </div>

            <label
              htmlFor="profileImage"
              className="custom-btn btn-original flex cursor-pointer items-center gap-2 px-4 py-2 text-sm"
            >
              <FiCamera size={17} />
              Choose Profile Image
            </label>

            <input
              id="profileImage"
              type="file"
              name="image"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </div>

          {/* Name */}
          <div className="mb-4 space-y-1">
            <label
              htmlFor="editName"
              className="block text-left font-medium text-slate-700 dark:text-slate-200"
            >
              Full Name
            </label>

            <div className="relative">
              <FiUser className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#059669]" />

              <input
                id="editName"
                name="name"
                defaultValue={profile?.name || ""}
                placeholder="Enter your full name"
                className={inputStyle}
              />
            </div>
          </div>

          {/* Phone */}
          <div className="mb-4 space-y-1">
            <label
              htmlFor="editPhone"
              className="block text-left font-medium text-slate-700 dark:text-slate-200"
            >
              Phone Number
            </label>

            <div className="relative">
              <FiPhone className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#059669]" />

              <input
                id="editPhone"
                name="phone"
                type="tel"
                defaultValue={profile?.phone || ""}
                placeholder="Add your phone number"
                className={inputStyle}
              />
            </div>
          </div>

          {/* Bio */}
          <div className="mb-4 space-y-1">
            <label
              htmlFor="editBio"
              className="block text-left font-medium text-slate-700 dark:text-slate-200"
            >
              Bio / Academic Background
            </label>

            <div className="relative">
              <FiFileText className="pointer-events-none absolute left-3 top-3 text-[#059669]" />

              <textarea
                id="editBio"
                name="bio"
                rows={3}
                defaultValue={profile?.bio || ""}
                placeholder="Add your bio"
                className={`${inputStyle} resize-none`}
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-start gap-2 border-t border-[#E2E8F0] pt-4 dark:border-[#343A46] sm:gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="custom-btn btn-outline-custom px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="custom-btn btn-original flex items-center gap-1.5 px-3 py-1.5 text-xs disabled:cursor-not-allowed disabled:opacity-60 sm:gap-2 sm:px-4 sm:py-2 sm:text-sm"
            >
              <FiSave size={16} />
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfileModal;