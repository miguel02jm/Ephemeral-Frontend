import * as yup from "yup";

const ALLOWED_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/plain",
];
const MAX_FILE_SIZE = 10 * 1024 * 1024;

export const createSourceSchema = yup.object({
  name: yup
    .string()
    .required("Document name is required")
    .min(1)
    .max(100, "Name must be at most 100 characters"),
  sourceFile: yup
    .mixed<File>()
    .required("A file is required")
    .test("fileType", "Only PDF, DOC, DOCX or TXT files are allowed", (val) => {
      if (!val) return false;
      return ALLOWED_TYPES.includes((val as File).type);
    })
    .test("fileSize", "File must be smaller than 10 MB", (val) => {
      if (!val) return false;
      return (val as File).size <= MAX_FILE_SIZE;
    }),
  is_shared: yup.boolean().required().default(false),
});

export type CreateSourceFormValues = yup.InferType<typeof createSourceSchema>;
