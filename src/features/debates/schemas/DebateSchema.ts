import * as yup from "yup";

// Schema para el formulario (frontend)
export const createSourceSchema = yup.object({
  source_name: yup.string().required("Source name is required"),
  sourceFile: yup
    .mixed<File>()
    .required("File is required")
    .test("fileSize", "File is too large (max 10MB)", (value) => {
      if (!value) return false;
      return value.size <= 10 * 1024 * 1024; // 10MB
    })
    .test("fileType", "Only PDF, DOC, DOCX, TXT files are allowed", (value) => {
      if (!value) return false;
      const allowedTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "text/plain",
      ];
      return allowedTypes.includes(value.type);
    }),
});

export type CreateSourceFormValues = yup.InferType<typeof createSourceSchema>;
