"use client";

import { useState } from "react";
import { FiMinus, FiPlus } from "react-icons/fi";
import "./page.css";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What does Sami actually do?",
    answer:
      "The outbound work your team doesn't have time for: building the list, finding and verifying contacts, writing and sending cold email and LinkedIn messages, following up and sorting replies.",
  },
  {
    question: "What does my team have to do?",
    answer:
      "Approve the first batch of messages, then spend about an hour a day in Sami Desk reviewing drafted replies or taking over hot conversations—or choose Managed and let our operator handle replies and booking.",
  },
  {
    question: "Is Sami software or a service?",
    answer:
      "Both. Sami pairs an AI outbound engine and unified workspace (Sami Desk) with done-for-you setup, mailbox warm-up, and optional Managed reply handling.",
  },
  {
    question: "Does Sami replace my salespeople?",
    answer:
      "No. Sami handles the research, outreach volume, and follow-ups so your salespeople spend their time on live calls, relationships, and closing.",
  },
  {
    question: "Will my cold emails land in spam?",
    answer:
      "We set up dedicated sending domains and warm up every mailbox before launch, enforce safe daily sending limits, and verify every contact before sending.",
  },
  {
    question: "Is LinkedIn outreach safe for my account?",
    answer:
      "Yes. Sami respects conservative daily connection and message limits per account and spaces activity naturally across working hours.",
  },
  {
    question: "How fast can we start?",
    answer:
      "Campaigns usually go live 7 to 10 days after kickoff, once your ICP, messaging, and sending accounts are set up.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="faq-section" id="faq">
      <div className="faq-container">
        <div>
          <h2 className="faq-heading">FAQ.</h2>
        </div>

        <div className="faq-list">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="faq-item">
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                >
                  <span className="faq-question">{item.question}</span>
                  <span className="faq-icon" aria-hidden="true">
                    {isOpen ? <FiMinus size={15} /> : <FiPlus size={15} />}
                  </span>
                </button>
                {isOpen ? <div className="faq-answer">{item.answer}</div> : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
