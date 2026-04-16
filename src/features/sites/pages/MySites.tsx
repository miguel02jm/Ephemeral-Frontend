import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  CheckCircle2,
  CircleAlert,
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
    <div className="w-full h-full min-h-0 overflow-y-auto bg-background text-foreground p-6 md:p-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-6">
        <header className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-heading uppercase">
              {t("sites.title")}
            </h1>
            <p className="text-sm text-muted-foreground mt-2 max-w-3xl">
              {t("sites.subtitle")}
            </p>
          </div>
          <Globe className="size-10 text-primary shrink-0" />
        </header>

        <section className="rounded-xl border border-border bg-card p-4 md:p-6 flex flex-col gap-4">
          <h2 className="text-2xl font-heading uppercase">
            {t("sites.register_title")}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="md:col-span-2 space-y-1">
              <Label htmlFor="domain-input">{t("sites.domain_label")}</Label>
              <Input
                id="domain-input"
                placeholder="https://mi-blog.com"
                value={domain}
                onChange={(event) => setDomain(event.target.value)}
                disabled={isBusy}
              />
            </div>

            <div className="space-y-1">
              <Label htmlFor="speaker-select">{t("sites.speaker_label")}</Label>
              <select
                id="speaker-select"
                className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm"
                value={speakerId}
                onChange={(event) => setSpeakerId(event.target.value)}
                disabled={isBusy || speakersLoading || speakers.length === 0}
              >
                {speakers.map((speaker) => (
                  <option key={speaker.speaker_id} value={speaker.speaker_id}>
                    {speaker.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <Button
            className="w-full md:w-fit"
            onClick={handleRegisterSite}
            disabled={isBusy || speakers.length === 0}
          >
            {t("sites.register_button")}
          </Button>

          {message && (
            <p className="text-sm text-muted-foreground" role="status">
              {message}
            </p>
          )}
        </section>

        <section className="rounded-xl border border-border bg-card p-4 md:p-6 flex flex-col gap-4">
          <h2 className="text-2xl font-heading uppercase">
            {t("sites.instructions_title")}
          </h2>
          <ol className="list-decimal pl-5 text-sm text-muted-foreground space-y-2">
            <li>{t("sites.instructions_step_1")}</li>
            <li>{t("sites.instructions_step_2")}</li>
            <li>{t("sites.instructions_step_3")}</li>
          </ol>
        </section>

        <section className="rounded-xl border border-border bg-card p-4 md:p-6 flex flex-col gap-4">
          <h2 className="text-2xl font-heading uppercase">
            {t("sites.my_sites_title")}
          </h2>

          {sitesQuery.isLoading ? (
            <p className="text-sm text-muted-foreground">
              {t("common.loading")}
            </p>
          ) : sortedSites.length === 0 ? (
            <p className="text-sm text-muted-foreground">{t("sites.empty")}</p>
          ) : (
            <div className="flex flex-col gap-4">
              {sortedSites.map((site) => {
                const selectedSpeaker =
                  siteSpeakerSelections[site.site_id] ?? site.speaker_id;

                return (
                  <article
                    key={site.site_id}
                    className="rounded-lg border border-border/70 p-4 flex flex-col gap-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <h3 className="font-body font-semibold">
                          {site.domain}
                        </h3>
                        {site.is_verified ? (
                          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-600/50 bg-emerald-500/10 px-2 py-0.5 text-xs text-emerald-600">
                            <CheckCircle2 className="size-3" />
                            {t("sites.status_verified")}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full border border-amber-600/50 bg-amber-500/10 px-2 py-0.5 text-xs text-amber-600">
                            <CircleAlert className="size-3" />
                            {t("sites.status_pending")}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
                      <div className="md:col-span-2 space-y-1">
                        <Label>{t("sites.meta_label")}</Label>
                        <pre className="text-xs bg-muted/50 rounded-md px-3 py-2 overflow-x-auto border border-border/70">
                          {site.meta_tag}
                        </pre>
                      </div>

                      <div className="flex flex-col gap-2">
                        <Label>{t("sites.speaker_label")}</Label>
                        <select
                          className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm"
                          value={selectedSpeaker}
                          onChange={(event) =>
                            setSiteSpeakerSelections((prev) => ({
                              ...prev,
                              [site.site_id]: event.target.value,
                            }))
                          }
                          disabled={isBusy || speakers.length === 0}
                        >
                          {speakers.map((speaker) => (
                            <option
                              key={speaker.speaker_id}
                              value={speaker.speaker_id}
                            >
                              {speaker.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => copyMetaTag(site.meta_tag)}
                        disabled={isBusy}
                      >
                        <Copy className="size-4" />
                        {t("sites.copy_meta")}
                      </Button>

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          handleUpdateSiteSpeaker(site.domain, site.site_id)
                        }
                        disabled={isBusy}
                      >
                        {t("sites.update_speaker")}
                      </Button>

                      <Button
                        size="sm"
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
