
"use client";

import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import { Suspense } from "react";
import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";
import CurrentYear from "./CurrentYear";

const headingClass = "text-base font-bold text-slate-900 dark:text-white";

const linkClass =
  "text-sm text-slate-600 transition-colors hover:text-[#059669] dark:text-slate-400 dark:hover:text-[#34D399]";

const socialBtnClass =
  "flex size-9 items-center justify-center rounded-full bg-[#059669] text-white transition-colors hover:bg-[#047857]";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Browse Tuitions", href: "/tuitions" },
  { name: "Pricing", href: "/pricing" },
  { name: "About", href: "/about" },
];

const socialLinks = [
  { name: "Facebook", href: "https://facebook.com", icon: FaFacebookF },
  { name: "Instagram", href: "https://instagram.com", icon: FaInstagram },
  { name: "X", href: "https://x.com", icon: FaXTwitter },
];

const Footer = () => {
  return (
    <footer className="mt-10 border-t border-[#D1FAE5] bg-white px-4 py-12 dark:border-white/10 dark:bg-[#0F1016]">
      <div className="mx-auto w-full max-w-7xl">
        {/* Brand, Quick Links, Contact & Connect With Us */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="mx-auto flex max-w-sm flex-col items-center text-center sm:mx-0 sm:items-start sm:text-left lg:col-span-4">
            <Link
              href="/"
              className="font-heading flex items-center gap-1.5 font-bold tracking-tight"
            >
              <GraduationCap
                className="size-8 shrink-0 text-[#059669] md:size-9 dark:text-[#34D399]"
                strokeWidth={2.2}
              />

              <span className="text-lg md:text-2xl">
                <span className="text-slate-900 dark:text-white">Mentor</span>
                <span className="text-[#059669] dark:text-[#34D399]">
                  Lagbe
                </span>
              </span>
            </Link>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Connecting students with skilled tutors for personalized tuition
              and meaningful mentorship.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center text-center sm:items-start sm:text-left lg:col-span-2">
            <h3 className={headingClass}>Quick Links</h3>

            <ul className="mt-4 flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-center text-center sm:items-start sm:text-left lg:col-span-4">
            <h3 className={headingClass}>Contact</h3>

            <ul className="mt-4 flex flex-col items-center gap-3 sm:items-start">
              {/* Email */}
              <li className="flex items-center gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-[#059669]/10 text-[#059669] dark:bg-[#14201C] dark:text-[#34D399]">
                  <FiMail className="size-4" />
                </span>

                <span className="text-sm text-slate-600 dark:text-slate-400">
                  contact@mentorlagbe.com
                </span>
              </li>

              {/* Phone */}
              <li className="flex items-center gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-[#059669]/10 text-[#059669] dark:bg-[#14201C] dark:text-[#34D399]">
                  <FiPhone className="size-4" />
                </span>

                <span className="text-sm text-slate-600 dark:text-slate-400">
                  +880 123 456 7890
                </span>
              </li>

              {/* Location */}
              <li className="flex items-center gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-[#059669]/10 text-[#059669] dark:bg-[#14201C] dark:text-[#34D399]">
                  <FiMapPin className="size-4" />
                </span>

                <span className="text-sm text-slate-600 dark:text-slate-400">
                  Bangladesh
                </span>
              </li>
            </ul>
          </div>

          {/* Connect With Us */}
          <div className="flex flex-col items-center text-center sm:items-start sm:text-left lg:col-span-2">
            <h3 className={headingClass}>Connect With Us</h3>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Join our community to stay updated with the latest from
              MentorLagbe.
            </p>

            <ul className="mt-4 flex items-center justify-center gap-3 sm:justify-start">
              {socialLinks.map(({ name, href, icon: Icon }) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className={socialBtnClass}
                  >
                    <Icon className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-10 flex flex-col items-center gap-4 border-t border-[#D1FAE5] pt-6 text-center dark:border-[#34D399]/20 sm:flex-row sm:justify-between sm:text-left">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            ©{" "}
            <Suspense fallback="Loading Year....">
              <CurrentYear />
            </Suspense>{" "}
            MentorLagbe. All rights reserved.
          </p>

          <p className="text-sm text-slate-500 dark:text-slate-400">
            Find a Tutor. Build Your Future.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
