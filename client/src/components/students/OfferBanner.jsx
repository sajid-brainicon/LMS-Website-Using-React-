import React, { useEffect, useState } from "react";

const OfferBanner = () => {
  const target = new Date().getTime() + 1000 * 60 * 60 * 24;

  const [time, setTime] = useState(target - Date.now());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(target - Date.now());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const days = Math.max(0, Math.floor(time / (1000 * 60 * 60 * 24)));
  const hours = Math.max(
    0,
    Math.floor((time / (1000 * 60 * 60)) % 24)
  );
  const minutes = Math.max(
    0,
    Math.floor((time / (1000 * 60)) % 60)
  );
  const seconds = Math.max(
    0,
    Math.floor((time / 1000) % 60)
  );

  return (
    <section className="py-16 px-8 md:px-16 lg:px-18">
      <div className="rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white overflow-hidden shadow-2xl">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 p-8">
          <div>
            <span className="bg-white/20 px-4 py-2 rounded-full text-sm">
                 Limited Time Offer
            </span>

            <h2 className="text-4xl font-bold mt-6">
              Get 50% OFF
            </h2>

            <p className="mt-4 text-white/90 max-w-lg">
              Enroll today and unlock premium courses with lifetime access,
              certificates, and exclusive live sessions.
            </p>
          </div>

          <div className="text-center">
            <h3 className="text-xl mb-6">
              Offer Ends In
            </h3>

            <div className="flex gap-4">
              {[
                { label: "Days", value: days },
                { label: "Hours", value: hours },
                { label: "Minutes", value: minutes },
                { label: "Seconds", value: seconds },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-white text-gray-800 rounded-xl w-24 py-4"
                >
                  <h2 className="text-3xl font-bold">
                    {String(item.value).padStart(2, "0")}
                  </h2>

                  <p className="text-sm text-gray-500">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <button className="mt-8 rounded-lg bg-white px-8 py-3 font-semibold text-blue-600 hover:scale-105 transition">
              Claim Offer
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OfferBanner;