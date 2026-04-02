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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (file) {
      setValue("sourceFile", file, { shouldValidate: true });
    }
  };

  const uploadFileToR2 = async (file: File): Promise<string> => {
    const presignResponse = await sourceUploadUrlMutation.mutateAsync(file.type);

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
      <div className="fixed inset-0 flex items-center justify-center bg-black/50">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="w-full max-w-md bg-card rounded shadow"
        >
          <DialogPanel className="p-6">
            <form
              className="flex flex-col gap-4"
              onSubmit={handleSubmit(onSubmit)}
            >
              <div className="flex items-center gap-3">
                <DialogTitle className="text-5xl font-heading font-bold text-text-primary uppercase">
                  {t("add_document")}
                </DialogTitle>
              </div>

              <p className="text-sm text-muted-foreground -mt-2">
                {t("assign_to")}:{" "}
                <span className="text-foreground font-medium">
                  {speaker.name}
                </span>
              </p>

              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-medium text-foreground">
                    {t("speaker.source_name")}
                  </label>
                  <InputStartIcon
                    id="source-name"
                    placeholder={t("speaker.source_name_placeholder")}
                    {...register("name")}
                  />
                  {errors.name && (
                    <ErrorMessage message={errors.name.message!} />
                  )}
                </div>

                <div className="flex flex-col gap-1">
                  <InputFile
                    id="source-file-upload"
                    label={t("add_document")}
                    accept=".pdf"
                    onChange={handleFileChange}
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
                <label className="text-sm font-medium text-foreground cursor-pointer select-none">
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
                  variant="default"
                  size="sm"
                  type="submit"
                  disabled={isSubmitting}
                />
              </div>
            </form>
          </DialogPanel>
        </motion.div>
      </div>
    </Dialog>
  );
}
