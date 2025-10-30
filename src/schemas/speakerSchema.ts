import * as yup from "yup";

export const createSpeakerSchema = yup.object({
  name: yup
    .string()
    .required("Name is required")
    .min(3, "At least 3 characters"),
  personality: yup
    .string()
    .required()
    .max(250, "You exceeded the 250 characters"),
  profilePicture: yup.mixed<File>().nullable().optional(),
});

export type CreateSpeakerFormValues = yup.InferType<typeof createSpeakerSchema>;

export const editSpeakerSchema = createSpeakerSchema;
export type EditSpeakerFormValues = CreateSpeakerFormValues;
