import React, { useState } from "react";
import "../CSS/FAQ.css";

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(-1);

  const faqData = [
    {
      question: "How long does shipping take?",
      answer:
        "Standard shipping takes 3–5 business days. Express shipping options are available at checkout.",
    },
    {
      question: "What is your return policy?",
      answer:
        "We offer a 30-day hassle-free return window for any unused items in their original packaging.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept all major credit cards, PayPal, Apple Pay, and Google Pay.",
    },
    {
      question: "Can I track my order?",
      answer:
        "Yes. Once your order ships, we will send you a tracking link via email.",
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? -1 : index);
  };

  return (
    <div className="faq-section" id="FAQ__Section">
      <div class="faq__container">
        <div className="faq__container--leftside">
          <h2 className="faq-title">Frequently Asked Questions</h2>

          {faqData.map((item, index) => (
            <div key={index} className="faq__Questionandanswer"  onClick={() => toggleFAQ(index)}>
              {" "}
              <div className="faq__questionandicon">
                <span>{item.question}</span>
                <button
                  className="faq-question"
                >
                  <span className="faq-icon">
                    {activeIndex === index ? "−" : "+"}
                  </span>
                </button>
              </div>
              {index == activeIndex ? (
                <div className="faq-answer">
                  <span>{item.answer}</span>
                </div>
              ) : (
                ""
              )}
            </div>
          ))}
        </div>
        <div class="faq__container--RightSide">
          <img src="\src\assets\FAQ2.png" alt="" loading="lazy" />
        </div>
      </div>
    </div>
  );
};

export default FAQ;
