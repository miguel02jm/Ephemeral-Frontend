import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  CheckCircle2,
  CircleAlert,
  ChevronDown,
  Copy,
  Globe,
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
    "rounded-none border border-retro-ink/20 bg-retro-canvas/90 p-4 sm:p-5 md:p-6 shadow-retro-panel backdrop-blur-md";
  const inputClassName =
    "h-10 rounded-none border-retro-ink/20 bg-retro-canvas/70 text-retro-ink placeholder:text-retro-ink/40 focus-visible:border-retro-ink/50 focus-visible:ring-retro-ink/20";
  const selectClassName =
    "h-10 w-full rounded-none border border-retro-ink/20 bg-retro-canvas/70 px-2.5 py-1 text-sm text-retro-ink outline-none focus-visible:border-retro-ink/50";
  const selectTriggerClassName =
    "flex items-center justify-between gap-2 text-left";
  const dropdownContentClassName =
    "rounded-none border border-retro-ink/20 bg-retro-canvas p-0 text-retro-ink shadow-retro-dropdown backdrop-blur-md";
  const dropdownItemClassName =
    "cursor-pointer rounded-none px-4 py-2 text-xs uppercase tracking-widest text-retro-ink/80 transition-colors hover:bg-retro-ink/10 focus:bg-retro-ink/10 focus:text-retro-ink data-[state=checked]:bg-retro-ink/10 data-[state=checked]:text-retro-ink";
  const labelClassName =
    "font-mono text-[11px] font-bold tracking-[0.16em] uppercase text-retro-ink/70";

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
      <div className="w-full h-full bg-background flex items-center justify-center p-8">
        <div className="text-center max-w-2xl">
          <h2 className="font-heading text-4xl text-muted-foreground mb-2 uppercase">
            {t("sites.guest_heading")}
          </h2>
          <p className="text-base text-muted-foreground">
            {t("sites.guest_subtext")}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full min-h-0 overflow-y-auto bg-background p-4 text-foreground md:p-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-4 md:gap-6">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
          <div>
            <h1 className="font-heading text-3xl font-black tracking-widest uppercase sm:text-4xl md:text-5xl">
              {t("sites.title")}
            </h1>
            <p className="mt-2 max-w-3xl font-mono text-[10px] tracking-[0.12em] uppercase text-muted-foreground sm:text-xs">
              {t("sites.subtitle")}
            </p>
          </div>
          <Globe className="size-8 shrink-0 self-end text-retro-ink/70 sm:size-10 sm:self-auto" />
        </header>

        <section
          className={`${panelClassName} flex flex-col gap-4 text-retro-ink`}
        >
          <h2 className="font-heading text-xl font-black tracking-widest uppercase sm:text-2xl">
            {t("sites.register_title")}
          </h2>

          <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-3">
            <div className="md:col-span-2 space-y-1">
              <Label htmlFor="domain-input" className={labelClassName}>
                {t("sites.domain_label")}
              </Label>
              <Input
                id="domain-input"
                placeholder="https://mi-blog.com"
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
                    disabled={
                      isBusy || speakersLoading || speakers.length === 0
                    }
                  >
                    <span className="truncate">
                      {speakers.find(
                        (speaker) => speaker.speaker_id === speakerId,
                      )?.name ?? t("sites.speaker_label")}
                    </span>
                    <ChevronDown className="h-4 w-4 shrink-0 text-retro-ink/60" />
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
            className="h-12 w-full rounded-none border border-retro-ink bg-retro-ink px-5 font-heading text-sm font-black tracking-widest uppercase text-retro-canvas hover:bg-retro-ink/90 hover:text-retro-canvas sm:w-fit"
            onClick={handleRegisterSite}
            disabled={isBusy || speakers.length === 0}
          >
            {t("sites.register_button")}
          </Button>

          {message && (
            <p
              className="rounded-none border border-retro-ink/25 bg-retro-ink/8 px-3 py-2 font-mono text-xs tracking-widest uppercase text-retro-ink/80"
              role="status"
            >
              {message}
            </p>
          )}
        </section>

        <section
          className={`${panelClassName} flex flex-col gap-4 text-retro-ink`}
        >
          <h2 className="font-heading text-xl font-black tracking-widest uppercase sm:text-2xl">
            {t("sites.instructions_title")}
          </h2>
          <ol className="list-decimal space-y-2 pl-5 font-mono text-[11px] tracking-[0.08em] uppercase text-retro-ink/75 sm:text-xs">
            <li>{t("sites.instructions_step_1")}</li>
            <li>{t("sites.instructions_step_2")}</li>
            <li>{t("sites.instructions_step_3")}</li>
          </ol>
        </section>

        <section
          className={`${panelClassName} flex flex-col gap-4 text-retro-ink`}
        >
          <h2 className="font-heading text-xl font-black tracking-widest uppercase sm:text-2xl">
            {t("sites.my_sites_title")}
          </h2>

          {sitesQuery.isLoading ? (
            <p className="font-mono text-xs tracking-[0.12em] uppercase text-retro-ink/60">
              {t("common.loading")}
            </p>
          ) : sortedSites.length === 0 ? (
            <p className="font-mono text-xs tracking-[0.12em] uppercase text-retro-ink/60">
              {t("sites.empty")}
            </p>
          ) : (
            <div className="flex flex-col gap-4">
              {sortedSites.map((site) => {
                const selectedSpeaker =
                  siteSpeakerSelections[site.site_id] ?? site.speaker_id;

                return (
                  <article
                    key={site.site_id}
                    className="flex flex-col gap-3 rounded-none border border-retro-ink/20 bg-retro-canvas/65 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <h3 className="break-all font-heading text-sm font-black tracking-[0.14em] uppercase sm:break-normal sm:text-base">
                          {site.domain}
                        </h3>
                        {site.is_verified ? (
                          <span className="inline-flex items-center gap-1 rounded-none border border-emerald-400/40 bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] tracking-widest uppercase text-emerald-300">
                            <CheckCircle2 className="size-3" />
                            {t("sites.status_verified")}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-none border border-amber-400/40 bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] tracking-widest uppercase text-amber-300">
                            <CircleAlert className="size-3" />
                            {t("sites.status_pending")}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:items-end">
                      <div className="md:col-span-2 space-y-1">
                        <Label className={labelClassName}>
                          {t("sites.meta_label")}
                        </Label>
                        <pre className="overflow-x-auto rounded-none border border-retro-ink/20 bg-retro-canvas/80 px-3 py-2 font-mono text-xs tracking-[0.08em] text-retro-ink/80">
                          {site.meta_tag}
                        </pre>
                      </div>

                      <div className="flex flex-col gap-2">
                        <Label className={labelClassName}>
                          {t("sites.speaker_label")}
                        </Label>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <button
                              type="button"
                              className={`${selectClassName} ${selectTriggerClassName}`}
                              disabled={isBusy || speakers.length === 0}
                            >
                              <span className="truncate">
                                {speakers.find(
                                  (speaker) =>
                                    speaker.speaker_id === selectedSpeaker,
                                )?.name ?? t("sites.speaker_label")}
                              </span>
                              <ChevronDown className="h-4 w-4 shrink-0 text-retro-ink/60" />
                            </button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent
                            className={dropdownContentClassName}
                          >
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
                        className="h-10 w-full justify-center rounded-none border-retro-ink/35 bg-transparent font-heading text-xs font-black tracking-widest uppercase text-retro-ink hover:bg-retro-ink/10 hover:text-retro-ink sm:w-auto"
                        onClick={() => copyMetaTag(site.meta_tag)}
                        disabled={isBusy}
                      >
                        <Copy className="size-4" />
                        {t("sites.copy_meta")}
                      </Button>

                      <Button
                        variant="outline"
                        size="sm"
                        className="h-10 w-full justify-center rounded-none border-retro-ink/35 bg-transparent font-heading text-xs font-black tracking-widest uppercase text-retro-ink hover:bg-retro-ink/10 hover:text-retro-ink sm:w-auto"
                        onClick={() =>
                          handleUpdateSiteSpeaker(site.domain, site.site_id)
                        }
                        disabled={isBusy}
                      >
                        {t("sites.update_speaker")}
                      </Button>

                      <Button
                        size="sm"
                        className="h-10 w-full justify-center rounded-none border border-retro-ink bg-retro-ink font-heading text-xs font-black tracking-widest uppercase text-retro-canvas hover:bg-retro-ink/90 hover:text-retro-canvas sm:w-auto"
                        onClick={() => handleVerifySite(site.domain)}
                        disabled={isBusy}
                      >
                        <ShieldCheck className="size-4" />
                        {t("sites.verify_button")}
                      </Button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
