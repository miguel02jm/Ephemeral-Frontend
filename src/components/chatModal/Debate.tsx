import profileRachel from "../assets/images/profile-rachel.jpg";
import profileStewart from "../assets/images/profile-stewart.jpg";

import { IconArrowBackUp, IconPlayerPause } from "@tabler/icons-react";
import ButtonRippleEffect from "../shadcn-studio/button/ButtonRippleEffect";
import { useTranslation } from "react-i18next";

export default function Debate() {
  const { t } = useTranslation();

  const ephers = [
    {
      name: "Rachel",
      age: 31,
      image: profileRachel,
      personality:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Nisl tincidunt eget nullam non. Commodo odio aenean sed adipiscing diam donec",
    },
    {
      name: "Stewart",
      age: 43,
      image: profileStewart,
      personality:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Nisl tincidunt eget nullam non. Commodo odio aenean sed adipiscing diam donec",
    },
  ];

  return (
    <>
      <div className="flex flex-col sm:flex-row justify-center gap-8 sm:gap-12 md:gap-20 mb-4">
        {ephers.map((epher, index) => (
          <div key={index} className="flex flex-col items-center text-center">
            <img
              src={epher.image}
              alt={epher.name}
              className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 object-cover rounded-full border border-primary shadow-md"
            />
            <p className="mt-2 text-text-primary font-primary text-sm sm:text-base">
              {epher.name}
            </p>
          </div>
        ))}
      </div>

      {/* Podcast controls (sin cambios) */}
      <div className="flex w-full justify-center">
        <div className="flex flex-col items-center py-2">
          <div className="flex pb-2 sm:pb-4 gap-2">
            <IconArrowBackUp className="w-5 h-5 sm:w-6 sm:h-6" />
            <IconPlayerPause className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <ButtonRippleEffect
            className="bg-primary text-text-secondary font-bold px-3 py-1 rounded text-sm sm:text-base"
            text={t("publish_podcast")}
          />
        </div>
      </div>
    </>
  );
}
