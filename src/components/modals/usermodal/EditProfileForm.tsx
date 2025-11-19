import { useState } from "react";
import { DialogTitle } from "@headlessui/react";
import { useForm, Controller } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useTranslation } from "react-i18next";

import ButtonRippleEffect from "@/components/shadcn-studio/button/ButtonRippleEffect";
import TextArea from "@/components/shadcn-studio/textarea/TextArea";
import type { EditProfileFormValues } from "../../../schemas/userSchema";
import { editProfileSchema } from "../../../schemas/userSchema";
import ErrorMessage from "../../ErrorMessage";
import { useUserStore } from "../../../stores/userStore";
import ProfilePicture from "../../ProfilePicture";
import InputStartIcon from "@/components/shadcn-studio/input/InputStartIcon";
import InputPassword from "@/components/shadcn-studio/input/InputPassword";

interface EditProfileProps {
  closeModal: () => void;
  setView: React.Dispatch<React.SetStateAction<View>>;
}

type View = "view_profile" | "edit_profile" | "delete_account";

export default function EditProfileForm({
  closeModal,
  setView,
}: EditProfileProps) {
  const { t } = useTranslation();

  const user = useUserStore((state) => state.user);
  const [error, setError] = useState<string | null>(null);
  const [profilePreview, setProfilePreview] = useState<string | null>(
    user?.profile_image ? user.profile_image : null
  );
  const [headerPreview, setHeaderPreview] = useState<string | null>(
    user?.header_image ? user.header_image : null
  );

  const editProfile = useUserStore((state) => state.editProfile);
  const getPresignedUploadUrl = useUserStore(
    (state) => state.getPresignedUploadUrl
  );

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm<EditProfileFormValues>({
    mode: "onSubmit",
    resolver: yupResolver(editProfileSchema) as any, // <-- Añadido resolver
    defaultValues: {
      email: user?.email || "",
      username: user?.username || "",
      password: "",
      description: user?.description || "",
      profilePicture: null,
      headerPicture: null,
    },
  });

  const onSubmit: SubmitHandler<EditProfileFormValues> = async (data) => {
    setError(null);
    let profileKey: string | null = user?.profile_image_key || null;
    let headerKey: string | null = user?.header_image_key || null;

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

      if (data.headerPicture) {
        const file = data.headerPicture;

        const presignResponse = await getPresignedUploadUrl(file.type);

        const s3Response = await fetch(presignResponse.upload_url, {
          method: "PUT",
          headers: { "Content-Type": file.type },
          body: file,
        });

        if (!s3Response.ok) {
          throw new Error("Error uploading header picture.");
        }

        headerKey = presignResponse.file_key;
      }

      const payload = {
        email: data.email,
        username: data.username,
        password: data.password ? data.password : null,
        description: data.description || "",
        profile_image_key: profileKey,
        header_image_key: headerKey,
      };

      const response = await editProfile(payload);

      if (!response.success) {
        throw new Error(response.error || "Error updating your profile.");
      }

      closeModal();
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

  const handleHeaderImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setValue("headerPicture", file);

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setHeaderPreview(reader.result as string);
      reader.readAsDataURL(file);
    } else {
      setHeaderPreview(user?.header_image ?? null);
    }
  };

  const openDeleteAccount = () => {
    setView("delete_account");
  };

  return (
    <div className="flex flex-col px-4 sm:px-6 md:px-8">
      <DialogTitle className="text-3xl sm:text-4xl font-secondary font-bold text-text-primary uppercase mb-4">
        {t("edit_profile")}
      </DialogTitle>

      <div className="flex flex-col sm:flex-row gap-8 sm:gap-16 mb-6 justify-center items-center">
        <div className="flex flex-col items-center w-full sm:w-auto">
          <label htmlFor="profile-upload" className="cursor-pointer">
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden flex items-center justify-center">
              {profilePreview ? (
                <img
                  src={profilePreview}
                  alt="Profile Preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <ProfilePicture />
              )}
            </div>
          </label>
          <input
            id="profile-upload"
            type="file"
            accept="image/*"
            onChange={handleProfileImageUpload}
            className="hidden"
          />
          <p className="text-text-primary mt-3 font-primary text-sm sm:text-base text-center">
            {t("profile_picture")}
          </p>
        </div>

        <div className="flex flex-col items-center w-full sm:w-auto">
          <label htmlFor="header-upload" className="cursor-pointer">
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden flex items-center justify-center">
              {headerPreview ? (
                <img
                  src={headerPreview}
                  alt="Header Preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <ProfilePicture />
              )}
            </div>
          </label>
          <input
            id="header-upload"
            type="file"
            accept="image/*"
            onChange={handleHeaderImageUpload}
            className="hidden"
          />
          <p className="text-text-primary font-primary mt-3 text-sm sm:text-base text-center">
            {t("header_picture")}
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-6 w-full max-w-3xl mx-auto"
      >
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex flex-col gap-3 flex-1 w-full">
            <InputStartIcon
              type="email"
              placeholder={user?.email || "email@example.com"}
              {...register("email")}
            />
            <InputStartIcon
              type="text"
              placeholder={user?.username || "username"}
              {...register("username")}
            />
            <Controller
              name="password"
              control={control}
              defaultValue=""
              render={({ field }) => (
                <InputPassword placeholder={t("password")} {...field} />
              )}
            />
          </div>

          <div className="flex-1 w-full">
            <TextArea
              placeholder={t("description")}
              {...register("description")}
              className="w-full h-full min-h-[160px] md:min-h-[185px]"
            />
          </div>
        </div>

        {(errors.username?.message ||
          errors.email?.message ||
          errors.password?.message) && (
          <ErrorMessage message="Required fields are missing or they have an incorrect format"></ErrorMessage>
        )}
        {error && <ErrorMessage message={error} />}

        <div className="flex items-center justify-center">
          <ButtonRippleEffect
            text={t("edit_profile")}
            type="submit"
            className="bg-primary text-text-primary font-bold py-3 px-4 rounded w-full sm:w-2/3 md:w-1/2"
          />
        </div>
      </form>
      <div className="flex items-center justify-center mt-4">
        <ButtonRippleEffect
          onClick={openDeleteAccount}
          text={t("delete_account")}
          className="bg-error text-text-primary font-bold py-2 px-4 rounded cursor-pointer w-full sm:w-2/3 md:w-1/2"
        />
      </div>
    </div>
  );
}
