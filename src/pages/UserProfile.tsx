import { useTranslation } from "react-i18next";
import { useState } from "react";

import Divider from "../components/Divider";
import ButtonRippleEffect from "@/components/shadcn-studio/button/ButtonRippleEffect";
import { useUserStore } from "../stores/userStore";
import ProfilePicture from "../components/ProfilePicture";
import { IconMoodSad } from "@tabler/icons-react";
import UserModal from "../components/modals/usermodal/UserModal";
import HeaderPicture from "../components/HeaderPicture";
import IconButtonSoft from "@/components/shadcn-studio/button/IconButtonSoft";
import { IconPencil } from "@tabler/icons-react";
import { IconLogout2 } from "@tabler/icons-react";
import { useAuthStore } from "../stores/authStore";

interface userProfileProps {
  name?: string;
  imageUrl?: string;
}

type View = "edit_profile" | "delete_account";

const EpherProfile = ({ name, imageUrl }: userProfileProps) => (
  <div className="flex flex-col items-center space-y-2">
    <img
      src={imageUrl}
      alt={name}
      className="w-16 h-16 rounded-full object-cover border-2 border-gray-700"
    />
    <span className="font-primary text-text-primary text-md">{name}</span>
  </div>
);

export default function UserProfile() {
  const user = useUserStore((state) => state.user);
  const [isOpen, setIsOpen] = useState(false);
  const logout = useAuthStore((state) => state.logout);

  const [modalView, setModalView] = useState<View>("edit_profile");

  const openEditProfile = () => {
    setModalView("edit_profile");
    setIsOpen(true);
  };

  const openDeleteAccount = () => {
    setModalView("delete_account");
    setIsOpen(true);
  };

  const handleLogout = async () => {
    const result = await logout();
    if (!result.success) {
      console.error("Logout error:", result.error);
    }
  };

  const { t } = useTranslation();

  return (
    <div className="bg-bg-primary min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl text-text-primary font-secondary uppercase mb-2">
          {t("my_profile")}
        </h1>

        <div className="bg-bg-primary rounded overflow-hidden">
          <div className="relative">
            <HeaderPicture imgClassName="w-full h-42 md:h-42 object-cover"></HeaderPicture>
            <div className="absolute top-4 sm:-bottom-16 sm:top-auto right-2 md:right-2 flex flex-col sm:flex-row gap-3">
              <IconButtonSoft
                icon={IconPencil}
                srText="Edit Profile"
                colorClasses="bg-primary/50 text-text-primary hover:bg-primary/80"
                onClick={openEditProfile}
              />
              <IconButtonSoft
                icon={IconLogout2}
                srText="Logout"
                colorClasses="bg-red-600/10 text-text-primary hover:bg-red-600/80"
                onClick={handleLogout}
              />
            </div>
            <ProfilePicture
              containerClassName="absolute -bottom-12 sm:-bottom-16 left-6 sm:left-10"
              imgClassName="w-24 h-24 sm:w-32 sm:h-32 border-3 border-primary shadow-lg object-cover"
            ></ProfilePicture>
          </div>

          <div className="pt-16 sm:pt-20 pb-6">
            <div className="flex flex-row justify-between items-center">
              <div>
                <h2 className="text-3xl font-bold font-primary text-text-primary">
                  {user?.username}
                </h2>
                <p className="text-sm font-primary text-text-tertiary mt-1">
                  {user?.created_at
                    ? `${t("joined")} ${new Intl.DateTimeFormat("es-ES", {
                        month: "short",
                        year: "numeric",
                      }).format(new Date(user.created_at))}`
                    : null}
                </p>
              </div>

              <div className="flex items-center space-x-3 text-center">
                <div>
                  <p className="text-xl font-bold text-text-primary">0</p>
                  <p className="text-sm text-text-tertiary">{t("following")}</p>
                </div>
                <div className="border-l border-text-tertiary h-8"></div>
                <div>
                  <p className="text-xl font-bold text-text-primary">0</p>
                  <p className="text-sm text-text-tertiary">{t("followers")}</p>
                </div>
              </div>
            </div>
          </div>

          <p
            id="description"
            className="text-md text-text-primary font-primary"
          >
            {user?.description
              ? user.description
              : "Hello, I´m using Ephemeral"}
          </p>
          <Divider></Divider>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            <div className="md:col-span-1 bg-bg-secondary p-4 border border-primary/50 rounded shadow">
              <label
                htmlFor="communities"
                className="text-xl font-semibold font-primary text-text-primary mb-2"
              >
                {t("communities")}
              </label>
              <Divider></Divider>
              <div className="flex justify-center items-center">
                {" "}
                <IconMoodSad size={64}></IconMoodSad>
              </div>
            </div>

            <div className="md:col-span-2 bg-bg-secondary p-4 border border-primary/50 rounded shadow">
              <h3 className="text-xl font-semibold font-primary text-text-primary mb-2">
                Ephers
              </h3>
              <Divider></Divider>
              <div className="flex justify-around items-center">
                <EpherProfile
                  name="Tom"
                  imageUrl="https://placehold.co/64x64/6d28d9/ffffff?text=T"
                />
                <EpherProfile
                  name="Claire"
                  imageUrl="https://placehold.co/64x64/db2777/ffffff?text=C"
                />
                <EpherProfile
                  name="Frank"
                  imageUrl="https://placehold.co/64x64/16a34a/ffffff?text=F"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <UserModal
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        initialView={modalView}
      />
    </div>
  );
}
