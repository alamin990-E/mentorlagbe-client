import { UserPlus, Search, ClipboardList, BookOpenCheck } from "lucide-react";

const steps = [
  {
    id: "Step 1",
    side: "left",
    icon: UserPlus,
    title: "Create an Account",
    description: "Sign up as a Student or Tutor to get started.",
  },
  {
    id: "Step 2",
    side: "right",
    icon: Search,
    title: "Find or Post Tuitions",
    description: "Students browse tuitions, and Tutors post their batches.",
  },
  {
    id: "Step 3",
    side: "left",
    icon: ClipboardList,
    title: "Apply for Tuition",
    description: "Students apply for suitable tuitions after admin approval.",
  },
  {
    id: "Step 4",
    side: "right",
    icon: BookOpenCheck,
    title: "Start Learning",
    description: "Tutors review applications and accept suitable students.",
  },
];

export default function HowItWorksZigZag() {
  return (
    <section className="my-15">
      <div className="mx-auto max-w-5xl">
        {/* Heading */}
        <div className="mb-12 text-center">
          <h2 className="section-heading">
            How{" "}
            <span className="text-[#059669] dark:text-[#34D399]">
              MentorLagbe
            </span>{" "}
            Works
          </h2>

          <p className="section-text mt-3">
            Find the right tuition or connect with students in four simple
            steps.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative space-y-8 before:absolute before:top-2 before:left-5 before:h-[calc(100%-16px)] before:w-0.5 before:bg-emerald-200 md:before:left-1/2 md:before:-translate-x-1/2 dark:before:bg-emerald-900/80">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.id}
                className={`relative flex items-center md:justify-between ${
                  step.side === "left" ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Step Number */}
                <div className="absolute left-5 z-10 flex h-13 w-13 -translate-x-1/2 items-center justify-center rounded-full bg-[#059669] text-xs font-semibold text-white whitespace-nowrap ring-4 ring-[#ECFDF5] md:left-1/2 dark:text-[#0F1016] dark:ring-[#0F1016]">
                  {step.id}
                </div>

                {/* Step Card */}
                <div className="ml-14 w-full rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm transition-colors hover:border-[#059669] md:ml-0 md:w-[44%] dark:border-[#343A46] dark:bg-[#1E222A] dark:hover:border-[#34D399]">
                  {/* Icon and Title */}
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-[#059669] dark:bg-[#14201C] dark:text-[#34D399]">
                      <Icon size={20} />
                    </div>

                    <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                      {step.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
                    {step.description}
                  </p>
                </div>

                {/* Empty Space */}
                <div className="hidden md:block md:w-[44%]" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
