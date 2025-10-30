import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { DialogTitle } from "@headlessui/react";
import { Mic } from "lucide-react";
import { IconPhotoScan } from "@tabler/icons-react";
import { useTranslation } from "react-i18next";
import PrimaryTextarea from "../../inputs/PrimaryTextArea";
import PrimaryButton from "../../buttons/PrimaryButton";
import PrimaryInput from "../../inputs/PrimaryInput";
import { useSpeakerStore } from "../../../stores/speakerStore";
import ErrorMessage from "../../ErrorMessage";
import { editSpeakerSchema } from "../../../schemas/speakerSchema";
import type { EditSpeakerFormValues } from "../../../schemas/speakerSchema";

// --- (Asegúrate de importar tu tipo Speaker) ---
import type { Speaker } from "../../../types/Speaker";

// (Asumo que esta es la URL base de tu API)
const API_BASE_URL = "http://localhost:8000";

interface EditEpherProps {
  closeModal: () => void;
  speaker: Speaker; // <-- 2. RECIBE EL SPEAKER A EDITAR
}

export default function EditEpherForm({ closeModal, speaker }: EditEpherProps) {
  const { t } = useTranslation();

  const [error, setError] = useState<string | null>(null);

  // --- 3. ESTADO INICIAL (pre-poblado) ---
  const [profilePreview, setProfilePreview] = useState<string | null>(
    speaker.profile_image ? `${API_BASE_URL}/${speaker.profile_image}` : null
  );

  // --- 4. HOOK DE ZUSTAND (edit) ---
  const editSpeaker = useSpeakerStore((state) => state.editSpeaker);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<EditSpeakerFormValues>({
    resolver: yupResolver(editSpeakerSchema) as any, // (Si te da error, usa 'as any')
    mode: "onSubmit",
    // --- 5. VALORES POR DEFECTO (pre-poblados) ---
    defaultValues: {
      name: speaker.name || "",
      personality: speaker.personality || "",
      profilePicture: null, // El input de archivo siempre empieza en null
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
      // Si el usuario cancela, vuelve a la imagen original del speaker
      setProfilePreview(
        speaker.profile_image
          ? `${API_BASE_URL}/${speaker.profile_image}`
          : null
      );
    }
  };

  // --- 6. LÓGICA DE SUBMIT (edit) ---
  const onSubmit: SubmitHandler<EditSpeakerFormValues> = async (data) => {
    setError(null);

    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("personality", data.personality);

    // Solo añade la imagen si el usuario ha subido una nueva
    if (data.profilePicture) {
      formData.append("profilePicture", data.profilePicture);
    }

    try {
      // Llama a editSpeaker con el ID
      const response = await editSpeaker(speaker.speaker_id, formData);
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

          <PrimaryButton
            text={t("generate_avatar")}
            type="button"
            disabled
            className="bg-primary text-text-primary font-bold py-3 rounded w-full mt-5"
          />
        </div>

        {/* Right Panel */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div>
            <PrimaryInput
              placeholder={t("name")}
              {...register("name")}
              aria-invalid={errors.name ? "true" : "false"}
            />
            <ErrorMessage message={errors.name?.message} />
          </div>
          <div>
            <PrimaryTextarea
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

      <PrimaryButton
        text={isSubmitting ? t("saving...") : t("save_changes")}
        type="submit"
        disabled={isSubmitting}
        className="w-full max-w-md mx-auto bg-primary rounded text-text-primary font-primary font-semibold py-4"
      />
    </form>
  );
}
