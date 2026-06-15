import { z } from "zod";

const ALLOWED_TYPES = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/markdown",
  "text/plain",
];
const MAX_FILE_SIZE = 100 * 1024 * 1024;

export const createSourceSchema = z.object({
  name: z
    .string()
    .min(1, "Document name is required")
    .max(100, "Name must be at most 100 characters"),
  sourceFile: z
    .instanceof(File, { message: "A file is required" })
    .refine((file) => ALLOWED_TYPES.includes(file.type), {
      message: "Only PDF, DOCX, Markdown, and TXT files are allowed",
    })
    .refine((file) => file.size <= MAX_FILE_SIZE, {
      message: "File must be smaller than 100 MB",
    }),
  is_shared: z.boolean().default(false),
});

export type CreateSourceFormInput = z.input<typeof createSourceSchema>;
export type CreateSourceFormValues = z.output<typeof createSourceSchema>;

export const remoteSourceSchema = z.object({
  url: z.string().url("Must be a valid URL").max(2048, "URL is too long"),
  name: z
    .string()
    .min(1, "Source name is required")
    .max(100, "Name must be at most 100 characters"),
  is_shared: z.boolean().default(false),
  speaker_id: z.string().nullable().optional(),
});

export type RemoteSourceFormInput = z.input<typeof remoteSourceSchema>;
export type RemoteSourceFormValues = z.output<typeof remoteSourceSchema>;
