import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";
import {
  m,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "motion/react";

import { HeartBeatButton } from "@/components/shadcn-studio/button/HeartBeatButton";
import RippleEffectButton from "@/components/shadcn-studio/button/RippleEffectButton";
import { AnimatedWord } from "@/components/ui/AnimatedWord";
import MouseParticlesEffect from "@/components/ui/MouseParticlesEffect";
import { useAuthStore } from "@/features/auth/store/authStore";
import { useSidebarStore } from "@/core/store/uiStore";

export function HeroSection() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const setIsAuthModalOpen = useSidebarStore(
    (state) => state.setIsAuthModalOpen,
  );
  const setAuthModalInitialView = useSidebarStore(
    (state) => state.setAuthModalInitialView,
  );
  const setAuthModalSuccessRedirectTo = useSidebarStore(
    (state) => state.setAuthModalSuccessRedirectTo,
  );
  const setFromExtension = useSidebarStore((state) => state.setFromExtension);
  const setOpen = useSidebarStore((state) => state.setOpen);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const rawLogoY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const rawLogoScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const rawTextY = useTransform(scrollYProgress, [0, 1], [0, 30]);

  const logoY = useSpring(rawLogoY, { stiffness: 100, damping: 30 });
  const logoScale = useSpring(rawLogoScale, { stiffness: 100, damping: 30 });
  const textY = useSpring(rawTextY, { stiffness: 100, damping: 30 });

  const parallaxLogo = reduceMotion ? {} : { y: logoY, scale: logoScale };
  const parallaxText = reduceMotion ? {} : { y: textY };

  const handlePrimaryCta = () => {
    setOpen(false);
    setFromExtension(false);

    if (isAuthenticated) {
      navigate("/debates");
      return;
    }

    setAuthModalInitialView("login");
    setAuthModalSuccessRedirectTo("/debates");
    setIsAuthModalOpen(true);
  };

  const scrollToFeatures = () => {
    document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section ref={sectionRef} className="relative overflow-hidden border-b border-border flex flex-col min-h-[60vh] md:min-h-[calc(100vh-4rem)]">
      <MouseParticlesEffect
        particleCount={200}
        baseOpacity={0.4}
        hoverOpacity={0.9}
        className="z-[1]"
/>
      <div className="relative z-10 flex w-full max-w-7xl mx-auto flex-col justify-center px-4 pt-12 pb-8 md:py-16 sm:px-6 lg:px-8 flex-grow">
        <div className="w-full flex justify-center mt-2 md:-mt-8 lg:-mt-12 mb-12 md:mb-16 lg:mb-20">
          <m.div
            className="flex flex-col items-center"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <span className="font-body text-[18px] sm:text-[20px] md:text-[24px] lg:text-[28px] uppercase tracking-[0.24em] text-text-secondary font-semibold text-center">
              {t("landing.kicker")}
            </span>
          </m.div>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <m.div
            style={parallaxText}
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <h1 className="max-w-3xl font-heading text-4xl font-semibold uppercase tracking-[0.02em] sm:text-5xl md:text-6xl lg:text-7xl">
              {t("landing.hero_title_words.connector_before_platform")}{" "}
              <AnimatedWord
                text={t("landing.hero_title_words.platform")}
                fillColor="#f54e00"
                delay={0}
                duration={0.8}
              />{" "}
              {t("landing.hero_title_words.connector_after_platform")}{" "}
              <AnimatedWord
                text={t("landing.hero_title_words.evolution")}
                fillColor="#f54e00"
                delay={0.6}
                duration={0.8}
              />{" "}
              {t("landing.hero_title_words.connector_before_ds")}{" "}
              <AnimatedWord
                text={t("landing.hero_title_words.digital_storytelling")}
                fillColor="#f54e00"
                delay={1.2}
                duration={0.8}
              />
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-text-secondary sm:text-lg">
              {t("landing.hero_description")}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <m.div
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.45, delay: 0.3 }}
              >
                <HeartBeatButton
                  onClick={handlePrimaryCta}
                  size="lg"
                  className="px-8 py-4 bg-brand-orange hover:bg-brand-orange font-body text-base uppercase"
                >
                  <span className="flex items-center gap-2">
                    {isAuthenticated
                      ? t("landing.cta_dashboard")
                      : t("landing.cta_login")}
                    <ArrowRight className="size-5" />
                  </span>
                </HeartBeatButton>
              </m.div>
              <m.div
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.45, delay: 0.45 }}
              >
                <RippleEffectButton
                  variant="outline"
                  size="lg"
                  className="px-8 py-4 font-body text-base uppercase"
                  onClick={scrollToFeatures}
                >
                  {t("landing.cta_learn_more")}
                </RippleEffectButton>
              </m.div>
            </div>
          </m.div>

          <m.div
            style={parallaxLogo}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={reduceMotion ? undefined : { opacity: 1 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="flex items-center justify-center"
          >
            <m.div
              animate={
                reduceMotion
                  ? undefined
                  : {
                      y: [0, -15, 0],
                    }
              }
              transition={{
                duration: 3,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
              }}
            >
              <img
                src="/logo.png"
                alt="Ephemeral App"
                className="w-[675px] max-w-full drop-shadow-2xl"
                style={{
                  filter:
                    "brightness(0) saturate(100%) invert(38%) sepia(100%) saturate(5000%) hue-rotate(1deg) brightness(101%) contrast(104%)",
                }}
              />
            </m.div>
          </m.div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
