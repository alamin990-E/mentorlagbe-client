"use client";

import { useTheme } from "next-themes";
import { useState } from "react";
import Link from "next/link";
import { RxHamburgerMenu } from "react-icons/rx";
import { FiSun, FiMoon, FiX } from "react-icons/fi";
import { GraduationCap } from "lucide-react";
import NavLinks from "./NavLinks";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Browse Tuitions", href: "/tuitions" },
  { name: "Pricing", href: "/pricing" },
  { name: "About", href: "/#how-it-works" },
];

const Navbar = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);

  const navMenu = () =>
    navLinks.map((link) => (
      <li key={link.href}>
        <NavLinks href={link.href} onClick={() => setOpen(false)}>
          {link.name}
        </NavLinks>
      </li>
    ));

  return (
    <nav className="sticky top-0 z-50 border-b border-[#D1FAE5] bg-white px-3 py-3.5 sm:px-4 sm:py-4 dark:border-white/10 dark:bg-[#0F1016]">
      <div className="relative mx-auto flex w-full max-w-7xl items-center justify-between gap-2">
        {/* Hamburger & Logo */}
        <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            className="shrink-0 cursor-pointer rounded-[7px] p-1 text-slate-700 hover:bg-[#ECFDF5] hover:text-[#059669] md:hidden dark:text-slate-200 dark:hover:bg-[#14201C] dark:hover:text-[#34D399]"
          >
            {open ? (
              <FiX className="size-6" />
            ) : (
              <RxHamburgerMenu className="size-6" />
            )}
          </button>

          {/* Mobile Dropdown */}
          {open && (
            <div className="absolute top-full left-0 mt-2 flex w-60 flex-col rounded-[7px] border border-[#D1FAE5] bg-white p-4 text-sm shadow-xl md:hidden dark:border-white/10 dark:bg-[#0F1016]">
              <ul className="flex flex-col gap-1.5 py-1">{navMenu()}</ul>

              <div className="mt-3 flex flex-col gap-2 border-t border-slate-200 pt-3 dark:border-white/10">
                <Link href="/sign-in">
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="custom-btn btn-outline-custom w-full px-3.5 py-2 sm:px-4"
                  >
                    Sign In
                  </button>
                </Link>

                <Link href="/sign-up">
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="custom-btn btn-original w-full px-3.5 py-2 sm:px-4"
                  >
                    Sign Up
                  </button>
                </Link>
              </div>
            </div>
          )}

          {/* Logo */}
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="font-heading flex items-center gap-1.5 font-bold tracking-tight"
          >
            <GraduationCap
              className="size-8 shrink-0 text-[#059669] sm:size-9 md:size-8 lg:size-9 dark:text-[#34D399]"
              strokeWidth={2.2}
            />

            <span className="truncate text-lg sm:text-2xl md:text-xl lg:text-2xl">
              <span className="text-slate-900 dark:text-white">Mentor</span>
              <span className="text-[#059669] dark:text-[#34D399]">Lagbe</span>
            </span>
          </Link>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden items-center gap-1 md:flex lg:gap-3">
          {navMenu()}
        </ul>

        {/* Theme Toggle */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          {/* Dark / Light Theme Icon */}
          <button
            type="button"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
            aria-label="Toggle light and dark theme"
            className="flex size-8 cursor-pointer items-center justify-center rounded-[7px] border border-[#D1FAE5] bg-transparent text-slate-700 transition-all duration-300 hover:border-[#059669] hover:bg-[#ECFDF5] hover:text-[#059669] sm:size-9 md:size-8 lg:size-9 dark:border-[#059669] dark:text-slate-200 dark:hover:border-[#34D399] dark:hover:bg-[#14201C] dark:hover:text-[#34D399]"
          >
            <FiSun className="hidden size-4 dark:block" />
            <FiMoon className="size-4 dark:hidden" />
          </button>

          {/* Desktop Sign In & Sign Up */}
          <div className="hidden items-center gap-2 md:flex sm:gap-2.5">
            <Link href="/sign-in">
              <button
                type="button"
                className="custom-btn btn-outline-custom px-3.5 py-2 sm:px-4 md:px-3 md:py-1.5 md:text-sm lg:px-4 lg:py-2"
              >
                Sign In
              </button>
            </Link>

            <Link href="/sign-up">
              <button
                type="button"
                className="custom-btn btn-original px-3.5 py-2 sm:px-4 md:px-3 md:py-1.5 md:text-sm lg:px-4 lg:py-2"
              >
                Sign Up
              </button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;