import { useState } from "react";
import { faqData } from "../../data/faq";

const FAQAccordion = ({ items = faqData, titleClassName = "" }) => {
  const [openIndexes, setOpenIndexes] = useState([]);

  const toggle = (index) => {
    setOpenIndexes((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
    );
  };

  return (
    <section className="py-10 lg:py-32 bg-[#fffdfb]">
      <div className="max-w-[1380px] mx-auto px-5 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:justify-between items-start gap-6 lg:gap-24">
          {/* Left Side: Title */}
          <div className="w-full lg:w-[40%] flex-shrink-0">
            <div className="sticky top-24">
              <h2
                className={`text-[44px] md:text-[60px] leading-[1.05] tracking-[-0.02em] font-medium text-[#24201F] ${titleClassName}`}
              >
                You{" "}
                <span className="font-['Libre_Baskerville'] italic font-normal">
                  ask,
                </span>
                <br />
                we{" "}
                <span className="underline decoration-2 underline-offset-8">
                  answer.
                </span>
              </h2>
            </div>
          </div>

          {/* Right Side: Accordion Items */}
          <div className="w-full lg:w-[60%] flex flex-col px-4 py-1">
            {items.map((item, index) => {
              const isOpen = openIndexes.includes(index);

              return (
                <div
                  key={index}
                  className="border-b border-[#24201f1f] last:border-b-0"
                >
                  <button
                    onClick={() => toggle(index)}
                    className="w-full py-5 flex items-center gap-4 text-left group"
                  >
                    <div className="w-[48px] h-[48px] flex-shrink-0 flex items-center justify-center">
                      <div
                        className={`w-[48px] h-[48px] rounded-full flex items-center justify-center transition-colors duration-300 ${
                          isOpen
                            ? "bg-[#24201f] text-[#fffdfb]"
                            : "bg-[#f2f2f2] text-[#24201F] group-hover:bg-[#24201f] group-hover:text-[#fffdfb]"
                        }`}
                      >
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          className={`transition-transform duration-300 ease-in-out origin-center ${
                            isOpen ? "rotate-45" : ""
                          }`}
                        >
                          <line x1="12" y1="5" x2="12" y2="19" />
                          <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                      </div>
                    </div>
                    <span className="text-[24px] md:text-[32px] font-medium tracking-[-0.02em] leading-[1.05] text-[#24201F] pr-4 flex-1">
                      {item.question}
                    </span>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "max-h-[800px] opacity-100 pb-[20px]"
                        : "max-h-0 opacity-0 pb-0"
                    }`}
                  >
                    <div className="pl-12 pr-5 lg:pl-[72px] lg:pr-6">
                      <div
                        className="text-[20px] font-normal text-[#24201F] leading-[1.4] tracking-[-0.2px] faq-answer-content"
                        dangerouslySetInnerHTML={{ __html: item.answer }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQAccordion;
