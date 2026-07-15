import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { assets } from "../../assets/assets";
import { AppContext } from "../../context/AppContext";

const CourseCard = ({ course }) => {
  const { currency, calculateRating } = useContext(AppContext);

  return (
    <Link
      to={`/courses/${course._id}`}
      onClick={() => scrollTo(0, 0)}
      className="border border-gray-500/30 rounded-lg overflow-hidden pb-6 hover:shadow-lg transition-shadow duration-300"
    >
      <img
        src={course.courseThumbnail}
        alt={course.courseTitle}
        className="w-full"
      />

      <div className="p-3 text-left">
        <h3 className="text-base font-semibold">
          {course.courseTitle}
        </h3>

        <p className="text-gray-500 mt-1">
          {course.educator.name}
        </p>

        <div className="flex items-center gap-2 mt-2">
          <p>{calculateRating(course).toFixed(1)}</p>

          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <img
                key={i}
                src={
                  i < Math.floor(calculateRating(course))
                    ? assets.star
                    : assets.star_blank
                }
                alt="star"
                className="w-3.5 h-3.5"
              />
            ))}
          </div>

          <p className="text-gray-500">
            ({course.courseRatings?.length || 0})
          </p>
        </div>

        <p className="text-base font-semibold text-gray-800 mt-2">
          {currency}
          {(
            course.coursePrice -
            (course.discount * course.coursePrice) / 100
          ).toFixed(2)}
        </p>
      </div>
    </Link>
  );
};

export default CourseCard;