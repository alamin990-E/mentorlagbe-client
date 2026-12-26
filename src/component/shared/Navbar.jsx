"use client";

import { useTheme } from "next-themes";
import React, { useState } from "react";
import Link from "next/link";
import { RxHamburgerMenu } from "react-icons/rx";
import { FiSun, FiMoon } from "react-icons/fi";
import { GraduationCap } from "lucide-react";
import NavLinks from "./NavLinks";
import UserDropdown from "./UserDropdown";
import { authClient } from "@/lib/auth-client";

const Navbar = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const { data: session, isPending } = authClient.useSession();
  const isLoggedIn = Boolean(session?.user);

  const navMenu = () => (
    <>
      <li>
        <NavLinks href="/" onClick={() => setOpen(false)}>
          Home
        </NavLinks>
      </li>
      <li>
        <NavLinks href="/tuitions" onClick={() => setOpen(false)}>
          Browse Tuitions
        </NavLinks>
      </li>
      <li>
        <NavLinks href="/pricing" onClick={() => setOpen(false)}>
          Pricing
        </NavLinks>
      </li>
      <li>
        <NavLinks href="/about" onClick={() => setOpen(false)}>
          About
        </NavLinks>
      </li>

     
    </>
  );

  return (
    <nav className="sticky top-0 z-50 border-b border-[#D1FAE5] bg-white px-3 py-3.5 sm:px-4 sm:py-4 dark:border-white/10 dark:bg-[#0F1016]">
      <div className="relative mx-auto flex w-full max-w-7xl items-center justify-between gap-2">
        {/* Hamburger & Logo */}
        <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
          {/* Mobile Hamburger */}
          <div className="shrink-0 text-slate-700 md:hidden dark:text-slate-200">
            <RxHamburgerMenu
              onClick={() => setOpen(!open)}
              className="size-6 cursor-pointer"
            />
          </div>

          {/* Hamburger Dropdown Menu */}
          {open && (
            <div className="absolute top-full left-0 mt-2 flex w-56 flex-col rounded-[5px] border border-[#D1FAE5] bg-white p-4 text-sm shadow-xl md:hidden dark:border-white/10 dark:bg-[#0F1016]">
              <ul className="flex flex-col gap-1.5 py-1">{navMenu()}</ul>

              {/* Dropdown Sign In & Sign Up Buttons */}
              {!isPending && !session?.user && (
                <div className="mt-3 flex flex-col gap-2 border-t border-slate-200 pt-3 sm:hidden dark:border-white/10">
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
              )}
            </div>
          )}

          {/* Logo */}
          <div className="min-w-0 sm:static sm:translate-x-0 md:static md:translate-x-0">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="font-heading flex items-center gap-1.5 font-bold tracking-tight"
            >
              <GraduationCap
                className="size-8 shrink-0 text-[#059669] sm:size-9 dark:text-[#34D399]"
                strokeWidth={2.2}
              />
              <span className="truncate text-lg sm:text-2xl">
                <span className="text-slate-900 dark:text-white">Mentor</span>
                <span className="text-[#059669] dark:text-[#34D399]">Lagbe</span>
              </span>
            </Link>
          </div>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden items-center gap-1 md:flex lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:gap-3">
          {navMenu()}
        </ul>

        {/* Theme Icon, Sign In & Sign Up Buttons */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          {/* Dark / Light Theme Icon */}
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

          {/* Desktop Auth State */}
          {isPending ? (
            <div className="h-8 w-8 animate-pulse rounded-full bg-[#D1FAE5] sm:h-9 sm:w-9 dark:bg-[#14201C]" />
          ) : session?.user ? (
            <UserDropdown user={session.user} />
          ) : (
            <div className="hidden items-center gap-2 sm:flex sm:gap-2.5">
              <Link href="/sign-in">
                <button
                  type="button"
                  className="custom-btn btn-outline-custom px-3.5 py-2 sm:px-4"
                >
                  Sign In
                </button>
              </Link>

              <Link href="/sign-up">
                <button
                  type="button"
                  className="custom-btn btn-original px-3.5 py-2 sm:px-4"
                >
                  Sign Up
                </button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;