import React from "react";
import { useTranslation } from "react-i18next";
import DocsPagination from "../components/DocsPagination";

export default function GenerateDebate() {
  const { t } = useTranslation();

  const panelClassName =
    "rounded-none border border-retro-ink/20 bg-retro-canvas/90 p-4 sm:p-5 md:p-6 shadow-retro-panel backdrop-blur-md";

  return (
    <div className="w-full h-full min-h-0 overflow-y-auto bg-background p-4 md:p-8 text-foreground">
      <div className="max-w-5xl mx-auto flex flex-col gap-4 md:gap-6 min-h-[calc(100dvh-8rem)]">
        <div className="flex-1 flex flex-col gap-4">
          <header>
            <h1 className="font-heading text-3xl font-black tracking-widest uppercase">{t("docs.generate_debate.title")}</h1>
            <p className="mt-2 max-w-3xl font-mono text-[10px] tracking-[0.12em] uppercase text-muted-foreground sm:text-xs">{t("docs.generate_debate.subtitle")}</p>
          </header>

          <section className={`${panelClassName} flex flex-col gap-3`}>
            <h2 className="font-heading text-xl font-black tracking-widest uppercase sm:text-2xl">{t("docs.generate_debate.quick_title")}</h2>
            <ol className="list-decimal space-y-2 pl-5 font-mono text-[11px] tracking-[0.08em] uppercase text-retro-ink/75 sm:text-xs">
              <li>{t("docs.generate_debate.step_1")}</li>
              <li>{t("docs.generate_debate.step_2")}</li>
              <li>{t("docs.generate_debate.step_3")}</li>
              <li>{t("docs.generate_debate.step_4")}</li>
              <li>{t("docs.generate_debate.step_5")}</li>
            </ol>
          </section>

          <section className={`${panelClassName} flex flex-col gap-3`}>
            <h2 className="font-heading text-xl font-black tracking-widest uppercase sm:text-2xl">{t("docs.generate_debate.extension_title")}</h2>
            <p className="text-retro-ink text-sm">{t("docs.generate_debate.extension_description")}</p>

            <ol className="list-decimal space-y-2 pl-5 font-mono text-[11px] tracking-[0.08em] uppercase text-retro-ink/75 sm:text-xs mt-2">
              <li>{t("docs.generate_debate.extension_step_1")}</li>
              <li>{t("docs.generate_debate.extension_step_2")}</li>
              <li>{t("docs.generate_debate.extension_step_3")}</li>
            </ol>

            <p className="text-xs text-muted-foreground mt-3">{t("docs.generate_debate.extension_troubleshooting")}</p>
          </section>
        </div>
        <DocsPagination />
      </div>
    </div>
  );
}
