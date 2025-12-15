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

export default function EditProfileForm({
  closeModal,
  setView,
}: EditProfileProps) {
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
