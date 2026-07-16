import React from "react";

const stories = [
  {
    id: 1,
    name: "Sophia Miller",
    before: "College Student",
    after: "Frontend Developer @ Google",
    salary: "$110K / year",
    story:
      "Completed React and JavaScript courses on Learny and landed her first software engineering job within 8 months.",
  },
  {
    id: 2,
    name: "James Anderson",
    before: "Mechanical Engineer",
    after: "Data Scientist @ Microsoft",
    salary: "$135K / year",
    story:
      "Transitioned into AI after completing our Machine Learning roadmap and interview preparation program.",
  },
  {
    id: 3,
    name: "Emma Wilson",
    before: "Freelancer",
    after: "Full Stack Developer @ Amazon",
    salary: "$120K / year",
    story:
      "Mastered MERN Stack development and secured a remote full-time role at Amazon.",
  },
];

const SuccessStories = () => {
  return (
    <section className="bg-gray-50 py-24 px-8 md:px-20 lg:px-36">
      <div className="text-center">
        <h2 className="text-4xl font-bold text-gray-800">
          Featured Success Stories
        </h2>

        <p className="text-gray-500 mt-4 max-w-3xl mx-auto">
          Thousands of learners have transformed their careers through Learny.
          Here are just a few inspiring success stories.
        </p>
      </div>

      <div className="space-y-10 mt-16">
        {stories.map((story) => (
          <div
            key={story.id}
            className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 hover:shadow-lg transition"
          >
            <div className="flex flex-col lg:flex-row justify-between gap-10">
              <div className="flex-1">
                <h3 className="text-2xl font-semibold">
                  {story.name}
                </h3>

                <p className="mt-6">
                  <span className="font-semibold">
                    Before:
                  </span>{" "}
                  {story.before}
                </p>

                <p className="mt-2">
                  <span className="font-semibold">
                    After:
                  </span>{" "}
                  {story.after}
                </p>

                <p className="mt-2 text-green-600 font-bold text-lg">
                  {story.salary}
                </p>
              </div>

              <div className="flex-[2]">
                <p className="leading-8 text-gray-600">
                  {story.story}
                </p>

                <button className="mt-6 text-blue-600 font-medium hover:underline">
                  Read Full Story →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SuccessStories;