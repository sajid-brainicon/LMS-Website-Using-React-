import React from "react";
import { assets } from "../../assets/assets";

const testimonials = [
  {
    id: 1,
    name: "Donald Jackman",
    role: "SWE 1 @ Amazon",
    image: assets.profile_img_1,
    review:
      "I've been using Imagify for nearly two years, primarily for Instagram, and it has been incredibly user-friendly, making my work much easier.",
    active: false,
  },
  {
    id: 2,
    name: "Richard Nelson",
    role: "SWE 2 @ Samsung",
    image: assets.profile_img_2,
    review:
      "I've been using Imagify for nearly two years, primarily for Instagram, and it has been incredibly user-friendly, making my work much easier.",
    active: true,
  },
  {
    id: 3,
    name: "James Washington",
    role: "SWE 2 @ Google",
    image: assets.profile_img_3,
    review:
      "I've been using Imagify for nearly two years, primarily for Instagram, and it has been incredibly user-friendly, making my work much easier.",
    active: false,
  },
];

const TestimonialSection = () => {
  return (
    <section className="py-16 px-5 sm:px-8 md:px-12 lg:px-20">
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
          Testimonials
        </h2>

        <p className="mt-4 text-gray-500">
          Hear from our learners as they share their journeys of
          transformation, success, and how our platform has made a
          difference in their lives.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
        {testimonials.map((item) => (
          <div
            key={item.id}
            className={`rounded-xl overflow-hidden bg-white transition-all duration-300
              ${
                item.active
                  ? "border-2 border-gray-200 shadow"
                  : "border border-gray-200 shadow"
              }`}
          >
            <div className="flex items-center gap-4 p-5 bg-gray-50 flex-wrap">
              <img
                src={item.image}
                alt={item.name}
                className="w-14 h-14 rounded-full object-cover"
              />

              <div>
                <h3 className="font-semibold text-xl text-gray-800">
                  {item.name}
                </h3>

                <p className="text-sm text-gray-500">
                  {item.role}
                </p>
              </div>
            </div>

            <div className="p-5">
              <div className="flex gap-1 mb-5">
                {[...Array(5)].map((_, index) => (
                  <img
                    key={index}
                    src={assets.star}
                    alt="star"
                    className="w-5 h-5"
                  />
                ))}
              </div>

              <p className="text-gray-600 leading-8">
                {item.review}
              </p>

              <button className="mt-6 text-blue-600 hover:underline font-medium">
                Read more
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center max-w-3xl mx-auto py-20 px-5">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
          Learn anything, anytime, anywhere
        </h2>

        <p className="mt-4 text-gray-500 leading-7">
  Incididunt sint fugiat pariatur cupidatat consectetur sit cillum
  anim id veniam aliqua proident excepteur commodo do ea.
</p>
      </div>
     <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
  <button
    type="button"
    className="bg-blue-600 text-white px-8 py-3 rounded hover:bg-blue-700 transition"
  >
    Get Started
  </button>

  <button
    type="button"
    className="text-blue-600 font-medium hover:underline"
  >
    Learn More
  </button>
</div>
    </section>
  );
};

export default TestimonialSection;