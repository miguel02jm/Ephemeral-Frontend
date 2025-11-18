import { useState } from "react";
import { useTranslation } from "react-i18next";
import PrimaryButton from "../../buttons/PrimaryButton";
import SecondaryButton from "../../buttons/SecondaryButton";
import { IconUpload, IconX } from "@tabler/icons-react";

interface AddDocumentFormProps {
  closeModal: () => void;
  goBack: () => void;
}

export default function AddDocumentForm({
  closeModal,
  goBack,
}: AddDocumentFormProps) {
  const { t } = useTranslation();
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async () => {
    if (!file) return;

    setIsProcessing(true);
    try {
      console.log("Adding document:", file.name);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      closeModal();
    } catch (error) {
      console.error("Error adding document:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-4xl text-text-primary font-secondary uppercase">
          {t("add_document") || "Add Document"}
        </h2>
        <button
          onClick={closeModal}
          className="p-2 hover:bg-bg-secondary rounded-lg transition-colors"
          aria-label="Close"
        >
          <IconX className="w-6 h-6 text-text-tertiary" />
        </button>
      </div>

      <div className="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center">
        <input
          type="file"
          id="document-upload"
          accept=".pdf,.doc,.docx,.txt"
          onChange={handleFileChange}
          className="hidden"
        />
        <label
          htmlFor="document-upload"
          className="cursor-pointer flex flex-col items-center gap-4"
        >
          <IconUpload className="w-12 h-12 text-text-tertiary" />
          <div>
            <p className="text-text-primary font-medium">
              {file
                ? file.name
                : t("click_to_upload") || "Click to upload document"}
            </p>
            <p className="text-sm text-text-tertiary mt-1">
              PDF, DOC, DOCX, TXT
            </p>
          </div>
        </label>
      </div>

      <div className="flex gap-3 justify-end">
        <PrimaryButton
          text={
            isProcessing
              ? t("processing") || "Processing..."
              : t("add") || "Add"
          }
          onClick={handleSubmit}
          className="px-6 py-2 bg-primary text-text-primary rounded hover:bg-primary/80 disabled:opacity-50"
          disabled={!file || isProcessing}
        />
      </div>
    </div>
  );
}
