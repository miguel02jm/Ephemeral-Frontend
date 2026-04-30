import { useTranslation } from "react-i18next";
import { X, Instagram, Linkedin } from "lucide-react";

export function FooterSection() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface-panel/40">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 mb-10">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-1 mb-4">
              <img
                src="/logo.svg"
                alt="Ephemeral Logo"
                className="h-10 w-auto text-brand-orange"
                style={{
                  filter:
                    "brightness(0) saturate(100%) invert(38%) sepia(100%) saturate(5000%) hue-rotate(1deg) brightness(101%) contrast(104%)",
                }}
              />
              <span className="font-heading text-4xl font-bold uppercase tracking-wider text-text-primary">
                Ephemeral
              </span>
            </div>
            <p className="text-sm leading-relaxed text-text-secondary mb-6">
              {t("footer.branding.description")}
            </p>
            <div className="flex items-center gap-4 text-text-secondary">
              <a
                href="#"
                className="hover:text-brand-orange transition-colors"
                aria-label={t("footer.social.x")}
              >
                <X className="size-5" />
              </a>
              <a
                href="#"
                className="hover:text-brand-orange transition-colors"
                aria-label={t("footer.social.instagram")}
              >
                <Instagram className="size-5" />
              </a>
              <a
                href="#"
                className="hover:text-brand-orange transition-colors"
                aria-label={t("footer.social.linkedin")}
              >
                <Linkedin className="size-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-text-primary mb-4">
              {t("footer.downloads.title")}
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-sm text-text-secondary hover:text-brand-orange transition-colors"
                >
                  {t("footer.downloads.chrome")}
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-text-secondary hover:text-brand-orange transition-colors"
                >
                  {t("footer.downloads.firefox")}
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-text-secondary hover:text-brand-orange transition-colors"
                >
                  {t("footer.downloads.edge")}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-text-primary mb-4">
              {t("footer.platform.title")}
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-sm text-text-secondary hover:text-brand-orange transition-colors"
                >
                  {t("footer.platform.buy_credits")}
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-text-secondary hover:text-brand-orange transition-colors"
                >
                  {t("footer.platform.account")}
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-text-secondary hover:text-brand-orange transition-colors"
                >
                  {t("footer.platform.changelog")}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-text-primary mb-4">
              {t("footer.legal.title")}
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-sm text-text-secondary hover:text-brand-orange transition-colors"
                >
                  {t("footer.legal.privacy")}
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-text-secondary hover:text-brand-orange transition-colors"
                >
                  {t("footer.legal.terms")}
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-text-secondary hover:text-brand-orange transition-colors"
                >
                  {t("footer.legal.usage_guide")}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-text-secondary">
            &copy; {currentYear} {t("footer.copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
}

export default FooterSection;
