import * as yup from "yup";

export const createSpeakerSchema = yup.object({
  name: yup
    .string()
    .required("Name is required")
    .min(3, "At least 3 characters")
    .max(30, "Maximum 30 characters"),
  personality: yup
    .string()
    .required("Personality is required")
    .max(250, "You exceeded the 250 characters"),
  avatar: yup.mixed<File>().nullable().optional(),
  voice: yup.mixed<File>().nullable().optional(),
  affinities_active: yup.boolean().required().default(false),
});

export type CreateSpeakerFormValues = yup.InferType<typeof createSpeakerSchema>;

export const editSpeakerSchema = createSpeakerSchema;

export type EditSpeakerFormValues = CreateSpeakerFormValues;
