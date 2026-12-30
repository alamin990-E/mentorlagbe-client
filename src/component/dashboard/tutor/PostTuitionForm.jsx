"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

const PostTuitionForm = () => {
  const [mode, setMode] = useState("Online");
  const [fileName, setFileName] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const { data: session, isPending } = authClient.useSession();

  const surfaceStyle =
    "border border-[#E2E8F0] bg-white dark:border-[#343A46] dark:bg-[#1E222A]";

  const inputStyle =
    "w-full rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none focus:border-[#059669] dark:border-[#343A46] dark:bg-[#161920] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#34D399]";

  const labelStyle =
    "mb-2 block text-sm font-medium text-slate-800 dark:text-white";

  const requiredStar = <span className="text-rose-500">*</span>;

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    setFileName(file?.name || "");
    setPreviewUrl(file ? URL.createObjectURL(file) : "");
  };

  const handleRemoveImage = () => {
    setPreviewUrl("");
    setFileName("");
    document.getElementById("bannerImage").value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading || isPending || !session?.user) return;

    const form = e.currentTarget;
    setLoading(true);

    try {
      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());

      data.monthlyFee = Number(data.monthlyFee);
      data.daysPerWeek = Number(data.daysPerWeek);

      const imageData = new FormData();
      imageData.append("image", data.bannerImage);

      const imageResponse = await fetch(
        `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`,
        {
          method: "POST",
          body: imageData,
        }
      );

      const imageResult = await imageResponse.json();

      if (!imageResponse.ok || !imageResult.success) {
        throw new Error("Image upload failed!");
      }

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/tuitions`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...data,
            location: data.location || "",
            bannerImage: imageResult.data.url,
          }),
        }
      );

      const result = await res.json();

      if (!res.ok || !result.success) {
        throw new Error(result.message || "Failed to post tuition!");
      }

      toast.success("Tuition posted successfully!");

      form.reset();
      setMode("Online");
      setFileName("");
      setPreviewUrl("");
    } catch (error) {
      console.error("Post Tuition Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto w-full max-w-4xl space-y-5 px-2 sm:space-y-6 sm:px-0">
      <div className="px-1 text-center">
        <h1 className="section-heading">
          Post a <span className="text-[#059669]">Tuition</span>
        </h1>

        <p className="section-text mt-1">
          Create a tuition batch or 1-on-1 mentorship listing. New posts start
          as pending admin approval.
        </p>
      </div>

      <div
        className={`relative w-full overflow-hidden rounded-xl shadow-sm ${surfaceStyle}`}
      >
        <form
          onSubmit={handleSubmit}
          className="space-y-6 p-4 sm:p-6 md:p-8"
        >
          <div className="space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
              <div className="min-w-0">
                <label htmlFor="subject" className={labelStyle}>
                  Subject {requiredStar}
                </label>

                <select
                  id="subject"
                  name="subject"
                  defaultValue="Mathematics"
                  className={inputStyle}
                  required
                >
                  {[
                    "Mathematics",
                    "Physics",
                    "Chemistry",
                    "English",
                    "Programming",
                    "IELTS",
                  ].map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="min-w-0">
                <label htmlFor="classLevel" className={labelStyle}>
                  Class Level {requiredStar}
                </label>

                <select
                  id="classLevel"
                  name="classLevel"
                  defaultValue="HSC"
                  className={inputStyle}
                  required
                >
                  {[
                    "Class 6-8",
                    "Class 9-10",
                    "HSC",
                    "University",
                    "Professional",
                  ].map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="min-w-0">
              <label htmlFor="title" className={labelStyle}>
                Tuition Title {requiredStar}
              </label>

              <input
                id="title"
                name="title"
                type="text"
                placeholder="e.g. HSC Physics Crash Batch"
                className={inputStyle}
                required
              />
            </div>
          </div>

          <div className="space-y-5 border-t border-dashed border-[#E2E8F0] pt-6 dark:border-[#343A46]">
            <div className="min-w-0">
              <span className={labelStyle}>
                Tuition Mode {requiredStar}
              </span>

              <div className="inline-flex w-full flex-col gap-2 rounded-xl bg-[#ECFDF5]/60 p-1.5 dark:bg-[#161920] sm:w-auto sm:flex-row">
                {["Online", "Offline"].map((item) => (
                  <label
                    key={item}
                    className={`flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition sm:flex-initial ${
                      mode === item
                        ? "bg-[#059669] text-white shadow-sm"
                        : "text-slate-700 hover:text-[#059669] dark:text-slate-300 dark:hover:text-[#34D399]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="mode"
                      value={item}
                      checked={mode === item}
                      onChange={(e) => setMode(e.target.value)}
                      className="sr-only"
                    />

                    <span>
                      {item === "Online"
                        ? "Online (Zoom / Meet)"
                        : "Offline (In-Person / Home Visit)"}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
              <div className="min-w-0">
                <label htmlFor="monthlyFee" className={labelStyle}>
                  Monthly Fee ($ USD) {requiredStar}
                </label>

                <div className="relative">
                  <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-medium text-slate-400 dark:text-slate-500">
                    $
                  </span>

                  <input
                    id="monthlyFee"
                    name="monthlyFee"
                    type="number"
                    min="0"
                    placeholder="e.g., 150"
                    className={`${inputStyle} pl-8`}
                    required
                  />
                </div>
              </div>

              <div className="min-w-0">
                <label htmlFor="daysPerWeek" className={labelStyle}>
                  Days Per Week {requiredStar}
                </label>

                <select
                  id="daysPerWeek"
                  name="daysPerWeek"
                  defaultValue="3"
                  className={inputStyle}
                  required
                >
                  {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                    <option key={day} value={day}>
                      {day} {day === 1 ? "day" : "days"} / week
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {mode === "Offline" && (
              <div className="min-w-0">
                <label htmlFor="location" className={labelStyle}>
                  Location {requiredStar}
                </label>

                <input
                  id="location"
                  name="location"
                  type="text"
                  placeholder="e.g. Mirpur, Dhaka"
                  className={inputStyle}
                  required
                />
              </div>
            )}
          </div>

          <div className="space-y-5 border-t border-dashed border-[#E2E8F0] pt-6 dark:border-[#343A46]">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-start">
              <div className="min-w-0 md:col-span-6">
                <label htmlFor="bannerImage" className={labelStyle}>
                  Banner Image (ImgBB)
                </label>

                <div className="flex w-full items-center overflow-hidden rounded-lg border border-[#CBD5E1] bg-white dark:border-[#343A46] dark:bg-[#161920]">
                  <label
                    htmlFor="bannerImage"
                    className="shrink-0 cursor-pointer bg-[#059669] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#047857]"
                  >
                    Choose File

                    <input
                      id="bannerImage"
                      name="bannerImage"
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageChange}
                      required
                    />
                  </label>

                  <span className="truncate px-3.5 py-2.5 text-sm text-slate-600 dark:text-slate-300">
                    {fileName || "No file chosen"}
                  </span>
                </div>
              </div>

              <div className="min-w-0 md:col-span-6">
                <span className={labelStyle}>Image Preview</span>

                <div className="relative flex aspect-square w-full max-w-64 items-center justify-center overflow-hidden rounded-lg border border-dashed border-[#CBD5E1] bg-[#ECFDF5]/40 dark:border-[#343A46] dark:bg-[#161920]">
                  {previewUrl ? (
                    <>
                      <Image
                        src={previewUrl}
                        alt="Banner preview"
                        fill
                        unoptimized
                        className="object-contain p-1.5"
                      />

                      <button
                        type="button"
                        onClick={handleRemoveImage}
                        aria-label="Remove image"
                        className="absolute right-3 top-3 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-slate-900/80 text-sm font-bold text-white transition hover:bg-rose-600"
                      >
                        ✕
                      </button>
                    </>
                  ) : (
                    <span className="px-4 text-center text-sm text-slate-400 dark:text-slate-500">
                      No image selected
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="min-w-0">
              <label htmlFor="description" className={labelStyle}>
                Tuition Description {requiredStar}
              </label>

              <textarea
                id="description"
                name="description"
                rows={5}
                placeholder="Describe what students will learn, your teaching methodology, prerequisites..."
                className={inputStyle}
                required
              />
            </div>
          </div>

          {/* User Name and User Email */}
          <div className="grid grid-cols-1 gap-4 border-t border-dashed border-[#E2E8F0] pt-6 dark:border-[#343A46] sm:gap-5 md:grid-cols-2">
            <div className="min-w-0">
              <label htmlFor="tutorName" className={labelStyle}>
                User Name
              </label>

              <input
                id="tutorName"
                name="tutorName"
                type="text"
                value={session?.user?.name || ""}
                className={`${inputStyle} cursor-not-allowed`}
                readOnly
              />
            </div>

            <div className="min-w-0">
              <label htmlFor="tutorEmail" className={labelStyle}>
                User Email
              </label>

              <input
                id="tutorEmail"
                name="tutorEmail"
                type="email"
                value={session?.user?.email || ""}
                className={`${inputStyle} cursor-not-allowed`}
                readOnly
              />
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-[#E2E8F0] pt-5 dark:border-[#343A46] sm:flex-row sm:items-center sm:justify-between">
            <p className="text-center text-xs text-slate-500 dark:text-slate-400 sm:text-left">
              Free plan tutors can post up to 2 tuitions. Pro plan unlocks
              unlimited posts.
            </p>

            <button
              type="submit"
              disabled={loading || isPending || !session?.user}
              className="custom-btn btn-original inline-flex w-full items-center justify-center rounded-lg bg-[#059669] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#047857] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:shrink-0"
            >
              {loading ? "Posting..." : "Post Tuition"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default PostTuitionForm;