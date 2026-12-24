import Image from "next/image";
import { ArrowRight, Search } from "lucide-react";
import Banner from "../../../public/image/hero-illustration.png";

const statistics = [
  { number: "2,500+", label: "Verified Tutors" },
  { number: "15,000+", label: "Active Students" },
  { number: "98%", label: "Satisfaction" },
];

const StatisticsBlock = ({ className = "" }) => (
  <div
    className={`grid w-full max-w-lg grid-cols-3 gap-3 border-t border-emerald-200 pt-5 dark:border-emerald-900 sm:gap-5 ${className}`}
  >
    {statistics.map((item) => (
      <div
        key={item.label}
        className="flex flex-col items-center text-center md:items-start md:text-left"
      >
        <h2 className="text-lg font-extrabold tracking-wide text-[#059669] sm:text-xl md:text-2xl lg:text-3xl dark:text-[#34D399]">
          {item.number}
        </h2>
        <p className="mt-1 text-[11px] text-slate-600 sm:text-xs lg:text-sm dark:text-slate-400">
          {item.label}
        </p>
      </div>
    ))}
  </div>
);

const HeroSection = () => {
  return (
    <section className="my-15">
      <div className="mx-auto max-w-7xl rounded-3xl border border-[#E2E8F0] bg-white px-5 py-8 shadow-sm sm:px-8 sm:py-10 md:px-10 lg:px-12 lg:py-12 dark:border-[#343A46] dark:bg-[#1E222A]">
        <div className="flex flex-col items-center gap-7 md:grid md:grid-cols-2 md:items-center md:gap-6 lg:gap-12 xl:gap-14">
          {/* Left Content */}
          <div className="flex w-full min-w-0 flex-col items-center text-center md:items-start md:text-left">
            <h1 className="font-heading max-w-md text-[18px] leading-[1.2] font-extrabold tracking-wide text-slate-800 sm:max-w-lg sm:text-[30px] md:max-w-none md:text-[22px] lg:text-[28px] xl:text-[30px] dark:text-white">
              Right Guidance for Exams,
              <br />
              Built for{" "}
              <span className="text-[#059669] dark:text-[#34D399]">
                Success
              </span>
            </h1>

            <p className="mt-3 max-w-sm text-[12px] leading-relaxed text-slate-600 sm:max-w-md sm:text-[14px] md:max-w-lg md:text-[13px] lg:mt-5 lg:text-[14px] xl:text-[15px] dark:text-slate-400">
              Connect with experienced tutors and discover personalized learning
              opportunities. Start your learning journey with the right guidance
              through MentorLagbe.
            </p>

            {/* Search Box */}
            <form
              action="/tuitions"
              method="GET"
              className="mt-5 flex w-full max-w-lg flex-row items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white p-1.5 shadow-sm sm:p-2 lg:mt-7 dark:border-[#414956] dark:bg-[#252B35]"
            >
              <div className="flex min-w-0 flex-1 items-center gap-2 px-2 sm:px-3">
                <Search
                  size={20}
                  className="shrink-0 text-[#059669] dark:text-[#34D399]"
                />
                <input
                  type="text"
                  name="search"
                  placeholder="Search by subject or tuition..."
                  className="w-full min-w-0 bg-transparent py-2 text-sm text-slate-700 outline-none placeholder:text-slate-400 sm:py-3 dark:text-white"
                />
              </div>

              <button
                type="submit"
                className="custom-btn btn-original inline-flex shrink-0 items-center gap-2 px-4 py-2 text-sm whitespace-nowrap sm:px-6 sm:py-3"
              >
                <span>Search</span>
                <ArrowRight size={16} className="shrink-0" />
              </button>
            </form>

            {/* Desktop/Tablet (md+) Statistics */}
            <StatisticsBlock className="mt-6 hidden md:grid lg:mt-10" />
          </div>

          {/* Right Image */}
          <div className="flex w-full min-w-0 items-center justify-center">
            <div className="w-full max-w-md overflow-hidden rounded-2xl md:max-h-85 md:max-w-none lg:max-h-98 xl:max-h-110">
              <Image
                src={Banner}
                alt="Students learning with an expert tutor"
                preload
                className="h-full w-full rounded-2xl object-contain md:object-cover"
              />
            </div>
          </div>

          {/* Mobile Statistics */}
          <StatisticsBlock className="mt-1 md:hidden" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
