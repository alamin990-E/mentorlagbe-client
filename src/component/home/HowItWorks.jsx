import {
  UserPlus,
  Search,
  ClipboardList,
  BookOpenCheck,
} from "lucide-react";

const step1 = {
  icon: UserPlus,
  title: "Create an Account",
  description: "Sign up as a Student or Tutor to get started.",
};

const step2 = {
  icon: Search,
  title: "Find or Post Tuitions",
  description: "Students browse tuitions, and Tutors post their batches.",
};

const step3 = {
  icon: ClipboardList,
  title: "Apply for Tuition",
  description: "Students apply for suitable tuitions after admin approval.",
};

const step4 = {
  icon: BookOpenCheck,
  title: "Start Learning",
  description: "Tutors review applications and accept suitable students.",
};

const steps = [step1, step2, step3, step4];

const HowItWorks = () => {
  return (
    <section className="my-10">
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-12">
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

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const stepNumber = `0${index + 1}`;

            return (
              <div
                key={step.title}
                className="relative group bg-white dark:bg-[#1E222A] border border-[#E2E8F0] dark:border-[#343A46] rounded-[7px] p-6 transition-all duration-300 hover:scale-[0.97] hover:border-[#059669] dark:hover:border-[#34D399]"
              >
                {/* Step Number & Icon */}
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-bold tracking-wider text-[#059669] dark:text-[#34D399]">
                    STEP {stepNumber}
                  </span>

                  <div className="w-11 h-11 flex items-center justify-center rounded-[7px] bg-emerald-50 dark:bg-[#14201C] text-[#059669] dark:text-[#34D399] group-hover:bg-[#059669] group-hover:text-white transition-colors duration-300">
                    <Icon size={22} />
                  </div>
                </div>

                {/* Card Content */}
                <div className="mt-10">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-[12px] leading-6 text-slate-600 dark:text-slate-400">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;