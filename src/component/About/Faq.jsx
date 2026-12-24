const faqs = [
  {
    q: "How does MentorLagbe verify tutors?",
    a: "Listings and profiles go through basic checks so students can browse reliable subjects and batches.",
  },
  {
    q: "Can I find online and offline tuition?",
    a: "Yes, you can filter options for both remote mentorship and in-person classes.",
  },
  {
    q: "How do tutors manage batches?",
    a: "Tutors can publish batches, set schedules, and review student applications in one place.",
  },
  {
    q: "How can students track applications?",
    a: "Your application status stays visible in one simple dashboard view.",
  },
];

const FaqSection = () => {
  return (
    
    <section className="my-15">
        {/* FAQ section */}
      <div className="mx-auto max-w-7xl">
        <div className="mb-7 text-center">
          <h2 className="section-heading">
            Frequently Asked{" "}
            <span className="text-[#059669] dark:text-[#34D399]">Questions</span>
          </h2>
          <p className="section-text mt-3">
            Quick answers about verification, study modes, and roles.
          </p>
        </div>
        
        {/* Mobile list */}
        <div className="mx-auto max-w-4xl space-y-3">
          {faqs.map((item, i) => (
            <details
              key={item.q}
              open={i === 0}
              className="rounded-2xl border border-[#E2E8F0] bg-white p-4 dark:border-[#343A46] dark:bg-[#1E222A]"
            >
              <summary className="cursor-pointer text-sm font-semibold text-slate-800 marker:text-[#059669] sm:text-base dark:text-white dark:marker:text-[#34D399]">
                {item.q}
              </summary>
              <p className="mt-3 border-t border-[#E2E8F0] pt-3 text-sm text-slate-600 dark:border-[#343A46] dark:text-slate-400">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;