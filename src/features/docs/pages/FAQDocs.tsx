import { useTranslation } from "react-i18next";
import { m, useReducedMotion } from "motion/react";
import DocsPagination from "../components/DocsPagination";
import { Separator } from "@/components/ui/separator";

export default function FAQDocs() {
  const { t } = useTranslation();
  const shouldReduceMotion = useReducedMotion();

  const fadeInUp = shouldReduceMotion
    ? {}
    : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } };
  const staggerDelay = (index: number) =>
    shouldReduceMotion ? 0 : index * 0.1;

  const panelClassName =
    "rounded-md border border-border bg-surface-page/95 p-4 shadow-floating backdrop-blur-md sm:p-5 md:p-6";

  const faqPairs = [
    { q: "docs.faq.q_visit_website", a: "docs.faq.a_visit_website" },
    { q: "docs.faq.q_audio_issue", a: "docs.faq.a_audio_issue" },
    { q: "docs.faq.q_extension_pair", a: "docs.faq.a_extension_pair" },
  ];

  return (
    <div className="w-full h-full min-h-0 overflow-y-auto bg-background p-4 text-foreground md:p-8">
      <div className="mx-auto flex min-h-[calc(100dvh-8rem)] max-w-5xl flex-col gap-4 md:gap-6">
        <div className="flex flex-1 flex-col gap-4">
          <m.header
            {...fadeInUp}
            transition={{ duration: 0.35, ease: "easeOut", delay: staggerDelay(0) }}
          >
            <h1 className="font-heading text-3xl font-semibold uppercase tracking-[0.08em] sm:text-4xl md:text-5xl">{t("docs.faq.title")}</h1>
            <Separator className="my-2 bg-border" />
            <p className="max-w-3xl font-mono text-[10px] uppercase tracking-[0.12em] text-text-secondary sm:text-xs">{t("docs.faq.subtitle")}</p>
          </m.header>

          <m.section
            {...fadeInUp}
            transition={{ duration: 0.35, ease: "easeOut", delay: staggerDelay(1) }}
            className={`${panelClassName} flex flex-col gap-3`}
          >
            <h2 className="font-heading text-xl font-semibold uppercase tracking-[0.08em] sm:text-3xl">{t("docs.faq.questions_title")}</h2>
            <dl className="space-y-4">
              {faqPairs.map((pair, i) => (
                <m.div
                  key={pair.q}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, ease: "easeOut", delay: shouldReduceMotion ? 0 : 0.2 + i * 0.08 }}
                >
                  <dt className="font-semibold">{t(pair.q)}</dt>
                  <dd className="text-sm text-text-secondary">{t(pair.a)}</dd>
                </m.div>
              ))}
            </dl>
          </m.section>
        </div>
        <DocsPagination />
      </div>
    </div>
  );
}
