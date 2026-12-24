"use client";

import PricingRoleToggle from "@/component/pricing/PricingRoleToggle";
import StudentPricingCards from "@/component/pricing/StudentPricingCards";
import TutorPricingCards from "@/component/pricing/TutorPricingCards";
import { useState } from "react";

const PricingPage = () => {
  const [role, setRole] = useState("student");

  return (
    <section className="my-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Heading and Description */}
        <div className="text-center mb-8 sm:mb-10">
          <h1 className="section-heading">
            Choose Your{" "}
            <span className="text-[#059669] dark:text-[#34D399]">Plan</span>
          </h1>

          <p className="section-text mt-2">
            Choose the right plan for your learning or tutoring journey.
          </p>
        </div>

        {/* Role Toggle */}
        <PricingRoleToggle role={role} setRole={setRole} />

        {/* Pricing Cards */}
        {role === "student" ? <StudentPricingCards /> : <TutorPricingCards />}
      </div>
      <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
        Start with the Free Plan and upgrade to Pro whenever you need more
        benefits.
      </p>
    </section>
  );
};

export default PricingPage;
