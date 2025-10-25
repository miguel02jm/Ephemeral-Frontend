import { DialogTitle } from "@headlessui/react";
import { Mic } from "lucide-react";
import { IconPhotoScan } from "@tabler/icons-react";
import { useTranslation } from "react-i18next";
import PrimaryTextarea from "../../inputs/PrimaryTextArea";
import PrimaryButton from "../../buttons/PrimaryButton";
import PrimaryInput from "../../inputs/PrimaryInput";

interface CreateEpherProps {
  closeModal: () => void;
}

export default function CreateEpherForm({ closeModal }: CreateEpherProps) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col">
      <DialogTitle className="text-3xl sm:text-4xl font-secondary font-bold text-text-primary uppercase mb-6">
        {t("create_epher")}
      </DialogTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Left Panel */}
        <div className="border border-primary rounded-lg p-5 flex flex-col">
          <h2 className="font-semibold mb-3 text-text-primary font-primary text-lg">
            {t("aspect")}
          </h2>

          <div className="border border-dashed border-text-tertiary rounded-lg mb-5 flex items-center justify-center min-h-[280px] bg-bg-secondary/30">
            <IconPhotoScan
              stroke={1}
              className="h-24 w-24 text-text-tertiary opacity-70"
            />
          </div>

          <PrimaryTextarea
            placeholder={t("aspect_description")}
            className="w-full min-h-[120px] mb-5 resize-none"
          />

          <PrimaryButton
            text={t("generate_avatar")}
            type="submit"
            className="bg-primary text-text-primary font-bold py-3 rounded w-full"
          />
        </div>

        {/* Right Panel */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <PrimaryInput placeholder={t("name")} />

          <PrimaryTextarea
            placeholder={t("personality_description")}
            className="w-full min-h-[140px] md:min-h-[160px] resize-none"
          />

          <div className="flex justify-end">
            <button className="h-14 w-14 rounded-full border-2 border-primary hover:bg-primary/10 flex items-center justify-center transition">
              <Mic className="h-7 w-7 text-primary" />
            </button>
          </div>
        </div>
      </div>

      <PrimaryButton
        text={t("confirm_epher")}
        className="w-full max-w-md mx-auto bg-primary rounded text-text-primary font-primary font-semibold py-4"
      />
    </div>
  );
}
