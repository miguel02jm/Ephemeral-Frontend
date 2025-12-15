import React, { useState } from "react";
import { useForm, Controller, type SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useTranslation } from "react-i18next";
import {
  IconDeviceDesktop,
  IconSun,
  IconMoon,
  IconChevronDown,
} from "@tabler/icons-react";

import ButtonRippleEffect from "@/components/shadcn-studio/button/ButtonRippleEffect";
import TextArea from "@/components/shadcn-studio/textarea/TextArea";
import type { EditProfileFormValues } from "../schemas/userSchema";
import { editProfileSchema } from "../schemas/userSchema";
import ErrorMessage from "../components/ErrorMessage";
import { useUserStore } from "../stores/userStore";
import InputStartIcon from "@/components/shadcn-studio/input/InputStartIcon";
import InputPassword from "@/components/shadcn-studio/input/InputPassword";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/animate-ui/components/radix/dropdown-menu";
import { useSettingsStore } from "../stores/settingsStore";
import Divider from "../components/Divider";
import UserModal from "../components/modals/usermodal/UserModal";
import ProfilePicture from "../components/ProfilePicture";

export default function UserProfile() {
  const { t } = useTranslation();

  const user = useUserStore((state) => state.user);
  const [error, setError] = useState<string | null>(null);
  const [profilePreview, setProfilePreview] = useState<string | null>(
    user?.profile_image ? user.profile_image : null
  );
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const editProfile = useUserStore((state) => state.editProfile);
  const getPresignedUploadUrl = useUserStore(
    (state) => state.getPresignedUploadUrl
  );

  const { language, setLanguage, theme, setTheme } = useSettingsStore();

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm<EditProfileFormValues>({
    mode: "onSubmit",
    resolver: yupResolver(editProfileSchema) as any,
    defaultValues: {
      email: user?.email || "",
      username: user?.username || "",
      password: "",
      description: user?.description || "",
      profilePicture: null,
    },
  });

  const onSubmit: SubmitHandler<EditProfileFormValues> = async (data) => {
    setError(null);
    let profileKey: string | null = user?.profile_image_key || null;

    try {
      if (data.profilePicture) {
        const file = data.profilePicture;
        const presignResponse = await getPresignedUploadUrl(file.type);
        const s3Response = await fetch(presignResponse.upload_url, {
          method: "PUT",
          headers: { "Content-Type": file.type },
          body: file,
        });

        if (!s3Response.ok) {
          throw new Error("Error uploading profile image.");
        }
        profileKey = presignResponse.file_key;
      }

      const payload = {
        email: data.email,
        username: data.username,
        password: data.password ? data.password : null,
        description: data.description || "",
        profile_image_key: profileKey,
      };

      const response = await editProfile(payload);

      if (!response.success) {
        throw new Error(response.error || "Error updating your profile.");
      }
    } catch (err: any) {
      setError(err.message || "An unexpected error happened.");
    }
  };

  const handleProfileImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setValue("profilePicture", file);

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setProfilePreview(reader.result as string);
      reader.readAsDataURL(file);
    } else {
      setProfilePreview(user?.profile_image ?? null);
    }
  };

  const handleDeleteAccount = () => {
    setIsDeleteModalOpen(true);
  };

  return (
    <>
      <div className="min-h-screen bg-bg-primary p-4 md:p-8 flex flex-col items-center font-body">
        <div className="w-full max-w-5xl space-y-6">
          {/* Sección de Perfil */}
          <div className="bg-card text-card-foreground rounded-xl shadow-lg p-6 md:p-10 border border-border">
            <form onSubmit={handleSubmit(onSubmit)} className="w-full">
              <div className="flex flex-col md:flex-row gap-8 items-start mb-8">
                {/* Columna Izquierda: Avatar */}
                <div className="w-full md:w-1/3 flex justify-center">
                  <label htmlFor="profile-upload" className="cursor-pointer">
                    <div className="relative w-48 h-48 rounded-full overflow-hidden shadow-inner flex items-center justify-center group border border-border/50">
                      {profilePreview ? (
                        <img
                          src={profilePreview}
                          alt="Profile"
                          className="absolute inset-0 w-full h-full object-cover z-10"
                        />
                      ) : (
                        <ProfilePicture
                          containerClassName="w-full h-full"
                          imgClassName="w-full h-full object-cover"
                        />
                      )}
                      <div className="absolute inset-0 bg-black/40 hidden group-hover:flex items-center justify-center z-30 transition-all">
                        <span className="text-white text-sm font-medium">
                          {t("change")}
                        </span>
                      </div>
                    </div>
                  </label>
                  <input
                    id="profile-upload"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleProfileImageUpload}
                  />
                </div>

                {/* Columna Derecha: Inputs */}
                <div className="w-full md:w-2/3 flex flex-col gap-5">
                  <InputStartIcon
                    type="text"
                    placeholder={user?.username || "Username"}
                    className="w-full bg-bg-primary text-text-primary border-border focus:border-primary"
                    {...register("username")}
                  />

                  <InputStartIcon
                    type="email"
                    placeholder={user?.email || "Email"}
                    className="w-full bg-bg-primary text-text-primary border-border focus:border-primary"
                    {...register("email")}
                  />

                  <Controller
                    name="password"
                    control={control}
                    defaultValue=""
                    render={({ field }) => (
                      <InputPassword
                        placeholder={t("password")}
                        className="w-full bg-bg-primary text-text-primary border-border focus:border-primary"
                        {...field}
                      />
                    )}
                  />

                  {(errors.username?.message ||
                    errors.email?.message ||
                    errors.password?.message) && (
                    <ErrorMessage message="Required fields are missing or have an incorrect format" />
                  )}
                  {error && <ErrorMessage message={error} />}
                </div>
              </div>

              {/* Descripción Full Width */}
              <div className="w-full mb-8">
                <TextArea
                  placeholder={t("description")}
                  className="w-full min-h-[120px] resize-none bg-bg-primary text-text-primary border-border focus:border-primary"
                  {...register("description")}
                />
              </div>

              {/* Botones */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <ButtonRippleEffect
                  text={t("save_changes")}
                  type="submit"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-2 px-8 rounded-md shadow-md transition-colors duration-200 w-full sm:w-auto"
                />
                <ButtonRippleEffect
                  onClick={handleDeleteAccount}
                  text={t("delete_account")}
                  type="button"
                  className="bg-destructive hover:bg-destructive/90 text-destructive-foreground font-medium py-2 px-8 rounded-md shadow-md transition-colors duration-200 w-full sm:w-auto"
                />
              </div>
            </form>
          </div>

          {/* Sección de Preferencias */}
          <div className="space-y-6">
            {/* Theme Settings */}
            <div className="bg-card rounded-xl shadow-lg px-6 py-3 border border-border">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-heading font-semibold text-text-primary">
                  {t("appearance")}
                </h3>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="flex items-center justify-between w-36 px-4 py-2 rounded border border-border bg-card text-text-primary hover:bg-bg-primary transition-colors">
                      <span className="capitalize select-none">{theme}</span>
                      <IconChevronDown size={18} />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-36">
                    <DropdownMenuItem onClick={() => setTheme("system")}>
                      <IconDeviceDesktop className="mr-2" size={18} />
                      {t("system")}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setTheme("light")}>
                      <IconSun className="mr-2" size={18} />
                      {t("light")}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setTheme("dark")}>
                      <IconMoon className="mr-2" size={18} />
                      {t("dark")}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>

            {/* Language Settings */}
            <div className="bg-card rounded-xl shadow-lg px-6 py-3 border border-border">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-heading font-semibold text-text-primary">
                  {t("language")}
                </h3>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="flex items-center justify-between w-36 px-4 py-2 rounded border border-border bg-card text-text-primary hover:bg-bg-primary transition-colors">
                      <span className="capitalize select-none">{language}</span>
                      <IconChevronDown size={18} />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-36">
                    <DropdownMenuItem onClick={() => setLanguage("en")}>
                      <span className="fi fi-gb mr-2"></span>
                      {t("english")}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setLanguage("es")}>
                      <span className="fi fi-es mr-2"></span>
                      {t("spanish")}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal de confirmación de eliminación de cuenta */}
      <UserModal
        isOpen={isDeleteModalOpen}
        setIsOpen={setIsDeleteModalOpen}
        initialView="delete_account"
      />
    </>
  );
}
