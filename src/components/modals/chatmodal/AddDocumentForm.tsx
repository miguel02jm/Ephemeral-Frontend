import { useState, useEffect } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useTranslation } from "react-i18next";
import ButtonRippleEffect from "@/components/shadcn-studio/button/ButtonRippleEffect";
import { IconUpload, IconX, IconSparkles, IconFile } from "@tabler/icons-react";
import CheckboxBadge from "@/components/shadcn-studio/checkbox/CheckboxBadge";
import InputStartIcon from "@/components/shadcn-studio/input/InputStartIcon";
import ErrorMessage from "@/components/ErrorMessage";
import { useSpeakerStore } from "@/features/speakers/store/speakerStore";
import { useSourceStore } from "@/features/speakers/store/SourceStore";
import { createSourceSchema } from "@/features/speakers/schemas/sourceSchema";
import type { CreateSourceFormValues } from "@/features/speakers/schemas/sourceSchema";
import type { Speaker } from "@/features/speakers/types/Speaker";

interface AddDocumentFormProps {
  closeModal: () => void;
  goBack: () => void;
  speaker?: Speaker;
}

export default function AddDocumentForm({
  closeModal,
  goBack,
  speaker,
}: AddDocumentFormProps) {
  const { t } = useTranslation();
  const [error, setError] = useState<string | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [selectedSpeakerId, setSelectedSpeakerId] = useState<string | null>(
    speaker?.speaker_id ?? null,
  );
  const [isGeneral, setIsGeneral] = useState(false);

  const speakers = useSpeakerStore((state) => state.speakers);
  const getSpeakers = useSpeakerStore((state) => state.getSpeakers);
  const { getPresignedUploadUrl, createSource } = useSourceStore();

  useEffect(() => {
    getSpeakers();
  }, [getSpeakers]);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CreateSourceFormValues>({
    resolver: yupResolver(createSourceSchema) as any,
    mode: "onSubmit",
    defaultValues: {
      name: "",
      sourceFile: undefined,
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      setValue("sourceFile", file as any, { shouldValidate: true });
      setFilePreview(file.name);
    } else {
      setValue("sourceFile", undefined as any, { shouldValidate: true });
      setFilePreview(null);
    }
  };

  const handleGeneralChange = (selected: (number | string)[]) => {
    const isSelected = selected.includes("general");
    setIsGeneral(isSelected);
    if (isSelected) setSelectedSpeakerId(null);
  };

  const handleSpeakerChange = (newSelected: (number | string)[]) => {
    const newItem = newSelected.find((id) => String(id) !== selectedSpeakerId);
    if (newItem !== undefined) {
      setSelectedSpeakerId(String(newItem));
    } else {
      setSelectedSpeakerId(null);
    }
    setIsGeneral(false);
  };

  const onSubmit: SubmitHandler<CreateSourceFormValues> = async (data) => {
    setError(null);

    try {
      if (!data.sourceFile) {
        throw new Error("No file selected");
      }

      if (!isGeneral && !selectedSpeakerId) {
        throw new Error("Select at least one speaker or general mode");
      }

      const presignResponse = await getPresignedUploadUrl(data.sourceFile.type);

      const uploadResponse = await fetch(presignResponse.presigned_url, {
        method: "PUT",
        headers: { "Content-Type": data.sourceFile.type },
        body: data.sourceFile,
      });

      if (!uploadResponse.ok) {
        throw new Error("Error uploading file to storage");
      }

      const result = await createSource({
        name: data.name,
        file_key: presignResponse.file_key,
        is_shared: isGeneral,
        speaker_id: isGeneral ? null : selectedSpeakerId,
      });

      if (!result.success) {
        throw new Error(result.error || "Error creating source");
      }

      closeModal();
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred");
    }
  };

  const generalItems = [
    {
      id: "general",
      label: t("general_mode") || "General",
      icon: <IconSparkles className="w-4 h-4" />,
    },
  ];

  const speakerItems = speakers.map((s) => ({
    id: s.speaker_id,
    label: s.name,
  }));

  return (
    <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
      <div className="flex items-center justify-between">
        <h2 className="text-4xl text-text-primary font-secondary uppercase">
          {t("add_document") || "Add Document"}
        </h2>
        <button
          type="button"
          onClick={closeModal}
          className="p-2 hover:bg-bg-secondary rounded-lg transition-colors"
          aria-label="Close"
        >
          <IconX className="w-6 h-6 text-text-tertiary" />
        </button>
      </div>

      {/* Source Name */}
      <div>
        <label className="text-sm font-medium text-text-primary mb-2 block">
          {t("source_name") || "Source Name"}
        </label>
        <InputStartIcon
          placeholder={t("enter_source_name") || "Enter source name"}
          {...register("name")}
          aria-invalid={errors.name ? "true" : "false"}
        />
        <ErrorMessage message={errors.name?.message} />
      </div>

      {/* Speaker Selection */}
      <div className="space-y-3">
        <label className="text-sm font-medium text-text-primary">
          {t("assign_to") || "Assign to"}
        </label>

        {speaker ? (
          <p className="text-sm text-text-secondary">
            <span className="font-medium text-text-primary">
              {speaker.name}
            </span>
          </p>
        ) : (
          <div className="flex flex-col gap-2">
            <CheckboxBadge
              items={generalItems}
              selected={isGeneral ? ["general"] : []}
              onSelectionChange={handleGeneralChange}
            />

            <CheckboxBadge
              items={speakerItems}
              selected={selectedSpeakerId ? [selectedSpeakerId] : []}
              onSelectionChange={handleSpeakerChange}
              disabled={isGeneral}
            />
          </div>
        )}

        {!isGeneral && !selectedSpeakerId && !speaker && (
          <p className="text-xs text-text-tertiary">
            {t("select_at_least_one") ||
              "Select at least one speaker or general mode"}
          </p>
        )}
      </div>

      {/* File Upload */}
      <div>
        <label className="text-sm font-medium text-text-primary mb-2 block">
          {t("document_file") || "Document File"}
        </label>
        <div className="border-2 border-dashed border-text-tertiary rounded-lg p-8 text-center">
          <input
            type="file"
            id="document-upload"
            accept=".pdf,.doc,.docx,.txt"
            onChange={handleFileChange}
            className="hidden"
          />
          <label
            htmlFor="document-upload"
            className="cursor-pointer flex flex-col items-center gap-4"
          >
            {filePreview ? (
              <>
                <IconFile className="w-12 h-12 text-primary" />
                <div>
                  <p className="text-text-primary font-medium">{filePreview}</p>
                  <p className="text-sm text-text-tertiary mt-1">
                    {t("click_to_change") || "Click to change file"}
                  </p>
                </div>
              </>
            ) : (
              <>
                <IconUpload className="w-12 h-12 text-text-tertiary" />
                <div>
                  <p className="text-text-primary font-medium">
                    {t("click_to_upload") || "Click to upload document"}
                  </p>
                  <p className="text-sm text-text-tertiary mt-1">
                    PDF, DOC, DOCX, TXT (Max 10MB)
                  </p>
                </div>
              </>
            )}
          </label>
        </div>
        <ErrorMessage message={errors.sourceFile?.message} />
      </div>

      {error && <ErrorMessage message={error} />}

      {/* Buttons */}
      <div className="flex gap-3 justify-end">
        <ButtonRippleEffect
          text={t("cancel") || "Cancel"}
          type="button"
          onClick={goBack}
          className="px-6 py-2 bg-bg-tertiary text-text-primary rounded hover:bg-bg-tertiary/80"
        />
        <ButtonRippleEffect
          text={
            isSubmitting
              ? t("uploading") || "Uploading..."
              : t("add") || "Add Document"
          }
          type="submit"
          disabled={isSubmitting}
          className="px-6 py-2 bg-primary text-text-primary rounded hover:bg-primary/80 disabled:opacity-50"
        />
      </div>
    </form>
  );
}
