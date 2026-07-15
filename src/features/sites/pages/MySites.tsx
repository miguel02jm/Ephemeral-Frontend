import { useEffect, useMemo, useState } from "react";
import { m, AnimatePresence, useReducedMotion } from "motion/react";
import { useTranslation } from "react-i18next";
import {
  CheckCircle2,
  CircleAlert,
  ChevronDown,
  Copy,
  ShieldCheck,
} from "lucide-react";

import { useAuthStore } from "@/features/auth/store/authStore";
import { useSpeakersQuery } from "@/features/speakers/api";
import {
  useMySitesQuery,
  useRegisterSiteMutation,
  useVerifySiteMutation,
} from "@/features/sites/api";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

export default function MySites() {
  const { t } = useTranslation();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const { data: speakers = [], isLoading: speakersLoading } =
    useSpeakersQuery();
  const sitesQuery = useMySitesQuery();
  const registerSiteMutation = useRegisterSiteMutation();
  const verifySiteMutation = useVerifySiteMutation();

  const [domain, setDomain] = useState("");
  const [speakerId, setSpeakerId] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [siteSpeakerSelections, setSiteSpeakerSelections] = useState<
    Record<string, string>
  >({});
  const shouldReduceMotion = useReducedMotion();

  const fadeInUp = shouldReduceMotion
    ? {}
    : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } };
  const staggerDelay = (index: number) =>
    shouldReduceMotion ? 0 : index * 0.1;

  useEffect(() => {
    if (!speakerId && speakers.length > 0) {
      setSpeakerId(speakers[0].speaker_id);
    }
  }, [speakerId, speakers]);

  useEffect(() => {
    setSiteSpeakerSelections((previous) => {
      const nextSelections: Record<string, string> = {};
      for (const site of sitesQuery.data ?? []) {
        nextSelections[site.site_id] =
          previous[site.site_id] ?? site.speaker_id;
      }
      return nextSelections;
    });
  }, [sitesQuery.data]);

  const isBusy = registerSiteMutation.isPending || verifySiteMutation.isPending;

  const sortedSites = useMemo(
    () =>
      [...(sitesQuery.data ?? [])].sort((a, b) =>
        a.domain.localeCompare(b.domain),
      ),
    [sitesQuery.data],
  );

  const panelClassName =
    "rounded-md border border-border bg-surface-page/95 p-4 shadow-floating backdrop-blur-md sm:p-5 md:p-6";
  const inputClassName =
    "h-11 border-border bg-surface-page/80 text-foreground placeholder:text-text-tertiary focus-visible:border-focus-ring focus-visible:ring-2 focus-visible:ring-focus-ring/30";
  const selectClassName =
    "h-11 w-full rounded-md border border-border bg-surface-page/80 px-3 py-2 text-sm text-foreground outline-none focus-visible:border-focus-ring focus-visible:ring-2 focus-visible:ring-focus-ring/30";
  const selectTriggerClassName = "flex items-center justify-between gap-2 text-left";
  const dropdownContentClassName =
    "rounded-md border border-border bg-surface-page p-0 text-foreground shadow-floating";
  const dropdownItemClassName =
    "cursor-pointer rounded-md px-4 py-2 text-xs uppercase tracking-widest text-foreground/80 transition-colors hover:bg-surface-quiet focus:bg-surface-quiet focus:text-foreground data-[state=checked]:bg-surface-muted data-[state=checked]:text-foreground";
  const labelClassName =
    "font-mono text-[11px] font-bold tracking-[0.16em] uppercase text-text-secondary";

  async function handleRegisterSite() {
    setMessage(null);

    if (!domain.trim() || !speakerId) {
      setMessage(t("sites.register_validation"));
      return;
    }

    try {
      const registered = await registerSiteMutation.mutateAsync({
        domain: domain.trim(),
        speaker_id: speakerId,
      });
      setDomain("");
      setMessage(
        t("sites.register_success", {
          domain: registered.domain,
        }),
      );
    } catch (error) {
      const fallback = t("sites.register_error");
      setMessage(error instanceof Error ? error.message : fallback);
    }
  }

  async function handleVerifySite(domainToVerify: string) {
    setMessage(null);

    try {
      const verified = await verifySiteMutation.mutateAsync({
        domain: domainToVerify,
      });
      setMessage(
        t("sites.verify_success", {
          domain: verified.domain,
        }),
      );
    } catch (error) {
      const fallback = t("sites.verify_error");
      setMessage(error instanceof Error ? error.message : fallback);
    }
  }

  async function handleUpdateSiteSpeaker(siteDomain: string, siteId: string) {
    const nextSpeakerId = siteSpeakerSelections[siteId];
    if (!nextSpeakerId) {
      setMessage(t("sites.register_validation"));
      return;
    }

    try {
      await registerSiteMutation.mutateAsync({
        domain: siteDomain,
        speaker_id: nextSpeakerId,
      });
      setMessage(t("sites.update_success", { domain: siteDomain }));
    } catch (error) {
      const fallback = t("sites.update_error");
      setMessage(error instanceof Error ? error.message : fallback);
    }
  }

  async function copyMetaTag(snippet: string) {
    try {
      await navigator.clipboard.writeText(snippet);
      setMessage(t("sites.copy_success"));
    } catch {
      setMessage(t("sites.copy_error"));
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-background p-8">
        <div className="max-w-2xl text-center">
          <h2 className="mb-2 font-heading text-4xl uppercase tracking-[0.08em] text-text-secondary">
            {t("sites.guest_heading")}
          </h2>
          <p className="text-base text-text-secondary">{t("sites.guest_subtext")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full min-h-0 overflow-y-auto bg-background p-4 text-foreground md:p-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 md:gap-6">
        <m.header
          {...fadeInUp}
          transition={{ duration: 0.35, ease: "easeOut", delay: staggerDelay(0) }}
        >
          <h1 className="font-heading text-3xl font-semibold tracking-[0.08em] uppercase sm:text-4xl md:text-5xl">
            {t("sites.title")}
          </h1>
        </m.header>

        <Separator className="bg-border" />

        <m.section
          {...fadeInUp}
          transition={{ duration: 0.35, ease: "easeOut", delay: staggerDelay(1) }}
          className={`${panelClassName} flex flex-col gap-4 text-foreground`}
        >
          <h2 className="font-heading text-xl font-semibold tracking-[0.08em] uppercase sm:text-2xl">
            {t("sites.register_title")}
          </h2>

          <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-3">
            <div className="space-y-1 md:col-span-2">
              <Label htmlFor="domain-input" className={labelClassName}>
                {t("sites.domain_label")}
              </Label>
              <Input
                id="domain-input"
                placeholder={t("sites.domain_placeholder")}
                value={domain}
                onChange={(event) => setDomain(event.target.value)}
                disabled={isBusy}
                className={inputClassName}
              />
            </div>

            <div className="space-y-1">
              <Label htmlFor="speaker-select" className={labelClassName}>
                {t("sites.speaker_label")}
              </Label>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    id="speaker-select"
                    type="button"
                    className={`${selectClassName} ${selectTriggerClassName}`}
                    disabled={isBusy || speakersLoading || speakers.length === 0}
                  >
                    <span className="truncate">
                      {speakers.find((speaker) => speaker.speaker_id === speakerId)?.name ??
                        t("sites.speaker_label")}
                    </span>
                    <ChevronDown className="size-4 shrink-0 text-text-secondary" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className={dropdownContentClassName}>
                  <DropdownMenuRadioGroup
                    value={speakerId}
                    onValueChange={setSpeakerId}
                  >
                    {speakers.map((speaker) => (
                      <DropdownMenuRadioItem
                        key={speaker.speaker_id}
                        value={speaker.speaker_id}
                        className={dropdownItemClassName}
                      >
                        {speaker.name}
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          <Button
            className="h-12 w-full rounded-md border border-border bg-brand-dark px-5 font-body text-sm font-black tracking-widest uppercase text-surface-page transition-colors hover:bg-brand-dark/90 hover:text-surface-page sm:w-fit"
            onClick={handleRegisterSite}
            disabled={isBusy || speakers.length === 0}
          >
            {t("sites.register_button")}
          </Button>

          <AnimatePresence mode="wait">
            {message && (
              <m.p
                key={message}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="rounded-md border border-border bg-surface-page/80 px-3 py-2 font-mono text-xs tracking-widest uppercase text-foreground/80"
                role="status"
              >
              {message}
              </m.p>
            )}
          </AnimatePresence>
        </m.section>

        <m.section
          {...fadeInUp}
          transition={{ duration: 0.35, ease: "easeOut", delay: staggerDelay(2) }}
          className={`${panelClassName} flex flex-col gap-4 text-foreground`}
        >
          <h2 className="font-heading text-xl font-semibold tracking-[0.08em] uppercase sm:text-2xl">
            {t("sites.my_sites_title")}
          </h2>

          {sitesQuery.isLoading ? (
            <m.p
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="font-mono text-xs tracking-[0.12em] uppercase text-text-secondary"
            >
              {t("common.loading")}
            </m.p>
          ) : sortedSites.length === 0 ? (
            <m.p
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="font-mono text-xs tracking-[0.12em] uppercase text-text-secondary"
            >
              {t("sites.empty")}
            </m.p>
          ) : (
            <div className="flex flex-col gap-4">
              {sortedSites.map((site, index) => {
                const selectedSpeaker =
                  siteSpeakerSelections[site.site_id] ?? site.speaker_id;

                return (
                  <m.article
                    key={site.site_id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, ease: "easeOut", delay: shouldReduceMotion ? 0 : index * 0.06 }}
                    className="flex flex-col gap-3 rounded-md border border-border bg-surface-page/70 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <h3 className="break-all font-heading text-sm font-black tracking-[0.14em] uppercase sm:break-normal sm:text-base">
                          {site.domain}
                        </h3>
                        {site.is_verified ? (
                          <span className="inline-flex items-center gap-1 rounded-md border border-emerald-400/40 bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] tracking-widest uppercase text-emerald-300">
                            <CheckCircle2 className="size-3" />
                            {t("sites.status_verified")}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-md border border-amber-400/40 bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] tracking-widest uppercase text-amber-300">
                            <CircleAlert className="size-3" />
                            {t("sites.status_pending")}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:items-end">
                      <div className="space-y-1 md:col-span-2">
                        <Label className={labelClassName}>{t("sites.meta_label")}</Label>
                        <pre className="overflow-x-auto rounded-md border border-border bg-surface-page/80 px-3 py-2 font-mono text-xs tracking-[0.08em] text-foreground/80">
                          {site.meta_tag}
                        </pre>
                      </div>

                      <div className="flex flex-col gap-2">
                        <Label className={labelClassName}>{t("sites.speaker_label")}</Label>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <button
                              type="button"
                              className={`${selectClassName} ${selectTriggerClassName}`}
                              disabled={isBusy || speakers.length === 0}
                            >
                              <span className="truncate">
                                {speakers.find(
                                  (speaker) => speaker.speaker_id === selectedSpeaker,
                                )?.name ?? t("sites.speaker_label")}
                              </span>
                              <ChevronDown className="size-4 shrink-0 text-text-secondary" />
                            </button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent className={dropdownContentClassName}>
                            <DropdownMenuRadioGroup
                              value={selectedSpeaker}
                              onValueChange={(nextValue) =>
                                setSiteSpeakerSelections((prev) => ({
                                  ...prev,
                                  [site.site_id]: nextValue,
                                }))
                              }
                            >
                              {speakers.map((speaker) => (
                                <DropdownMenuRadioItem
                                  key={speaker.speaker_id}
                                  value={speaker.speaker_id}
                                  className={dropdownItemClassName}
                                >
                                  {speaker.name}
                                </DropdownMenuRadioItem>
                              ))}
                            </DropdownMenuRadioGroup>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-10 w-full justify-center rounded-md border border-border bg-surface-page/70 font-body text-xs font-black tracking-widest uppercase text-foreground transition-colors hover:bg-surface-quiet hover:text-brand-orange sm:w-auto"
                        onClick={() => copyMetaTag(site.meta_tag)}
                        disabled={isBusy}
                      >
                        <Copy className="size-4" />
                        {t("sites.copy_meta")}
                      </Button>

                      <Button
                        variant="outline"
                        size="sm"
                        className="h-10 w-full justify-center rounded-md border border-border bg-surface-page/70 font-body text-xs font-black tracking-widest uppercase text-foreground transition-colors hover:bg-surface-quiet hover:text-brand-orange sm:w-auto"
                        onClick={() =>
                          handleUpdateSiteSpeaker(site.domain, site.site_id)
                        }
                        disabled={isBusy}
                      >
                        {t("sites.update_speaker")}
                      </Button>

                      <Button
                        size="sm"
                        className="h-10 w-full justify-center rounded-md border border-border bg-brand-dark font-body text-xs font-black tracking-widest uppercase text-surface-page transition-colors hover:bg-brand-dark/90 hover:text-surface-page sm:w-auto"
                        onClick={() => handleVerifySite(site.domain)}
                        disabled={isBusy}
                      >
                        <ShieldCheck className="size-4" />
                        {t("sites.verify_button")}
                      </Button>
                    </div>
                  </m.article>
                );
              })}
            </div>
          )}
        </m.section>
      </div>
    </div>
  );
}
