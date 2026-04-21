import React from "react";
import { useTranslation } from "react-i18next";
import DocsPagination from "../components/DocsPagination";

export default function FAQDocs() {
  const { t } = useTranslation();

  const panelClassName =
    "rounded-none border border-retro-ink/20 bg-retro-canvas/90 p-4 sm:p-5 md:p-6 shadow-retro-panel backdrop-blur-md";

  return (
    <div className="w-full h-full min-h-0 overflow-y-auto bg-background p-4 md:p-8 text-foreground">
      <div className="max-w-5xl mx-auto flex flex-col gap-4 md:gap-6 min-h-[calc(100dvh-8rem)]">
        <div className="flex-1 flex flex-col gap-4">
          <header>
            <h1 className="font-heading text-3xl font-black tracking-widest uppercase">{t("docs.faq.title")}</h1>
            <p className="mt-2 max-w-3xl font-mono text-[10px] tracking-[0.12em] uppercase text-muted-foreground sm:text-xs">{t("docs.faq.subtitle")}</p>
          </header>

          <section className={`${panelClassName} flex flex-col gap-3`}>
            <h2 className="font-heading text-xl font-black tracking-widest uppercase sm:text-2xl">{t("docs.faq.questions_title")}</h2>
            <dl className="space-y-4">
              <div>
                <dt className="font-semibold">{t("docs.faq.q_visit_website")}</dt>
                <dd className="text-sm text-muted-foreground">{t("docs.faq.a_visit_website")}</dd>
              </div>

              <div>
                <dt className="font-semibold">{t("docs.faq.q_audio_issue")}</dt>
                <dd className="text-sm text-muted-foreground">{t("docs.faq.a_audio_issue")}</dd>
              </div>

              <div>
                <dt className="font-semibold">{t("docs.faq.q_extension_pair")}</dt>
                <dd className="text-sm text-muted-foreground">{t("docs.faq.a_extension_pair")}</dd>
              </div>
            </dl>
          </section>
        </div>
        <DocsPagination />
      </div>
    </div>
  );
}
