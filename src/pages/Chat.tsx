import { useState, useRef } from "react";
import Messages, { type Message } from "../components/Messages/Messages";
import SecondaryInput from "../components/inputs/SecondaryInput";
import profileRachel from "../assets/images/profile-rachel.jpg";
import profileStewart from "../assets/images/profile-stewart.jpg";
import Divider from "../components/Divider";
import { IconArrowBackUp, IconPlayerPause } from "@tabler/icons-react";
import PrimaryButton from "../components/buttons/PrimaryButton";
import { useTranslation } from "react-i18next";

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const containerRef = useRef<HTMLDivElement | null>(null);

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
    <div className="min-h-screen bg-bg-primary p-3 sm:p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Título responsive */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl text-text-primary font-secondary uppercase mb-2 text-center md:text-left">
          DEBATE
        </h1>

        {/* Ephers - responsive grid */}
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

        {/* Podcast controls */}
        <div className="flex w-full justify-center">
          <div className="flex flex-col items-center py-2">
            <div className="flex pb-2 sm:pb-4 gap-2">
              <IconArrowBackUp className="w-5 h-5 sm:w-6 sm:h-6" />
              <IconPlayerPause className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <PrimaryButton
              className="bg-primary text-text-secondary font-bold px-3 py-1 rounded text-sm sm:text-base"
              text={t("publish_podcast")}
            />
          </div>
        </div>

        <Divider />

        {/* Layout responsive - columna única en móvil, dos columnas en desktop */}
        <div className="flex flex-col lg:flex-row gap-4 w-full">
          {/* Columna principal - Chat */}
          <div className="w-full lg:w-3/4">
            <div className="bg-bg-secondary rounded h-96 sm:h-[28rem] md:h-[32rem] lg:h-200 flex flex-col">
              {/* Contenido que crece desde arriba */}
              <div className="flex-1 overflow-auto p-2 sm:p-3 md:p-4">
                <p className="text-text-primary text-sm sm:text-base">
                  Contenido que se posiciona desde arriba
                </p>
              </div>

              {/* Input pegado abajo */}
              <div className="p-2 sm:p-3 md:p-4">
                <SecondaryInput
                  messages={messages}
                  setMessages={setMessages}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          {/* Columna derecha - Sidebar */}
          <div className="w-full lg:w-1/4">
            <div className="bg-bg-secondary rounded h-64 sm:h-80 lg:h-200 flex items-center justify-center">
              <p className="text-text-primary text-sm sm:text-base">Hello</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
