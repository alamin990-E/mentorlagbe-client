import Link from "next/link";

// Bottom CTA section for About page
const AboutCtaSection = () => {
  return (
    <section className="my-15">
      <div className="mx-auto max-w-7xl">
        {/* CTA box */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white px-6 py-10 text-center dark:border-[#343A46] dark:bg-[#1E222A]">
          <h2 className="section-heading">
            Ready to Start with{" "}
            <span className="text-[#059669] dark:text-[#34D399]">
              MentorLagbe
            </span>
            ?
          </h2>
          <p className="section-text mx-auto mt-3 max-w-2xl">
            Explore verified tutors as a student or publish structured batches
            as a mentor.
          </p>

          {/* Action buttons */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {/* Action buttons */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/tuitions"
                className="custom-btn btn-original px-5 py-2.5 text-sm"
              >
                Find a Tutor
              </Link>
              <Link
                href="/tuitions"
                className="custom-btn btn-outline-custom px-5 py-2.5 text-sm"
              >
                Become a Tutor
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutCtaSection;
