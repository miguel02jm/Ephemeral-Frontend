import { useTranslation } from "react-i18next";
import DocsPagination from "../components/DocsPagination";

export default function CreateEphers() {
  const { t } = useTranslation();

  const panelClassName =
    "rounded-md border border-border bg-surface-page/95 p-4 shadow-floating backdrop-blur-md sm:p-5 md:p-6";
  const headerClass = "font-heading text-3xl font-black uppercase tracking-[0.08em]";
  const subtitleClass = "mt-2 max-w-3xl font-mono text-[10px] uppercase tracking-[0.12em] text-text-secondary sm:text-xs";

  return (
    <div className="w-full h-full min-h-0 overflow-y-auto bg-background p-4 text-foreground md:p-8">
      <div className="mx-auto flex min-h-[calc(100dvh-8rem)] max-w-5xl flex-col gap-4 md:gap-6">
        <div className="flex flex-1 flex-col gap-3">
          <header className="flex flex-col gap-3">
            <div>
              <h1 className={headerClass}>{t("docs.create_ephers.title")}</h1>
              <p className={subtitleClass}>{t("docs.create_ephers.subtitle")}</p>
            </div>
          </header>

          <section className={`${panelClassName} flex flex-col gap-3`}>
            <h2 className="font-heading text-xl font-semibold uppercase tracking-[0.08em] sm:text-2xl">{t("docs.create_ephers.what_is_title")}</h2>
            <p className="text-sm text-foreground">{t("docs.create_ephers.what_is")}</p>
          </section>

          <section className={`${panelClassName} flex flex-col gap-3`}>
            <h2 className="font-heading text-xl font-semibold uppercase tracking-[0.08em] sm:text-2xl">{t("docs.create_ephers.create_title")}</h2>
            <ol className="list-decimal space-y-2 pl-5 font-mono text-[11px] uppercase tracking-[0.08em] text-text-secondary sm:text-xs">
              <li>{t("docs.create_ephers.create_step_1")}</li>
              <li>{t("docs.create_ephers.create_step_2")}</li>
              <li>{t("docs.create_ephers.create_step_3")}</li>
            </ol>
          </section>

          <section className={`${panelClassName} flex flex-col gap-3`}>
            <h2 className="font-heading text-xl font-semibold uppercase tracking-[0.08em] sm:text-2xl">{t("docs.create_ephers.rag_title")}</h2>
            <p className="text-sm text-foreground">{t("docs.create_ephers.rag_description")}</p>

            <ol className="mt-2 list-decimal space-y-2 pl-5 font-mono text-[11px] uppercase tracking-[0.08em] text-text-secondary sm:text-xs">
              <li>{t("docs.create_ephers.rag_step_1")}</li>
              <li>{t("docs.create_ephers.rag_step_2")}</li>
              <li>{t("docs.create_ephers.rag_step_3")}</li>
              <li>{t("docs.create_ephers.rag_step_4")}</li>
              <li>{t("docs.create_ephers.rag_step_5")}</li>
            </ol>

            <p className="mt-3 text-xs text-text-secondary">{t("docs.create_ephers.rag_troubleshooting")}</p>
          </section>
        </div>
        <DocsPagination />
      </div>
    </div>
  );
}
