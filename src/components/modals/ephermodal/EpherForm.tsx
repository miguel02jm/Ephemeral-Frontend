import { useState } from "react";
import { useForm, useController, type SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { DialogTitle } from "@headlessui/react";
import { useTranslation } from "react-i18next";

import TextArea from "@/components/shadcn-studio/textarea/TextArea";
import ButtonRippleEffect from "@/components/shadcn-studio/button/ButtonRippleEffect";
import { useSpeakerStore } from "../../../features/speakers/store/speakerStore";
import ErrorMessage from "../../ErrorMessage";
import {
  createSpeakerSchema,
  editSpeakerSchema,
} from "../../../features/speakers/schemas/speakerSchema";
import type { CreateSpeakerFormValues } from "../../../features/speakers/schemas/speakerSchema";
import type {
  Speaker,
  AvatarContentType,
  VoiceContentType,
} from "../../../features/speakers/types/Speaker";
import { IconPhotoScan } from "@tabler/icons-react";
import InputStartIcon from "@/components/shadcn-studio/input/InputStartIcon";
import AudioRecorderInline from "../../../features/speakers/components/AudioRecorder";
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
    console.log("Audio guardado:", fileName);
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

      const speakerPayload = {
        name: data.name,
        personality: data.personality,
        avatar_file_key: avatarFileKey,
        voice_file_key: voiceFileKey,
        affinities_active: data.affinities_active ?? false,
      };

      const response = isEditing
        ? await editSpeaker(speaker.speaker_id, speakerPayload)
        : await createSpeaker(speakerPayload);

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
      <DialogTitle className="text-3xl sm:text-4xl font-heading font-bold text-text-primary uppercase mb-4">
        {t(isEditing ? "ephers.edit_epher" : "ephers.create_epher")}
      </DialogTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="border rounded p-2 flex flex-col gap-2 h-full">
          <label
            htmlFor={`profile-upload-${isEditing ? "edit" : "create"}`}
            className="cursor-pointer rounded bg-input overflow-hidden h-[220px] flex-shrink-0"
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
            placeholder={t("ephers.describe_epher_appearance")}
            className="w-full flex-1 resize-none bg-input my-1"
          />

          <ButtonRippleEffect
            text={t("ephers.generate_avatar")}
            type="button"
            disabled
            className="bg-primary py-2 rounded w-full"
          />
        </div>

        <div className="lg:col-span-2 flex flex-col gap-3">
          <div>
            <InputStartIcon
              placeholder={t("ephers.name")}
              {...register("name")}
              aria-invalid={errors.name ? "true" : "false"}
              className="bg-input"
            />
            <ErrorMessage message={errors.name?.message} />
          </div>

          <div>
            <TextArea
              placeholder={t("ephers.personality_description")}
              {...register("personality")}
              className="w-full min-h-[100px] resize-none bg-input"
              aria-invalid={errors.personality ? "true" : "false"}
            />
            <ErrorMessage message={errors.personality?.message} />
          </div>

          <AudioRecorderInline onAudioSave={handleAudioSave} />

          <div className="flex items-center gap-3">
            <Switch
              id="affinities-active"
              checked={affinitiesField.value}
              onCheckedChange={affinitiesField.onChange}
            />
            <label
              htmlFor="affinities-active"
              className="text-sm text-muted-foreground cursor-pointer"
            >
              Enable affinities
            </label>
          </div>

          {error && <ErrorMessage message={error} />}

          <div className="flex justify-end mt-auto">
            <ButtonRippleEffect
              text={
                isSubmitting
                  ? t(isEditing ? "saving..." : "creating...")
                  : t(isEditing ? "save_changes" : "ephers.confirm_epher")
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
