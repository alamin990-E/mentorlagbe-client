"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { RxHamburgerMenu } from "react-icons/rx";
import { FiSun, FiMoon } from "react-icons/fi";
import { authClient } from "@/lib/auth-client";
import DashboardSidebar from "@/component/dashboard/DashboardSidebar";

const getDashboardTitle = (pathname, role) => {
  if (pathname?.startsWith("/dashboard/student")) return "Student Dashboard";
  if (pathname?.startsWith("/dashboard/tutor")) return "Tutor Dashboard";
  if (pathname?.startsWith("/dashboard/admin")) return "Admin Dashboard";

  const normalizedRole = (role || "student").toLowerCase();
  if (normalizedRole === "tutor") return "Tutor Dashboard";
  if (normalizedRole === "admin") return "Admin Dashboard";
  return "Student Dashboard";
};

const DashboardLayout = ({ children }) => {
  const router = useRouter();
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const { data: session, isPending } = authClient.useSession();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  useEffect(() => {
    if (!isPending && !session?.user) {
      router.replace("/sign-in");
    }
  }, [isPending, session, router]);

  if (isPending || !session?.user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#ECFDF5] p-6 text-sm text-slate-700 dark:bg-[#0F1016] dark:text-slate-200">
        Loading...
      </div>
    );
  }

  const dashboardTitle = getDashboardTitle(pathname, session.user.role);

  return (
    <div className="flex min-h-screen bg-[#ECFDF5] dark:bg-[#0F1016]">
      {isSidebarOpen && (
        <DashboardSidebar
          user={session.user}
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#D1FAE5] bg-white px-3 sm:px-5 dark:border-[#26372F] dark:bg-[#0F1016]">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            {!isSidebarOpen && (
              <button
                type="button"
                onClick={() => setIsSidebarOpen(true)}
                aria-label="Open sidebar"
                className="cursor-pointer p-1.5 text-slate-700 transition-colors hover:text-[#059669] dark:text-slate-200 dark:hover:text-[#34D399]"
              >
                <RxHamburgerMenu className="size-6" />
              </button>
            )}

            <h1 className="truncate text-sm font-bold tracking-wider uppercase sm:text-base text-[#059669] dark:text-[#34D399]">
              {dashboardTitle}
            </h1>
          </div>

          <button
            type="button"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
            aria-label="Toggle theme"
            className="btn btn-square h-8 w-8 min-h-0 cursor-pointer rounded-[5px] border border-[#D1FAE5] bg-transparent text-slate-700 shadow-none hover:border-[#059669] hover:bg-[#ECFDF5] hover:text-[#059669] sm:h-9 sm:w-9 dark:border-[#059669] dark:text-slate-200 dark:hover:bg-[#14201C] dark:hover:text-[#34D399]"
          >
            <FiSun className="hidden size-4 dark:block" />
            <FiMoon className="size-4 dark:hidden" />
          </button>
        </header>

        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;
