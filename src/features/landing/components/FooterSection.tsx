import { useTranslation } from "react-i18next";
import { X, Instagram, Linkedin } from "lucide-react";
import { m, useReducedMotion } from "motion/react";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const columnVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function FooterSection() {
  const { t } = useTranslation();
  const reduceMotion = useReducedMotion();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface-panel/40">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <m.div
          variants={reduceMotion ? undefined : containerVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView={reduceMotion ? undefined : "visible"}
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 mb-10"
        >
          <m.div
            variants={reduceMotion ? undefined : columnVariants}
            transition={{ duration: 0.5 }}
            className="lg:col-span-1"
          >
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/logo.png"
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
              <m.button
                whileHover={
                  reduceMotion ? undefined : { y: -2, color: "#f54e00" }
                }
                whileTap={reduceMotion ? undefined : { scale: 0.9 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="cursor-pointer"
                aria-label={t("footer.social.x")}
              >
                <X className="size-5" />
              </m.button>
              <m.button
                whileHover={
                  reduceMotion ? undefined : { y: -2, color: "#f54e00" }
                }
                whileTap={reduceMotion ? undefined : { scale: 0.9 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="cursor-pointer"
                aria-label={t("footer.social.instagram")}
              >
                <Instagram className="size-5" />
              </m.button>
              <m.button
                whileHover={
                  reduceMotion ? undefined : { y: -2, color: "#f54e00" }
                }
                whileTap={reduceMotion ? undefined : { scale: 0.9 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="cursor-pointer"
                aria-label={t("footer.social.linkedin")}
              >
                <Linkedin className="size-5" />
              </m.button>
            </div>
          </m.div>

          <m.div
            variants={reduceMotion ? undefined : columnVariants}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-xs font-semibold uppercase tracking-widest text-text-primary mb-4">
              {t("footer.downloads.title")}
            </h3>
            <ul className="space-y-3">
              <li>
                <m.button
                  whileHover={
                    reduceMotion ? undefined : { x: 4, color: "#f54e00" }
                  }
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="text-sm text-text-secondary cursor-pointer"
                >
                  {t("footer.downloads.chrome")}
                </m.button>
              </li>
              <li>
                <m.button
                  whileHover={
                    reduceMotion ? undefined : { x: 4, color: "#f54e00" }
                  }
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="text-sm text-text-secondary cursor-pointer"
                >
                  {t("footer.downloads.firefox")}
                </m.button>
              </li>
              <li>
                <m.button
                  whileHover={
                    reduceMotion ? undefined : { x: 4, color: "#f54e00" }
                  }
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="text-sm text-text-secondary cursor-pointer"
                >
                  {t("footer.downloads.edge")}
                </m.button>
              </li>
            </ul>
          </m.div>

          <m.div
            variants={reduceMotion ? undefined : columnVariants}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-xs font-semibold uppercase tracking-widest text-text-primary mb-4">
              {t("footer.platform.title")}
            </h3>
            <ul className="space-y-3">
              <li>
                <m.button
                  whileHover={
                    reduceMotion ? undefined : { x: 4, color: "#f54e00" }
                  }
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="text-sm text-text-secondary cursor-pointer"
                >
                  {t("footer.platform.buy_credits")}
                </m.button>
              </li>
              <li>
                <m.button
                  whileHover={
                    reduceMotion ? undefined : { x: 4, color: "#f54e00" }
                  }
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="text-sm text-text-secondary cursor-pointer"
                >
                  {t("footer.platform.account")}
                </m.button>
              </li>
              <li>
                <m.button
                  whileHover={
                    reduceMotion ? undefined : { x: 4, color: "#f54e00" }
                  }
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="text-sm text-text-secondary cursor-pointer"
                >
                  {t("footer.platform.changelog")}
                </m.button>
              </li>
            </ul>
          </m.div>

          <m.div
            variants={reduceMotion ? undefined : columnVariants}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-xs font-semibold uppercase tracking-widest text-text-primary mb-4">
              {t("footer.legal.title")}
            </h3>
            <ul className="space-y-3">
              <li>
                <m.button
                  whileHover={
                    reduceMotion ? undefined : { x: 4, color: "#f54e00" }
                  }
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="text-sm text-text-secondary cursor-pointer"
                >
                  {t("footer.legal.privacy")}
                </m.button>
              </li>
              <li>
                <m.button
                  whileHover={
                    reduceMotion ? undefined : { x: 4, color: "#f54e00" }
                  }
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="text-sm text-text-secondary cursor-pointer"
                >
                  {t("footer.legal.terms")}
                </m.button>
              </li>
              <li>
                <m.button
                  whileHover={
                    reduceMotion ? undefined : { x: 4, color: "#f54e00" }
                  }
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="text-sm text-text-secondary cursor-pointer"
                >
                  {t("footer.legal.usage_guide")}
                </m.button>
              </li>
            </ul>
          </m.div>
        </m.div>

        <m.div
          initial={reduceMotion ? false : { opacity: 0 }}
          whileInView={reduceMotion ? undefined : { opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="border-t border-border pt-6 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="text-sm text-text-secondary">
            &copy; {currentYear} {t("footer.copyright")}
          </p>
        </m.div>
      </div>
    </footer>
  );
}

export default FooterSection;
