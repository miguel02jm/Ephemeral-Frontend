import { useTranslation } from "react-i18next";

export default function Introduction() {
  const { t } = useTranslation();

  return (
    <div className="flex h-full items-center justify-center bg-background px-4 text-center">
      <p className="font-heading text-2xl font-black uppercase tracking-[0.08em] text-text-secondary">
        {t("common.introduction_coming_soon")}
      </p>
    </div>
  );
}
