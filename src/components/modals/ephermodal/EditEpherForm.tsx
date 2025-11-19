import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { DialogTitle } from "@headlessui/react";
import { Mic } from "lucide-react";
import { useTranslation } from "react-i18next";

import TextArea from "@/components/shadcn-studio/textarea/TextArea";
import ButtonRippleEffect from "@/components/shadcn-studio/button/ButtonRippleEffect";
import { useSpeakerStore } from "../../../stores/speakerStore";
import ErrorMessage from "../../ErrorMessage";
import { editSpeakerSchema } from "../../../schemas/speakerSchema";
import type { EditSpeakerFormValues } from "../../../schemas/speakerSchema";
import type { Speaker } from "../../../types/Speaker";
import { IconPhotoScan } from "@tabler/icons-react";
import InputStartIcon from "@/components/shadcn-studio/input/InputStartIcon";

interface EditEpherProps {
  closeModal: () => void;
  speaker: Speaker; // <-- 2. RECIBE EL SPEAKER A EDITAR
}

export default function EditEpherForm({ closeModal, speaker }: EditEpherProps) {
  const { t } = useTranslation();

  const [error, setError] = useState<string | null>(null);

  const [profilePreview, setProfilePreview] = useState<string | null>(
    speaker.profile_image || null
  );

  const editSpeaker = useSpeakerStore((state) => state.editSpeaker);
  const getPresignedUploadUrl = useSpeakerStore(
    (state) => state.getPresignedUploadUrl
  );

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<EditSpeakerFormValues>({
    resolver: yupResolver(editSpeakerSchema) as any,
    mode: "onSubmit",
    defaultValues: {
      name: speaker.name || "",
      personality: speaker.personality || "",
      profilePicture: null,
    },
  });

  const handleProfileImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setValue("profilePicture", file, { shouldValidate: true });

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setProfilePreview(reader.result as string);
      reader.readAsDataURL(file);
    } else {
      setProfilePreview(speaker.profile_image || null);
    }
  };

  const onSubmit: SubmitHandler<EditSpeakerFormValues> = async (data) => {
    setError(null);
    let finalFileKey: string | null = speaker.profile_image_key || null;

    try {
      if (data.profilePicture) {
        const file = data.profilePicture;

        const presignResponse = await getPresignedUploadUrl(file.type);

        const s3Response = await fetch(presignResponse.upload_url, {
          method: "PUT",
          headers: { "Content-Type": file.type },
          body: file,
        });

        if (!s3Response.ok) {
          throw new Error("Error al subir la nueva imagen.");
        }

        finalFileKey = presignResponse.file_key;
      }

      const speakerPayload = {
        name: data.name,
        personality: data.personality,
        profile_image_key: finalFileKey,
      };

      const response = await editSpeaker(speaker.speaker_id, speakerPayload);
      if (!response.success) {
        throw new Error(response.error || "Error updating the speaker");
      }
      closeModal();
    } catch (err: any) {
      setError(err.message || "An unexpected error happened.");
    }
  };

  return (
    <form className="flex flex-col" onSubmit={handleSubmit(onSubmit)}>
      <DialogTitle className="text-3xl sm:text-4xl font-secondary font-bold text-text-primary uppercase mb-6">
        {t("edit_epher")}
      </DialogTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Left Panel */}
        <div className="border border-primary rounded-lg p-5 flex flex-col">
          <h2 className="font-semibold mb-3 text-text-primary font-primary text-lg">
            {t("aspect")}
          </h2>

          <label
            htmlFor="profile-upload-edit" // <-- ID único
            className="cursor-pointer border border-dashed border-text-tertiary rounded-lg 
                       bg-bg-secondary/30 overflow-hidden h-[280px]"
          >
            {profilePreview ? (
              <img
                src={profilePreview}
                alt="Profile Preview"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <IconPhotoScan
                  stroke={1}
                  className="h-24 w-24 text-text-tertiary opacity-70"
                />
              </div>
            )}
          </label>
          <input
            id="profile-upload-edit" // <-- ID único
            type="file"
            accept="image/*"
            onChange={handleProfileImageUpload}
            className="hidden"
          />
          <ErrorMessage message={errors.profilePicture?.message} />

          <ButtonRippleEffect
            text={t("generate_avatar")}
            type="button"
            disabled
            className="bg-primary text-text-primary font-bold py-3 rounded w-full mt-5"
          />
        </div>

        {/* Right Panel */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div>
            <InputStartIcon
              placeholder={t("name")}
              {...register("name")}
              aria-invalid={errors.name ? "true" : "false"}
            />
            <ErrorMessage message={errors.name?.message} />
          </div>
          <div>
            <TextArea
              placeholder={t("personality_description")}
              {...register("personality")}
              className="w-full min-h-[140px] md:min-h-[160px] resize-none"
              aria-invalid={errors.personality ? "true" : "false"}
            />
            <ErrorMessage message={errors.personality?.message} />
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              className="h-14 w-14 rounded-full border-2 border-primary hover:bg-primary/10 flex items-center justify-center transition"
            >
              <Mic className="h-7 w-7 text-primary" />
            </button>
          </div>
        </div>
      </div>

      {error && <ErrorMessage message={error} />}

      <ButtonRippleEffect
        text={isSubmitting ? t("saving...") : t("save_changes")}
        type="submit"
        disabled={isSubmitting}
        className="w-full max-w-md mx-auto bg-primary rounded text-text-primary font-primary font-semibold py-4"
      />
    </form>
  );
}
