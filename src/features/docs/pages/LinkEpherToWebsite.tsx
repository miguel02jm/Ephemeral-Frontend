import { useTranslation } from "react-i18next";
import { m, useReducedMotion } from "motion/react";
import DocsPagination from "../components/DocsPagination";
import { Separator } from "@/components/ui/separator";

export default function LinkEpherToWebsite() {
  const { t } = useTranslation();
  const shouldReduceMotion = useReducedMotion();

  const fadeInUp = shouldReduceMotion
    ? {}
    : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } };
  const staggerDelay = (index: number) =>
    shouldReduceMotion ? 0 : index * 0.1;

  const panelClassName =
    "rounded-md border border-border bg-surface-page/95 p-4 shadow-floating backdrop-blur-md sm:p-5 md:p-6";

  return (
    <div className="w-full h-full min-h-0 overflow-y-auto bg-background p-4 text-foreground md:p-8">
      <div className="mx-auto flex min-h-[calc(100dvh-8rem)] max-w-5xl flex-col gap-4 md:gap-6">
        <div className="flex flex-1 flex-col gap-4">
          <m.header
            {...fadeInUp}
            transition={{ duration: 0.35, ease: "easeOut", delay: staggerDelay(0) }}
          >
            <h1 className="font-heading text-3xl font-semibold uppercase tracking-[0.08em] sm:text-4xl md:text-5xl">{t("docs.link_epher.title")}</h1>
            <Separator className="my-2 bg-border" />
            <p className="max-w-3xl font-mono text-[10px] uppercase tracking-[0.12em] text-text-secondary sm:text-xs">{t("docs.link_epher.subtitle")}</p>
          </m.header>

          <m.section
            {...fadeInUp}
            transition={{ duration: 0.35, ease: "easeOut", delay: staggerDelay(1) }}
            className={`${panelClassName} flex flex-col gap-3`}
          >
            <h2 className="font-heading text-xl font-semibold uppercase tracking-[0.08em] sm:text-3xl">{t("docs.link_epher.register_title")}</h2>
            <p className="text-sm text-foreground">{t("docs.link_epher.register_description")}</p>

            <ol className="mt-2 list-decimal space-y-2 pl-5 font-mono text-[11px] uppercase tracking-[0.08em] text-text-secondary sm:text-xs">
              {[
                "docs.link_epher.step_1",
                "docs.link_epher.step_2",
                "docs.link_epher.step_3",
                "docs.link_epher.step_4",
                "docs.link_epher.step_5",
              ].map((key, i) => (
                <m.li
                  key={key}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, ease: "easeOut", delay: shouldReduceMotion ? 0 : 0.2 + i * 0.06 }}
                >
                  {t(key)}
                </m.li>
              ))}
            </ol>

            <m.p
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25, ease: "easeOut", delay: shouldReduceMotion ? 0 : 0.5 }}
              className="mt-3 text-xs text-text-secondary"
            >
              {t("docs.link_epher.troubleshooting")}
            </m.p>
          </m.section>
        </div>
        <DocsPagination />
      </div>
    </div>
  );
}
