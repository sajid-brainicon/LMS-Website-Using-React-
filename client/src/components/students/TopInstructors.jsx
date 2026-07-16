import React from "react";
import { assets } from "../../assets/assets";

const instructors = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Senior Frontend Engineer",
    company: "Google",
    image: assets.profile_img_1,
    students: "12,500+",
    courses: 18,
  },
  {
    id: 2,
    name: "Michael Brown",
    role: "AI Researcher",
    company: "Microsoft",
    image: assets.profile_img_2,
    students: "9,800+",
    courses: 14,
  },
  {
    id: 3,
    name: "Emily Davis",
    role: "Cloud Architect",
    company: "Amazon",
    image: assets.profile_img_3,
    students: "15,200+",
    courses: 22,
  },
  {
    id: 4,
    name: "David Wilson",
    role: "Senior Software Engineer",
    company: "Meta",
    image: assets.profile_img_1,
    students: "8,400+",
    courses: 12,
  },
];

const TopInstructors = () => {
  return (
    <section className="py-24 px-8 md:px-20 lg:px-36">
      <div className="text-center">
        <h2 className="text-4xl font-bold text-gray-800">
          Meet Our Top Instructors
        </h2>

        <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
          Learn from experienced professionals working at the world's leading
          technology companies.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
        {instructors.map((teacher) => (
          <div
            key={teacher.id}
            className="group rounded-xl border border-gray-200 bg-white p-6 text-center transition duration-300 hover:-translate-y-2 hover:shadow-xl"
          >
            <img
              src={teacher.image}
              alt={teacher.name}
              className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-blue-100 group-hover:border-blue-400 transition"
            />

            <h3 className="mt-5 text-xl font-semibold">
              {teacher.name}
            </h3>

            <p className="text-gray-500 text-sm mt-1">
              {teacher.role}
            </p>

            <span className="inline-block mt-3 px-3 py-1 rounded-full bg-blue-100 text-blue-600 text-sm font-medium">
              {teacher.company}
            </span>

            <div className="flex justify-between mt-6 text-center">
              <div className="flex-1">
                <h4 className="font-bold text-lg">
                  {teacher.students}
                </h4>
                <p className="text-gray-500 text-sm">
                  Students
                </p>
              </div>

              <div className="flex-1">
                <h4 className="font-bold text-lg">
                  {teacher.courses}
                </h4>
                <p className="text-gray-500 text-sm">
                  Courses
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TopInstructors;