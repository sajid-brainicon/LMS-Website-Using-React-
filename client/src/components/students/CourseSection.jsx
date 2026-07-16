import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AppContext } from "../../context/AppContext";
import CourseCard from "./CourseCard";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-coverflow";

const CourseSection = () => {
  const { allCourses } = useContext(AppContext);

  return (
    <div className="py-16 md:px-20 px-6">
      <h2 className="text-3xl font-medium text-gray-800">
        We are Offering
      </h2>

      <p className="text-sm md:text-base text-gray-500 mt-3">
        Our courses are here. 
      </p>

      <div className="mt-14">
        <Swiper
          modules={[EffectCoverflow, Autoplay]}
          effect="coverflow"
          grabCursor={true}
          centeredSlides={true}
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          slidesPerView={"auto"}
          coverflowEffect={{
            rotate: 15,
            stretch: 0,
            depth: 150,
            modifier: 1,
            scale: 0.92,
            slideShadows: false,
          }}
          className="pb-10"
        >
          {allCourses.map((course) => (
            <SwiperSlide
              key={course._id}
              className="!w-[320px]"
            >
              <CourseCard course={course} />
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="text-center mt-10">
          <Link
            to="/course-list"
            onClick={() => scrollTo(0, 0)}
            className="border border-gray-400 px-8 py-3 rounded-lg hover:bg-brand-600 hover:text-white transition"
          >
            Show all Courses
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CourseSection;