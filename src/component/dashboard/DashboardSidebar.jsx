"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { GraduationCap } from "lucide-react";
import {
  FiLogOut,
  FiX,
  FiHome,
  FiFileText,
  FiPlusCircle,
  FiBookOpen,
  FiUsers,
  FiLayers,
  FiCreditCard,
  FiUserCheck,
  FiUser,
  FiArrowLeft,
} from "react-icons/fi";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { useUser } from "@/context/UserContext";

const MENUS = {
  student: [
    { label: "Overview", href: "/dashboard/student", icon: FiHome },
    {
      label: "My Applications",
      href: "/dashboard/student/my-applications",
      icon: FiFileText,
    },
  ],
  tutor: [
    { label: "Overview", href: "/dashboard/tutor", icon: FiHome },
    {
      label: "Post a Tuition",
      href: "/dashboard/tutor/post-tuition",
      icon: FiPlusCircle,
    },
    {
      label: "My Tuitions",
      href: "/dashboard/tutor/my-tuitions",
      icon: FiBookOpen,
    },
    {
      label: "Applicants",
      href: "/dashboard/tutor/applicants",
      icon: FiUserCheck,
    },
  ],
  admin: [
    { label: "Overview", href: "/dashboard/admin", icon: FiHome },
    { label: "Users", href: "/dashboard/admin/users", icon: FiUsers },
    { label: "Tuitions", href: "/dashboard/admin/tuitions", icon: FiLayers },
    {
      label: "Transactions",
      href: "/dashboard/admin/transactions",
      icon: FiCreditCard,
    },
  ],
};

const DashboardSidebar = ({ user: sessionUser, isOpen, onClose }) => {
  const pathname = usePathname();
  const router = useRouter();

  const { updatedUser, setUpdatedUser } = useUser();

  const user =
    updatedUser && updatedUser.email === sessionUser?.email
      ? { ...sessionUser, ...updatedUser }
      : sessionUser;

  const role = (user?.role || "student").toLowerCase();
  const items = MENUS[role] || MENUS.student;

  const initials = (user?.name || "U").trim().slice(0, 2).toUpperCase();

  const handleSignOut = async () => {
    try {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            setUpdatedUser(null);
            toast.success("Signed out");
            router.replace("/sign-in");
          },
          onError: () => {
            toast.error("Sign out failed");
          },
        },
      });
    } catch {
      toast.error("Sign out failed");
    }
  };

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[1px] md:hidden"
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-52 shrink-0 flex-col border-r border-emerald-200 bg-white transition-transform duration-300 ease-out dark:border-[#26372F] dark:bg-[#0F1016] md:sticky md:top-0 md:z-auto md:w-72 ${
          isOpen ? "translate-x-0" : "-translate-x-full md:hidden"
        }`}
      >
        {/* Sidebar Top Logo + Close Cross */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-emerald-200 px-3 sm:px-4 dark:border-[#26372F]">
          <Link
            href="/"
            onClick={onClose}
            className="font-heading flex min-w-0 items-center gap-1.5 font-bold tracking-tight whitespace-nowrap"
          >
            <GraduationCap
              className="size-6 shrink-0 text-[#059669] sm:size-8 md:size-9 dark:text-[#34D399]"
              strokeWidth={2.2}
            />
            <span className="truncate text-lg sm:text-2xl">
              <span className="text-slate-900 dark:text-white">Mentor</span>
              <span className="text-[#059669] dark:text-[#34D399]">Lagbe</span>
            </span>
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="cursor-pointer rounded-md p-1.5 text-slate-600 transition-colors hover:bg-[#ECFDF5] hover:text-[#059669] dark:text-slate-300 dark:hover:bg-[#14201C] dark:hover:text-[#34D399]"
          >
            <FiX className="size-5" />
          </button>
        </div>

        {/* User Profile */}
        <div className="flex flex-col gap-2 border-b border-emerald-200 p-3.5 sm:p-4 dark:border-[#26372F]">
          <div className="flex items-center gap-3">
            {user?.image ? (
              <Image
                src={user.image}
                alt="Profile"
                width={40}
                height={40}
                className="h-9 w-9 shrink-0 rounded-full object-cover sm:h-10 sm:w-10"
              />
            ) : (
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#ECFDF5] text-xs font-bold text-[#059669] sm:h-10 sm:w-10 sm:text-sm dark:bg-[#14201C] dark:text-[#34D399]">
                {initials}
              </div>
            )}

            <p className="min-w-0 truncate text-sm font-semibold text-slate-900 dark:text-white">
              {user?.name || "User"}
            </p>
          </div>

          <span className="inline-block w-fit rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-medium text-[#059669] capitalize dark:bg-[#14201C] dark:text-[#34D399]">
            {role}
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {items.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => {
                  if (window.innerWidth < 768) onClose();
                }}
                className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                  active
                    ? "bg-[#ECFDF5] text-[#059669] dark:bg-[#14201C] dark:text-[#34D399]"
                    : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"
                }`}
              >
                <Icon className="size-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}

          <div className="-mx-3 mt-3 space-y-1 border-t border-emerald-200 px-3 pt-3 dark:border-[#26372F]">
            <Link
              href="/dashboard/profile"
              onClick={() => {
                if (window.innerWidth < 768) onClose();
              }}
              className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                pathname === "/dashboard/profile"
                  ? "bg-[#ECFDF5] text-[#059669] dark:bg-[#14201C] dark:text-[#34D399]"
                  : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"
              }`}
            >
              <FiUser className="size-4 shrink-0" />
              <span className="truncate">My Profile</span>
            </Link>

            <Link
              href="/"
              onClick={() => {
                if (window.innerWidth < 768) onClose();
              }}
              className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap text-slate-700 transition-colors hover:bg-[#ECFDF5] hover:text-[#059669] dark:text-slate-300 dark:hover:bg-[#14201C] dark:hover:text-[#34D399]"
            >
              <FiArrowLeft className="size-4 shrink-0" />
              <span className="truncate">Back to Home</span>
            </Link>
          </div>
        </nav>

        {/* Sign Out */}
        <div className="mt-auto border-t border-emerald-200 px-3 pt-3 pb-14 dark:border-[#26372F]">
          <button
            type="button"
            onClick={handleSignOut}
            className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium whitespace-nowrap text-rose-600 transition-colors hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10"
          >
            <FiLogOut className="size-4 shrink-0" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default DashboardSidebar;