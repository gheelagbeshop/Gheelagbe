import { useContext, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Leaf } from "lucide-react";
import LanguageContext from "../context/LanguageContext";

const LoadingScreen = ({
  isVisible = true,
  progress = 0,
  message,
  tagline,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const languageContext = useContext(LanguageContext);

  const clampedProgress = Math.max(0, Math.min(100, Math.round(progress)));
  const resolvedMessage =
    message ||
    languageContext?.t(
      "common.preparingMessage",
      "Preparing something pure for you..."
    ) ||
    "Preparing something pure for you...";
  const resolvedTagline =
    tagline ||
    languageContext?.t("common.loadingTagline", "Purity · Tradition · Trust") ||
    "Purity · Tradition · Trust";

  useEffect(() => {
    if (!isVisible) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isVisible]);

  const easeEditorial = [0.22, 1, 0.36, 1];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="gheelagbe-loading-screen"
          role="status"
          aria-live="polite"
          aria-busy="true"
          aria-label={resolvedMessage}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={
            shouldReduceMotion
              ? { opacity: 0, transition: { duration: 0.2 } }
              : {
                  opacity: 0,
                  scale: 1.015,
                  transition: { duration: 0.45, ease: easeEditorial },
                }
          }
          className="fixed inset-0 z-[99990] flex flex-col items-center justify-center overflow-hidden bg-[#FFF9EE] px-6 text-[#193B26] select-none"
        >
          {/* Soft organic background glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-[#E8F0E8]/80 blur-3xl sm:h-[420px] sm:w-[420px]" />
            <div className="absolute -bottom-36 -right-32 h-80 w-80 rounded-full bg-[#F5E7C5]/70 blur-3xl sm:h-[440px] sm:w-[440px]" />

            {/* Subtle concentric botanical rings */}
            <motion.div
              animate={
                shouldReduceMotion
                  ? {}
                  : { scale: [1, 1.03, 1], opacity: [0.45, 0.7, 0.45] }
              }
              transition={
                shouldReduceMotion
                  ? undefined
                  : { duration: 5, repeat: Infinity, ease: "easeInOut" }
              }
              className="absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#254D32]/[0.06] sm:h-[460px] sm:w-[460px]"
            />
            <motion.div
              animate={
                shouldReduceMotion
                  ? {}
                  : { scale: [1.02, 0.99, 1.02], opacity: [0.35, 0.6, 0.35] }
              }
              transition={
                shouldReduceMotion
                  ? undefined
                  : { duration: 6, repeat: Infinity, ease: "easeInOut" }
              }
              className="absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#D9A441]/15 sm:h-[620px] sm:w-[620px]"
            />
          </div>

          {/* Center Brand Composition */}
          <div className="relative z-10 flex w-full max-w-sm flex-col items-center text-center">
            {/* Botanical emblem */}
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.9, y: 8 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, ease: easeEditorial }}
              className="relative flex items-center justify-center"
            >
              <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl border border-[#D9A441]/30 bg-white/90 p-3.5 shadow-[0_20px_50px_rgba(25,59,38,0.08)] backdrop-blur-sm sm:h-28 sm:w-28 sm:p-4">
                <img
                  src="/gheelagbeicon.png"
                  alt="GheeLagbe"
                  width={96}
                  height={96}
                  className="h-full w-full object-contain"
                />
              </div>

              {/* Subtle gold leaf accent badge */}
              <span
                aria-hidden="true"
                className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full border border-[#FFF9EE] bg-[#254D32] text-[#D9A441] shadow-md"
              >
                <Leaf size={14} strokeWidth={2} />
              </span>
            </motion.div>

            {/* Brand Wordmark */}
            <motion.div
              initial={
                shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: easeEditorial }}
              className="mt-7"
            >
              <p className="font-heading text-3xl tracking-tight text-[#193B26] sm:text-4xl">
                Ghee<span className="text-[#D9A441]">Lagbe</span>
                <span className="text-[#254D32]">.</span>
              </p>

              <div className="mt-2.5 flex items-center justify-center gap-3">
                <span className="h-px w-6 bg-[#D9A441]/45" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#6F746B]">
                  {resolvedTagline}
                </span>
                <span className="h-px w-6 bg-[#D9A441]/45" />
              </div>
            </motion.div>

            {/* Gold Progress Track & Subtle Gold Indicator */}
            <motion.div
              initial={
                shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14, ease: easeEditorial }}
              className="mt-9 w-full max-w-[240px] sm:max-w-[260px]"
            >
              <div
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={clampedProgress}
                className="relative h-[3px] w-full overflow-hidden rounded-full bg-[#E8E4D9]"
              >
                <motion.div
                  className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#B48A35] via-[#D9A441] to-[#E8BD69]"
                  initial={{ scaleX: Math.max(0.08, clampedProgress / 100) }}
                  animate={{ scaleX: Math.max(0.08, clampedProgress / 100) }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.15 }
                      : { duration: 0.35, ease: easeEditorial }
                  }
                />

                {!shouldReduceMotion && (
                  <motion.span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/75 to-transparent"
                    animate={{ x: ["-100%", "400%"] }}
                    transition={{
                      duration: 1.6,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                )}
              </div>

              <div className="mt-3.5 flex items-center justify-between gap-3 text-xs">
                <span className="font-medium text-[#6F746B]">
                  {resolvedMessage}
                </span>
                <span className="shrink-0 font-bold tabular-nums text-[#254D32]">
                  {clampedProgress}%
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
