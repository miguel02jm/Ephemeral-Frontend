import { useState, useEffect, useRef, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { User } from "lucide-react";
import { m, AnimatePresence, useReducedMotion } from "motion/react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { testimonials } from "@/features/landing/data/testimonials";

const ITEMS_PER_VIEW = 3;
const TOTAL_DOTS = 3;
const AUTO_ADVANCE_MS = 5000;

export function TestimonialsSection() {
  const { t } = useTranslation();
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const isPausedRef = useRef(false);
  const [direction, setDirection] = useState(1);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const maxIndex = testimonials.length - ITEMS_PER_VIEW;
  const currentDotIndex = Math.floor(activeIndex / ITEMS_PER_VIEW);

  const clearIntervalSafe = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startIntervalSafe = useCallback(() => {
    clearIntervalSafe();
    intervalRef.current = setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => {
        const next = prev + ITEMS_PER_VIEW;
        return next > maxIndex ? 0 : next;
      });
    }, AUTO_ADVANCE_MS);
  }, [clearIntervalSafe, maxIndex]);

  useEffect(() => {
    if (reduceMotion) return;
    startIntervalSafe();
    return () => clearIntervalSafe();
  }, [reduceMotion, startIntervalSafe, clearIntervalSafe]);

  const handleDotClick = (dotIndex: number) => {
    const newIndex = dotIndex * ITEMS_PER_VIEW;
    setDirection(newIndex > activeIndex ? 1 : -1);
    setActiveIndex(newIndex);
    isPausedRef.current = true;
    clearIntervalSafe();
    setTimeout(() => {
      isPausedRef.current = false;
      startIntervalSafe();
    }, 3000);
  };

  const visibleTestimonials = testimonials.slice(
    activeIndex,
    activeIndex + ITEMS_PER_VIEW,
  );

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -100 : 100,
      opacity: 0,
      scale: 0.95,
    }),
  };

  return (
    <section className="border-y border-border bg-surface-page/40 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <m.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="max-w-4xl text-center px-4 mx-auto mb-12"
        >
          <h2 className="font-heading text-4xl font-semibold uppercase tracking-[0.06em] sm:text-4xl">
            {t("landing.testimonials_title")}
          </h2>
        </m.div>

        <div
          className="overflow-hidden min-h-[28rem] sm:min-h-[24rem] md:min-h-[20rem]"
          onMouseEnter={() => {
            isPausedRef.current = true;
            clearIntervalSafe();
          }}
          onMouseLeave={() => {
            isPausedRef.current = false;
            startIntervalSafe();
          }}
        >
          <AnimatePresence mode="wait" custom={direction}>
            <m.div
              key={activeIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 26,
                mass: 0.8,
              }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {visibleTestimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="rounded-2xl border border-border bg-surface-page p-6 shadow-floating h-full min-h-[16rem] flex flex-col"
                >
                  <div className="flex flex-col h-full">
                    <div className="flex items-center gap-3 mb-4">
                      <Avatar size="default" className="border border-border">
                        <AvatarFallback className="bg-surface-muted">
                          <User className="size-4 text-text-secondary" />
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-body text-2xl font-bold uppercase tracking-wider text-text-primary">
                        {testimonial.name}
                      </span>
                    </div>
                    <blockquote className="flex-1">
                      <p className="font-body text-base leading-6 text-text-secondary italic">
                        &ldquo;{testimonial.quote}&rdquo;
                      </p>
                    </blockquote>
                    <div className="mt-4 pt-4 border-t border-border">
                      <span className="font-body text-lg font-bold uppercase tracking-widest text-brand-orange">
                        Beta Tester
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </m.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: TOTAL_DOTS }).map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`size-2 rounded-full transition-all ${
                index === currentDotIndex
                  ? "bg-brand-orange w-6"
                  : "bg-border hover:bg-text-secondary/50"
              }`}
              aria-label={`Go to testimonial group ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
