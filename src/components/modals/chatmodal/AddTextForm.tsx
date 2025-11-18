import { useState } from "react";
import { useTranslation } from "react-i18next";
import PrimaryTextarea from "../../inputs/PrimaryTextArea";
import PrimaryButton from "../../buttons/PrimaryButton";
import SecondaryButton from "../../buttons/SecondaryButton";
import { IconX } from "@tabler/icons-react";

interface AddTextFormProps {
  closeModal: () => void;
  goBack: () => void;
}

export default function AddTextForm({ closeModal, goBack }: AddTextFormProps) {
  const { t } = useTranslation();
  const [text, setText] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async () => {
    if (!text.trim()) return;

    setIsProcessing(true);
    try {
      console.log("Adding text source:", text);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      closeModal();
    } catch (error) {
      console.error("Error adding text:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-4xl text-text-primary font-secondary uppercase">
          {t("add_text") || "Add Text"}
        </h2>
        <button
          onClick={closeModal}
          className="p-2 hover:bg-bg-secondary rounded-lg transition-colors"
          aria-label="Close"
        >
          <IconX className="w-6 h-6 text-text-tertiary" />
        </button>
      </div>

      <PrimaryTextarea
        value={text}
        onChange={(e: any) => setText(e.target.value)}
        placeholder={t("enter_text_placeholder") || "Enter your text here..."}
        rows={10}
        className="w-full"
      />

      <div className="flex gap-3 justify-end">
        <PrimaryButton
          text={
            isProcessing
              ? t("processing") || "Processing..."
              : t("add") || "Add"
          }
          onClick={handleSubmit}
          className="px-6 py-2 bg-primary text-text-primary rounded hover:bg-primary/80 disabled:opacity-50"
          disabled={!text.trim() || isProcessing}
        />
      </div>
    </div>
  );
}
