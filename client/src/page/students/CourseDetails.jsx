import React, { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AppContext } from "../../context/AppContext";
import { assets, dummyEducatorData } from "../../assets/assets";

/* ---------------------------------------------------------------------------
 * Local helpers.
 * These live here rather than in AppContext so the file is drop-in — no other
 * edits needed. Move them to context once Player.jsx needs them too.
 * ------------------------------------------------------------------------ */

// Minutes -> "27h 25m". Avoids pulling in humanize-duration for one string.
const formatDuration = (minutes) => {
  const h = Math.floor(minutes / 60);
  const m = Math.round(minutes % 60);
  if (!h) return `${m}m`;
  return m ? `${h}h ${m}m` : `${h}h`;
};

const chapterMinutes = (chapter) =>
  chapter.chapterContent.reduce((sum, lecture) => sum + lecture.lectureDuration, 0);

const courseMinutes = (course) =>
  course.courseContent.reduce((sum, chapter) => sum + chapterMinutes(chapter), 0);

const lectureCount = (course) =>
  course.courseContent.reduce((sum, chapter) => sum + chapter.chapterContent.length, 0);

// courseDescription is HTML. Slicing the raw string mid-tag (what the tutorial
// does) can cut "<strong>" in half, so strip tags first, then slice.
const plainText = (html, length) => {
  const text = html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  return text.length > length ? `${text.slice(0, length).trimEnd()}...` : text;
};

const CourseDetails = () => {
  const { id } = useParams();
  const { allCourses, calculateRating, currency } = useContext(AppContext);

  const [courseData, setCourseData] = useState(null);
  // "loading" | "found" | "missing" — a course that does not exist is not a
  // course that is still loading, and the UI has to say so.
  const [status, setStatus] = useState("loading");
  const [openChapters, setOpenChapters] = useState({});

  useEffect(() => {
    if (!allCourses.length) return;
    const found = allCourses.find((course) => course._id === id);
    setCourseData(found ?? null);
    setStatus(found ? "found" : "missing");
    setOpenChapters(found ? { 0: true } : {});
  }, [allCourses, id]);

  const toggleChapter = (index) =>
    setOpenChapters((open) => ({ ...open, [index]: !open[index] }));

  if (status === "loading") {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div
          role="status"
          aria-label="Loading course"
          className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600"
        />
      </div>
    );
  }

  if (status === "missing") {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-8 text-center">
        <h1 className="text-2xl font-semibold text-gray-800">Course not found</h1>
        <p className="max-w-sm text-gray-500">
          This course may have been unpublished, or the link is wrong.
        </p>
        <Link
          to="/course-list"
          className="rounded bg-blue-600 px-6 py-2.5 font-medium text-white transition hover:bg-blue-700"
        >
          Browse all courses
        </Link>
      </div>
    );
  }

  const rating = calculateRating(courseData);
  const totalMinutes = courseMinutes(courseData);
  const lectures = lectureCount(courseData);
  const finalPrice = courseData.coursePrice - (courseData.discount * courseData.coursePrice) / 100;
  // educator is a raw ObjectId string in dummyCourses; an object once the
  // backend populates it. Handle both so this does not break on connect.
  const educatorName =
    typeof courseData.educator === "object" && courseData.educator !== null
      ? courseData.educator.name
      : dummyEducatorData.name;

  return (
    <div className="relative flex flex-col-reverse items-start justify-between gap-10 px-4 pt-20 text-left sm:px-8 md:flex-row md:px-16 md:pt-28 lg:px-24 xl:px-36">
      {/* Gradient wash behind the top of the page. Arbitrary height instead of
          the h-section-height class, which does not exist in Tailwind v4. */}
      <div className="absolute left-0 top-0 -z-10 h-[520px] w-full bg-gradient-to-b from-cyan-100/70 to-white" />

      {/* ------------------------------ Left ------------------------------ */}
      <div className="z-10 max-w-2xl text-gray-500 md:flex-1">
        <h1 className="text-[26px] font-semibold leading-[36px] text-gray-800 md:text-[36px] md:leading-[44px]">
          {courseData.courseTitle}
        </h1>

        <p className="pt-4 text-sm md:text-base">
          {plainText(courseData.courseDescription, 200)}
        </p>

        {/* Review and ratings */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-3 pb-1 text-sm">
          <p className="font-medium text-gray-800">{rating.toFixed(1)}</p>
          <div className="flex" aria-label={`Rated ${rating.toFixed(1)} out of 5`}>
            {[...Array(5)].map((_, i) => (
              <img
                key={i}
                src={i < Math.floor(rating) ? assets.star : assets.star_blank}
                alt=""
                className="h-3.5 w-3.5"
              />
            ))}
          </div>
          <p className="text-blue-600">
            ({courseData.courseRatings.length}{" "}
            {courseData.courseRatings.length === 1 ? "rating" : "ratings"})
          </p>
          <p>
            {courseData.enrolledStudents.length}{" "}
            {courseData.enrolledStudents.length === 1 ? "student" : "students"}
          </p>
        </div>

        <p className="text-sm">
          Course by <span className="text-blue-600 underline">{educatorName}</span>
        </p>

        {/* Course structure */}
        <div className="pt-8 text-gray-800">
          <h2 className="text-xl font-semibold">Course Structure</h2>
          <p className="pt-1 text-sm text-gray-500">
            {courseData.courseContent.length} sections &middot; {lectures} lectures &middot;{" "}
            {formatDuration(totalMinutes)} total duration
          </p>

          <div className="pt-5">
            {courseData.courseContent.map((chapter, index) => {
              const isOpen = Boolean(openChapters[index]);
              return (
                <div
                  key={chapter.chapterId}
                  className="mb-2 rounded border border-gray-300 bg-white"
                >
                  <button
                    type="button"
                    onClick={() => toggleChapter(index)}
                    aria-expanded={isOpen}
                    aria-controls={`chapter-${chapter.chapterId}`}
                    className="flex w-full cursor-pointer select-none items-center justify-between gap-3 px-3 py-3 text-left sm:px-4"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <img
                        src={assets.down_arrow_icon}
                        alt=""
                        className={`h-2 w-3 shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                      <p className="truncate text-sm font-medium md:text-base">
                        {chapter.chapterTitle}
                      </p>
                    </div>
                    <p className="shrink-0 text-xs text-gray-500 sm:text-sm">
                      {chapter.chapterContent.length} lectures &middot;{" "}
                      {formatDuration(chapterMinutes(chapter))}
                    </p>
                  </button>

                  {/* Grid-rows trick: animates to auto height without measuring
                      the panel in JS. */}
                  <div
                    id={`chapter-${chapter.chapterId}`}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <ul className="border-t border-gray-300 py-2 pl-4 text-gray-600 sm:pl-6">
                        {chapter.chapterContent.map((lecture) => (
                          <li key={lecture.lectureId} className="flex items-start gap-2 py-1.5">
                            <img
                              src={assets.play_icon}
                              alt=""
                              className="mt-1 h-4 w-4 shrink-0"
                            />
                            <div className="flex w-full flex-col justify-between gap-1 text-xs text-gray-800 sm:flex-row sm:items-center sm:text-sm">
                              <p className="pr-3">{lecture.lectureTitle}</p>
                              <div className="flex shrink-0 items-center gap-2">
                                {lecture.isPreviewFree && (
                                  <a
                                    href={lecture.lectureUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="cursor-pointer text-blue-600"
                                  >
                                    Preview
                                  </a>
                                )}
                                <p className="text-gray-500">
                                  {formatDuration(lecture.lectureDuration)}
                                </p>
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Full description */}
        <div className="py-16 md:py-20">
          <h2 className="text-xl font-semibold text-gray-800">Course Description</h2>
          <div
            className="rich-text pt-3"
            dangerouslySetInnerHTML={{ __html: courseData.courseDescription }}
          />
        </div>
      </div>

      {/* ------------------------------ Right ----------------------------- */}
      <div className="z-10 w-full overflow-hidden rounded-t bg-white shadow-[0_4px_15px_2px] shadow-black/10 md:w-[420px] md:shrink-0 md:rounded">
        <img src={courseData.courseThumbnail} alt={courseData.courseTitle} className="w-full" />

        <div className="p-5">
          <div className="flex items-center gap-2">
            <img className="w-3.5" src={assets.time_left_clock_icon} alt="" />
            <p className="text-red-500">
              <span className="font-medium">5 days</span> left at this price!
            </p>
          </div>

          <div className="flex flex-wrap items-baseline gap-3 pt-2">
            <p className="text-2xl font-semibold text-gray-800 md:text-4xl">
              {currency}
              {finalPrice.toFixed(2)}
            </p>
            <p className="text-gray-500 line-through md:text-lg">
              {currency}
              {courseData.coursePrice.toFixed(2)}
            </p>
            <p className="text-gray-500 md:text-lg">{courseData.discount}% off</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-3 text-sm text-gray-500 md:gap-4">
            <div className="flex items-center gap-1">
              <img src={assets.star} alt="" className="h-4 w-4" />
              <p>{rating.toFixed(1)}</p>
            </div>
            <div className="h-4 w-px bg-gray-400/40" />
            <div className="flex items-center gap-1">
              <img src={assets.time_clock_icon} alt="" className="h-4 w-4" />
              <p>{formatDuration(totalMinutes)}</p>
            </div>
            <div className="h-4 w-px bg-gray-400/40" />
            <div className="flex items-center gap-1">
              <img src={assets.lesson_icon} alt="" className="h-4 w-4" />
              <p>{lectures} lessons</p>
            </div>
          </div>

          <button
            type="button"
            className="mt-5 w-full rounded bg-blue-600 py-3 font-medium text-white transition hover:bg-blue-700 active:translate-y-px md:py-3.5"
          >
            Enroll Now
          </button>

          <div className="pt-6">
            <p className="text-lg font-medium text-gray-800 md:text-xl">
              What&apos;s in the course?
            </p>
            <ul className="list-disc pl-4 pt-2 text-sm text-gray-500 md:text-default">
              <li className="py-0.5">Lifetime access with free updates.</li>
              <li className="py-0.5">Step-by-step, hands-on project guidance.</li>
              <li className="py-0.5">Downloadable resources and source code.</li>
              <li className="py-0.5">Quizzes to test your knowledge.</li>
              <li className="py-0.5">Certificate of completion.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;