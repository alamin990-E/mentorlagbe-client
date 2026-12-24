import {
  Calculator,
  Atom,
  Code2,
  Languages,
  FlaskConical,
  Users,
  GraduationCap,
} from "lucide-react";

const subjects = [
  {
    icon: Calculator,
    title: "Mathematics",
    description: "Build strong problem-solving and analytical skills.",
  },
  {
    icon: Atom,
    title: "Physics",
    description: "Understand the principles behind the physical world.",
  },
  {
    icon: Code2,
    title: "Programming",
    description: "Learn coding and develop practical tech skills.",
  },
  {
    icon: Languages,
    title: "IELTS",
    description: "Improve your English and prepare for IELTS.",
  },
  {
    icon: FlaskConical,
    title: "Chemistry",
    description: "Explore chemical concepts and scientific knowledge.",
  },
];

const TopSubjects = () => {
  return (
    <section className="my-16">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="section-heading">
            Explore Popular{" "}
            <span className="text-[#059669] dark:text-[#34D399]">Subjects</span>
          </h2>

          <p className="section-text mt-3">
            Discover the right subject and find tutors who can help you achieve
            your learning goals.
          </p>
        </div>

        {/* Subject Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {subjects.map((subject) => {
            const Icon = subject.icon;

            return (
              <div
                key={subject.title}
                className="group bg-white dark:bg-[#1E222A] border border-[#E2E8F0] dark:border-[#343A46] rounded-[7px] p-6 transition-all duration-300 hover:border-[#059669] dark:hover:border-[#34D399] hover:-translate-y-1"
              >
                {/* Icon */}
                <div className="w-12 h-12 flex items-center justify-center rounded-[7px] bg-emerald-50 dark:bg-[#14201C] text-[#059669] dark:text-[#34D399] transition-all duration-300 group-hover:bg-[#059669] group-hover:text-white">
                  <Icon size={23} />
                </div>

                {/* Content */}
                <div className="mt-6">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                    {subject.title}
                  </h3>

                  <p className="mt-2 text-[12px] leading-6 text-slate-600 dark:text-slate-400">
                    {subject.description}
                  </p>
                </div>

                {/* Bottom Label */}
                <div className="mt-5 pt-4 border-t border-[#E2E8F0] dark:border-[#343A46]">
                  <span className="text-[11px] font-semibold text-[#059669] dark:text-[#34D399]">
                    Explore Subject
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Platform Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-8">
          {/* Verified Students */}
          <div className="flex items-center gap-5 bg-white dark:bg-[#1E222A] border border-[#E2E8F0] dark:border-[#343A46] rounded-[7px] p-6">
            <div className="w-12 h-12 shrink-0 flex items-center justify-center rounded-[7px] bg-emerald-50 dark:bg-[#14201C] text-[#059669] dark:text-[#34D399]">
              <Users size={23} />
            </div>

            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                15,000+
              </h3>

              <p className="text-[12px] mt-1 text-slate-600 dark:text-slate-400">
                Verified Students
              </p>
            </div>
          </div>

          {/* Verified Tutors */}
          <div className="flex items-center gap-5 bg-white dark:bg-[#1E222A] border border-[#E2E8F0] dark:border-[#343A46] rounded-[7px] p-6">
            <div className="w-12 h-12 shrink-0 flex items-center justify-center rounded-[7px] bg-emerald-50 dark:bg-[#14201C] text-[#059669] dark:text-[#34D399]">
              <GraduationCap size={23} />
            </div>

            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                2,500+
              </h3>

              <p className="text-[12px] mt-1 text-slate-600 dark:text-slate-400">
                Verified Tutors
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopSubjects;
