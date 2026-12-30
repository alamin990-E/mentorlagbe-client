import React from "react";
import Image from "next/image";
import Link from "next/link";

const TuitionCard = ({ tuition }) => {
  const {
    _id,
    title,
    subject,
    classLevel,
    mode,
    location,
    monthlyFee,
    daysPerWeek,
    tutorName,
    bannerImage,
    isActive,
  } = tuition;

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-[#E2E8F0] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-[#343A46] dark:bg-[#1E222A]">
      {/* Banner Image */}
      <div className="relative h-52 w-full bg-[#ECFDF5] dark:bg-[#161920]">
        {bannerImage ? (
          <Image
            src={bannerImage}
            alt={title}
            fill
            unoptimized
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-slate-400">
            No Image Available
          </div>
        )}

        {/* Mode Badge */}
        <span className="absolute right-3 top-3 rounded-full bg-[#059669] px-3 py-1 text-xs font-semibold text-white">
          {mode}
        </span>
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-5">
        {/* Subject, Class & Active Status */}
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-[#ECFDF5] px-3 py-1 text-xs font-medium text-[#047857] dark:bg-[#059669]/15 dark:text-[#34D399]">
            {subject}
          </span>

          <span className="rounded-md bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-[#161920] dark:text-slate-300">
            {classLevel}
          </span>

          {/* Active Status Badge */}
          <span
            className={`rounded-md px-3 py-1 text-xs font-semibold ${
              isActive
                ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400"
                : "bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-400"
            }`}
          >
            {isActive ? "Active" : "Inactive"}
          </span>
        </div>

        {/* Title */}
        <h2 className="line-clamp-2 text-lg font-bold text-slate-900 dark:text-white">
          {title}
        </h2>

        {/* Tutor Name */}
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
          Tutor:{" "}
          <span className="font-medium text-slate-800 dark:text-slate-200">
            {tutorName}
          </span>
        </p>

        {/* Location */}
        {/* Location */}
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Location: {mode === "Online" ? "Online" : location || "Not specified"}
        </p>

        {/* Days Per Week */}
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Days per week: {daysPerWeek}
        </p>

        {/* Fee & Button */}
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4 dark:border-[#343A46]">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Monthly Fee
            </p>

            <p className="text-lg font-bold text-[#059669] dark:text-[#34D399]">
              ${Number(monthlyFee).toLocaleString("en-BD")}
            </p>
          </div>

          <Link
            href={`/tuitions/${_id}`}
            className="rounded-lg bg-[#059669] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#047857]"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TuitionCard;
