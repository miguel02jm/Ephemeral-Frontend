import { useTranslation } from "react-i18next";
import { DialogTitle } from "@headlessui/react";

import Divider from "../../Divider";
import { useUserStore } from "../../../stores/userStore";
import ProfilePicture from "../../ProfilePicture";
import { IconMoodSad } from "@tabler/icons-react";
import HeaderPicture from "../../HeaderPicture";
import IconButtonSoft from "@/components/shadcn-studio/button/IconButtonSoft";
import { IconPencil, IconLogout2 } from "@tabler/icons-react";
import { useAuthStore } from "../../../stores/authStore";

interface ViewProfileFormProps {
  closeModal: () => void;
  setView: React.Dispatch<React.SetStateAction<View>>;
}

type View = "view_profile" | "edit_profile" | "delete_account";

interface userProfileProps {
  name?: string;
  imageUrl?: string;
}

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

export default function ViewProfileForm({
  closeModal,
  setView,
}: ViewProfileFormProps) {
  const user = useUserStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const { t } = useTranslation();

  const openEditProfile = () => {
    setView("edit_profile");
  };

  const handleLogout = async () => {
    const result = await logout();
    if (!result.success) {
      console.error("Logout error:", result.error);
    }
    closeModal();
  };

  return (
    <div className="flex flex-col">
      <DialogTitle className="text-3xl sm:text-4xl font-secondary font-bold text-text-primary uppercase mb-4">
        {t("my_profile")}
      </DialogTitle>

      <div className="bg-bg-primary rounded overflow-hidden">
        <div className="relative">
          <HeaderPicture imgClassName="w-full h-32 md:h-42 object-cover" />
          <div className="absolute top-4 right-2 md:right-2 flex flex-row gap-3">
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
            containerClassName="absolute -bottom-12 left-6"
            imgClassName="w-24 h-24 border-3 border-primary shadow-lg object-cover"
          />
        </div>

        <div className="pt-16 pb-6">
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

        <p className="text-md text-text-primary font-primary">
          {user?.description ? user.description : "Hello, I'm using Ephemeral"}
        </p>
        <Divider />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          <div className="md:col-span-1 bg-bg-secondary p-4 border border-primary/50 rounded shadow">
            <label className="text-xl font-semibold font-primary text-text-primary mb-2">
              {t("communities")}
            </label>
            <Divider />
            <div className="flex justify-center items-center">
              <IconMoodSad size={64} />
            </div>
          </div>

          <div className="md:col-span-2 bg-bg-secondary p-4 border border-primary/50 rounded shadow">
            <h3 className="text-xl font-semibold font-primary text-text-primary mb-2">
              Ephers
            </h3>
            <Divider />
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
  );
}
