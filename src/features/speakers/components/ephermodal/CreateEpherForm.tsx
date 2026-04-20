import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { DialogTitle } from "@headlessui/react";
import { motion } from "motion/react";

import ButtonRippleEffect from "@/components/shadcn-studio/button/ButtonRippleEffect";
import InputStartIcon from "@/components/shadcn-studio/input/InputStartIcon";
import InputFile from "@/components/shadcn-studio/input/inputFile";
import ErrorMessage from "@/components/ErrorMessage";
import SwitchSquare from "@/components/shadcn-studio/switch/switch-14";

import {
  createSpeakerSchema,
  type CreateSpeakerFormInput,
  type CreateSpeakerFormValues,
} from "../../schemas/speakerSchema";

import {
  useCreateSpeakerMutation,
  useEditSpeakerMutation,
  useSpeakerUploadUrlMutation,
} from "../../api/speakerMutations";

import type { Speaker } from "../../types/Speaker";

interface CreateEpherFormProps {
  closeModal: () => void;
  speaker?: Speaker | null;
}

export default function EpherForm({ closeModal, speaker }: CreateEpherFormProps) {
  const [error, setError] = useState<string | null>(null);

  const createSpeakerMutation = useCreateSpeakerMutation();
  const editSpeakerMutation = useEditSpeakerMutation();
  const uploadUrlMutation = useSpeakerUploadUrlMutation();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CreateSpeakerFormInput, unknown, CreateSpeakerFormValues>({
    resolver: zodResolver(createSpeakerSchema),
    mode: "onSubmit",
    defaultValues: {
      name: speaker?.name ?? "",
      personality: speaker?.personality ?? "",
      avatar: undefined,
      avatar_prompt: undefined,
      voice: undefined,
      include_shared_sources: true,
    },
  });

  const isShared = watch("include_shared_sources") ?? true;

  const inputClassName =
    "h-10 rounded-none border-retro-ink/20 bg-retro-canvas/70 text-retro-ink placeholder:text-retro-ink/40 focus-visible:border-retro-ink/50 focus-visible:ring-retro-ink/20";
  const labelClassName =
    "block font-mono text-[11px] font-bold tracking-[0.16em] uppercase text-retro-ink/70";

  const handleFileChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (file) {
      setValue(field as any, file, { shouldValidate: true });
    }
  };

  const uploadFileToR2 = async (file: File): Promise<string> => {
    const presignResponse = await uploadUrlMutation.mutateAsync(file.type);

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
      let avatar_key: string | undefined = undefined;
      let voice_key: string | undefined = undefined;

      if (data.avatar instanceof File) {
        avatar_key = await uploadFileToR2(data.avatar as File);
      }
      if (data.voice instanceof File) {
        voice_key = await uploadFileToR2(data.voice as File);
      }

      const payload = {
        name: data.name,
        personality: data.personality,
        avatar_file_key: avatar_key,
        voice_file_key: voice_key,
        include_shared_sources: data.include_shared_sources,
      } as any;

      if (speaker) {
        await editSpeakerMutation.mutateAsync({ speakerId: speaker.speaker_id, payload });
      } else {
        await createSpeakerMutation.mutateAsync(payload);
      }

      closeModal();
    } catch (err: any) {
      setError(err.message || "An unexpected error happened.");
    }
  };

  return (
    <div>
      <div className="p-6">
        <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
          <div className="flex items-center gap-3">
            <DialogTitle className="font-heading text-5xl font-black leading-none tracking-widest uppercase text-retro-ink">
              {speaker ? "Edit Epher" : "Create Epher"}
            </DialogTitle>
          </div>

          <p className="-mt-2 font-mono text-xs uppercase tracking-[0.12em] text-retro-ink/60">
            {speaker ? `Editing ${speaker.name}` : "Create a new epher"}
          </p>

          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label className={labelClassName}>Name</label>
              <InputStartIcon id="speaker-name" placeholder="Name" {...register("name")} className={inputClassName} />
              {errors.name && <ErrorMessage message={errors.name.message!} />}
            </div>

            <div className="flex flex-col gap-1">
              <label className={labelClassName}>Personality</label>
              <InputStartIcon id="speaker-personality" placeholder="Short description" {...register("personality")} className={inputClassName} />
              {errors.personality && <ErrorMessage message={errors.personality.message!} />}
            </div>

            <div className="flex flex-col gap-1">
              <label className={labelClassName}>Avatar</label>
              <InputFile id="speaker-avatar" accept="image/*" onChange={handleFileChange("avatar")} className={inputClassName} />
            </div>

            <div className="flex flex-col gap-1">
              <label className={labelClassName}>Voice (wav/mp3)</label>
              <InputFile id="speaker-voice" accept="audio/*" onChange={handleFileChange("voice")} className={inputClassName} />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <SwitchSquare checked={isShared} onCheckedChange={(val) => setValue("include_shared_sources", val, { shouldValidate: false })} aria-label="Include shared sources" />
            <label className="cursor-pointer select-none font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-retro-ink/75">Include shared sources</label>
          </div>

          {error && <ErrorMessage message={error} />}

          <div className="flex justify-end gap-2 mt-2">
            <ButtonRippleEffect text={isSubmitting ? "Saving..." : speaker ? "Save" : "Create"} size="sm" type="submit" disabled={isSubmitting} className="h-12 rounded-none border border-retro-ink bg-retro-ink px-6 font-heading text-sm font-black uppercase tracking-[0.14em] text-retro-canvas hover:bg-retro-ink/90 hover:text-retro-canvas" />
          </div>
        </form>
      </div>
    </div>
  );
}
