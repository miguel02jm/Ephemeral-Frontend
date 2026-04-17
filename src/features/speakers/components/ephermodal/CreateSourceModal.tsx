import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { motion } from "motion/react";
import { useTranslation } from "react-i18next";

import ButtonRippleEffect from "@/components/shadcn-studio/button/ButtonRippleEffect";
import InputStartIcon from "@/components/shadcn-studio/input/InputStartIcon";
import ErrorMessage from "../../../../components/ErrorMessage";
import InputFile from "@/components/shadcn-studio/input/inputFile";
import SwitchSquare from "@/components/shadcn-studio/switch/switch-14";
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
    "h-10 rounded-none border-retro-ink/20 bg-retro-canvas/70 text-retro-ink placeholder:text-retro-ink/40 focus-visible:border-retro-ink/50 focus-visible:ring-retro-ink/20";
  const labelClassName =
    "block font-mono text-[11px] font-bold tracking-[0.16em] uppercase text-retro-ink/70";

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
      throw new Error("Error uploading the file to storage. Please try again.");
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
      setError(err.message || "An unexpected error happened.");
    }
  };

  if (!speaker) return null;

  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 flex items-center justify-center bg-retro-scrim/65 backdrop-blur-[2px]">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="w-full max-w-md rounded-none border border-retro-ink/20 bg-retro-canvas/95 text-retro-ink shadow-retro-panel backdrop-blur-md"
        >
          <DialogPanel className="p-6">
            <form
              className="flex flex-col gap-4"
              onSubmit={handleSubmit(onSubmit)}
            >
              <div className="flex items-center gap-3">
                <DialogTitle className="font-heading text-5xl font-black leading-none tracking-widest uppercase text-retro-ink">
                  {t("add_document")}
                </DialogTitle>
              </div>

              <p className="-mt-2 font-mono text-xs uppercase tracking-[0.12em] text-retro-ink/60">
                {t("assign_to")}:{" "}
                <span className="font-bold text-retro-ink">{speaker.name}</span>
              </p>

              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <label className={labelClassName}>
                    {t("speaker.source_name")}
                  </label>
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
                  <label className={labelClassName}>{t("add_document")}</label>
                  <InputFile
                    id="source-file-upload"
                    accept=".pdf"
                    onChange={handleFileChange}
                    className={inputClassName}
                  />
                  {errors.sourceFile && (
                    <ErrorMessage
                      message={errors.sourceFile.message as string}
                    />
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <SwitchSquare
                  checked={isShared}
                  onCheckedChange={(val) =>
                    setValue("is_shared", val, { shouldValidate: false })
                  }
                  aria-label={t("speaker.is_shared")}
                />
                <label className="cursor-pointer select-none font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-retro-ink/75">
                  {t("speaker.is_shared")}
                </label>
              </div>

              {error && <ErrorMessage message={error} />}

              <div className="flex justify-end gap-2 mt-2">
                <ButtonRippleEffect
                  text={
                    isSubmitting
                      ? t("speaker.uploading")
                      : t("speaker.confirm_source")
                  }
                  size="sm"
                  type="submit"
                  disabled={isSubmitting}
                  className="h-12 rounded-none border border-retro-ink bg-retro-ink px-6 font-heading text-sm font-black uppercase tracking-[0.14em] text-retro-canvas hover:bg-retro-ink/90 hover:text-retro-canvas"
                />
              </div>
            </form>
          </DialogPanel>
        </motion.div>
      </div>
    </Dialog>
  );
}
