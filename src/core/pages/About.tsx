import { useTranslation } from "react-i18next";

export default function About() {
  const { t } = useTranslation();

  return (
    <div className="flex h-full items-center justify-center bg-background px-4 text-center">
      <h1 className="font-heading text-3xl font-semibold uppercase tracking-[0.08em] text-text-secondary sm:text-4xl">
        {t("common.about_content")}
      </h1>
    </div>
  );
}
