import { useEffect } from "react";
import { Link } from "react-router-dom";
import useUIStore from "../../store/uiStore";
import { lockBodyScroll, unlockBodyScroll } from "../../lib/scrollLock";

const MobileMenu = () => {
  const { isMobileMenuOpen, closeMobileMenu } = useUIStore();

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    lockBodyScroll();
    return () => unlockBodyScroll();
  }, [isMobileMenuOpen]);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/shop", label: "Shop" },
    { href: "/contact", label: "Contact Us" },
  ];

  if (!isMobileMenuOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-40"
        style={{
          opacity: 1,
          background: "rgba(255, 253, 250, 0.3)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
        }}
        onClick={closeMobileMenu}
      />

      {/* Bottom Drawer */}
      <div
        className="fixed bottom-0 left-0 right-0 z-50 h-[70vh] w-full overflow-visible"
        style={{
          animation: "slideUpFromBottom 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
          height: "70vh",
        }}
      >
        <div className="relative h-full w-full overflow-visible">
          {/* Close Button - Positioned Absolutely Outside */}
          <button
            onClick={closeMobileMenu}
            className="absolute left-1/2 top-[-50px] z-10 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#FFFDFA] text-[#9CA3AF] shadow-[0_12px_30px_rgba(15,23,42,0.12)] transition-colors hover:text-[#6B7280]"
            aria-label="Close menu"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          {/* Panel */}
          <div className="flex h-full flex-col overflow-hidden rounded-t-[28px] bg-white">
            {/* Scrollable Content */}
            <div className="flex h-full flex-col overflow-y-auto pt-6">
              {/* Navigation Links */}
              <nav className="px-8 pt-2">
                <ul className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        to={link.href}
                        onClick={closeMobileMenu}
                        className="block text-[32px] font-medium leading-[1] tracking-[-1.28px] text-black hover:text-gray-700 transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-auto px-8 pb-8 pt-10">
                {/* Social Icons */}
                <div className="flex items-center gap-8 mb-8">
                  <a
                    href="https://instagram.com/bluumpeptides"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-[27px] w-[27px] items-center justify-center text-[#434B57] transition-colors hover:text-black"
                    aria-label="Follow on Instagram"
                  >
                    <svg
                      width="27"
                      height="27"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
                      <circle cx="12" cy="12" r="3.2" />
                      <circle
                        cx="17.35"
                        cy="6.65"
                        r="0.95"
                        fill="currentColor"
                        stroke="none"
                      />
                    </svg>
                  </a>
                  <a
                    href="mailto:hello@bluumpeptides.com"
                    className="flex h-[27px] w-[27px] items-center justify-center text-[#434B57] transition-colors hover:text-black"
                    aria-label="Send Email"
                  >
                    <svg
                      width="27"
                      height="27"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path
                        d="M3.5 6.5H20.5V17.5H3.5V6.5Z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M4 7L12 13L20 7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                </div>

                <div className="h-px bg-[#D8D8D8] mb-8" />

                {/* Account Link */}
                <Link
                  to="/account"
                  onClick={closeMobileMenu}
                  className="block text-[14px] font-medium leading-none text-black hover:text-gray-700 transition-colors"
                >
                  Account
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slideUpFromBottom {
          0% {
            transform: translateY(100%);
          }
          100% {
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
};

export default MobileMenu;
