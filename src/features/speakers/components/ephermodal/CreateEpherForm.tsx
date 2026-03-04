import { useState } from "react";
import { useForm, useController, type SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { DialogTitle } from "@headlessui/react";
import { useTranslation } from "react-i18next";

import TextArea from "@/components/shadcn-studio/textarea/TextArea";
import ButtonRippleEffect from "@/components/shadcn-studio/button/ButtonRippleEffect";
import { useSpeakerStore } from "../../store/speakerStore";
import ErrorMessage from "../../../../components/ErrorMessage";
import {
  createSpeakerSchema,
  editSpeakerSchema,
} from "../../schemas/speakerSchema";
import type { CreateSpeakerFormValues } from "../../schemas/speakerSchema";
import type {
  Speaker,
  AvatarContentType,
  VoiceContentType,
} from "../../types/Speaker";
import { IconPhotoScan } from "@tabler/icons-react";
import InputStartIcon from "@/components/shadcn-studio/input/InputStartIcon";
import AudioRecorderInline from "../AudioRecorder";
import { Switch } from "@/components/ui/switch";

interface EpherFormProps {
  closeModal: () => void;
  speaker?: Speaker;
}

export default function EpherForm({ closeModal, speaker }: EpherFormProps) {
  const { t } = useTranslation();
  const isEditing = !!speaker;

  const [error, setError] = useState<string | null>(null);
  const [profilePreview, setProfilePreview] = useState<string | null>(
    speaker?.avatar_url || null,
  );
  const [audioFile, setAudioFile] = useState<{
    blob: Blob;
    name: string;
  } | null>(null);

  const createSpeaker = useSpeakerStore((state) => state.createSpeaker);
  const editSpeaker = useSpeakerStore((state) => state.editSpeaker);
  const getPresignedUploadUrl = useSpeakerStore(
    (state) => state.getPresignedUploadUrl,
  );

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<CreateSpeakerFormValues>({
    resolver: yupResolver(
      isEditing ? editSpeakerSchema : createSpeakerSchema,
    ) as any,
    mode: "onSubmit",
    defaultValues: {
      name: speaker?.name || "",
      personality: speaker?.personality || "",
      avatar: null,
      voice: null,
      affinities_active: speaker?.affinities_active ?? false,
    },
  });

  const handleProfileImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setValue("avatar", file, { shouldValidate: true });

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setProfilePreview(reader.result as string);
      reader.readAsDataURL(file);
    } else {
      setProfilePreview(speaker?.avatar_url || null);
    }
  };

  const handleAudioSave = (blob: Blob, fileName: string) => {
    setAudioFile({ blob, name: fileName });
  };

  const { field: affinitiesField } = useController({
    name: "affinities_active",
    control,
  });

  const uploadFileToR2 = async (
    file: File,
    fileType: "avatar" | "voice",
  ): Promise<string> => {
    if (!file.type) throw new Error("We don't recognize the file's type.");

    const presignResponse = await getPresignedUploadUrl(
      fileType === "avatar"
        ? { file_type: "avatar", content_type: file.type as AvatarContentType }
        : { file_type: "voice", content_type: file.type as VoiceContentType },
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

      let response: { success: boolean; error?: string };
      if (isEditing) {
        const editPayload = {
          name: data.name,
          personality: data.personality,
          ...(avatarFileKey !== null && { avatar_file_key: avatarFileKey }),
          ...(voiceFileKey !== null && { voice_file_key: voiceFileKey }),
          affinities_active: data.affinities_active ?? false,
        };
        response = await editSpeaker(speaker.speaker_id, editPayload);
      } else {
        const createPayload = {
          name: data.name,
          personality: data.personality,
          avatar_file_key: avatarFileKey,
          voice_file_key: voiceFileKey!,
          affinities_active: data.affinities_active ?? false,
        };
        response = await createSpeaker(createPayload);
      }

      if (!response.success) {
        throw new Error(
          response.error ||
            `Error ${isEditing ? "updating" : "creating"} the speaker`,
        );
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="border rounded p-2 flex flex-col gap-2">
          <label
            htmlFor={`profile-upload-${isEditing ? "edit" : "create"}`}
            className="cursor-pointer rounded bg-input overflow-hidden h-[300px] shrink-0"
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
            className="w-full flex-1 resize-none bg-input my-1"
          />

          <ButtonRippleEffect
            text={t("speaker.generate_avatar")}
            type="button"
            disabled
            className="bg-primary py-2 rounded w-full"
          />
        </div>

        <div className="lg:col-span-2 flex flex-col gap-3">
          <div className="space-y-2">
            <label className="block text-sm font-bold text-card-foreground">
              {t("speaker.name")} <span className="text-destructive">*</span>
            </label>
            <InputStartIcon
              placeholder={t("speaker.name_placeholder")}
              {...register("name")}
              aria-invalid={errors.name ? "true" : "false"}
              className="bg-input"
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
              className="w-full min-h-[100px] resize-none bg-input"
              aria-invalid={errors.personality ? "true" : "false"}
            />
            <ErrorMessage message={errors.personality?.message} />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-bold text-card-foreground">
              {t("speaker.voice")}
            </label>
            <AudioRecorderInline onAudioSave={handleAudioSave} />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-bold text-card-foreground">
              {t("speaker.enable_affinities")}
            </label>
            <div className="relative inline-grid h-8 grid-cols-[1fr_1fr] items-center text-sm font-medium">
              <Switch
                id="affinities-active"
                checked={affinitiesField.value}
                onCheckedChange={affinitiesField.onChange}
                className="peer data-[state=unchecked]:bg-input/50 absolute inset-0 rounded-md data-[size=default]:h-[inherit] data-[size=default]:w-auto [&_span]:z-10 [&_span]:rounded-sm [&_span]:transition-transform [&_span]:duration-300 [&_span]:ease-[cubic-bezier(0.16,1,0.3,1)] [&_span]:group-data-[size=default]/switch:h-full [&_span]:group-data-[size=default]/switch:w-1/2 [&_span]:data-[state=checked]:translate-x-8.75 [&_span]:data-[state=checked]:rtl:-translate-x-8.75"
                aria-label={t("speaker.enable_affinities")}
              />
              <span className="pointer-events-none relative ml-0.5 flex items-center justify-center px-2 text-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] peer-data-[state=checked]:invisible peer-data-[state=unchecked]:translate-x-full peer-data-[state=unchecked]:rtl:-translate-x-full">
                <span className="text-[10px] font-medium uppercase">No</span>
              </span>
              <span className="peer-data-[state=checked]:text-background pointer-events-none relative mr-0.5 flex items-center justify-center px-2 text-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] peer-data-[state=checked]:-translate-x-full peer-data-[state=unchecked]:invisible peer-data-[state=checked]:rtl:translate-x-full">
                <span className="text-[10px] font-medium uppercase">Yes</span>
              </span>
            </div>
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
