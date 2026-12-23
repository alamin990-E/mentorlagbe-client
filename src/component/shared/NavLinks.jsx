"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NavLinks = ({ href, children, onClick }) => {
  const pathName = usePathname();

  const isActive = href.includes("#")
    ? false
    : href === "/"
      ? pathName === "/"
      : pathName === href || pathName.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-[7px] px-3 py-1.5 text-sm transition-all duration-300 lg:gap-2 lg:px-3 ${
        isActive
          ? "bg-[#ECFDF5] font-semibold text-[#047857] dark:bg-[#14201C] dark:text-[#34D399]"
          : "font-normal text-slate-600 hover:bg-[#ECFDF5] hover:text-[#059669] dark:text-slate-300 dark:hover:bg-[#14201C] dark:hover:text-[#34D399]"
      }`}
    >
      {isActive && (
        <span className="size-1.5 rounded-full bg-[#059669] dark:bg-[#34D399]" />
      )}

      {children}
    </Link>
  );
};

export default NavLinks;