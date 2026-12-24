import { Check, Sparkles, Crown } from "lucide-react";
import Link from "next/link";

const PricingSection = () => {
  return (
    <section className="py-8 sm:py-14 lg:py-16">
      <div className="max-w-5xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-6 sm:mb-10">
          <h2 className="section-heading">
            Choose Your{" "}
            <span className="text-[#059669] dark:text-[#34D399]">Plan</span>
          </h2>

          <p className="section-text">
            Start for free or unlock more opportunities with Pro.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {/* Free Plan */}
          <div className="relative bg-white dark:bg-[#1E222A] border border-[#E2E8F0] dark:border-[#343A46] rounded-2xl p-4 sm:p-6 lg:p-8 shadow-sm flex flex-col">
            {/* Current Plan Badge */}
            <div className="absolute top-3 right-3 sm:top-5 sm:right-5 bg-[#ECFDF5] dark:bg-[#14201C] text-[#059669] dark:text-[#34D399] border border-[#059669] text-xs font-semibold px-2 sm:px-3 py-1 rounded-full">
              Basic Plan
            </div>

            <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-xl bg-emerald-50 dark:bg-[#14201C] text-[#059669] mb-4 sm:mb-5">
              <Sparkles size={24} />
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Free Plan
            </h3>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2">
              Perfect for getting started.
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
              {[
                "Post up to 2 tuitions (Tutor)",
                "Save up to 5 tuitions (Student)",
                "Browse approved tuitions",
                "Apply for tuitions",
                "Access personal dashboard",
              ].map((feature) => (
                <div key={feature} className="flex items-start gap-2 sm:gap-3">
                  <Check size={18} className="text-[#059669] shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base">{feature}</span>
                </div>
              ))}
            </div>

            <Link
              href="/sign-up"
              className="custom-btn btn-outline-custom px-3 sm:px-6 py-2 sm:py-3 mt-5 sm:mt-7 w-full text-center text-sm sm:text-base dark:bg-[#14201C] dark:text-[#34D399] dark:hover:bg-[#1E3028]"
            >
              Current Plan
            </Link>
          </div>

          {/* Pro Plan */}
          <div className="relative bg-white dark:bg-[#1E222A] border-2 border-[#059669] rounded-2xl p-4 sm:p-6 lg:p-8 shadow-lg flex flex-col">
            <div className="absolute top-3 right-3 sm:top-5 sm:right-5 bg-[#059669] text-white text-xs font-semibold px-2 sm:px-3 py-1 rounded-full">
              Premium
            </div>

            <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-xl bg-[#059669] text-white mb-4 sm:mb-5">
              <Crown size={24} />
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Pro Plan
            </h3>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2">
              Unlock premium tutoring and learning benefits.
            </p>

            <div className="grid grid-cols-2 gap-2 sm:gap-3 my-4 sm:my-6">
              <div className="bg-[#ECFDF5] dark:bg-[#14201C] rounded-xl p-3 sm:p-4">
                <p className="text-sm text-[#059669] dark:text-[#34D399] font-medium">
                  Student
                </p>

                <p className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                  $10
                </p>
              </div>

              <div className="bg-[#ECFDF5] dark:bg-[#14201C] rounded-xl p-3 sm:p-4">
                <p className="text-sm text-[#059669] dark:text-[#34D399] font-medium">
                  Tutor
                </p>

                <p className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                  $15
                </p>
              </div>
            </div>

            <div className="border-t border-[#E2E8F0] dark:border-[#343A46] pt-4 sm:pt-5 space-y-2 sm:space-y-3 flex-1">
              {[
                "Unlimited tuition posts (Tutor)",
                "Verified badge (Tutor)",
                "Unlimited bookmarks (Student)",
                "Priority booking (Student)",
                "Access personal dashboard",
              ].map((feature) => (
                <div key={feature} className="flex items-start gap-2 sm:gap-3">
                  <Check size={18} className="text-[#059669] shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base">{feature}</span>
                </div>
              ))}
            </div>

            <Link
              href="/pricing"
              className="custom-btn btn-original mt-5 sm:mt-7 px-3 sm:px-6 py-2 sm:py-3 w-full flex items-center justify-center gap-2 text-sm sm:text-base"
            >
              Subscribe with Stripe
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
