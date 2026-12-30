import React, { Suspense } from "react";
import Link from "next/link";
import TuitionCard from "../tutions/TutionCard";

const getLatestTuitions = async () => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/latest-tuitions`,
    {
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch latest tuitions");
  }

  const data = await res.json();

  return data.tuitions || [];
};

const TuitionContent = async () => {
  const tuitions = await getLatestTuitions();

  if (tuitions.length === 0) {
    return (
      <p className="text-center text-slate-600 dark:text-slate-400">
        No featured tuitions available.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {tuitions.map((tuition) => (
        <div key={tuition._id}>
          <TuitionCard tuition={tuition}></TuitionCard>
        </div>
      ))}
    </div>
  );
};

const FeaturedTuitions = () => {
  return (
    <section className="bg-[#ECFDF5] my-15 dark:bg-[#0F1016]">
      <div className="mx-auto max-w-7xl ">
        <div className="mb-10 text-center">
          <h2 className="section-heading">
            Featured{" "}
            <span className="text-[#059669] dark:text-[#34D399]">
              Tuitions
            </span>
          </h2>

          <p className="section-text">
            Explore the latest approved tuition opportunities.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="flex justify-center py-10">
              <span className="loading loading-spinner loading-lg text-[#059669]"></span>
            </div>
          }
        >
          <TuitionContent />
        </Suspense>

        <div className="mt-10 flex justify-center">
          <Link
            href="/tuitions"
            className="custom-btn btn-original px-5 py-3"
          >
            View All Tuitions
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedTuitions;