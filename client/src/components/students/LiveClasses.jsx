import React from "react";

const classes = [
  {
    id: 1,
    title: "Mastering React.js",
    instructor: "Sarah Johnson",
    date: "July 20",
    time: "8:00 PM",
    color: "bg-blue-500",
  },
  {
    id: 2,
    title: "Python for Beginners",
    instructor: "Michael Brown",
    date: "July 22",
    time: "7:30 PM",
    color: "bg-green-500",
  },
  {
    id: 3,
    title: "Machine Learning Bootcamp",
    instructor: "Emily Davis",
    date: "July 24",
    time: "9:00 PM",
    color: "bg-purple-500",
  },
];

const LiveClasses = () => {
  return (
    <section className="py-24 px-8 md:px-20 lg:px-36 bg-white">
      <div className="text-center">
        <h2 className="text-4xl font-bold text-gray-800">
          Upcoming Live Classes
        </h2>

        <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
          Join our upcoming live sessions with industry experts and learn in
          real-time.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mt-16">
        {classes.map((item) => (
          <div
            key={item.id}
            className="rounded-xl border border-gray-200 bg-white p-6 hover:shadow-xl hover:-translate-y-2 transition duration-300"
          >
            <div
              className={`inline-flex px-4 py-2 rounded-full text-white text-sm font-medium ${item.color}`}
            >
              LIVE
            </div>

            <h3 className="text-2xl font-semibold mt-6">
              {item.title}
            </h3>

            <p className="text-gray-500 mt-2">
              Instructor: {item.instructor}
            </p>

            <div className="mt-6 space-y-2">
              <p>
                 <strong>{item.date}</strong>
              </p>

              <p>
                 <strong>{item.time}</strong>
              </p>
            </div>

            <button className="mt-8 w-full rounded-lg bg-blue-600 py-3 text-white hover:bg-blue-700 transition">
              Reserve Seat
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default LiveClasses;