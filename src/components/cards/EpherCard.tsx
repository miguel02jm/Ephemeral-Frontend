import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { IconDotsVertical, IconMicrophone } from "@tabler/icons-react";

import { MenuItem, HoveredLink } from "../DropdownMenu";
import { IconTrash, IconPencil } from "@tabler/icons-react";

interface ProfileCardProps {
  name: string;
  age: number;
  image: string;
  personality: string;
}

export default function EpherCard({
  name,
  age,
  image,
  personality,
}: ProfileCardProps) {
  const { t } = useTranslation();

  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const audioBarHeights = useMemo(
    () => Array.from({ length: 40 }).map(() => Math.random() * 100),
    []
  );

  return (
    <motion.div
      className="relative overflow-hidden bg-bg-secondary border border-transparent rounded-xl"
      whileHover={{
        scale: 1.02,
        boxShadow: "0 0 10px var(--primary)",
        borderColor: "var(--primary)",
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
    >
      <div className="relative">
        <img
          src={image}
          alt={name}
          className="w-full aspect-square object-cover"
        />

        <div className="absolute top-0 right-0 p-2 z-20">
          <MenuItem
            setActive={setActiveMenu}
            active={activeMenu}
            itemKey="user"
            trigger={
              <button className="p-2 rounded-full hover:bg-bg-secondary">
                <IconDotsVertical className="h-5 w-5 text-text-primary" />
              </button>
            }
          >
            <div className="flex flex-col space-y-2">
              <HoveredLink className="flex items-center gap-2">
                <IconPencil />
                {t("edit_epher")}
              </HoveredLink>
              <HoveredLink className="flex items-center gap-2">
                <IconTrash />
                {t("delete_epher")}
              </HoveredLink>
            </div>
          </MenuItem>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-4">
          <h3 className="text-xl font-semibold font-primary text-text-primary">
            {name}
          </h3>
          <p className="text-sm font-primary text-text-tertiary">
            {age} {t("years_old")}
          </p>
        </div>

        <div className="mb-4 flex items-center gap-3 rounded-lg border border-primary/40 bg-bg-primary p-3">
          <IconMicrophone className="h-5 w-5 text-primary" />
          <div className="flex-1 flex items-center gap-1 h-8">
            {audioBarHeights.map((height, i) => (
              <div
                key={i}
                className="flex-1 bg-primary/60 rounded-full"
                style={{
                  height: `${height}%`,
                  minHeight: "20%",
                }}
              />
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-bg-primary p-2">
          <h4 className="text-md font-semibold mb-2 text-text-primary font-primary">
            {t("personality")}
          </h4>
          <p className="text-text-primary font-primary">{personality}</p>
        </div>
      </div>
    </motion.div>
  );
}
