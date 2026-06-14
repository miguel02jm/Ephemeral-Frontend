import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { m } from "motion/react";
import { useTranslation } from "react-i18next";

import RippleEffectButton from "@/components/shadcn-studio/button/RippleEffectButton";
import InputStartIcon from "@/components/shadcn-studio/input/InputStartIcon";
import ErrorMessage from "../../../../components/ErrorMessage";
import InputFile from "@/components/shadcn-studio/input/inputFile";
import { RetroSwitch } from "@/components/shadcn-studio/switch/RetroSwitch";
import {
  useCreateSourceMutation,
  useSourceUploadUrlMutation,
} from "../../api/useSpeakers";
import {
  createSourceSchema,
  type CreateSourceFormInput,
  type CreateSourceFormValues,
} from "../../schemas/sourceSchema";
import type { Speaker } from "../../types/Speaker";

interface CreateSourceModalProps {
  isOpen: boolean;
  speaker: Speaker | null;
  onClose: () => void;
}

export default function CreateSourceModal({
  isOpen,
  speaker,
  onClose,
}: CreateSourceModalProps) {
  const { t } = useTranslation();
  const [error, setError] = useState<string | null>(null);

  const createSourceMutation = useCreateSourceMutation();
  const sourceUploadUrlMutation = useSourceUploadUrlMutation();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CreateSourceFormInput, unknown, CreateSourceFormValues>({
    resolver: zodResolver(createSourceSchema),
    mode: "onSubmit",
    defaultValues: {
      name: "",
      sourceFile: undefined,
      is_shared: false,
    },
  });

  const isShared = watch("is_shared") ?? false;
  const inputClassName =
    "h-11 border-border bg-surface-page/80 text-foreground placeholder:text-text-tertiary focus-visible:border-focus-ring focus-visible:ring-2 focus-visible:ring-focus-ring/30";
  const labelClassName =
    "block font-mono text-[11px] font-bold tracking-[0.16em] uppercase text-text-secondary";

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (file) {
      setValue("sourceFile", file, { shouldValidate: true });
    }
  };

  const uploadFileToR2 = async (file: File): Promise<string> => {
    const presignResponse = await sourceUploadUrlMutation.mutateAsync(
      file.type,
    );

    const r2Response = await fetch(presignResponse.presigned_url, {
      method: "PUT",
      headers: { "Content-Type": file.type },
      body: file,
    });

    if (!r2Response.ok) {
      throw new Error(t("speaker.file_upload_failed"));
    }

    return presignResponse.file_key;
  };

  const onSubmit: SubmitHandler<CreateSourceFormValues> = async (data) => {
    setError(null);
    if (!speaker) return;

    try {
      const fileKey = await uploadFileToR2(data.sourceFile as File);

      await createSourceMutation.mutateAsync({
        name: data.name,
        file_key: fileKey,
        is_shared: data.is_shared,
        speaker_id: speaker.speaker_id,
      });

      onClose();
    } catch (err: any) {
      setError(err.message || t("common.unexpected_error"));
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
                <DialogTitle className="font-heading text-4xl font-black leading-none tracking-[0.08em] uppercase text-foreground">
                  {t("source.add_source")}
                </DialogTitle>
              </div>

              <p className="-mt-2 font-mono text-xs uppercase tracking-[0.12em] text-text-secondary">
                {t("speaker.assigned_to", { name: speaker.name })}
              </p>

              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <label className={labelClassName}>{t("speaker.source_name")}</label>
                  <InputStartIcon
                    id="source-name"
                    placeholder={t("speaker.source_name_placeholder")}
                    {...register("name")}
                    className={inputClassName}
                  />
                  {errors.name && (
                    <ErrorMessage message={errors.name.message!} />
                  )}
                </div>

                <div className="flex flex-col gap-1">
                  <label className={labelClassName}>{t("speaker.source_file")}</label>
                  <InputFile
                    id="source-file-upload"
                    accept=".pdf,.docx,.md,.txt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/markdown,text/plain"
                    onChange={handleFileChange}
                    className={inputClassName}
                  />
                  <p className="font-mono text-[10px] tracking-[0.1em] text-text-tertiary">
                    {t("source.accepted_formats")} &middot; {t("source.size_limit")}
                  </p>
                  {errors.sourceFile && (
                    <ErrorMessage
                      message={errors.sourceFile.message as string}
                    />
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
                    isSubmitting ? t("speaker.uploading") : t("speaker.confirm_source")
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
