"use client";

import Link from "next/link";
import { FiChevronDown, FiUser } from "react-icons/fi";

const UserDropdown = () => {
  return (
    <div className="dropdown dropdown-end">
      <button
        type="button"
        tabIndex={0}
        className="flex cursor-pointer items-center gap-2 rounded-full border border-[#059669] bg-[#ECFDF5] p-2 text-[#047857] transition-all duration-300 hover:bg-[#D1FAE5] dark:border-[#34D399] dark:bg-[#14201C] dark:text-[#34D399] dark:hover:bg-[#1C3028]"
      >
        <FiUser className="size-5" />
        <FiChevronDown className="size-4" />
      </button>

      <ul
        tabIndex={0}
        className="dropdown-content menu z-50 mt-3 w-52 rounded-xl border border-[#D1FAE5] bg-white p-2 shadow-xl dark:border-[#26372F] dark:bg-[#0F1016]"
      >
        <li>
          <Link
            href="/dashboard/profile"
            className="flex items-center gap-2 rounded-[7px] px-3 py-2 text-sm font-medium text-slate-700 transition-all duration-300 hover:bg-[#ECFDF5] hover:text-[#047857] dark:text-slate-200 dark:hover:bg-[#14201C] dark:hover:text-[#34D399]"
          >
            <FiUser className="size-4" />
            My Profile
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default UserDropdown;