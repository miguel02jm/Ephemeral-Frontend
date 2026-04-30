import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { DialogTitle } from "@headlessui/react";
import { useTranslation } from "react-i18next";

import TextArea from "@/components/shadcn-studio/textarea/TextArea";
import ButtonRippleEffect from "@/components/shadcn-studio/button/ButtonRippleEffect";
import ErrorMessage from "../../../../components/ErrorMessage";
import {
  createSpeakerSchema,
  editSpeakerSchema,
} from "../../schemas/speakerSchema";
import {
  useCreateSpeakerMutation,
  useEditSpeakerMutation,
  useGenerateSpeakerAvatarPreviewMutation,
  useSpeakerUploadUrlMutation,
} from "../../api/useSpeakers";
import type {
  CreateSpeakerFormInput,
  CreateSpeakerFormValues,
} from "../../schemas/speakerSchema";
import type { EditSpeakerData, Speaker } from "../../types/Speaker";
import { IconPhotoScan } from "@tabler/icons-react";
import InputStartIcon from "@/components/shadcn-studio/input/InputStartIcon";
import AudioRecorderInline from "../AudioRecorder";
import SwitchSquare from "@/components/shadcn-studio/switch/switch-14";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/animate-ui/components/radix/dropdown-menu";
import { ChevronDown } from "lucide-react";

interface EpherFormProps {
  closeModal: () => void;
  speaker?: Speaker;
}

export default function EpherForm({ closeModal, speaker }: EpherFormProps) {
  const { t } = useTranslation();
  const isEditing = !!speaker;

  const [error, setError] = useState<string | null>(null);
  const [profilePreview, setProfilePreview] = useState<string | null>(
    speaker?.avatar_download_url || null,
  );
  const [audioFile, setAudioFile] = useState<{
    blob: Blob;
    name: string;
  } | null>(null);
  const [generatedAvatarBlob, setGeneratedAvatarBlob] = useState<Blob | null>(
    null,
  );
  const [generatedAvatarMimeType, setGeneratedAvatarMimeType] =
    useState<string>("image/png");

  const createSpeakerMutation = useCreateSpeakerMutation();
  const editSpeakerMutation = useEditSpeakerMutation();
  const speakerUploadUrlMutation = useSpeakerUploadUrlMutation();
  const generateAvatarPreviewMutation = useGenerateSpeakerAvatarPreviewMutation();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CreateSpeakerFormInput, unknown, CreateSpeakerFormValues>({
    resolver: zodResolver(isEditing ? editSpeakerSchema : createSpeakerSchema),
    mode: "onSubmit",
    defaultValues: {
      name: speaker?.name || "",
      personality: speaker?.personality || "",
      avatar: null,
      avatar_prompt: "",
      voice: null,
      audio_language: speaker?.audio_language || "es",
      include_shared_sources: isEditing ? false : true,
    },
  });

  const includeSharedSources = watch("include_shared_sources") ?? false;
  const selectedAudioLanguage = (watch("audio_language") || "es") as "en" | "es";
  const avatarPrompt = (watch("avatar_prompt") || "").trim();
  const inputClassName =
    "h-10 rounded-none border-retro-ink/20 bg-retro-canvas/70 text-retro-ink placeholder:text-retro-ink/40 focus-visible:border-retro-ink/50 focus-visible:ring-retro-ink/20";
  const textareaClassName =
    "rounded-none border-retro-ink/20 bg-retro-canvas/70 text-retro-ink placeholder:text-retro-ink/40 focus-visible:border-retro-ink/50 focus-visible:ring-retro-ink/20";
  const labelClassName =
    "block font-mono text-[11px] font-bold tracking-[0.16em] uppercase text-retro-ink/70";

  const handleProfileImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setValue("avatar", file, { shouldValidate: true });
    setGeneratedAvatarBlob(null);

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setProfilePreview(reader.result as string);
      reader.readAsDataURL(file);
    } else {
      setProfilePreview(speaker?.avatar_download_url || null);
    }
  };

  const handleAudioSave = (blob: Blob, fileName: string) => {
    setAudioFile({ blob, name: fileName });
  };

  const base64ToBlob = (base64Data: string, mimeType: string): Blob => {
    const binaryString = atob(base64Data);
    const binaryLength = binaryString.length;
    const bytes = new Uint8Array(binaryLength);

    for (let index = 0; index < binaryLength; index += 1) {
      bytes[index] = binaryString.charCodeAt(index);
    }

    return new Blob([bytes], { type: mimeType });
  };

  const handleGenerateAvatar = async () => {
    setError(null);

    if (!avatarPrompt) {
      setError(t("speaker.avatar_prompt_required"));
      return;
    }

    try {
      const generated = await generateAvatarPreviewMutation.mutateAsync({
        prompt: avatarPrompt,
      });

      setGeneratedAvatarMimeType(generated.mime_type);
      setGeneratedAvatarBlob(
        base64ToBlob(generated.image_base64, generated.mime_type),
      );
      setProfilePreview(
        `data:${generated.mime_type};base64,${generated.image_base64}`,
      );

      // Keep generated avatar as the selected visual source until user uploads another file.
      setValue("avatar", null, { shouldValidate: false });
    } catch (err: any) {
      setError(err.message || "Failed to generate avatar preview.");
    }
  };

  const uploadFileToR2 = async (
    file: File,
    fileType: "avatar" | "voice",
  ): Promise<string> => {
    if (!file.type) throw new Error("We don't recognize the file's type.");

    const presignResponse = await speakerUploadUrlMutation.mutateAsync(
      fileType === "avatar"
        ? { file_type: "avatar", content_type: file.type }
        : { file_type: "voice", content_type: file.type },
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

  const onSubmit: SubmitHandler<CreateSpeakerFormValues> = async (data) => {
    setError(null);

    if (!isEditing && !audioFile && !data.voice) {
      setError("A voice recording or audio file is required.");
      return;
    }

    try {
      if (isEditing && !speaker) {
        throw new Error("Speaker not found");
      }

      let avatarFileKey: string | null = null;
      let voiceFileKey: string | null = null;

      if (data.avatar) {
        avatarFileKey = await uploadFileToR2(data.avatar as File, "avatar");
      } else if (generatedAvatarBlob) {
        const generatedAvatarFile = new File(
          [generatedAvatarBlob],
          `avatar-generated-${Date.now()}.png`,
          {
            type: generatedAvatarMimeType,
          },
        );
        avatarFileKey = await uploadFileToR2(generatedAvatarFile, "avatar");
      }

      if (audioFile) {
        const audioAsFile = new File([audioFile.blob], audioFile.name, {
          type: audioFile.blob.type || "audio/wav",
        });
        voiceFileKey = await uploadFileToR2(audioAsFile, "voice");
      } else if (data.voice) {
        voiceFileKey = await uploadFileToR2(data.voice as File, "voice");
      }

      if (isEditing) {
        const editPayload: EditSpeakerData = {
          name: data.name,
          personality: data.personality,
          audio_language: data.audio_language,
          include_shared_sources: data.include_shared_sources,
          ...(avatarFileKey !== null && { avatar_file_key: avatarFileKey }),
          ...(voiceFileKey !== null && { voice_file_key: voiceFileKey }),
        };

        await editSpeakerMutation.mutateAsync({
          speakerId: speaker.speaker_id,
          payload: editPayload,
        });
      } else {
        const createPayload = {
          name: data.name,
          personality: data.personality,
          avatar_file_key: avatarFileKey,
          voice_file_key: voiceFileKey!,
          audio_language: data.audio_language,
          include_shared_sources: data.include_shared_sources,
        };

        await createSpeakerMutation.mutateAsync(createPayload);
      }

      closeModal();
    } catch (err: any) {
      setError(err.message || "An unexpected error happened.");
    }
  };

  return (
    <form className="flex flex-col" onSubmit={handleSubmit(onSubmit)}>
      <DialogTitle className="text-5xl font-heading font-bold text-text-primary uppercase mb-4">
        {t(isEditing ? "speaker.edit_epher" : "speaker.create_epher")}
      </DialogTitle>

<div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-3 rounded-none border border-retro-ink/20 bg-retro-canvas/90 p-3 shadow-retro-soft">
          <label
            htmlFor={`profile-upload-${isEditing ? "edit" : "create"}`}
            className="flex-1 min-h-64 shrink-0 cursor-pointer overflow-hidden rounded-none border border-retro-ink/20 bg-retro-canvas/70"
          >
            {profilePreview ? (
              <img
                src={profilePreview}
                alt="Profile Preview"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <IconPhotoScan stroke={1} className="h-16 w-16" />
              </div>
            )}
          </label>
          <input
            id={`profile-upload-${isEditing ? "edit" : "create"}`}
            type="file"
            accept="image/*"
            onChange={handleProfileImageUpload}
            className="hidden"
          />

          <TextArea
            placeholder={t("speaker.avatar_description")}
            {...register("avatar_prompt")}
            className="h-20 w-full resize-none text-xs"
            aria-invalid={errors.avatar_prompt ? "true" : "false"}
          />
          <ErrorMessage message={errors.avatar_prompt?.message} />

          {generateAvatarPreviewMutation.isPending ? (
            <p className="text-center font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-retro-ink/70">
              {t("speaker.generating_avatar")}
            </p>
          ) : (
            <p className="text-center font-mono text-[10px] uppercase tracking-[0.12em] text-retro-ink/60">
              {t("speaker.avatar_generation_hint")}
            </p>
          )}

          <ButtonRippleEffect
            text={
              generateAvatarPreviewMutation.isPending
                ? t("speaker.generating_avatar")
                : t("speaker.generate_avatar")
            }
            type="button"
<<<<<<< Updated upstream
            disabled
            className="bg-primary py-2 rounded w-full"
=======
            onClick={handleGenerateAvatar}
            disabled={generateAvatarPreviewMutation.isPending || !avatarPrompt}
            className="h-10 w-full rounded-none border border-retro-ink/45 bg-retro-canvas/90 px-4 font-heading text-xs font-black tracking-[0.12em] uppercase text-retro-ink/70"
>>>>>>> Stashed changes
          />
        </div>

<div className="flex flex-col gap-6 lg:col-span-2">
          <div className="space-y-2">
            <label className={labelClassName}>
              {t("speaker.name")} <span className="text-destructive">*</span>
            </label>
            <InputStartIcon
              placeholder={t("speaker.name_placeholder")}
              {...register("name")}
              aria-invalid={errors.name ? "true" : "false"}
              className={inputClassName}
            />
            <ErrorMessage message={errors.name?.message} />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-bold text-card-foreground">
              {t("speaker.personality")}{" "}
              <span className="text-destructive">*</span>
            </label>
            <TextArea
              placeholder={t("speaker.personality_placeholder")}
              {...register("personality")}
<<<<<<< Updated upstream
              className="w-full min-h-[100px] resize-none bg-input"
=======
              className={`w-full min-h-25 resize-none ${textareaClassName}`}
>>>>>>> Stashed changes
              aria-invalid={errors.personality ? "true" : "false"}
            />
            <ErrorMessage message={errors.personality?.message} />
          </div>

          <div className="space-y-2">
            <label className={labelClassName}>
              {t("speaker.voice")} <span className="text-destructive">*</span>
            </label>
            <AudioRecorderInline onAudioSave={handleAudioSave} />
          </div>

          <div className="space-y-2">
            <label className={labelClassName}>
              {t("speaker.audio_language")} <span className="text-destructive">*</span>
            </label>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full justify-between gap-2 rounded-none border border-retro-ink/20 bg-retro-canvas/70 text-retro-ink hover:bg-retro-canvas/50"
                >
                  <span className="font-mono text-xs font-bold tracking-[0.12em] uppercase">
                    {t(`speaker.languages.${selectedAudioLanguage}`)}
                  </span>
                  <ChevronDown className="size-4 text-retro-ink/55" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="start"
                className="min-w-36 rounded-none border border-retro-ink/20 bg-retro-canvas/95 shadow-retro-soft"
              >
                <DropdownMenuItem
                  onClick={() => setValue("audio_language", "es", { shouldValidate: true })}
                  data-active={selectedAudioLanguage === "es"}
                  className="font-mono text-xs uppercase tracking-[0.08em] text-retro-ink/70 focus:bg-retro-ink/10 focus:text-retro-ink data-[active=true]:bg-retro-ink/20"
                >
                  {t("speaker.languages.es")}
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setValue("audio_language", "en", { shouldValidate: true })}
                  data-active={selectedAudioLanguage === "en"}
                  className="font-mono text-xs uppercase tracking-[0.08em] text-retro-ink/70 focus:bg-retro-ink/10 focus:text-retro-ink data-[active=true]:bg-retro-ink/20"
                >
                  {t("speaker.languages.en")}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <ErrorMessage message={errors.audio_language?.message} />
          </div>

          <div className="flex items-center gap-3">
            <SwitchSquare
              checked={includeSharedSources}
              onCheckedChange={(value) =>
                setValue("include_shared_sources", value, {
                  shouldValidate: false,
                })
              }
              aria-label={t("speaker.include_shared_sources")}
            />
            <label className="text-sm font-medium text-card-foreground cursor-pointer select-none">
              {t("speaker.include_shared_sources")}
            </label>
          </div>

          {error && <ErrorMessage message={error} />}

          <div className="flex justify-end mt-auto">
            <ButtonRippleEffect
              text={
                isSubmitting
                  ? t(isEditing ? "user.saving" : "user.saving")
                  : t(isEditing ? "user.save_changes" : "speaker.confirm_epher")
              }
              type="submit"
              disabled={isSubmitting}
              className="bg-primary text-primary-foreground rounded font-primary font-semibold py-3 px-8"
            />
          </div>
        </div>
      </div>
    </form>
  );
}
