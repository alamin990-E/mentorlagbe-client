import { BookOpen, GraduationCap, ShieldCheck } from "lucide-react";

const roles = [
  {
    title: "Students & Parents",
    description:
      "Discover verified tutors by subject, class, mode, and budget, then apply and track tuition status easily.",
    icon: BookOpen,
    highlights: [
      "Filter online & offline listings",
      "Transparent application tracking",
    ],
  },
  {
    title: "Tutors & Mentors",
    description:
      "Publish structured batches, showcase teaching credentials, and manage incoming student enrollments in one place.",
    icon: GraduationCap,
    highlights: [
      "Batch & schedule management",
      "Direct applicant review flow",
    ],
  },
  {
    title: "Admins & Moderators",
    description:
      "Review tutor verification requests, keep listings accurate, and maintain platform trust across every category.",
    icon: ShieldCheck,
    highlights: [
      "Credential & listing moderation",
      "Role-based access control",
    ],
  },
];

const RoleBreakdownSection = () => {
  return (
    <section className="my-15">
      <div className="mx-auto max-w-7xl">
        {/* Top Heading & Short Description */}
        <div className="mb-7 text-center">
          <h2 className="section-heading">
            Who It&apos;s{" "}
            <span className="text-[#059669] dark:text-[#34D399]">For</span>
          </h2>
          <p className="section-text mt-3">
            Dedicated workflows tailored for learners, educators, and platform
            moderators.
          </p>
        </div>

        {/* 3-Column Role Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {roles.map((role) => {
            const Icon = role.icon;

            return (
              <div
                key={role.title}
                className="rounded-2xl border border-[#E2E8F0] bg-white p-5 text-left lg:p-6 dark:border-[#343A46] dark:bg-[#1E222A]"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E2E8F0] bg-emerald-50 text-[#059669] dark:border-[#343A46] dark:bg-[#14201C] dark:text-[#34D399]">
                  <Icon size={22} />
                </div>

                <h3 className="mt-4 text-lg font-bold text-slate-800 dark:text-white">
                  {role.title}
                </h3>

                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  {role.description}
                </p>

                <ul className="mt-4 space-y-2 text-xs text-slate-600 sm:text-sm dark:text-slate-400">
                  {role.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#059669] dark:bg-[#34D399]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default RoleBreakdownSection;