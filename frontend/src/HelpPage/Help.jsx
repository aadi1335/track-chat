import React, { useState } from "react";
import "../assets/css/help_css.css";

const Help = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "How do I create an account?",
      answer:
        "To create an account, click the 'Sign Up' button on the top right corner of the homepage. Fill in your details, and you’ll be registered in seconds.",
    },
    {
      question: "How can I reset my password?",
      answer:
        "Go to the login page, click on 'Forgot Password', and follow the instructions sent to your email to reset your password.",
    },
    {
      question: "How do I contact support?",
      answer:
        "You can contact our support team via the 'Contact Support' card below. We typically respond within 24 hours.",
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="help-container">
      {/* Hero Section */}
      <section className="help-hero">
        <h1>How can we help you?</h1>
        <p>Find answers to common questions or get in touch with our support team.</p>
        <div className="help-search">
          <input type="text" placeholder="Search for help topics..." />
          <button>Search</button>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`faq-item ${activeIndex === index ? "active" : ""}`}
            >
              <div
                className="faq-question"
                onClick={() => toggleFAQ(index)}
              >
                {faq.question}
              </div>
              {activeIndex === index && (
                <div className="faq-answer">{faq.answer}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Contact Support */}
      <section className="contact-support">
        <h2>Need more help?</h2>
        <p>
          Can’t find the answer you’re looking for? Reach out to our support
          team.
        </p>
        <button className="support-btn">Contact Support</button>
      </section>
    </div>
  );
};

export default Help;
