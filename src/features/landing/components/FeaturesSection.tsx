import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { FileText, Globe, Swords, Users } from "lucide-react";
import { m, useReducedMotion } from "motion/react";

const features = [
  {
    id: "debates",
    icon: Swords,
    titleKey: "landing.features.debates.title",
    descriptionKey: "landing.features.debates.description",
    detailKey: "landing.features.debates.detail",
  },
  {
    id: "speakers",
    icon: Users,
    titleKey: "landing.features.speakers.title",
    descriptionKey: "landing.features.speakers.description",
    detailKey: "landing.features.speakers.detail",
  },
  {
    id: "sources",
    icon: FileText,
    titleKey: "landing.features.sources.title",
    descriptionKey: "landing.features.sources.description",
    detailKey: "landing.features.sources.detail",
  },
  {
    id: "sites",
    icon: Globe,
    titleKey: "landing.features.sites.title",
    descriptionKey: "landing.features.sites.description",
    detailKey: "landing.features.sites.detail",
  },
];

function useIsMobile(maxWidth = 768) {
  const [isMobile, setIsMobile] = useState(true);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < maxWidth);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [maxWidth]);
  return isMobile;
}

export function FeaturesSection() {
  const { t } = useTranslation();
  const reduceMotion = useReducedMotion();
  const isMobile = useIsMobile();

  return (
    <section
      id="features"
      className="relative border-b border-border bg-surface-panel/40 py-16"
    >
      <m.div
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45 }}
        className="max-w-4xl text-center px-4 mx-auto mb-12"
      >
        <h2 className="font-heading text-4xl font-semibold uppercase tracking-[0.06em]">
          {t("landing.features_title")}
        </h2>
      </m.div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isLeft = index % 2 === 0;

            const initial = reduceMotion
              ? false
              : isMobile
                ? { opacity: 0, y: 24 }
                : { opacity: 0, x: isLeft ? "-100%" : "100%" };

            const animate = reduceMotion
              ? undefined
              : isMobile
                ? { opacity: 1, y: 0 }
                : { opacity: 1, x: 0 };

            return (
              <m.article
                key={feature.id}
                initial={initial}
                whileInView={animate}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                className="rounded-3xl border-2 border-border bg-surface-page p-8 shadow-sm hover:border-brand-orange transition-colors duration-300"
              >
                <Icon className="size-10 text-brand-orange mb-4" />
                <h3 className="text-2xl font-black uppercase mb-2">
                  {t(feature.titleKey)}
                </h3>
                <p className="text-text-secondary leading-relaxed mb-4">
                  {t(feature.descriptionKey)}
                </p>
                <div className="border-t border-border pt-4">
                  <p className="text-sm leading-relaxed text-text-secondary font-medium italic">
                    {t(feature.detailKey)}
                  </p>
                </div>
              </m.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;
