import { z } from "zod";

const ALLOWED_TYPES = ["application/pdf"];
const MAX_FILE_SIZE = 10 * 1024 * 1024;

export const createSourceSchema = z.object({
  name: z
    .string()
    .min(1, "Document name is required")
    .max(100, "Name must be at most 100 characters"),
  sourceFile: z
    .instanceof(File, { message: "A file is required" })
    .refine((file) => ALLOWED_TYPES.includes(file.type), {
      message: "Only PDF files are allowed",
    })
    .refine((file) => file.size <= MAX_FILE_SIZE, {
      message: "File must be smaller than 10 MB",
    }),
  is_shared: z.boolean().default(false),
});

export type CreateSourceFormInput = z.input<typeof createSourceSchema>;
export type CreateSourceFormValues = z.output<typeof createSourceSchema>;
