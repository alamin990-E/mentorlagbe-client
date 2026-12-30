import React, { Suspense } from "react";
import Link from "next/link";
import TuitionCard from "@/component/tutions/TutionCard";

const TuitionContent = async ({ searchParams }) => {
  const params = await searchParams;

  const page = Math.max(1, Math.floor(Number(params?.page) || 1));

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/tuitions?page=${page}&limit=6`,
    {
      cache: "no-store",
    },
  );

  if (!res.ok) {
    return <p className="text-center text-red-500">Failed to load tuitions.</p>;
  }

  const data = await res.json();

  const tuitions = data.tuitions || [];
  const pagination = data.pagination;

  if (tuitions.length === 0) {
    return (
      <p className="text-center text-slate-600 dark:text-slate-400">
        No tuitions found.
      </p>
    );
  }

  return (
    <div>
      {/* Tuition Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {tuitions.map((tuition) => (
          <TuitionCard key={tuition._id} tuition={tuition} />
        ))}
      </div>

      {/* Pagination */}
      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="mt-12 mb-6 flex flex-wrap items-center justify-center gap-3">
          {/* Previous Button */}
          {pagination.hasPrevPage && (
            <Link
              href={`/tuitions?page=${pagination.currentPage - 1}`}
              className="custom-btn btn-outline-custom px-5 py-2.5"
            >
              Previous
            </Link>
          )}

          {/* Page Numbers */}
          {Array.from(
            { length: pagination.totalPages },
            (_, index) => index + 1,
          ).map((pageNumber) => (
            <Link
              key={pageNumber}
              href={`/tuitions?page=${pageNumber}`}
              className={`custom-btn min-w-10.5 px-4 py-2.5 text-center ${
                pagination.currentPage === pageNumber
                  ? "btn-original"
                  : "btn-outline-custom"
              }`}
            >
              {pageNumber}
            </Link>
          ))}

          {/* Next Button */}
          {pagination.hasNextPage && (
            <Link
              href={`/tuitions?page=${pagination.currentPage + 1}`}
              className="custom-btn btn-outline-custom px-5 py-2.5"
            >
              Next
            </Link>
          )}
        </div>
      )}
    </div>
  );
};

const BrowseTutionPage = ({ searchParams }) => {
  return (
    <section className="min-h-screen bg-[#ECFDF5] py-12 dark:bg-[#0F1016]">
      <div className="mx-auto max-w-7xl px-4">
        {/* Section Heading */}
        <div className="mb-10 text-center">
          <h1 className="section-heading">
            Browse{" "}
            <span className="text-[#059669] dark:text-[#34D399]">Tuitions</span>
          </h1>

          <p className="section-text">
            Explore available tuition opportunities and find the right match for
            you.
          </p>
        </div>

        {/* Tuition Content */}
        <Suspense
          fallback={
            <div className="flex justify-center py-10">
              <span className="loading loading-spinner loading-lg text-[#059669]"></span>
            </div>
          }
        >
          <TuitionContent searchParams={searchParams} />
        </Suspense>
      </div>
    </section>
  );
};

export default BrowseTutionPage;
