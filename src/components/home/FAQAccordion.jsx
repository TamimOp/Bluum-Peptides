import { useState } from 'react'
import { faqData } from '../../api/products'

const FAQAccordion = ({ items = faqData, title = 'Frequently Asked Questions' }) => {
  const [openIndex, setOpenIndex] = useState(null)

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-[800px] mx-auto px-6 lg:px-10">
        <h2 className="text-heading-2 text-bluum-text text-center mb-10">{title}</h2>
        
        <div className="space-y-2">
          {items.map((item, index) => (
            <div
              key={index}
              className="border border-bluum-border rounded-bluum-lg overflow-hidden transition-colors hover:border-black/15"
            >
              <button
                onClick={() => toggle(index)}
                className="w-full flex items-center justify-between px-6 py-4 text-left"
              >
                <span className="text-[15px] font-medium text-bluum-text pr-4">{item.question}</span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className={`text-bluum-text-secondary flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-45' : ''
                  }`}
                >
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </button>
              <div className={`overflow-hidden transition-all duration-300 ease-in-out ${
                openIndex === index ? 'max-h-96' : 'max-h-0'
              }`}>
                <div className="px-6 pb-5">
                  <p className="text-sm text-bluum-text-secondary leading-relaxed">{item.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQAccordion
