"use client";

const PricingRoleToggle = ({ role, setRole }) => {
  return (
    <div className="flex items-center gap-3 mb-5">
      <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
        Student
      </span>

      <input
        type="checkbox"
        className="toggle border-[#059669] bg-[#059669] checked:border-[#059669] checked:bg-[#059669]"
        checked={role === "tutor"}
        onChange={(e) => setRole(e.target.checked ? "tutor" : "student")}
        aria-label="Switch between Student and Tutor plans"
      />

      <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
        Tutor
      </span>
    </div>
  );
};

export default PricingRoleToggle;