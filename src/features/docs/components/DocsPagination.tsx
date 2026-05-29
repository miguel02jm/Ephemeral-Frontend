import { useNavigate, useLocation } from "react-router-dom";
import { m, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";

const PAGES = [
  { path: "/docs/create-ephers", titleKey: "docs.create_ephers.title" },
  { path: "/docs/generate-debate", titleKey: "docs.generate_debate.title" },
  { path: "/docs/link-epher", titleKey: "docs.link_epher.title" },
  { path: "/docs/faq", titleKey: "docs.faq.title" },
];

export default function DocsPagination() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { t } = useTranslation();
  const shouldReduceMotion = useReducedMotion();

  const index = PAGES.findIndex((p) => p.path === pathname);
  const prev = index > 0 ? PAGES[index - 1] : null;
  const next = index >= 0 && index < PAGES.length - 1 ? PAGES[index + 1] : null;

  return (
    <m.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut", delay: shouldReduceMotion ? 0 : 0.4 }}
      className="w-full max-w-5xl mx-auto mt-6 mb-8 px-4 md:px-0"
    >
      <div className="flex items-center justify-between">
        <div>
          {prev ? (
            <button
              type="button"
              onClick={() => navigate(prev.path)}
              aria-label={t(prev.titleKey)}
              title={t(prev.titleKey)}
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface-page/95 px-4 py-2 text-foreground transition-colors hover:bg-surface-quiet hover:text-brand-orange"
            >
              <ChevronLeft className="size-4" aria-hidden />
              <span className="font-body text-sm font-black uppercase tracking-[0.12em]">{t(prev.titleKey)}</span>
            </button>
          ) : null}
        </div>

        <div>
          {next ? (
            <button
              type="button"
              onClick={() => navigate(next.path)}
              aria-label={t(next.titleKey)}
              title={t(next.titleKey)}
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface-page/95 px-4 py-2 text-foreground transition-colors hover:bg-surface-quiet hover:text-brand-orange"
            >
              <span className="font-body text-sm font-black uppercase tracking-[0.12em]">{t(next.titleKey)}</span>
              <ChevronRight className="size-4" aria-hidden />
            </button>
          ) : null}
        </div>
      </div>
    </m.div>
  );
}
