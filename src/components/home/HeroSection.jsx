import { Link } from "react-router-dom";
import starIcon from "../../assets/star.svg";
import homeImage from "../../assets/homeImage.webp";

const HeroSection = () => {
  return (
    <section className="relative bg-[#FFFDFB] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 lg:px-10 pt-5 lg:pt-8 pb-16 flex flex-col items-center text-center">
        {/* Stars and Trust Text */}
        <div className="flex flex-col items-center mb-6">
          <div className="flex items-center gap-0 mb-2">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className="w-[32px] h-[32px] sm:w-[40px] sm:h-[40px] text-bluum-text"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path>
              </svg>
            ))}
          </div>
          <p className="text-[16px] sm:text-[20px] text-[#24201F] font-medium">
            Verified 99% Purity & Same Day Shipping
          </p>
        </div>

        {/* Main Heading */}
        <h1
          className="text-bluum-text mb-8 text-[52px] md:text-[calc(min(15vw,1300px*0.15)*0.6)] leading-[110%] tracking-[-0.04em] md:tracking-[-0.03em]"
          style={{ fontWeight: 500 }}
        >
          Research-Grade
          <br className="hidden md:block" />
          <span className="md:hidden"> </span>
          Peptides,{" "}
          <span
            className="italic font-normal"
            style={{ fontFamily: "'Libre Baskerville', serif" }}
          >
            delivered
          </span>
        </h1>

        {/* CTA Button */}
        <Link
          to="/shop"
          className="inline-block px-6 py-4 lg:px-[40px] lg:py-[17.2px] rounded-lg bg-bluum-footer text-bluum-text font-medium text-[16px] hover:bg-bluum-footer-dark transition-all duration-300 mb-10 lg:mb-16"
        >
          Shop Peptides
        </Link>

        {/* Hero Image */}
        <div className="w-full max-w-[1300px] mb-10 lg:mb-20">
          <img
            src={homeImage}
            alt="Bluum Peptides Product"
            className="w-[calc(100vw-40px)] h-[calc(100vw-40px)] md:w-full md:h-auto max-h-[400px] sm:max-h-[500px] lg:max-h-[640px] xl:max-h-[720px] rounded-[24px] shadow-sm object-cover mx-auto"
          />
        </div>

        {/* Bottom Text */}
        <h2
          className="text-bluum-text leading-snug text-[26px] md:text-[calc(min(15vw,1300px*0.15)*0.2)] mt-10"
          style={{ fontWeight: 500, letterSpacing: "-0.04em" }}
        >
          Lab-tested{" "}
          <em
            className="italic"
            style={{ fontFamily: "'Libre Baskerville', serif" }}
          >
            before
          </em>{" "}
          they hit your lab.
          <br className="hidden md:block" />
          <span className="md:hidden"> </span>
          Your research starts with{" "}
          <span className="font-bold underline decoration-2 underline-offset-4">
            ours.
          </span>
        </h2>
      </div>
    </section>
  );
};

export default HeroSection;
