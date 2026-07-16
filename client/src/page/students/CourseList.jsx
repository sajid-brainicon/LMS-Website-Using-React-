import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../../context/AppContext";
import SearchBar from "../../components/students/SearchBar";
import { useParams } from "react-router-dom";
import CourseCard from "../../components/students/CourseCard";

const CourseList = () => {
  const { navigate, allCourses } = useContext(AppContext);
  const { input } = useParams();

  const [filterCourse, setFilterCourse] = useState([]);

  useEffect(() => {
    if (allCourses.length > 0) {
      if (input) {
        const filtered = allCourses.filter((item) =>
          item.courseTitle.toLowerCase().includes(input.toLowerCase())
        );
        setFilterCourse(filtered);
      } else {
        setFilterCourse(allCourses);
      }
    }
  }, [allCourses, input]);

  return (
    <div className="relative md:px-36 px-8 pt-20 text-left">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-semibold text-gray-800">
            Course List
          </h1>

          <p className="text-gray-500 mt-2">
            <span
              onClick={() => navigate("/")}
              className="text-blue-600 cursor-pointer"
            >
              Home
            </span>{" "}
            / <span>Course List</span>
          </p>
        </div>

        <SearchBar data={input} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 my-16">
        {filterCourse.length > 0 ? (
          filterCourse.map((course) => (
            <CourseCard key={course._id} course={course} />
          ))
        ) : (
          <p className="text-gray-500 col-span-full text-center">
            No courses found.
          </p>
        )}
      </div>
    </div>
  );
};

export default CourseList;