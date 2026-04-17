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

  const createSpeakerMutation = useCreateSpeakerMutation();
  const editSpeakerMutation = useEditSpeakerMutation();
  const speakerUploadUrlMutation = useSpeakerUploadUrlMutation();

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
      voice: null,
      include_shared_sources: isEditing ? false : true,
    },
  });

  const includeSharedSources = watch("include_shared_sources") ?? false;
  const inputClassName =
    "h-10 rounded-none border-retro-ink/20 bg-retro-canvas/70 text-retro-ink placeholder:text-retro-ink/40 focus-visible:border-retro-ink/50 focus-visible:ring-retro-ink/20";
  const textareaClassName =
    "rounded-none border-retro-ink/20 bg-retro-canvas/70 text-retro-ink placeholder:text-retro-ink/40 focus-visible:border-retro-ink/50 focus-visible:ring-retro-ink/20";
  const labelClassName =
    "block font-mono text-[11px] font-bold tracking-[0.16em] uppercase text-retro-ink/70";

  const handleProfileImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setValue("avatar", file, { shouldValidate: true });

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
      <DialogTitle className="mb-4 font-heading text-5xl font-black leading-none tracking-widest uppercase text-retro-ink">
        {t(isEditing ? "speaker.edit_epher" : "speaker.create_epher")}
      </DialogTitle>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="flex flex-col gap-2 rounded-none border border-retro-ink/20 bg-retro-canvas/90 p-2 shadow-retro-soft">
          <label
            htmlFor={`profile-upload-${isEditing ? "edit" : "create"}`}
            className="h-[300px] shrink-0 cursor-pointer overflow-hidden rounded-none border border-retro-ink/20 bg-retro-canvas/70"
          >
            {profilePreview ? (
              <img
                src={profilePreview}
                alt="Profile Preview"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-retro-ink/55">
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
            className={`my-1 w-full flex-1 resize-none ${textareaClassName}`}
          />

          <ButtonRippleEffect
            text={t("speaker.generate_avatar")}
            type="button"
            disabled
            className="h-10 w-full rounded-none border border-retro-ink/45 bg-retro-canvas/90 px-4 font-heading text-xs font-black tracking-[0.12em] uppercase text-retro-ink/70"
          />
        </div>

        <div className="flex flex-col gap-3 lg:col-span-2">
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
            <label className={labelClassName}>
              {t("speaker.personality")}{" "}
              <span className="text-destructive">*</span>
            </label>
            <TextArea
              placeholder={t("speaker.personality_placeholder")}
              {...register("personality")}
              className={`w-full min-h-[100px] resize-none ${textareaClassName}`}
              aria-invalid={errors.personality ? "true" : "false"}
            />
            <ErrorMessage message={errors.personality?.message} />
          </div>

          <div className="space-y-2">
            <label className={labelClassName}>{t("speaker.voice")}</label>
            <AudioRecorderInline onAudioSave={handleAudioSave} />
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
            <label className="cursor-pointer select-none font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-retro-ink/75">
              {t("speaker.include_shared_sources")}
            </label>
          </div>

          {error && <ErrorMessage message={error} />}

          <div className="mt-auto flex justify-end">
            <ButtonRippleEffect
              text={
                isSubmitting
                  ? t(isEditing ? "user.saving" : "user.saving")
                  : t(isEditing ? "user.save_changes" : "speaker.confirm_epher")
              }
              type="submit"
              disabled={isSubmitting}
              className="h-12 rounded-none border border-retro-ink bg-retro-ink px-8 font-heading text-sm font-black uppercase tracking-[0.14em] text-retro-canvas hover:bg-retro-ink/90 hover:text-retro-canvas"
            />
          </div>
        </div>
      </div>
    </form>
  );
}
