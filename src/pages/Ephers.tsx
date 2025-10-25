import { useState } from "react";
import { useTranslation } from "react-i18next";

import EpherCard from "../components/cards/EpherCard";
import CreateEpherCard from "../components/cards/CreateEpherCard";
import profileRachel from "../assets/images/profile-rachel.jpg";
import profileStewart from "../assets/images/profile-stewart.jpg";
import EpherModal from "../components/modals/ephermodal/EpherModal";

type View = "create_epher";

export default function Ephers() {
  const { t } = useTranslation();

  const [isOpen, setIsOpen] = useState(false);
  const [modalView, setModalView] = useState<View>("create_epher");

  const openCreateEpher = () => {
    setModalView("create_epher");
    setIsOpen(true);
  };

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
    <div className="min-h-screen bg-bg-primary p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl text-text-primary font-secondary uppercase mb-2">
          {t("my_ephers")}
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ephers.map((epher, index) => (
            <EpherCard
              key={index}
              name={epher.name}
              age={epher.age}
              image={epher.image}
              personality={epher.personality}
            />
          ))}
          <CreateEpherCard onClick={openCreateEpher} />
        </div>
      </div>
      <EpherModal
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        initialView={modalView}
      />
    </div>
  );
}
