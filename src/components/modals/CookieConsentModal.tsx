import Image from "next/image";
import { useEffect } from "react";

interface CookieConsentModalProps {
  isCookieModalOpen: boolean;
  setIsCookieModalOpen: (isCookieModalOpen: boolean) => void;
}

const CookieConsentModal = ({ isCookieModalOpen, setIsCookieModalOpen }: CookieConsentModalProps) => {
  useEffect(() => {
    if (isCookieModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isCookieModalOpen]);

  if (!isCookieModalOpen && typeof document === 'undefined') return null;

  return <div className={`fixed inset-0 z-[100] bg-black/50 backdrop-blur-[2px] transition-all duration-300 ease-in-out ${isCookieModalOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`} onClick={() => setIsCookieModalOpen(false)}>
    <div className={`bg-neutral rounded-t-3xl w-full h-auto absolute bottom-0 transition-all duration-300 ease-in-out ${isCookieModalOpen ? 'translate-y-0' : 'translate-y-full'} pb-10 xl:flex xl:justify-center`}
      onClick={(e) => e.stopPropagation()}
      aria-modal="true"
      aria-label="Cookie Consent Modal"
      role="dialog"
    >
      {/* Close button for xl screens */}
      <button
        className="hidden xl:flex items-center justify-center absolute top-4 right-4 w-8 h-8 text-neutral-9 hover:bg-neutral-2 rounded-full transition-colors duration-100"
        onClick={() => setIsCookieModalOpen(false)}
        aria-label="Close modal"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 4L4 12M4 4L12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div className="flex flex-col md:flex-row gap-4 md:gap-10 p-6 xl:w-[80%] 2xl:w-[70%] max-w-7xl">
        {/* image */}
        <div className="w-auto h-[100px] md:h-auto md:w-[300px] relative">
          <Image
            src="/svg/cookie-1.svg"
            alt="Cookie Consent Modal"
            fill
            className="object-top object-contain" />
        </div>
        {/* content */}
        <div className="flex flex-col gap-4">
          {/* text */}
          <div className="flex flex-col gap-4 items-center md:items-start">
            <h1 className="heading-28 text-neutral-9 text-center">
              Cookie Consent
            </h1>
            <p className="caption-14-regular text-neutral-9 text-center md:text-left">
              We use cookies to make Kyrah.ai work better for you and to understand site traffic. By continuing to use our site, you agree to our Cookie Policy. You can manage cookies in your browser settings at any time.
            </p>
          </div>
          {/* button */}
          <div className="flex flex-col md:flex-row-reverse gap-2 items-center xl:w-[60%] xl:ml-auto">
            <button className="bg-neutral-9 text-neutral w-full py-4 md:py-3 body-16-semi rounded-full">
              Accept Cookies
            </button>
            <button className="outline-1 outline-neutral-9 outline-offset-[-1px] text-neutral-9 w-full py-4 md:py-3 body-16-semi rounded-full"
              onClick={() => setIsCookieModalOpen(false)}
            >
              Decline
            </button>
            <button className="outline-1 outline-neutral-9 outline-offset-[-1px] text-neutral-9 w-full py-4 md:py-3 body-16-semi rounded-full"
              onClick={() => setIsCookieModalOpen(false)}
            >
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>;
};

export default CookieConsentModal;