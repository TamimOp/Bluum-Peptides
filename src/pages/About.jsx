import React from "react";
import AboutImage from "../assets/About.webp";

const About = () => {
  return (
    <div className="min-h-screen w-full bg-bluum-bg pt-16 pb-20 px-5 md:px-8 tracking-[-0.2px]">
      <div className="max-w-[1300px] mx-auto w-full">
        <div className="max-w-[921.6px] mx-auto w-full">
          <h1 className="text-center text-[44px] md:text-[72px] leading-[1.1] font-semibold tracking-[-0.02em] text-bluum-text mb-12">
            About Us
          </h1>

          <div className="text-bluum-text flex flex-col">
            <div className="flex justify-center">
              <img
                src={AboutImage}
                alt="About Bluum Peptides"
                width={504}
                height={504}
                className="rounded-[48px] w-full max-w-[504px] object-cover"
              />
            </div>

            <h3 className="text-[20px] md:text-[32px] leading-[1.2] font-medium tracking-[-0.02em] text-bluum-text mb-[10px] mt-[clamp(44px,6vw,72px)]">
              Who we are
            </h3>
            <p className="text-[16px] md:text-[20px] font-medium leading-[1.6] mt-4 mb-[10px] text-bluum-text block">
              Bluum Peptides is a U.S. based provider of high-purity research
              peptides. Our goal is simple: make it easier for scientists to do
              great work by combining quality, fair pricing, and dependable
              service.
            </p>

            <h3 className="text-[20px] md:text-[32px] leading-[1.2] font-medium tracking-[-0.02em] text-bluum-text mb-[10px] mt-[clamp(44px,6vw,72px)]">
              Our standards
            </h3>
            <p className="text-[16px] md:text-[20px] font-medium leading-[1.6] mt-4 mb-[10px] text-bluum-text block">
              Purity and consistency drive everything we do. We source and
              manufacture through rigorously vetted partners and maintain tight
              controls from batch selection to fulfillment. We also keep an eye
              on the literature and share resources that help advance peptide
              and protein research.
            </p>

            <h3 className="text-[20px] md:text-[32px] leading-[1.2] font-medium tracking-[-0.02em] text-bluum-text mb-[10px] mt-[clamp(44px,6vw,72px)]">
              Quality • Service • Value
            </h3>
            <div className="mt-4 mb-[10px] space-y-4 text-bluum-text">
              <p className="text-[16px] md:text-[20px] font-medium leading-[1.6]">
                <strong className="font-semibold">Quality:</strong>{" "}
                Research-grade products from reputable facilities with robust QA
                processes.
              </p>
              <p className="text-[16px] md:text-[20px] font-medium leading-[1.6]">
                <strong className="font-semibold">Service:</strong> Fast
                responses, clear communication, and a smooth buying experience
                from cart to delivery.
              </p>
              <p className="text-[16px] md:text-[20px] font-medium leading-[1.6]">
                <strong className="font-semibold">Value:</strong> Transparent,
                competitive pricing so labs can scale without sacrificing
                standards.
              </p>
            </div>

            <h3 className="text-[20px] md:text-[32px] leading-[1.2] font-medium tracking-[-0.02em] text-bluum-text mb-[10px] mt-[clamp(44px,6vw,72px)]">
              Ordering & privacy
            </h3>
            <p className="text-[16px] md:text-[20px] font-medium leading-[1.6] mt-4 mb-[10px] text-bluum-text block">
              Order anytime, 24/7. Checkout is secured with modern SSL
              encryption, and we handle your data with care. Your billing
              details and order information remain private and protected.
              Discreet packaging available.
            </p>

            <h3 className="text-[20px] md:text-[32px] leading-[1.2] font-medium tracking-[-0.02em] text-bluum-text mb-[10px] mt-[clamp(44px,6vw,72px)]">
              Shipping
            </h3>
            <p className="text-[16px] md:text-[20px] font-medium leading-[1.6] mt-4 mb-[10px] text-bluum-text block">
              We provide fast, trackable shipping within the United States.
            </p>

            <h3 className="text-[20px] md:text-[32px] leading-[1.2] font-medium tracking-[-0.02em] text-bluum-text mb-[10px] mt-[clamp(44px,6vw,72px)]">
              Our customers
            </h3>
            <div className="space-y-4 text-bluum-text pb-10">
              <p className="text-[16px] md:text-[20px] font-medium leading-[1.6]">
                From university labs to independent R&D teams, we value every
                customer relationship. Expect a safe, efficient, and
                professional experience every time.
              </p>
              <p className="text-[16px] md:text-[20px] font-medium leading-[1.6]">
                <strong className="font-bold">Questions?</strong> Reach out via
                our contact page and a Bluum team member will help you quickly
                at{" "}
                <a
                  href="mailto:hello@bluumpeptides.com"
                  className="underline underline-offset-[3px] decoration-bluum-text/50 hover:decoration-bluum-text transition-colors"
                >
                  hello@bluumpeptides.com
                </a>
              </p>
              <p className="text-[16px] md:text-[20px] font-medium leading-[1.6] italic">
                For laboratory research only. Not for human use.
              </p>
              <p className="text-[16px] md:text-[20px] font-medium leading-[1.6]">
                <strong className="font-bold">Email:</strong>{" "}
                <a
                  href="mailto:hello@bluumpeptides.com"
                  className="underline underline-offset-[3px] decoration-bluum-text/50 hover:decoration-bluum-text transition-colors"
                >
                  hello@bluumpeptides.com
                </a>
              </p>
              <p className="text-[16px] md:text-[20px] font-medium leading-[1.6]">
                <strong className="font-bold">Phone:</strong>{" "}
                <a
                  href="tel:+15129032399"
                  className="underline underline-offset-[3px] decoration-bluum-text/50 hover:decoration-bluum-text transition-colors"
                >
                  +1 512-903-2399
                </a>
              </p>
              <p className="text-[16px] md:text-[20px] font-medium leading-[1.6]">
                <strong className="font-bold">Customer Service Hours:</strong>
                <br />
                Monday to Friday, 9:00 AM – 5:00 PM (GMT-6)
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
