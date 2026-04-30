import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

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
    <section className="relative overflow-hidden border-b border-border flex flex-col min-h-[60vh] md:min-h-[calc(100vh-4rem)]">
      <MouseParticlesEffect
        particleCount={200}
        baseOpacity={0.4}
        hoverOpacity={0.9}
        className="z-[1]"
/>
      <div className="relative z-10 flex w-full max-w-7xl mx-auto flex-col justify-center px-4 pt-12 pb-8 md:py-16 sm:px-6 lg:px-8 flex-grow">
        <div className="w-full flex justify-center mt-2 md:-mt-8 lg:-mt-12 mb-12 md:mb-16 lg:mb-20">
          <div className="flex flex-col items-center">
            <span className="font-body text-[18px] sm:text-[20px] md:text-[24px] lg:text-[28px] uppercase tracking-[0.24em] text-text-secondary font-semibold text-center">
              {t("landing.kicker")}
            </span>
          </div>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <h1 className="max-w-3xl font-heading text-4xl font-black uppercase tracking-[0.02em] sm:text-5xl md:text-6xl lg:text-7xl">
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
              <HeartBeatButton
                onClick={handlePrimaryCta}
                size="lg"
                className="px-10 py-5 bg-brand-orange hover:bg-brand-orange font-heading text-2xl uppercase"
              >
                <span className="flex items-center gap-3">
                  {isAuthenticated
                    ? t("landing.cta_dashboard")
                    : t("landing.cta_login")}
                  <ArrowRight className="size-6" />
                </span>
              </HeartBeatButton>
              <RippleEffectButton
                variant="outline"
                size="lg"
                className="px-10 py-5 font-heading text-2xl uppercase"
                onClick={scrollToFeatures}
              >
                {t("landing.cta_learn_more")}
              </RippleEffectButton>
            </div>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={reduceMotion ? undefined : { opacity: 1 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="flex items-center justify-center"
          >
            <motion.div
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
                src="/logo.svg"
                alt="Ephemeral App"
                className="w-[675px] max-w-full drop-shadow-2xl"
                style={{
                  filter:
                    "brightness(0) saturate(100%) invert(38%) sepia(100%) saturate(5000%) hue-rotate(1deg) brightness(101%) contrast(104%)",
                }}
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
