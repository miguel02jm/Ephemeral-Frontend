import { useTranslation } from "react-i18next";
import { m, useReducedMotion } from "motion/react";
import DocsPagination from "../components/DocsPagination";
import { Separator } from "@/components/ui/separator";

export default function CreateEphers() {
  const { t } = useTranslation();
  const shouldReduceMotion = useReducedMotion();

  const fadeInUp = shouldReduceMotion
    ? {}
    : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } };
  const staggerDelay = (index: number) =>
    shouldReduceMotion ? 0 : index * 0.1;

  const panelClassName =
    "rounded-md border border-border bg-surface-page/95 p-4 shadow-floating backdrop-blur-md sm:p-5 md:p-6";
  const headerClass = "font-heading text-3xl font-black uppercase tracking-[0.08em] sm:text-4xl md:text-5xl";
  const subtitleClass = "max-w-3xl font-mono text-[10px] uppercase tracking-[0.12em] text-text-secondary sm:text-xs";

  return (
    <div className="w-full h-full min-h-0 overflow-y-auto bg-background p-4 text-foreground md:p-8">
      <div className="mx-auto flex min-h-[calc(100dvh-8rem)] max-w-5xl flex-col gap-4 md:gap-6">
        <div className="flex flex-1 flex-col gap-3">
          <m.header
            {...fadeInUp}
            transition={{ duration: 0.35, ease: "easeOut", delay: staggerDelay(0) }}
            className="flex flex-col gap-3"
          >
            <div>
              <h1 className={headerClass}>{t("docs.create_ephers.title")}</h1>
              <Separator className="my-2 bg-border" />
              <p className={subtitleClass}>{t("docs.create_ephers.subtitle")}</p>
            </div>
          </m.header>

          <m.section
            {...fadeInUp}
            transition={{ duration: 0.35, ease: "easeOut", delay: staggerDelay(1) }}
            className={`${panelClassName} flex flex-col gap-3`}
          >
            <h2 className="font-heading text-xl font-semibold uppercase tracking-[0.08em] sm:text-3xl">{t("docs.create_ephers.what_is_title")}</h2>
            <p className="text-sm text-foreground">{t("docs.create_ephers.what_is")}</p>
          </m.section>

          <m.section
            {...fadeInUp}
            transition={{ duration: 0.35, ease: "easeOut", delay: staggerDelay(2) }}
            className={`${panelClassName} flex flex-col gap-3`}
          >
            <h2 className="font-heading text-xl font-semibold uppercase tracking-[0.08em] sm:text-3xl">{t("docs.create_ephers.create_title")}</h2>
            <ol className="list-decimal space-y-2 pl-5 font-mono text-[11px] uppercase tracking-[0.08em] text-text-secondary sm:text-xs">
              {[
                "docs.create_ephers.create_step_1",
                "docs.create_ephers.create_step_2",
                "docs.create_ephers.create_step_3",
              ].map((key, i) => (
                <m.li
                  key={key}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, ease: "easeOut", delay: shouldReduceMotion ? 0 : 0.3 + i * 0.06 }}
                >
                  {t(key)}
                </m.li>
              ))}
            </ol>
          </m.section>

          <m.section
            {...fadeInUp}
            transition={{ duration: 0.35, ease: "easeOut", delay: staggerDelay(3) }}
            className={`${panelClassName} flex flex-col gap-3`}
          >
            <h2 className="font-heading text-xl font-semibold uppercase tracking-[0.08em] sm:text-3xl">{t("docs.create_ephers.rag_title")}</h2>
            <p className="text-sm text-foreground">{t("docs.create_ephers.rag_description")}</p>

            <ol className="mt-2 list-decimal space-y-2 pl-5 font-mono text-[11px] uppercase tracking-[0.08em] text-text-secondary sm:text-xs">
              {[
                "docs.create_ephers.rag_step_1",
                "docs.create_ephers.rag_step_2",
                "docs.create_ephers.rag_step_3",
                "docs.create_ephers.rag_step_4",
                "docs.create_ephers.rag_step_5",
              ].map((key, i) => (
                <m.li
                  key={key}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, ease: "easeOut", delay: shouldReduceMotion ? 0 : 0.4 + i * 0.06 }}
                >
                  {t(key)}
                </m.li>
              ))}
            </ol>

            <m.p
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25, ease: "easeOut", delay: shouldReduceMotion ? 0 : 0.7 }}
              className="mt-3 text-xs text-text-secondary"
            >
              {t("docs.create_ephers.rag_troubleshooting")}
            </m.p>
          </m.section>
        </div>
        <DocsPagination />
      </div>
    </div>
  );
}
