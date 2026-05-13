import { useEffect } from "react";
import useUIStore from "../../store/uiStore";
import bluumLogo from "../../assets/bluum.svg";
import { lockBodyScroll, unlockBodyScroll } from "../../lib/scrollLock";

const AgeGateModal = () => {
  const { showAgeGate, acceptAgeGate, declineAgeGate } = useUIStore();

  useEffect(() => {
    if (!showAgeGate) return;

    lockBodyScroll();
    return () => unlockBodyScroll();
  }, [showAgeGate]);

  if (!showAgeGate) return null;

  return (
    <div className="age-gate-overlay">
      <div className="bg-[#F4F4F4] rounded-[12px] shadow-2xl max-w-[740px] w-[92vw] mx-4 animate-scale-in overflow-hidden">
        <div className="pt-14 pb-5 text-center">
          <img
            src={bluumLogo}
            alt="Bluum"
            className="w-[210px] h-auto mx-auto"
          />
        </div>

        <div className="px-8 md:px-14 pb-3 text-center">
          <h2 className="text-[20px] font-semibold leading-tight text-bluum-text mb-5">
            You must be at least 21 to visit this site.
          </h2>
          <p className="text-[17px] leading-[1.35] text-bluum-text-secondary">
            By entering this site, you are accepting our Terms of Service
          </p>
        </div>

        <div className="flex gap-4 px-8 md:px-14 pt-8 pb-8 justify-center">
          <button
            onClick={declineAgeGate}
            className="w-[220px] h-[56px] rounded-[14px] bg-[#57575A] text-white font-semibold text-[16px] hover:bg-[#4D4D50] transition-colors"
          >
            Decline
          </button>
          <button
            onClick={acceptAgeGate}
            className="w-[220px] h-[56px] rounded-[14px] bg-[#C8DAE8] text-bluum-text font-semibold text-[16px] hover:bg-[#B8CADE] transition-colors"
          >
            Accept
          </button>
        </div>

        <div className="px-8 md:px-14 pb-14">
          <p className="text-[14px] md:text-[13px] text-bluum-text-secondary leading-[1.55] mb-5">
            <strong className="text-bluum-text font-semibold">
              DISCLAIMER:
            </strong>{" "}
            All products sold by Bluum are strictly intended for laboratory
            research use only. They are not approved for human or animal
            consumption, or for any form of therapeutic or diagnostic use.
          </p>
          <p className="text-[14px] md:text-[13px] text-bluum-text-secondary leading-[1.55] mb-5">
            We do not provide usage instructions, dosing guidelines, or any
            advice regarding the application of our products.
          </p>
          <p className="text-[14px] md:text-[13px] text-bluum-text-secondary leading-[1.55]">
            This is a research supply company only.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AgeGateModal;
