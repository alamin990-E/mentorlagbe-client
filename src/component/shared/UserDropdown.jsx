"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiChevronDown, FiLogOut, FiUser, FiGrid } from "react-icons/fi";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import Image from "next/image";
import { useUser } from "@/context/UserContext";

const UserDropdown = (props) => {
  const router = useRouter();

  const { updatedUser, setUpdatedUser } = useUser();

  const user =
    updatedUser && updatedUser.email === props.user?.email
      ? { ...props.user, ...updatedUser }
      : props.user;

  const [failedImage, setFailedImage] = useState(null);

  const imgError = failedImage === user?.image;

  // If no image, show two letters of name
  const initials = user?.name
    ? user.name.trim().slice(0, 2).toUpperCase()
    : "U";

  const handleLogout = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          setUpdatedUser(null);
          toast.success("Logged out successfully!");
          router.push("/");
          router.refresh();
        },
      },
    });
  };

  return (
    <div className="dropdown dropdown-end">
      {/* Image */}
      <div
        tabIndex={0}
        role="button"
        className="flex cursor-pointer items-center gap-1.5 rounded-full py-1 pr-2 pl-1 transition hover:bg-[#ECFDF5] dark:hover:bg-[#14201C]"
      >
        <div className="avatar">
          <div className="flex size-9 items-center justify-center overflow-hidden rounded-full border border-[#059669] bg-[#059669] text-xs font-bold text-white dark:border-[#34D399] dark:bg-[#14201C] dark:text-[#34D399]">
            {user?.image && !imgError ? (
              <Image
                src={user.image}
                alt={user?.name || "User"}
                width={36}
                height={36}
                referrerPolicy="no-referrer"
                onError={() => setFailedImage(user.image)}
                className="size-full object-cover"
              />
            ) : (
              <p>{initials}</p>
            )}
          </div>
        </div>

        <FiChevronDown className="size-4 text-[#047857] dark:text-[#34D399]" />
      </div>

      {/* Dropdown Menu */}
      <ul
        tabIndex={0}
        className="dropdown-content menu z-50 mt-3 w-60 rounded-xl border border-[#D1FAE5] bg-white p-3 shadow-xl dark:border-[#26372F] dark:bg-[#0F1016]"
      >
        <li className="pointer-events-none px-2 py-1.5">
          <div className="flex flex-col items-start gap-0.5 p-0">
            <p className="w-full truncate text-sm font-bold text-slate-900 dark:text-white">
              {user?.name}
            </p>

            <p className="my-1.5 w-full truncate text-xs text-slate-500 dark:text-slate-400">
              {user?.email}
            </p>

            {user?.role && (
              <span className="my-1.5 inline-flex items-center rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-semibold capitalize text-[#059669] dark:bg-[#14201C] dark:text-[#34D399]">
                {user.role}
              </span>
            )}
          </div>
        </li>

        <div className="my-1.5 h-px bg-[#E2E8F0] dark:bg-[#26372F]"></div>

        {/* Dashboard Link */}
        <li>
          <Link
            href={`/dashboard/${user?.role}`}
            className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-medium text-slate-700 hover:bg-[#ECFDF5] hover:text-[#047857] dark:text-slate-200 dark:hover:bg-[#14201C] dark:hover:text-[#34D399]"
          >
            <FiGrid className="size-4" />
            <span>Dashboard</span>
          </Link>
        </li>

        {/* Profile Link */}
        <li>
          <Link
            href="/dashboard/profile"
            className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-medium text-slate-700 hover:bg-[#ECFDF5] hover:text-[#047857] dark:text-slate-200 dark:hover:bg-[#14201C] dark:hover:text-[#34D399]"
          >
            <FiUser className="size-4" />
            <span>My Profile</span>
          </Link>
        </li>

        {/* Logout Button */}
        <li>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-medium text-slate-700 hover:bg-red-500/10 hover:text-red-500 dark:text-slate-200"
          >
            <FiLogOut className="size-4" />
            <span>Logout</span>
          </button>
        </li>
      </ul>
    </div>
  );
};

export default UserDropdown;