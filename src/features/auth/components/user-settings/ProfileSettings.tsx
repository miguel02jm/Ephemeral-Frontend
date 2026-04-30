import React, { useEffect, useRef, useState } from "react";
import { Camera, Trash2, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import InputStartIcon from "@/components/shadcn-studio/input/InputStartIcon";
import InputPassword from "@/components/shadcn-studio/input/InputPassword";
import TextArea from "@/components/shadcn-studio/textarea/TextArea";
import RippleEffectButton from "@/components/shadcn-studio/button/RippleEffectButton";
import IconButtonSoft from "@/components/shadcn-studio/button/IconButtonSoft";
import ErrorMessage from "@/components/ErrorMessage";
import { useUserStore } from "@/features/auth/store/userStore";
import {
  useCurrentUserQuery,
  useEditProfileMutation,
  usePresignedUploadUrlMutation,
} from "@/features/auth/api/index";
import {
  editProfileSchema,
  type EditProfileFormInput,
  type EditProfileFormValues,
} from "@/features/auth/schemas/userSchema";
import UserModal from "@/features/auth/components/usermodal/UserModal";

const ProfileSettings: React.FC = () => {
  const { t } = useTranslation();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { data: user } = useCurrentUserQuery();
  const pendingProfileImagePreviewUrl = useUserStore(
    (state) => state.pendingProfileImagePreviewUrl,
  );
  const pendingProfileImageAction = useUserStore(
    (state) => state.pendingProfileImageAction,
  );
  const setPendingProfileImage = useUserStore(
    (state) => state.setPendingProfileImage,
  );
  const setDeleteProfileImage = useUserStore(
    (state) => state.setDeleteProfileImage,
  );
  const clearPendingProfileImage = useUserStore(
    (state) => state.clearPendingProfileImage,
  );
  const presignedUploadUrlMutation = usePresignedUploadUrlMutation();
  const editProfileMutation = useEditProfileMutation();

  const firstLetter = user?.username?.charAt(0)?.toUpperCase() ?? "?";
  const placeholderUrl = `https://placehold.co/150x150/1a1a1a/ffffff?text=${firstLetter}`;

  const displayImage =
    pendingProfileImageAction === "upload"
      ? pendingProfileImagePreviewUrl
      : pendingProfileImageAction === "delete"
        ? placeholderUrl
        : (user?.profile_picture_url ?? placeholderUrl);

  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EditProfileFormInput, unknown, EditProfileFormValues>({
    resolver: zodResolver(editProfileSchema),
    defaultValues: {
      username: user?.username ?? "",
      email: user?.email ?? "",
      password: "",
      description: user?.description ?? "",
    },
  });

  useEffect(() => {
    reset({
      username: user?.username ?? "",
      email: user?.email ?? "",
      password: "",
      description: user?.description ?? "",
    });
  }, [user, reset]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPendingProfileImage(file);
    }
    e.target.value = "";
  };

  const handleSave = async (data: EditProfileFormValues) => {
    setIsSaving(true);
    setSaveError(null);

    try {
      let profileImageKey: string | null = user?.file_key ?? null;

      if (
        pendingProfileImageAction === "upload" &&
        useUserStore.getState().pendingProfileImageFile
      ) {
        const file = useUserStore.getState().pendingProfileImageFile!;
        const { presigned_url, file_key } =
          await presignedUploadUrlMutation.mutateAsync(file.type);

        await axios.put(presigned_url, file, {
          headers: { "Content-Type": file.type },
        });

        profileImageKey = file_key;
      } else if (pendingProfileImageAction === "delete") {
        profileImageKey = null;
      }

      await editProfileMutation.mutateAsync({
        username: data.username,
        email: data.email,
        password: data.password ?? null,
        description: data.description ?? "",
        file_key: profileImageKey,
      });
    } catch (err: any) {
      setSaveError(err.message ?? t("user.failed_save_changes"));
    } finally {
      setIsSaving(false);
    }
  };

  const inputClassName =
    "h-11 border-border bg-surface-page/80 text-foreground placeholder:text-text-tertiary focus-visible:border-focus-ring focus-visible:ring-2 focus-visible:ring-focus-ring/30";

  const textareaClassName =
    "min-h-[120px] resize-y border-border bg-surface-page/80 text-foreground placeholder:text-text-tertiary focus-visible:border-focus-ring focus-visible:ring-2 focus-visible:ring-focus-ring/30";

  return (
    <div className="min-h-0 bg-transparent text-foreground">
      <div className="mb-8 flex flex-col items-center gap-4 rounded-md border border-border bg-surface-page/95 p-4 shadow-floating backdrop-blur-md sm:mb-10 sm:p-6">
        <div className="relative inline-block">
          <img
            src={displayImage ?? placeholderUrl}
            alt={t("user.profile_avatar_alt")}
            className="h-32 w-32 rounded-full border-2 border-border object-cover"
          />
        </div>

        <div className="flex items-center gap-3">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />

          <IconButtonSoft
            icon={Camera}
            srText={t("user.change_profile_picture")}
            colorClasses="bg-brand-dark text-surface-page hover:bg-brand-dark/90"
            onClick={() => fileInputRef.current?.click()}
          />

          {pendingProfileImageAction !== "delete" &&
            (pendingProfileImageAction === "upload" ||
              user?.profile_picture_url) && (
              <IconButtonSoft
                icon={Trash2}
                srText={t("user.remove_profile_picture")}
                colorClasses="bg-destructive/15 text-destructive hover:bg-destructive/25"
                onClick={setDeleteProfileImage}
              />
            )}

          {pendingProfileImageAction !== "none" && (
            <IconButtonSoft
              icon={X}
              srText={t("user.cancel_image_change")}
              colorClasses="bg-surface-muted text-foreground hover:bg-surface-quiet"
              onClick={clearPendingProfileImage}
            />
          )}
        </div>
      </div>

      <form
        className="space-y-6 sm:space-y-8"
        onSubmit={handleSubmit(handleSave)}
      >
        <div className="space-y-6 rounded-md border border-border bg-surface-page/95 p-4 shadow-floating backdrop-blur-md sm:space-y-8 sm:p-6">
          <div className="grid grid-cols-1 gap-x-6 gap-y-6 md:grid-cols-2 md:gap-x-8 md:gap-y-8">
            <div className="space-y-2">
              <label className="block font-mono text-[11px] font-bold tracking-[0.16em] uppercase text-text-secondary">
                {t("user.username")} <span className="text-destructive">*</span>
              </label>
              <InputStartIcon
                placeholder={t("user.username_placeholder")}
                className={inputClassName}
                {...register("username")}
              />
              {errors.username && (
                <ErrorMessage message={errors.username.message} />
              )}
            </div>

            <div className="space-y-2">
              <label className="block font-mono text-[11px] font-bold tracking-[0.16em] uppercase text-text-secondary">
                {t("user.email")} <span className="text-destructive">*</span>
              </label>
              <InputStartIcon
                type="email"
                placeholder={t("user.email_placeholder")}
                className={inputClassName}
                {...register("email")}
              />
              {errors.email && <ErrorMessage message={errors.email.message} />}
            </div>

            <div className="space-y-2">
              <label className="block font-mono text-[11px] font-bold tracking-[0.16em] uppercase text-text-secondary">
                {t("user.password")}
              </label>
              <InputPassword
                placeholder={t("user.password_placeholder")}
                className={inputClassName}
                {...register("password")}
              />
              {errors.password && (
                <ErrorMessage message={errors.password.message} />
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label className="block font-mono text-[11px] font-bold tracking-[0.16em] uppercase text-text-secondary">
              {t("user.description_label")}
            </label>
            <TextArea
              rows={4}
              placeholder={t("user.description_placeholder")}
              className={textareaClassName}
              {...register("description")}
            />
            {errors.description && (
              <ErrorMessage message={errors.description.message} />
            )}
          </div>
        </div>

        {saveError && <ErrorMessage message={saveError} />}

        <div className="flex flex-col items-stretch gap-3 pt-2 sm:flex-row sm:items-start sm:justify-start sm:gap-4 sm:pt-6">
          <RippleEffectButton
            type="submit"
            disabled={isSaving}
            className="h-12 w-full rounded-md border border-border bg-brand-dark px-5 text-sm font-heading font-black uppercase tracking-[0.14em] text-surface-page transition-colors hover:bg-brand-dark/90 sm:w-auto"
          >
            {isSaving ? t("user.saving") : t("user.save_changes")}
          </RippleEffectButton>

          <RippleEffectButton
            type="button"
            onClick={() => setIsDeleteModalOpen(true)}
            className="h-12 w-full rounded-md border border-destructive/60 bg-destructive/15 px-5 text-sm font-heading font-black uppercase tracking-[0.14em] text-destructive transition-colors hover:bg-destructive/25 sm:w-auto"
          >
            {t("user.delete_account")}
          </RippleEffectButton>
        </div>
      </form>

      <UserModal
        isOpen={isDeleteModalOpen}
        setIsOpen={setIsDeleteModalOpen}
        initialView="delete_account"
      />
    </div>
  );
};

export default ProfileSettings;
