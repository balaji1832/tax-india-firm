 "use client";
 
import {
  useEffect,
  useState,
  useCallback,
  useRef,
  type MouseEvent,
} from "react";
import {
  AnimatePresence,
  motion,
  useAnimationControls,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
 
/**
 * ScrollToTopButton
 * ----------------------------------------------------------------------
 * Floating "back to top" control, fixed bottom-right.
 *
 * Interactive details, all smoothed with springs rather than linear CSS
 * transitions, so they feel physical rather than mechanical:
 *
 *  1. Magnetic hover — the button nudges a few px toward the cursor while
 *     it's inside the button's own box, and springs back to center on
 *     mouseleave. Subtle, not a page-wide magnet.
 *  2. Progress ring — scroll progress drives a spring (not the raw scroll
 *     value directly), so the ring eases toward the true position instead
 *     of snapping on every scroll tick.
 *  3. Launch bounce — on click, the arrow springs up and fades, then
 *     re-enters from below and settles, like it "launched" you to the top.
 *  4. Enter/exit of the whole button is a spring, and hover/tap both get
 *     their own quick spring scale for tactile feedback.
 *
 * Same button language as the rest of the site: white circle, navy
 * ring/icon, inverts to solid navy with a white ring/icon on hover/focus.
 *
 * Respects prefers-reduced-motion: disables the magnetic pull, the launch
 * bounce, and switches the scroll-to-top from smooth to instant.
 *
 * Drop in once, near the root of your layout (e.g. app/layout.tsx
 * alongside {children}), so it persists across route changes.
 */
 
const SHOW_AFTER_PX = 480;
const NAVY = "#0A1F3A";
const MAGNET_RANGE = 8; // max px the button drifts toward the cursor
const WHATSAPP_NUMBER = "919962574040";

const whatsappServices = [
  {
    label: "Business Registration",
    message: "I need help with Business Registration.",
  },
  {
    label: "GST Registration",
    message: "I need help with GST Registration.",
  },
  {
    label: "Income Tax Filing",
    message: "I need help with Income Tax Filing.",
  },
  {
    label: "Other Services",
    message: "I need help with your other business services.",
  },
] as const;
 
export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);
  const [whatsappOpen, setWhatsappOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const arrowControls = useAnimationControls();
  const btnRef = useRef<HTMLButtonElement>(null);
 
  // Raw scroll progress → smoothed with a spring for the ring
  const rawProgress = useMotionValue(0);
  const smoothProgress = useSpring(rawProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.5,
  });
 
  // Magnetic pull toward the cursor
  const magnetX = useMotionValue(0);
  const magnetY = useMotionValue(0);
  const springX = useSpring(magnetX, { stiffness: 300, damping: 20 });
  const springY = useSpring(magnetY, { stiffness: 300, damping: 20 });
 
  const size = 48;
  const radius = 21;
  const circumference = 2 * Math.PI * radius;
  const dashoffset = useTransform(
    smoothProgress,
    (v) => circumference * (1 - v)
  );
 
  const handleScroll = useCallback(() => {
    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;
 
    setVisible(scrollTop > SHOW_AFTER_PX);
    rawProgress.set(pct);
  }, [rawProgress]);
 
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };
 
    const initialFrame = window.requestAnimationFrame(handleScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(initialFrame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [handleScroll]);

  const handlePointerMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion || !btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const dist = Math.hypot(dx, dy) || 1;
    const clamped = Math.min(dist, rect.width);
    const pull = (clamped / rect.width) * MAGNET_RANGE;
    magnetX.set((dx / dist) * pull);
    magnetY.set((dy / dist) * pull);
  };
 
  const handlePointerLeave = () => {
    magnetX.set(0);
    magnetY.set(0);
  };
 
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
 
    if (prefersReducedMotion) return;
    arrowControls.start({
      y: [0, -16, 10, 0],
      opacity: [1, 0, 0, 1],
      transition: { duration: 0.55, times: [0, 0.35, 0.4, 1], ease: "easeInOut" },
    });
  };

  const openWhatsApp = (message: string) => {
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setWhatsappOpen(false);
  };
 
  return (
    <>
      <div
        onMouseEnter={() => setWhatsappOpen(true)}
        onMouseLeave={() => setWhatsappOpen(false)}
        className={`fixed right-4 z-50 sm:right-6 md:right-8 ${
          visible
            ? "bottom-[76px] sm:bottom-[88px] md:bottom-[100px]"
            : "bottom-4 sm:bottom-6 md:bottom-8"
        }`}
      >
        <AnimatePresence>
          {whatsappOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: prefersReducedMotion ? 0.1 : 0.2 }}
              className="absolute bottom-[62px] right-0 w-[300px] overflow-hidden rounded-[22px] border border-black/[0.06] bg-white shadow-[0_24px_70px_-16px_rgba(10,31,58,0.38)] sm:w-[340px]"
              role="dialog"
              aria-label="Choose a WhatsApp service"
            >
              <div className="bg-[#075E54] px-4 py-4 text-white">
                <div className="flex items-center gap-3">
                  <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white shadow-sm">
                    <span className="text-[9px] font-extrabold leading-[0.95] !text-[#1766D6]">
                      TAX<br />INDIA
                    </span>
                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[#075E54] bg-[#25D366]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[15px] font-semibold !text-white">
                      Tax India Firm
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-[11px] !text-white/75">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#40E579]" />
                      Online &middot; Replies instantly
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setWhatsappOpen(false)}
                    aria-label="Close WhatsApp services"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
              </div>

              <div
                className="px-4 py-4"
                style={{
                  backgroundColor: "#EFEAE2",
                  backgroundImage: "radial-gradient(circle at 1px 1px, rgba(17,84,73,0.055) 1px, transparent 0)",
                  backgroundSize: "16px 16px",
                }}
              >
                <div className="relative max-w-[270px] rounded-[14px] rounded-tl-[4px] bg-white px-4 py-3 shadow-[0_2px_8px_rgba(20,40,35,0.08)]">
                  <span className="absolute -left-1.5 top-0 h-3 w-3 bg-white [clip-path:polygon(100%_0,100%_100%,0_0)]" />
                  <p className="text-[13px] font-semibold !text-[#18324E]">
                    Great! <span aria-hidden="true">👋</span>
                  </p>
                  <p className="mt-1 text-[12px] leading-[1.55] !text-[#4F6272]">
                    Choose a service below. Our CA team will guide you through the process.
                  </p>
                  <p className="mt-1 text-right text-[9px] !text-[#9AA6A1]">Now</p>
                </div>

                <div className="mt-3 rounded-[16px] bg-white p-3 shadow-[0_3px_12px_rgba(20,40,35,0.09)]">
                  <div className="flex items-center justify-between gap-3 px-1">
                    <p className="text-[11px] font-bold uppercase tracking-[0.1em] !text-[#075E54]">
                      Our Services
                    </p>
                    <span className="rounded-full bg-[#E9F8EF] px-2 py-1 text-[9px] font-semibold !text-[#17833D]">
                      Select one
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {whatsappServices.map((service, index) => (
                      <button
                        key={service.label}
                        type="button"
                        onClick={() => openWhatsApp(service.message)}
                        className="group/service flex min-h-[62px] items-center gap-2.5 rounded-[12px] border border-[#E1E9E5] bg-[#FAFCFB] px-2.5 py-2 text-left transition-all hover:-translate-y-0.5 hover:border-[#25D366] hover:bg-[#F0FBF4] hover:shadow-[0_6px_14px_-8px_rgba(20,120,58,0.5)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] bg-[#E9F8EF] text-[#159447] transition-colors group-hover/service:bg-[#25D366] group-hover/service:text-white">
                          {index === 3 ? (
                            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                              <circle cx="5" cy="12" r="1" fill="currentColor" />
                              <circle cx="12" cy="12" r="1" fill="currentColor" />
                              <circle cx="19" cy="12" r="1" fill="currentColor" />
                            </svg>
                          ) : (
                            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                              <path d="M7 3.5h7l3 3V20H7z" strokeLinejoin="round" />
                              <path d="M14 3.5V7h3M9.5 11h5M9.5 14h5M9.5 17h3" strokeLinecap="round" />
                            </svg>
                          )}
                        </span>
                        <span className="text-[10.5px] font-semibold leading-[1.35] !text-[#18324E]">
                          {service.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* <div className="flex items-center justify-center gap-2 border-t border-[#E7ECE9] bg-white px-4 py-3">
                <svg aria-hidden="true" viewBox="0 0 32 32" className="h-4 w-4 fill-[#25D366]">
                  <path d="M16.04 3.2A12.74 12.74 0 0 0 5.13 22.5L3.2 29.56l7.22-1.9A12.78 12.78 0 1 0 16.04 3.2Zm0 23.4c-1.9 0-3.76-.51-5.38-1.48l-.39-.23-4.28 1.12 1.14-4.17-.25-.42a10.64 10.64 0 1 1 9.16 5.18Z" />
                </svg>
                <p className="text-[10px] font-medium !text-[#718078]">
                  Opens WhatsApp securely &middot; +91 99625 74040
                </p>
              </div> */}
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          onClick={() => setWhatsappOpen((open) => !open)}
          aria-label={whatsappOpen ? "Close WhatsApp services" : "Chat with us on WhatsApp"}
          aria-expanded={whatsappOpen}
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  y: [0, -4, 0],
                  boxShadow: [
                    "0 8px 24px -6px rgba(20,120,58,0.45)",
                    "0 13px 30px -5px rgba(20,120,58,0.58)",
                    "0 8px 24px -6px rgba(20,120,58,0.45)",
                  ],
                }
          }
          transition={{
            duration: 2.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.08 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
          className="relative flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_-6px_rgba(20,120,58,0.45)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366] sm:h-12 sm:w-12 md:h-[52px] md:w-[52px]"
        >
          {!prefersReducedMotion && (
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#25D366]"
              animate={{ scale: [1, 1.5], opacity: [0.55, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
            />
          )}
          <svg
            aria-hidden="true"
            viewBox="0 0 32 32"
            className="h-6 w-6 fill-current md:h-7 md:w-7"
          >
            <path d="M16.04 3.2A12.74 12.74 0 0 0 5.13 22.5L3.2 29.56l7.22-1.9A12.78 12.78 0 1 0 16.04 3.2Zm0 23.4c-1.9 0-3.76-.51-5.38-1.48l-.39-.23-4.28 1.12 1.14-4.17-.25-.42a10.64 10.64 0 1 1 9.16 5.18Zm5.84-7.97c-.32-.16-1.9-.94-2.2-1.05-.29-.1-.5-.16-.71.16-.21.32-.82 1.05-1 1.27-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59a9.63 9.63 0 0 1-1.78-2.21c-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.35-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.08-1.11 2.64 0 1.56 1.14 3.07 1.3 3.28.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.9-.78 2.16-1.53.27-.75.27-1.4.19-1.53-.08-.13-.29-.21-.61-.37Z" />
          </svg>
        </motion.button>
      </div>

      <AnimatePresence>
        {visible && (
        <motion.button
          ref={btnRef}
          type="button"
          onClick={scrollToTop}
          onMouseMove={handlePointerMove}
          onMouseLeave={handlePointerLeave}
          aria-label="Scroll back to top"
          initial={{ opacity: 0, y: 16, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.85 }}
          transition={
            prefersReducedMotion
              ? { duration: 0.15 }
              : { type: "spring", stiffness: 380, damping: 28 }
          }
          whileHover={prefersReducedMotion ? undefined : { scale: 1.08 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
          style={{ x: springX, y: springY }}
          className="
            group fixed z-50
            bottom-4 right-4
            sm:bottom-6 sm:right-6
            md:bottom-8 md:right-8
            flex items-center justify-center
            h-11 w-11 sm:h-12 sm:w-12 md:h-[52px] md:w-[52px]
            rounded-full bg-white
            shadow-[0_8px_24px_-6px_rgba(10,31,58,0.35)]
            transition-colors duration-200 ease-out
            hover:bg-[#0A1F3A]
            focus-visible:outline focus-visible:outline-2
            focus-visible:outline-offset-4 focus-visible:outline-[#0A1F3A]
          "
        >
          {/* Progress ring, spring-smoothed */}
          <svg
            aria-hidden
            viewBox={`0 0 ${size} ${size}`}
            className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
          >
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={NAVY}
              strokeOpacity={0.12}
              strokeWidth={2}
            />
            <motion.circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={NAVY}
              strokeWidth={2}
              strokeLinecap="round"
              strokeDasharray={circumference}
              style={{ strokeDashoffset: dashoffset }}
              className="transition-[stroke] duration-150 ease-out group-hover:stroke-white"
            />
          </svg>
 
          {/* Arrow icon, launch-bounces on click */}
          <motion.svg
            aria-hidden
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke={NAVY}
            animate={arrowControls}
            className="pointer-events-none relative transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:stroke-white"
          >
            <path
              d="M12 19V5M6 11l6-6 6 6"
              strokeWidth="2.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>
        </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

