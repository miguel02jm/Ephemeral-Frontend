import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight, BarChart3, Brain, Globe, Mic2, Sparkles, Swords } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";
import { useAuthStore } from "@/features/auth/store/authStore";
import { useSidebarStore } from "@/core/store/uiStore";

const features = [
  {
    icon: Swords,
    titleKey: "landing.features.debates.title",
    descriptionKey: "landing.features.debates.description",
  },
  {
    icon: Brain,
    titleKey: "landing.features.ephers.title",
    descriptionKey: "landing.features.ephers.description",
  },
  {
    icon: Mic2,
    titleKey: "landing.features.audio.title",
    descriptionKey: "landing.features.audio.description",
  },
  {
    icon: Globe,
    titleKey: "landing.features.sites.title",
    descriptionKey: "landing.features.sites.description",
  },
];

const steps = [
  {
    titleKey: "landing.steps.create.title",
    descriptionKey: "landing.steps.create.description",
  },
  {
    titleKey: "landing.steps.compose.title",
    descriptionKey: "landing.steps.compose.description",
  },
  {
    titleKey: "landing.steps.review.title",
    descriptionKey: "landing.steps.review.description",
  },
];

export default function LandingPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const setIsAuthModalOpen = useSidebarStore((state) => state.setIsAuthModalOpen);
  const setAuthModalInitialView = useSidebarStore((state) => state.setAuthModalInitialView);
  const setAuthModalSuccessRedirectTo = useSidebarStore((state) => state.setAuthModalSuccessRedirectTo);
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

  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(245,78,0,0.08),transparent_40%),linear-gradient(180deg,rgba(255,255,255,0.35),transparent)] dark:bg-[radial-gradient(circle_at_top,rgba(245,78,0,0.12),transparent_35%)]" />
        <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl flex-col justify-center px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="max-w-2xl"
            >
              <div className="mb-6 flex items-center gap-3 text-text-secondary">
                <Logo className="size-10" />
                <span className="font-mono text-[10px] uppercase tracking-[0.28em]">{t("landing.kicker")}</span>
              </div>
              <h1 className="max-w-3xl font-heading text-5xl font-black uppercase tracking-[0.04em] sm:text-6xl lg:text-7xl">
                {t("landing.hero_title")}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-text-secondary sm:text-lg">
                {t("landing.hero_description")}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button onClick={handlePrimaryCta} size="lg" className="px-6">
                  <span className="flex items-center gap-2">
                    {isAuthenticated ? t("landing.cta_dashboard") : t("landing.cta_login")}
                    <ArrowRight className="size-4" />
                  </span>
                </Button>
                <Button asChild variant="outline" size="lg" className="px-6">
                  <Link to="/docs/generate-debate">{t("landing.cta_learn_more")}</Link>
                </Button>
              </div>
              <div className="mt-8 flex flex-wrap gap-2 text-[10px] uppercase tracking-[0.22em] text-text-secondary">
                <span className="rounded-full border border-border bg-surface-page/80 px-3 py-1">{t("landing.hero_tags.debates")}</span>
                <span className="rounded-full border border-border bg-surface-page/80 px-3 py-1">{t("landing.hero_tags.personas")}</span>
                <span className="rounded-full border border-border bg-surface-page/80 px-3 py-1">{t("landing.hero_tags.audio")}</span>
              </div>
            </motion.div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut", delay: 0.1 }}
              className="grid gap-4"
            >
              <div className="rounded-2xl border border-border bg-surface-page/90 p-5 shadow-floating backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-text-secondary">{t("landing.hero_card_label")}</span>
                  <Sparkles className="size-4 text-brand-orange" />
                </div>
                <div className="mt-5 space-y-3">
                  <div className="h-3 w-2/3 rounded-full bg-surface-muted" />
                  <div className="h-3 w-full rounded-full bg-surface-muted" />
                  <div className="h-3 w-5/6 rounded-full bg-surface-muted" />
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-xl border border-border bg-surface-quiet p-3">
                    <div className="text-[10px] uppercase tracking-[0.24em] text-text-secondary">{t("landing.hero_metrics.debates")}</div>
                    <div className="mt-2 font-heading text-2xl font-black">01</div>
                  </div>
                  <div className="rounded-xl border border-border bg-surface-quiet p-3">
                    <div className="text-[10px] uppercase tracking-[0.24em] text-text-secondary">{t("landing.hero_metrics.speakers")}</div>
                    <div className="mt-2 font-heading text-2xl font-black">02</div>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border border-border bg-surface-page/90 p-5 shadow-floating backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <BarChart3 className="size-5 text-brand-orange" />
                  <p className="font-heading text-lg font-black uppercase tracking-[0.08em]">{t("landing.hero_card_secondary")}</p>
                </div>
                <p className="mt-3 text-sm leading-6 text-text-secondary">{t("landing.hero_card_copy")}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="mb-8 max-w-2xl"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-text-secondary">{t("landing.features_kicker")}</p>
          <h2 className="mt-2 font-heading text-3xl font-black uppercase tracking-[0.06em] sm:text-4xl">{t("landing.features_title")}</h2>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.article
                key={feature.titleKey}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="rounded-2xl border border-border bg-surface-page/90 p-5 shadow-floating"
              >
                <Icon className="size-6 text-brand-orange" />
                <h3 className="mt-4 font-heading text-xl font-black uppercase tracking-[0.08em]">{t(feature.titleKey)}</h3>
                <p className="mt-2 text-sm leading-6 text-text-secondary">{t(feature.descriptionKey)}</p>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="bg-surface-panel/60 border-y border-border">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45 }}
            className="mb-8 max-w-2xl"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-text-secondary">{t("landing.steps_kicker")}</p>
            <h2 className="mt-2 font-heading text-3xl font-black uppercase tracking-[0.06em] sm:text-4xl">{t("landing.steps_title")}</h2>
          </motion.div>

          <div className="grid gap-4 lg:grid-cols-3">
            {steps.map((step, index) => (
              <motion.article
                key={step.titleKey}
                initial={reduceMotion ? false : { opacity: 0, x: -14 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="rounded-2xl border border-border bg-surface-page/95 p-5 shadow-floating"
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-text-secondary">0{index + 1}</div>
                <h3 className="mt-3 font-heading text-2xl font-black uppercase tracking-[0.08em]">{t(step.titleKey)}</h3>
                <p className="mt-2 text-sm leading-6 text-text-secondary">{t(step.descriptionKey)}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-border bg-brand-dark px-6 py-10 text-text-inverted shadow-floating sm:px-8 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-text-inverted/70">{t("landing.final_kicker")}</p>
              <h2 className="mt-2 font-heading text-3xl font-black uppercase tracking-[0.06em] sm:text-4xl">{t("landing.final_title")}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-text-inverted/75 sm:text-base">{t("landing.final_description")}</p>
            </div>
            <Button onClick={handlePrimaryCta} variant="outline" size="lg" className="border-text-inverted bg-text-inverted px-6 text-brand-dark hover:bg-text-inverted/90 hover:text-brand-orange">
              {isAuthenticated ? t("landing.cta_dashboard") : t("landing.cta_login")}
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
