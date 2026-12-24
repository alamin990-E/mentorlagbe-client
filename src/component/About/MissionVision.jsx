import { Check, Compass, Target } from "lucide-react";

const missionPoints = [
  "Match learners with verified tutors by subject, class, and budget",
  "Support both online and offline tuition discovery cleanly",
  "Keep applications and status tracking transparent",
];

const visionPoints = [
  "Give skilled tutors a structured space to manage batches",
  "Simplify student enrollment and application reviews",
  "Scale a reliable mentorship ecosystem across every subject",
];

const MissionVisionSection = () => {
  return (
    <section className="my-15">
      <div className="mx-auto max-w-7xl">
        {/* Top Heading & Short Description */}
        <div className="mb-7 text-center">
          <h2 className="section-heading">
            Mission &amp;{" "}
            <span className="text-[#059669] dark:text-[#34D399]">Vision</span>
          </h2>
          <p className="section-text mt-3">
            Effortless tutor discovery for learners and structured batch management for educators.
          </p>
        </div>

        {/* 2-Column Grid: md+ side-by-side, slightly compact on md */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {/* Mission Card */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 text-left lg:p-7 dark:border-[#343A46] dark:bg-[#1E222A]">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E2E8F0] bg-emerald-50 text-[#059669] dark:border-[#343A46] dark:bg-[#14201C] dark:text-[#34D399]">
              <Target size={22} />
            </div>

            <h3 className="mt-4 text-lg font-bold text-slate-800 lg:text-xl dark:text-white">
              Our Mission
            </h3>

            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Help students and parents find verified tutors based on subject,
              class level, mode, and monthly budget without guesswork.
            </p>

            <ul className="mt-5 space-y-2.5 text-xs text-slate-600 sm:text-sm dark:text-slate-400">
              {missionPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <Check
                    size={16}
                    className="mt-0.5 shrink-0 text-[#059669] dark:text-[#34D399]"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Vision Card */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 text-left lg:p-7 dark:border-[#343A46] dark:bg-[#1E222A]">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E2E8F0] bg-emerald-50 text-[#059669] dark:border-[#343A46] dark:bg-[#14201C] dark:text-[#34D399]">
              <Compass size={22} />
            </div>

            <h3 className="mt-4 text-lg font-bold text-slate-800 lg:text-xl dark:text-white">
              Our Vision
            </h3>

            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Create a structured platform where capable tutors can publish
              batches, review applications, and grow enrollments sustainably.
            </p>

            <ul className="mt-5 space-y-2.5 text-xs text-slate-600 sm:text-sm dark:text-slate-400">
              {visionPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <Check
                    size={16}
                    className="mt-0.5 shrink-0 text-[#059669] dark:text-[#34D399]"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionVisionSection;