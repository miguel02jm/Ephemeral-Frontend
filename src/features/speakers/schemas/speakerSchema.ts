import { z } from "zod";

export const createSpeakerSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .min(3, "At least 3 characters")
    .max(30, "Maximum 30 characters"),
  personality: z
    .string()
    .min(1, "Personality is required")
    .max(250, "You exceeded the 250 characters"),
  avatar: z.instanceof(File).nullable().optional(),
  avatar_prompt: z.string().max(600, "Maximum 600 characters").optional(),
  voice: z.instanceof(File).nullable().optional(),
  audio_language: z.enum(["en", "es"], {
    errorMap: () => ({ message: "Please select a language" }),
  }),
  include_shared_sources: z.boolean().default(true),
});

export type CreateSpeakerFormInput = z.input<typeof createSpeakerSchema>;
export type CreateSpeakerFormValues = z.output<typeof createSpeakerSchema>;

export const editSpeakerSchema = createSpeakerSchema;

export type EditSpeakerFormInput = CreateSpeakerFormInput;
export type EditSpeakerFormValues = CreateSpeakerFormValues;
