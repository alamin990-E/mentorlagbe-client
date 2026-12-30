import React from "react";

import Image from "next/image";
import ActionButtons from "./ActionButtons";

const getTuitions = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/tuitions`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch tuitions");
  }

  const data = await res.json();

console.log("Tuition Data:", data);

return data.tuitions;
};

const StatusBadge = ({ status }) => {
  const statusColors = {
    pending:
      "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
    approved:
      "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
    rejected: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  };

  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusColors[status] || ""}`}
    >
      {status}
    </span>
  );
};

const AdminTution = async () => {
  const tuitions = await getTuitions();

  return (
    <section className="px-4 py-5 md:px-6">
      {/* Heading and Description */}
      <div className="mb-8 text-center">
        <h1 className="section-heading">Manage <span className="text-[#059669] dark:text-[#34D399]">Tuitions</span></h1>

        <p className="section-text mt-2">
          Review all tuition posts submitted by tutors and approve or reject
          them.
        </p>
      </div>

      {tuitions.length === 0 ? (
        <p className="py-10 text-center">No tuition posts found.</p>
      ) : (
        <>
          {/* PC Table */}
          <div className="hidden overflow-x-auto rounded-[7px] border border-[#E2E8F0] bg-white dark:border-[#343A46] dark:bg-[#1E222A] lg:block">
            <table className="w-full text-left text-sm text-[#1E293B] dark:text-white">
              <thead className="bg-[#ECFDF5] dark:bg-[#14201C]">
                <tr>
                  <th className="p-4">Tuition</th>
                  <th className="p-4">Tutor</th>
                  <th className="p-4">Details</th>
                  <th className="p-4">Fee</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>

              <tbody>
                {tuitions.map((tuition) => (
                  <tr
                    key={tuition._id}
                    className="border-t border-[#E2E8F0] dark:border-[#343A46]"
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <Image
                          src={tuition.bannerImage}
                          alt={tuition.title}
                          width={80}
                          height={64}
                          className="h-16 w-20 rounded-[7px] object-cover"
                        />

                        <div>
                          <h3 className="font-semibold">{tuition.title}</h3>

                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {tuition.subject}
                          </p>

                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {tuition.classLevel}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="p-4">
                      <p className="font-semibold">{tuition.tutorName}</p>

                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {tuition.tutorEmail}
                      </p>
                    </td>

                    <td className="p-4">
                      <p>Mode: {tuition.mode}</p>
                      <p>Location: {tuition.location}</p>
                      <p>Days/Week: {tuition.daysPerWeek}</p>
                    </td>

                    <td className="p-4 font-semibold">${tuition.monthlyFee}</td>

                    <td className="p-4">
                      <StatusBadge status={tuition.approvalStatus} />
                    </td>

                    <td className="p-4">
                      <ActionButtons
                        id={tuition._id}
                        status={tuition.approvalStatus}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile and Tablet Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:hidden">
            {tuitions.map((tuition) => (
              <div
                key={tuition._id}
                className="overflow-hidden rounded-[7px] border border-[#E2E8F0] bg-white text-[#1E293B] dark:border-[#343A46] dark:bg-[#1E222A] dark:text-white"
              >
                <Image
                  src={tuition.bannerImage}
                  alt={tuition.title}
                  width={400}
                  height={176}
                  className="h-44 w-full object-cover"
                />

                <div className="space-y-3 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-bold">{tuition.title}</h3>

                    <StatusBadge status={tuition.approvalStatus} />
                  </div>

                  <div className="border-t border-[#E2E8F0] dark:border-[#343A46]"></div>

                  <div className="space-y-2 text-sm">
                    <p>
                      <strong>Subject:</strong> {tuition.subject}
                    </p>
                    <p>
                      <strong>Class Level:</strong> {tuition.classLevel}
                    </p>
                    <p>
                      <strong>Tutor:</strong> {tuition.tutorName}
                    </p>
                    <p className="break-all">
                      <strong>Email:</strong> {tuition.tutorEmail}
                    </p>
                    <p>
                      <strong>Mode:</strong> {tuition.mode}
                    </p>
                    <p>
                      <strong>Location:</strong> {tuition.location}
                    </p>
                    <p>
                      <strong>Monthly Fee:</strong> ${tuition.monthlyFee}
                    </p>
                    <p>
                      <strong>Days/Week:</strong> {tuition.daysPerWeek}
                    </p>
                  </div>

                  {tuition.approvalStatus === "pending" && (
                    <div className="border-t border-[#E2E8F0] pt-3 dark:border-[#343A46]">
                      <ActionButtons
                        id={tuition._id}
                        status={tuition.approvalStatus}
                      />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
};

export default AdminTution;
