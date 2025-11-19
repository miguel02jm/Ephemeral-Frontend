import { useState } from "react";
import { useTranslation } from "react-i18next";

import ButtonRippleEffect from "@/components/shadcn-studio/button/ButtonRippleEffect";
import { IconX } from "@tabler/icons-react";
import InputStartIcon from "@/components/shadcn-studio/input/InputStartIcon";

interface AddYoutubeFormProps {
  closeModal: () => void;
  goBack: () => void;
}

export default function AddYoutubeForm({
  closeModal,
  goBack,
}: AddYoutubeFormProps) {
  const { t } = useTranslation();
  const [url, setUrl] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async () => {
    if (!url.trim()) return;

    setIsProcessing(true);
    try {
      console.log("Adding YouTube source:", url);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      closeModal();
    } catch (error) {
      console.error("Error adding YouTube link:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-4xl text-text-primary font-secondary uppercase">
          {t("add_youtube") || "Add YouTube Link"}
        </h2>
        <button
          onClick={closeModal}
          className="p-2 hover:bg-bg-secondary rounded-lg transition-colors"
          aria-label="Close"
        >
          <IconX className="w-6 h-6 text-text-tertiary" />
        </button>
      </div>

      <InputStartIcon
        type="url"
        value={url}
        onChange={(e: any) => setUrl(e.target.value)}
        placeholder="https://www.youtube.com/watch?v=..."
        className="w-full"
      />

      <div className="flex gap-3 justify-end">
        <ButtonRippleEffect
          text={
            isProcessing
              ? t("processing") || "Processing..."
              : t("add") || "Add"
          }
          onClick={handleSubmit}
          className="px-6 py-2 bg-primary text-text-primary rounded hover:bg-primary/80 disabled:opacity-50"
          disabled={!url.trim() || isProcessing}
        />
      </div>
    </div>
  );
}
