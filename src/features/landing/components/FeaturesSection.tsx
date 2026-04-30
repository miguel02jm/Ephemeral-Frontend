import { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { FileText, Globe, Swords, Users } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

const features = [
  {
    id: "debates",
    icon: Swords,
    titleKey: "landing.features.debates.title",
    descriptionKey: "landing.features.debates.description",
    detailKey: "landing.features.debates.detail",
  },
  {
    id: "speakers",
    icon: Users,
    titleKey: "landing.features.speakers.title",
    descriptionKey: "landing.features.speakers.description",
    detailKey: "landing.features.speakers.detail",
  },
  {
    id: "sources",
    icon: FileText,
    titleKey: "landing.features.sources.title",
    descriptionKey: "landing.features.sources.description",
    detailKey: "landing.features.sources.detail",
  },
  {
    id: "sites",
    icon: Globe,
    titleKey: "landing.features.sites.title",
    descriptionKey: "landing.features.sites.description",
    detailKey: "landing.features.sites.detail",
  },
];

function useIsDesktop(minWidth = 1024) {
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const checkDesktop = () => setIsDesktop(window.innerWidth >= minWidth);
    checkDesktop();
    window.addEventListener("resize", checkDesktop);
    return () => window.removeEventListener("resize", checkDesktop);
  }, [minWidth]);
  return isDesktop;
}

const FLUID_SPRING = {
  type: "spring" as const,
  bounce: 0.12,
  duration: 0.7,
};

type AnimationStep =
  | "carousel"
  | "center-small"
  | "center-large"
  | "center-large-content";

export function FeaturesSection() {
  const { t } = useTranslation();
  const reduceMotion = useReducedMotion();
  const isDesktop = useIsDesktop(1024);

  const [activeIndex, setActiveIndex] = useState(0);
  const [step, setStep] = useState<AnimationStep>("carousel");

  const abortControllerRef = useRef<AbortController | null>(null);
  const manualSwitchTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );

  useEffect(() => {
    if (!isDesktop || reduceMotion) return;

    const controller = new AbortController();
    abortControllerRef.current = controller;

    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        if (controller.signal.aborted) return resolve();
        const timer = setTimeout(() => {
          controller.signal.removeEventListener("abort", onAbort);
          resolve();
        }, ms);
        const onAbort = () => {
          clearTimeout(timer);
          resolve();
        };
        controller.signal.addEventListener("abort", onAbort, { once: true });
      });

    const runSequence = async () => {
      setStep("center-small");
      await wait(500);
      if (controller.signal.aborted) return;

      setStep("center-large");
      await wait(400);
      if (controller.signal.aborted) return;

      setStep("center-large-content");
      await wait(8000);
      if (controller.signal.aborted) return;

      setStep("center-large");
      await wait(300);
      if (controller.signal.aborted) return;

      setStep("center-small");
      await wait(450);
      if (controller.signal.aborted) return;

      setStep("carousel");
      await wait(700);

      if (!controller.signal.aborted) {
        setActiveIndex((prev) => (prev + 1) % features.length);
      }
    };

    runSequence();
    return () => {
      controller.abort();
      if (manualSwitchTimeoutRef.current)
        clearTimeout(manualSwitchTimeoutRef.current);
    };
  }, [activeIndex, isDesktop, reduceMotion]);

  const handleSelect = (index: number) => {
    if (reduceMotion || index === activeIndex) return;
    if (abortControllerRef.current) abortControllerRef.current.abort();
    if (manualSwitchTimeoutRef.current)
      clearTimeout(manualSwitchTimeoutRef.current);

    setStep("carousel");
    manualSwitchTimeoutRef.current = setTimeout(() => {
      setActiveIndex(index);
    }, 600);
  };

  if (!isDesktop || reduceMotion) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-black uppercase mb-12 text-center md:text-left">
          {t("landing.features_title")}
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {features.map((feature) => (
            <article
              key={feature.id}
              className="rounded-3xl border border-border bg-surface-page p-8 shadow-sm"
            >
              <feature.icon className="size-10 text-brand-orange mb-4" />
              <h3 className="text-2xl font-black uppercase mb-2">
                {t(feature.titleKey)}
              </h3>
              <p className="text-text-secondary leading-relaxed">
                {t(feature.descriptionKey)}
              </p>
            </article>
          ))}
        </div>
      </section>
    );
  }

  const activeFeature = features[activeIndex];
  const ActiveIcon = activeFeature.icon;
  const isCenterLarge =
    step === "center-large" || step === "center-large-content";
  const showContent = step === "center-large-content";
  const isCenter = step !== "carousel";

  return (
    <section
      id="features"
      className="relative overflow-hidden border-b border-border bg-surface-panel/40 flex flex-col py-16"
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45 }}
        className="max-w-4xl text-center px-4 mx-auto mb-12"
      >
        <h2 className="font-heading text-4xl font-black uppercase tracking-[0.06em]">
          {t("landing.features_title")}
        </h2>
      </motion.div>

      <div className="flex items-center justify-center px-4 relative z-20 min-h-[450px]">
        {isCenter && (
          <motion.div
            key={`center-box-${activeFeature.id}`}
            layoutId={`box-${activeFeature.id}`}
            layout
            transition={FLUID_SPRING}
            className={`relative border-2 border-brand-orange bg-surface-page overflow-hidden flex flex-col
              ${isCenterLarge ? "w-full max-w-2xl p-10 items-start justify-start" : "w-52 h-36 p-6 items-center justify-center"}
            `}
            style={{ borderRadius: isCenterLarge ? 12 : 4 }}
          >
            <motion.div
              layoutId={`icon-${activeFeature.id}`}
              layout
              className={isCenterLarge ? "mb-6" : "mb-2"}
            >
              <ActiveIcon
                className={`text-brand-orange transition-all duration-500 ${isCenterLarge ? "size-16" : "size-10"}`}
              />
            </motion.div>

            <AnimatePresence mode="popLayout">
              {!isCenterLarge && (
                <motion.span
                  key={`title-${activeFeature.id}`}
                  layoutId={`title-${activeFeature.id}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-lg font-heading font-bold uppercase tracking-widest text-text-secondary text-center leading-tight"
                >
                  {t(activeFeature.titleKey)}
                </motion.span>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {showContent && (
                <motion.div
                  key={`content-${activeFeature.id}`}
                  initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: 5, filter: "blur(2px)" }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col w-full"
                >
                  <h3 className="font-heading text-3xl font-black uppercase tracking-tight text-text-primary">
                    {t(activeFeature.titleKey)}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-text-secondary">
                    {t(activeFeature.descriptionKey)}
                  </p>
                  <div className="mt-6 border-t border-border pt-6">
                    <p className="text-sm leading-relaxed text-text-secondary font-medium italic">
                      {t(activeFeature.detailKey)}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      <div className="flex justify-center flex-wrap gap-4 px-4 z-10">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          const isActive = index === activeIndex;
          const isHiddenInCarousel = isActive && isCenter;

          return (
            <div key={feature.id} className="relative w-48 h-32">
              <div className="absolute inset-0 rounded-[4px] border-2 border-dashed border-border/40 bg-surface-page/5" />

              {!isHiddenInCarousel && (
                <motion.button
                  key={`btn-${feature.id}`}
                  layoutId={`box-${feature.id}`}
                  onClick={() => handleSelect(index)}
                  transition={FLUID_SPRING}
                  className="absolute inset-0 flex flex-col items-center justify-center border-2 border-border bg-surface-page hover:bg-surface-page/90 p-4 cursor-pointer overflow-hidden shadow-sm"
                  style={{ borderRadius: 4 }}
                >
                  <motion.div layoutId={`icon-${feature.id}`} className="mb-2">
                    <Icon className="size-10 text-brand-orange" />
                  </motion.div>
                  <motion.span
                    layoutId={`title-${feature.id}`}
                    className="text-lg font-heading font-bold uppercase tracking-widest text-text-secondary text-center leading-tight"
                  >
                    {t(feature.titleKey)}
                  </motion.span>
                </motion.button>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default FeaturesSection;
