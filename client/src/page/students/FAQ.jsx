import React, { useState } from "react";
import { Link } from "react-router-dom";
import { assets } from "../../assets/assets";


const faqs = [
  {
    id: "access",
    question: "How long do I have access to a course after buying it?",
    answer:
      "Forever. A course purchase is a one-time payment with no renewal, and that includes every update the instructor publishes afterwards. You will find your courses under My Enrollment.",
  },
  {
    id: "preview",
    question: "Can I see what is inside a course before I pay?",
    answer:
      "Yes. Every course page lists the full structure — every section, every lecture, and its duration. Lectures marked Preview are playable for free without an account.",
  },
  {
    id: "refund",
    question: "What is the refund policy?",
    answer:
      "Thirty days from purchase, no form to fill in. Reply to your receipt and the payment is reversed to the original card, usually within five working days.",
  },
  {
    id: "certificate",
    question: "Do I get a certificate?",
    answer:
      "Yes, once you have completed every lecture in a course. The certificate carries your name, the course title, and the completion date, and it has a public verification link.",
  },
  {
    id: "payment",
    question: "Which payment methods do you accept?",
    answer:
      "All major credit and debit cards through Stripe. Prices are shown in your local currency where we support it, and tax is calculated at checkout based on your billing country.",
  },
  {
    id: "educator",
    question: "How do I teach on learny?",
    answer:
      "Create an account, then use Become Educator in the navbar. That unlocks the educator dashboard where you can add courses, set pricing, and track earnings and enrolments.",
  },
  {
    id: "devices",
    question: "Can I watch on my phone?",
    answer:
      "Yes. Everything runs in the browser on any device, and your progress syncs across them, so you can start a lecture on a laptop and finish it on a phone.",
  },
  {
    id: "support",
    question: "I am stuck on a lecture. Who do I ask?",
    answer:
      "Questions go to the instructor who made the course. They are answered inside the course player, and the answers stay visible to everyone else taking it.",
  },
];

const FAQ = () => {
  // A single open id, not an object of booleans — only one panel opens at a
  // time, so one value describes the whole state. null means all closed.
  const [openId, setOpenId] = useState(faqs[0].id);

  const toggle = (id) => setOpenId((current) => (current === id ? null : id));

  return (
    <div className="relative px-4 pt-16 text-left sm:px-8 md:px-16 md:pt-20 lg:px-24 xl:px-36">
      <div className="absolute left-0 top-0 -z-10 h-[420px] w-full bg-gradient-to-b from-cyan-100/70 to-white" />

      {/* Header */}
      <div className="max-w-2xl">
        <p className="text-sm text-gray-500">
          <Link to="/" className="text-blue-600 underline">
            Home
          </Link>{" "}
          / FAQ
        </p>
        <h1 className="pt-3 text-[26px] font-semibold leading-[36px] text-gray-800 md:text-[36px] md:leading-[44px]">
          Frequently Asked Questions
        </h1>
        <p className="pt-3 text-sm text-gray-500 md:text-base">
          The questions we get asked most. If yours is not here, ask us directly — a person
          answers, usually the same day.
        </p>
      </div>

      {/* Questions */}
      <div className="mx-auto max-w-3xl pt-10 md:pt-14">
        {faqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div key={faq.id} className="mb-3 rounded border border-gray-500/20 bg-white">
              <h2>
                <button
                  type="button"
                  onClick={() => toggle(faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-${faq.id}`}
                  className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left md:px-5"
                >
                  <span
                    className={`text-sm font-medium md:text-base ${
                      isOpen ? "text-blue-600" : "text-gray-800"
                    }`}
                  >
                    {faq.question}
                  </span>
                  <img
                    src={assets.down_arrow_icon}
                    alt=""
                    className={`h-2 w-3 shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </h2>

              <div
                id={`faq-${faq.id}`}
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="border-t border-gray-500/20 px-4 py-4 text-sm leading-relaxed text-gray-500 md:px-5">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Still stuck */}
      <div className="mx-auto my-14 max-w-3xl rounded border border-gray-500/20 bg-white p-6 text-center md:my-20 md:p-10">
        <p className="text-lg font-medium text-gray-800 md:text-xl">Still have a question?</p>
        <p className="pt-2 text-sm text-gray-500">
          Email us and we will get back to you. No ticket numbers, no bots.
        </p>
        <a
          href="mailto:support@learny.com"
          className="mt-5 inline-block rounded bg-blue-600 px-7 py-2.5 font-medium text-white transition hover:bg-blue-700"
        >
          Contact support
        </a>
      </div>
    </div>
  );
};

export default FAQ;