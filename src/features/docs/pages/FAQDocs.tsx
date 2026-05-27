import { useTranslation } from "react-i18next";
import DocsPagination from "../components/DocsPagination";

export default function FAQDocs() {
  const { t } = useTranslation();

  const panelClassName =
    "rounded-md border border-border bg-surface-page/95 p-4 shadow-floating backdrop-blur-md sm:p-5 md:p-6";

  return (
    <div className="w-full h-full min-h-0 overflow-y-auto bg-background p-4 text-foreground md:p-8">
      <div className="mx-auto flex min-h-[calc(100dvh-8rem)] max-w-5xl flex-col gap-4 md:gap-6">
        <div className="flex flex-1 flex-col gap-4">
          <header>
            <h1 className="font-heading text-3xl font-semibold uppercase tracking-[0.08em]">{t("docs.faq.title")}</h1>
            <p className="mt-2 max-w-3xl font-mono text-[10px] uppercase tracking-[0.12em] text-text-secondary sm:text-xs">{t("docs.faq.subtitle")}</p>
          </header>

          <section className={`${panelClassName} flex flex-col gap-3`}>
            <h2 className="font-heading text-xl font-semibold uppercase tracking-[0.08em] sm:text-2xl">{t("docs.faq.questions_title")}</h2>
            <dl className="space-y-4">
              <div>
                <dt className="font-semibold">{t("docs.faq.q_visit_website")}</dt>
                <dd className="text-sm text-text-secondary">{t("docs.faq.a_visit_website")}</dd>
              </div>

              <div>
                <dt className="font-semibold">{t("docs.faq.q_audio_issue")}</dt>
                <dd className="text-sm text-text-secondary">{t("docs.faq.a_audio_issue")}</dd>
              </div>

              <div>
                <dt className="font-semibold">{t("docs.faq.q_extension_pair")}</dt>
                <dd className="text-sm text-text-secondary">{t("docs.faq.a_extension_pair")}</dd>
              </div>
            </dl>
          </section>
        </div>
        <DocsPagination />
      </div>
    </div>
  );
}
