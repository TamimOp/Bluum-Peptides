import { useState, useEffect } from "react";
import popupImage from "../../assets/bluum_popup_mail.png";
import popupImageMobile from "../../assets/bluum_popup_mail_mobile.jpeg";
import bluumLogo from "../../assets/bluum.svg";
import { lockBodyScroll, unlockBodyScroll } from "../../lib/scrollLock";

const NewsletterPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem("newsletterDismissed");
    if (!dismissed) {
      const timer = setTimeout(() => setIsOpen(true), 15000);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    lockBodyScroll();
    return () => unlockBodyScroll();
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem("newsletterDismissed", "true");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setIsOpen(false);
      sessionStorage.setItem("newsletterDismissed", "true");
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-[rgba(20,20,20,0.6)] z-50 animate-fade-in"
        onClick={handleClose}
      />
      <div className="fixed inset-0 z-50 md:flex md:items-center md:justify-center md:p-4">
        <div className="relative h-full w-full bg-[#111] md:h-auto md:w-[1000px] md:max-w-[1000px] md:bg-white md:shadow-2xl animate-scale-in overflow-hidden">
          <img
            src={popupImageMobile}
            alt=""
            className="absolute inset-0 h-full w-full object-cover md:hidden"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-black/20 md:hidden" />

          <button
            onClick={handleClose}
            className="absolute top-5 right-5 md:top-2 md:right-2 z-20 h-8 w-8 flex items-center justify-center text-white md:text-black md:hover:text-black transition-colors"
            aria-label="Close newsletter popup"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          <div className="relative z-10 h-full flex flex-col justify-center px-7 pt-20 pb-16 text-center md:hidden">
            {submitted ? (
              <div className="py-8 px-6 bg-black/45 backdrop-blur-[2px] rounded-[18px] max-w-[360px] mx-auto">
                <div className="w-14 h-14 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#16a34a"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-white mb-1">
                  You're in!
                </h3>
                <p className="text-sm text-white/85">
                  Check your inbox for updates.
                </p>
              </div>
            ) : (
              <div className="w-full max-w-[380px] mx-auto">
                <h3 className="text-white text-[17px] leading-[1.1] mb-8">
                  <span className="font-['Libre_Baskerville',serif] italic">
                    Unlock
                  </span>{" "}
                  <span className="font-semibold">15% OFF</span>
                </h3>

                <form onSubmit={handleSubmit} className="space-y-7">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    required
                    className="w-full h-11 bg-transparent border-0 border-b border-white/70 rounded-none px-3 text-[15px] text-white placeholder:text-white/65 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="w-full h-[48px] rounded-full bg-[#C8DAE8] text-[16px] font-semibold tracking-[0.04em] text-[#24201F]"
                  >
                    SIGN ME UP!
                  </button>
                </form>

                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-8 text-[15px] tracking-[0.08em] text-white/95 font-semibold"
                >
                  NO, THANKS
                </button>
              </div>
            )}
          </div>

          <div className="hidden md:grid md:grid-cols-[500px_500px] md:min-h-[640px]">
            <div className="text-center flex flex-col justify-center md:w-[500px] md:min-h-[640px]">
              {submitted ? (
                <div className="py-8">
                  <div className="w-14 h-14 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#16a34a"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-bluum-text mb-1">
                    You're in!
                  </h3>
                  <p className="text-sm text-bluum-text-secondary">
                    Check your inbox for updates.
                  </p>
                </div>
              ) : (
                <div className="w-full mx-auto">
                  <div className="md:py-2 md:px-0">
                    <img
                      src={bluumLogo}
                      alt="Bluum"
                      className="w-[96px] md:w-[164px] h-auto mx-auto"
                      loading="lazy"
                    />
                  </div>

                  <div className="md:px-[50px] md:pt-[15px] md:pb-[15px]">
                    <h3 className="text-[46px] md:text-[35px] leading-[1.08] tracking-[-0.015em] text-[#000000] font-bold">
                      <span className="font-semibold">
                        <span className="underline decoration-[2px] underline-offset-[4px]">
                          Better
                        </span>{" "}
                        Peptides.
                      </span>
                      <br />
                      <span className="font-semibold">Better </span>
                      <span className="font-['Libre_Baskerville',serif] italic">
                        research.
                      </span>
                    </h3>
                  </div>

                  <div className="md:px-[50px] md:pt-[15px] md:pb-[15px]">
                    <p className="text-[19px] md:text-[22px] leading-[1.24] text-bluum-text">
                      Join the Bluum email list and receive
                      <br />
                      <span className="font-bold">
                        15% OFF your first order.
                      </span>
                      <br />
                      <br />
                      <span className="text-[17px] md:text-[18px] leading-[1.3] text-black/70">
                        Discover high-quality research peptides and receive
                        exclusive offers available only to subscribers.
                      </span>
                    </p>
                  </div>

                  <form onSubmit={handleSubmit}>
                    <div className="md:px-[50px] md:pt-[15px] md:pb-[15px]">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email"
                        required
                        className="w-full h-[48px] md:h-[60px] px-4 rounded-[12px] md:rounded-[15px] bg-white border border-black text-[15px] md:text-[20px] leading-none text-bluum-text placeholder:text-black/70 focus:outline-none"
                      />
                    </div>

                    <div className="md:px-[50px] md:pt-[15px] md:pb-[15px]">
                      <button
                        type="submit"
                        className="w-full h-[50px] md:h-[60px] rounded-full bg-[#C8DAE8] text-[15px] md:text-[22px] font-bold text-bluum-text hover:bg-[#B8CADE] transition-colors"
                      >
                        GET 15% OFF
                      </button>
                    </div>
                  </form>

                  <div className="md:px-[50px] md:pt-0 md:pb-0">
                    <p className="text-[13px] md:text-[14px] leading-[1.35] text-black/80">
                      For Laboratory Research Only. Not for human or veterinary
                      use.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="hidden md:block md:w-[500px] md:min-w-[500px] md:min-h-[640px] overflow-hidden">
              <img
                src={popupImage}
                alt="Research peptide bottles"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default NewsletterPopup;
