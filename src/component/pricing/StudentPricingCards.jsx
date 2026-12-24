import Link from "next/link";
import { Sparkles, Crown, Check } from "lucide-react";

const freeFeatures = [
  "Up to 5 tuition bookmarks",
  "Browse approved tuitions",
  "Direct tuition applications",
  "Basic student profile",
  "Track application status",
];

const proFeatures = [
  "Unlimited tuition bookmarks",
  "Browse approved tuitions",
  "Direct tuition applications",
  "Basic student profile",
  "Priority tuition booking",
];

const StudentPricingCards = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
      {/* Student Free Plan */}
      <div className="relative bg-white dark:bg-[#1E222A] border border-[#E2E8F0] dark:border-[#343A46] rounded-2xl p-4 sm:p-6 lg:p-8 shadow-sm flex flex-col">
        <div className="absolute top-3 right-3 sm:top-5 sm:right-5 bg-[#ECFDF5] dark:bg-[#14201C] text-[#059669] dark:text-[#34D399] border border-[#059669] text-xs font-semibold px-3 py-1 rounded-full">
          Basic Plan
        </div>

        <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-emerald-50 dark:bg-[#14201C] text-[#059669] mb-4 sm:mb-5">
          <Sparkles size={24} />
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          Student Free
        </h3>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2">
          Perfect for students getting started.
        </p>

        <div className="my-4 sm:my-6">
          <span className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            $0
          </span>

          <span className="text-sm text-slate-600 dark:text-slate-400 ml-2">
            Free forever
          </span>
        </div>

        <div className="border-t border-[#E2E8F0] dark:border-[#343A46] pt-4 sm:pt-5 space-y-2 sm:space-y-3 flex-1">
          {freeFeatures.map((feature) => (
            <div key={feature} className="flex items-start gap-2 sm:gap-3">
              <Check size={18} className="text-[#059669] shrink-0 mt-0.5" />

              <span className="text-sm sm:text-base text-slate-700 dark:text-slate-300">
                {feature}
              </span>
            </div>
          ))}
        </div>

        <Link
          href="/sign-up"
          className="custom-btn btn-outline-custom px-3 sm:px-6 py-2 sm:py-3 mt-5 sm:mt-7 w-full text-center text-sm sm:text-base"
        >
          Get Started
        </Link>
      </div>

      {/* Student Pro Plan */}
      <div className="relative bg-white dark:bg-[#1E222A] border-2 border-[#059669] rounded-2xl p-4 sm:p-6 lg:p-8 shadow-lg flex flex-col">
        <div className="absolute top-3 right-3 sm:top-5 sm:right-5 bg-[#059669] text-white text-xs font-semibold px-3 py-1 rounded-full">
          Premium
        </div>

        <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#059669] text-white mb-4 sm:mb-5">
          <Crown size={24} />
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          Student Pro
        </h3>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2">
          Unlock premium learning benefits.
        </p>

        <div className="my-4 sm:my-6">
          <span className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            $10
          </span>

          <span className="text-sm text-slate-600 dark:text-slate-400 ml-2">
            / month
          </span>
        </div>

        <div className="border-t border-[#E2E8F0] dark:border-[#343A46] pt-4 sm:pt-5 space-y-2 sm:space-y-3 flex-1">
          {proFeatures.map((feature) => (
            <div key={feature} className="flex items-start gap-2 sm:gap-3">
              <Check size={18} className="text-[#059669] shrink-0 mt-0.5" />

              <span className="text-sm sm:text-base text-slate-700 dark:text-slate-300">
                {feature}
              </span>
            </div>
          ))}
        </div>

        <button
          type="button"
          className="custom-btn btn-original px-3 sm:px-6 py-2 sm:py-3 mt-5 sm:mt-7 w-full text-sm sm:text-base"
        >
          Subscribe with Stripe
        </button>
      </div>
    </div>
  );
};

export default StudentPricingCards;