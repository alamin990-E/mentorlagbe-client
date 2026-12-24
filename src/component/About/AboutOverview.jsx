import {
  BookOpen,
  GraduationCap,
  Laptop,
  ShieldCheck,
  Users,
} from "lucide-react";

const AboutOverviewSection = () => {
  return (
    <section className="my-10">
      <div className="mx-auto max-w-7xl">
        {/* Top Heading & Short Description */}
        <div className="mb-10 text-center">
          <h2 className="section-heading">
            MentorLagbe{" "}
            <span className="text-[#059669] dark:text-[#34D399]">Overview</span>
          </h2>
          <p className="section-text mt-3">
            A role-based tuition and mentorship platform connecting students,
            tutors, and admins in one structured space.
          </p>
        </div>

        {/* Main 2-Column Grid: md+ uses lg-style side-by-side layout, slightly scaled on md */}
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-2 lg:gap-8">
          {/* Left Column */}
          <div className="text-center md:text-left">
            <p className="text-[11px] font-semibold tracking-widest text-[#059669] uppercase lg:text-xs dark:text-[#34D399]">
              About MentorLagbe
            </p>

            <h1 className="mt-2.5 text-2xl font-bold text-slate-800 sm:text-3xl md:text-[28px] lg:mt-3 lg:text-4xl dark:text-white">
              Connecting Learners With{" "}
              <span className="text-[#059669] dark:text-[#34D399]">
                Verified Tutors
              </span>{" "}
              Across Every Subject
            </h1>

            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600 md:mx-0 md:text-[13px] lg:mt-4 lg:text-base dark:text-slate-400">
              We bridge the gap between curiosity and expertise, empowering
              students nationwide through thoughtful verification, structured
              batches, and dedicated support.
            </p>
          </div>

          {/* Right Column */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:p-5 lg:p-6 dark:border-[#343A46] dark:bg-[#1E222A]">
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 lg:p-5 dark:border-[#343A46] dark:bg-[#1E222A]">
              <h3 className="text-sm font-semibold text-slate-800 lg:text-base dark:text-white">
                3 Dedicated Roles
              </h3>

              <div className="mt-3 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-[#059669] lg:px-3 lg:py-1.5 dark:bg-[#14201C] dark:text-[#34D399]">
                  <Users size={14} />
                  Students
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-[#059669] lg:px-3 lg:py-1.5 dark:bg-[#14201C] dark:text-[#34D399]">
                  <GraduationCap size={14} />
                  Tutors
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-[#059669] lg:px-3 lg:py-1.5 dark:bg-[#14201C] dark:text-[#34D399]">
                  <ShieldCheck size={14} />
                  Admins
                </span>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-4 lg:gap-4">
              <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 lg:p-5 dark:border-[#343A46] dark:bg-[#1E222A]">
                <ShieldCheck
                  size={20}
                  className="text-[#059669] dark:text-[#34D399]"
                />
                <h3 className="mt-2.5 text-xs font-semibold text-slate-800 lg:mt-3 lg:text-sm dark:text-white">
                  Admin-Verified Listings
                </h3>
                <p className="mt-1 text-[11px] text-slate-600 lg:text-xs dark:text-slate-400">
                  Rigorous credentials check
                </p>
              </div>

              <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 lg:p-5 dark:border-[#343A46] dark:bg-[#1E222A]">
                <div className="flex items-center gap-2 text-[#059669] dark:text-[#34D399]">
                  <Laptop size={18} />
                  <BookOpen size={18} />
                </div>
                <h3 className="mt-2.5 text-xs font-semibold text-slate-800 lg:mt-3 lg:text-sm dark:text-white">
                  Online &amp; Offline Modes
                </h3>
                <p className="mt-1 text-[11px] text-slate-600 lg:text-xs dark:text-slate-400">
                  Flexible study formats
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutOverviewSection;
