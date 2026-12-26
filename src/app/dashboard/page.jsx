"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

const ROLE_HOME = {
  student: "/dashboard/student",
  tutor: "/dashboard/tutor",
  admin: "/dashboard/admin",
};

const DashBoardpage = () => {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  useEffect(() => {
    if (isPending) return;

    if (!session?.user) {
      router.replace("/sign-in");
      return;
    }

    const role = session.user.role?.toLowerCase();
    router.replace(ROLE_HOME[role] || "/dashboard/student");
  }, [session, isPending, router]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="flex items-center gap-3 text-sm font-medium text-slate-600 dark:text-slate-300">
        <span className="size-5 animate-spin rounded-full border-2 border-[#059669] border-t-transparent" />
        <span>Redirecting to your dashboard...</span>
      </div>
    </div>
  );
};

export default DashBoardpage;