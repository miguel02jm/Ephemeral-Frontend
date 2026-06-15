import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { m } from "motion/react";
import { useTranslation } from "react-i18next";
import { ArrowLeft } from "lucide-react";

import RippleEffectButton from "@/components/shadcn-studio/button/RippleEffectButton";
import InputStartIcon from "@/components/shadcn-studio/input/InputStartIcon";
import ErrorMessage from "../../../../components/ErrorMessage";
import { RetroSwitch } from "@/components/shadcn-studio/switch/RetroSwitch";
import { useCreateRemoteSourceMutation } from "../../api/sourceMutations";
import {
  remoteSourceSchema,
  type RemoteSourceFormInput,
  type RemoteSourceFormValues,
} from "../../schemas/sourceSchema";
import type { Speaker } from "../../types/Speaker";

interface CreateRemoteSourceModalProps {
  isOpen: boolean;
  speaker: Speaker | null;
  onClose: () => void;
  onBack: () => void;
}

export default function CreateRemoteSourceModal({
  isOpen,
  speaker,
  onClose,
  onBack,
}: CreateRemoteSourceModalProps) {
  const { t } = useTranslation();
  const [error, setError] = useState<string | null>(null);

  const createRemoteSourceMutation = useCreateRemoteSourceMutation();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RemoteSourceFormInput, unknown, RemoteSourceFormValues>({
    resolver: zodResolver(remoteSourceSchema),
    mode: "onSubmit",
    defaultValues: {
      url: "",
      name: "",
      is_shared: false,
      speaker_id: speaker?.speaker_id ?? null,
    },
  });

  const isShared = watch("is_shared") ?? false;
  const inputClassName =
    "h-11 border-border bg-surface-page/80 text-foreground placeholder:text-text-tertiary focus-visible:border-focus-ring focus-visible:ring-2 focus-visible:ring-focus-ring/30";
  const labelClassName =
    "block font-mono text-[11px] font-bold tracking-[0.16em] uppercase text-text-secondary";

  const onSubmit: SubmitHandler<RemoteSourceFormValues> = async (data) => {
    setError(null);
    if (!speaker) return;

    try {
      await createRemoteSourceMutation.mutateAsync({
        url: data.url,
        name: data.name,
        is_shared: data.is_shared,
        speaker_id: speaker.speaker_id,
      });

      onClose();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : t("common.unexpected_error"));
    }
  };

  if (!speaker) return null;

  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 flex items-center justify-center bg-bg-scrim/65 backdrop-blur-[2px]">
        <m.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="w-full max-w-md rounded-md border border-border bg-surface-page/95 text-foreground shadow-floating backdrop-blur-md"
        >
          <DialogPanel className="p-6">
            <form
              className="flex flex-col gap-4"
              onSubmit={handleSubmit(onSubmit)}
            >
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={onBack}
                  className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest text-text-secondary transition-colors hover:text-foreground"
                >
                  <ArrowLeft size={14} />
                  {t("source.back")}
                </button>
              </div>

              <DialogTitle className="font-heading text-4xl font-black leading-none tracking-[0.08em] uppercase text-foreground">
                {t("source.remote_source_title")}
              </DialogTitle>

              <p className="-mt-2 font-mono text-xs uppercase tracking-[0.12em] text-text-secondary">
                {t("speaker.assigned_to", { name: speaker.name })}
              </p>

              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <label className={labelClassName}>{t("source.source_url")}</label>
                  <InputStartIcon
                    id="remote-source-url"
                    placeholder={t("source.source_url_placeholder")}
                    {...register("url")}
                    className={inputClassName}
                  />
                  {errors.url && (
                    <ErrorMessage message={errors.url.message!} />
                  )}
                </div>

                <div className="flex flex-col gap-1">
                  <label className={labelClassName}>{t("speaker.source_name")}</label>
                  <InputStartIcon
                    id="remote-source-name"
                    placeholder={t("speaker.source_name_placeholder")}
                    {...register("name")}
                    className={inputClassName}
                  />
                  {errors.name && (
                    <ErrorMessage message={errors.name.message!} />
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <RetroSwitch
                  checked={isShared}
                  onCheckedChange={(val) =>
                    setValue("is_shared", val, { shouldValidate: false })
                  }
                  aria-label={t("speaker.is_shared")}
                />
                <label className="cursor-pointer select-none font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-text-secondary">
                  {t("speaker.is_shared")}
                </label>
              </div>

              {error && <ErrorMessage message={error} />}

              <div className="mt-2 flex justify-end gap-2">
                <RippleEffectButton
                  text={
                    isSubmitting ? t("source.status_processing") : t("speaker.confirm_source")
                  }
                  size="sm"
                  type="submit"
                  disabled={isSubmitting}
                  className="h-12 rounded-md border border-border bg-brand-dark px-6 font-body text-sm font-black uppercase tracking-[0.14em] text-surface-page transition-colors hover:bg-brand-dark/90 hover:text-surface-page"
                />
              </div>
            </form>
          </DialogPanel>
        </m.div>
      </div>
    </Dialog>
  );
}
