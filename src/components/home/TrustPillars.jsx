import { useState } from "react";
import iconFlask from "../../assets/icon-flask.svg";
import iconPlane from "../../assets/icon-plane.svg";
import iconMolecule from "../../assets/icon-molecule.svg";
import trustImage1 from "../../assets/trustImage1.webp";
import trustImage2 from "../../assets/trustImage2.webp";
import trustImage3 from "../../assets/trustImage3.webp";

const pillars = [
  {
    icon: iconFlask,
    title: "Verified 99% Purity",
    description:
      "Every batch undergoes third-party testing by Janoshik Analytical or BioRegen (independent labs). We publish full Certificates of Analysis so you can see identity, purity, and potency for yourself. No recycled PDFs, no mystery vials.",
    image: trustImage1,
  },
  {
    icon: iconPlane,
    title: "Fast USA Shipping",
    description:
      "All orders ship from our US-based facility. Free standard shipping on orders over $150. Most orders arrive within 3-5 business days with tracking included on every shipment.",
    image: trustImage2,
  },
  {
    icon: iconMolecule,
    title: "Next-Generation Compounds",
    description:
      "We carry the latest research peptides and small molecules at the highest available purity. Our catalog is continually updated with cutting-edge compounds for advanced research applications.",
    image: trustImage3,
  },
];

const TrustPillars = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="py-10 lg:py-16 bg-[#fffdfb]">
      <div className="max-w-[1300px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-2 lg:gap-14 items-stretch">
          {/* Left — Pillar Cards */}
          <div className="flex flex-col gap-2 lg:gap-5 justify-center py-4 order-2 lg:order-1">
            {pillars.map((pillar, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-full text-left px-4 py-4 lg:px-8 lg:py-7 md:px-10 md:py-8 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] bg-[#F2F2F2] flex items-start gap-5 hover:bg-[#EBEBEB] ${
                    isActive
                      ? "rounded-[32px] cursor-default bg-[#EEEDEB]"
                      : "rounded-[40px] cursor-pointer"
                  }`}
                  style={{
                    backgroundColor: isActive ? "#EEEEEE" : "#F4F4F4",
                  }}
                >
                  <img
                    src={pillar.icon}
                    alt=""
                    className={`w-[24px] h-[24px] md:w-[30px] md:h-[30px] flex-shrink-0 mt-0.5 object-contain transition-opacity duration-500 ${
                      isActive ? "opacity-100" : "opacity-[0.45]"
                    }`}
                  />
                  <div className="flex-1">
                    <h3
                      className={`text-[24px] md:text-[28px] font-medium leading-[1.05] tracking-[-0.02em] transition-colors duration-500 ${
                        isActive ? "text-[#24201F]" : "text-[#858381]"
                      }`}
                    >
                      {pillar.title}
                    </h3>
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isActive
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="text-[20px] font-normal text-[#24201F] leading-[1.4] tracking-[-0.2px] pt-2">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right — Image */}
          <div className="relative rounded-[32px] md:rounded-[40px] overflow-hidden bg-[#F5F4F0] aspect-[3/4] w-full order-1 lg:order-2">
            {pillars.map((pillar, index) => (
              <img
                key={index}
                src={pillar.image}
                alt={pillar.title}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  index === activeIndex ? "opacity-100 z-10" : "opacity-0 z-0"
                }`}
                loading={index === 0 ? "eager" : "lazy"}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustPillars;
