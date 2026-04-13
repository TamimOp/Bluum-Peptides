import { useState } from 'react'

const pillars = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M9 3 5 7l4 4" /><path d="M5 7h8a4 4 0 0 1 0 8h-1" />
        <path d="M14 17h-3" /><circle cx="14" cy="21" r="1" /><circle cx="8" cy="21" r="1" />
      </svg>
    ),
    title: 'Lab-Verified Purity',
    description: 'Every batch undergoes third-party testing by Janoshik Analytical or BioRegen (independent labs). We publish full Certificates of Analysis so you can see identity, purity, and potency for yourself. No recycled PDFs, no mystery vials.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
      </svg>
    ),
    title: 'Fast USA Shipping',
    description: 'All orders ship from our US-based facility. Free standard shipping on orders over $150. Most orders arrive within 3-5 business days with tracking included on every shipment.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
      </svg>
    ),
    title: 'Next-Generation Compounds',
    description: 'We carry the latest research peptides and small molecules at the highest available purity. Our catalog is continually updated with cutting-edge compounds for advanced research applications.',
  },
]

const TrustPillars = () => {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section className="py-20 lg:py-28 bg-bluum-bg-alt">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left — Pillar Cards */}
          <div className="space-y-3">
            {pillars.map((pillar, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-full text-left p-5 lg:p-6 rounded-bluum-lg transition-all duration-300 ${
                  index === activeIndex
                    ? 'bg-white shadow-sm'
                    : 'bg-transparent hover:bg-white/50'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="text-bluum-text mt-0.5 flex-shrink-0">
                    {pillar.icon}
                  </div>
                  <div>
                    <h3 className="text-heading-3 text-bluum-text mb-1">{pillar.title}</h3>
                    <div className={`overflow-hidden transition-all duration-300 ${
                      index === activeIndex ? 'max-h-40 opacity-100 mt-2' : 'max-h-0 opacity-0'
                    }`}>
                      <p className="text-sm text-bluum-text-secondary leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Right — Image */}
          <div className="relative rounded-bluum-xl overflow-hidden bg-bluum-bg-card aspect-[4/5] lg:aspect-auto lg:h-[500px]">
            <img
              src="https://placehold.co/800x600/E8E7E3/24201F?text=Lab+Testing"
              alt="Laboratory research"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default TrustPillars
