import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AppContext } from "../../context/AppContext";

const MyEnrollment = () => {
  const { allCourses } = useContext(AppContext);

  return (
    <div className="min-h-screen bg-gray-50 px-6 md:px-16 lg:px-36 py-12">

      
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-800">
          My Enrollments
        </h1>

        <p className="mt-2 text-gray-500">
          <Link to="/" className="text-brand-600 hover:underline">
            Home
          </Link>{" "}
          / My Enrollments
        </p>
      </div>

      {/* Search */}
      <div className="mb-10">
        <input
          type="text"
          placeholder="Search enrolled course..."
          className="w-full rounded-lg border border-gray-300 px-5 py-3 outline-none focus:border-brand-600"
        />
      </div>

      {/* Empty State */}
      {allCourses.length === 0 ? (
        <div className="rounded-xl bg-white p-16 text-center shadow">
          <h2 className="text-2xl font-semibold text-gray-700">
            No Enrollments Yet
          </h2>

          <p className="mt-3 text-gray-500">
            Browse our courses and start learning today.
          </p>

          <Link
            to="/course-list"
            className="mt-6 inline-block rounded-lg bg-brand-600 px-8 py-3 text-white hover:bg-brand-700"
          >
            Browse Courses
          </Link>
        </div>
      ) : (
        <div className="grid gap-8">
          {allCourses.slice(0, 4).map((course) => (
            <div
              key={course._id}
              className="rounded-xl bg-white shadow-sm hover:shadow-lg transition duration-300 p-5"
            >
              <div className="flex flex-col lg:flex-row gap-6">

                {/* Thumbnail */}
                <img
                  src={course.courseThumbnail}
                  alt={course.courseTitle}
                  className="w-full lg:w-72 rounded-lg object-cover"
                />

                {/* Course Info */}
                <div className="flex-1">

                  <h2 className="text-2xl font-semibold text-gray-800">
                    {course.courseTitle}
                  </h2>

                  <p className="mt-2 text-gray-500">
                    Instructor: {course.educator.name}
                  </p>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-6">

                    <div>
                      <p className="text-sm text-gray-500">
                        Lessons
                      </p>

                      <h4 className="font-semibold">
                        {course.courseContent?.length || 12}
                      </h4>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500">
                        Duration
                      </p>

                      <h4 className="font-semibold">
                        12 Hours
                      </h4>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500">
                        Completed
                      </p>

                      <h4 className="font-semibold">
                        65%
                      </h4>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500">
                        Certificate
                      </p>

                      <h4 className="text-green-600 font-semibold">
                        In Progress
                      </h4>
                    </div>

                  </div>

                  {/* Progress */}
                  <div className="mt-6">
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-gray-500">
                        Progress
                      </span>

                      <span className="text-sm font-semibold">
                        65%
                      </span>
                    </div>

                    <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-brand-600 rounded-full"
                        style={{ width: "65%" }}
                      ></div>
                    </div>
                  </div>

                  {/* Button */}
                  <div className="mt-8">
                    <Link
                      to={`/player/${course._id}`}
                      className="inline-block rounded-lg bg-brand-600 px-8 py-3 text-white hover:bg-brand-700 transition"
                    >
                      Continue Learning
                    </Link>
                  </div>

                </div>

              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyEnrollment;