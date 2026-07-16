import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-coverflow";

import { assets } from "../../assets/assets";
import { AppContext } from "../../context/AppContext";
import SearchBar from "./SearchBar";
import CourseCard from "./CourseCard";

const Hero = () => {
  const { allCourses } = useContext(AppContext);

  return (
    <section className="w-full bg-gradient-to-b from-brand-100 to-brand-50 pt-20 md:pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">

        {/* Heading */}
        <h1 className="relative max-w-3xl text-center font-bold text-home-heading-small md:text-home-heading-large text-gray-800">
          Empower your future with the courses designed to{" "}
          <span className="text-brand-600">fit your choice.</span>

          <img
            src={assets.sketch}
            alt=""
            className="hidden md:block absolute -bottom-7 right-0"
          />
        </h1>

        
        <div className="mt-10 w-full max-w-2xl">
          <SearchBar />
        </div>

       
        <div className="w-full mt-20">
          <Swiper
            modules={[EffectCoverflow, Autoplay]}
            effect="coverflow"
            centeredSlides
            grabCursor
            loop
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            slidesPerView="auto"
            coverflowEffect={{
              rotate: 15,
              stretch: 0,
              depth: 180,
              modifier: 1,
              scale: 0.9,
              slideShadows: false,
            }}
            className="pb-12"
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
        </div>

        {/* Button */}
        <Link
          to="/course-list"
          onClick={() => scrollTo({ top: 0, behavior: "smooth" })}
          className="mt-10 rounded-lg bg-brand-600 px-8 py-3 text-white hover:bg-brand-700 transition"
        >
          Explore All Courses
        </Link>

      </div>
    </section>
  );
};

export default Hero;