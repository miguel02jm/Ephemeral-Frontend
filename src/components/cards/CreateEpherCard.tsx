import { motion } from "framer-motion";
import { IconCirclePlus } from "@tabler/icons-react";
import { useTranslation } from "react-i18next";

interface CreateEpherProps {
  onClick: () => void;
}

const CreateCard = ({ onClick }: CreateEpherProps) => {
  const { t } = useTranslation();

  return (
    <motion.div
      onClick={onClick}
      className="relative rounded-xl border-3 border-dashed border-text-tertiary bg-bg-secondary cursor-pointer flex items-center justify-center min-h-[500px]"
      whileHover={{
        scale: 1.02,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
    >
      <div className="flex flex-col items-center gap-4 p-8 text-center">
        <div>
          <IconCirclePlus stroke={1} className="h-36 w-36 text-text-tertiary" />
        </div>
        <p className="text-xl text-text-tertiary font-primary">
          {t("create_epher")}
        </p>
      </div>
    </motion.div>
  );
};

export default CreateCard;
