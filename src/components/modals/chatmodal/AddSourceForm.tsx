import { useTranslation } from "react-i18next";
import ButtonRippleEffect from "@/components/shadcn-studio/button/ButtonRippleEffect";
import {
  IconMessageCircle,
  IconBrandYoutube,
  IconFileText,
  IconPhoto,
  IconX,
} from "@tabler/icons-react";

interface AddSourceFormProps {
  closeModal: () => void;
  setView: (view: any) => void;
}

export default function AddSourceForm({
  closeModal,
  setView,
}: AddSourceFormProps) {
  const { t } = useTranslation();

  const options = [
    {
      type: "addText",
      label: t("add_text") || "Add Text",
      icon: <IconMessageCircle className="w-6 h-6" />,
    },
    {
      type: "addYoutube",
      label: t("add_youtube") || "Add YouTube Link",
      icon: <IconBrandYoutube className="w-6 h-6" />,
    },
    {
      type: "addDocument",
      label: t("add_document") || "Add Document",
      icon: <IconFileText className="w-6 h-6" />,
    },
    {
      type: "addImage",
      label: t("add_image") || "Add Image",
      icon: <IconPhoto className="w-6 h-6" />,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-4xl text-text-primary font-secondary uppercase">
          {t("add_source") || "Add New Source"}
        </h2>
        <button
          onClick={closeModal}
          className="p-2 hover:bg-bg-secondary rounded-lg transition-colors"
          aria-label="Close"
        >
          <IconX className="w-6 h-6 text-text-tertiary" />
        </button>
      </div>

      <div className="flex flex-col gap-4">
        {options.map((option) => (
          <ButtonRippleEffect
            key={option.type}
            text={option.label}
            icon={option.icon}
            onClick={() => setView({ type: option.type })}
            className="w-full justify-start text-lg py-4"
          />
        ))}
      </div>
    </div>
  );
}
