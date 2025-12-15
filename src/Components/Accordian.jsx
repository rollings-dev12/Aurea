import React, { useState } from "react";

const AccordionItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200 py-4">
      <button
        className="w-full flex justify-between items-center text-left font-medium text-gray-800 focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{question}</span>
        <span
          className={`transition-transform text-xl ${
            isOpen ? "rotate-45" : "rotate-0"
          }`}
        >
          +
        </span>
      </button>
      {isOpen && <p className="mt-2 text-gray-600">{answer}</p>}
    </div>
  );
};

const FAQAccordion = () => {
  const faqData = [
    {
      question: "What is Aurea?",
      answer:
        "Aurea is a skincare brand focused on natural ingredients and sustainable practices.",
    },
    {
      question: "How can I place an order?",
      answer:
        "You can place an order directly on our website by selecting your desired products and checking out.",
    },
    {
      question: "Do you ship internationally?",
      answer:
        "Yes, we ship to most countries worldwide. Shipping fees may vary depending on the location.",
    },
    {
      question: "What is your return policy?",
      answer:
        "We accept returns within 14 days of purchase. Products must be unopened and in original packaging.",
    },
    {
      question: "Are your products cruelty-free?",
      answer:
        "Absolutely! All Aurea products are cruelty-free and not tested on animals.",
    },
  ];

  return (
    <div>
      <h2 className="text-[40px] font-bold text-center h-70 bg-green-300 w-fulls text-green-900 mb-8 flex justify-center items-center">
        Frequently Asked Questions
      </h2>
      <div className="max-w-3xl mx-auto my-20 px-4 sm:px-6 lg:px-8 w-full">
        <div className="space-y-4">
          {faqData.map((item, index) => (
            <AccordionItem
              key={index}
              question={item.question}
              answer={item.answer}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQAccordion;
