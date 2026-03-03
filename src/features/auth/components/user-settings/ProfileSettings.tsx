import React, { useEffect, useRef, useState } from "react";
import type { Resolver } from "react-hook-form";
import { Camera, Trash2, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import InputStartIcon from "@/components/shadcn-studio/input/InputStartIcon";
import InputPassword from "@/components/shadcn-studio/input/InputPassword";
import TextArea from "@/components/shadcn-studio/textarea/TextArea";
import ButtonRippleEffect from "@/components/shadcn-studio/button/ButtonRippleEffect";
import IconButtonSoft from "@/components/shadcn-studio/button/IconButtonSoft";
import { useUserStore } from "@/features/auth/store/userStore";
import {
  editProfileSchema,
  type EditProfileFormValues,
} from "@/features/auth/schemas/userSchema";
import UserModal from "@/features/auth/components/usermodal/UserModal";

const ProfileSettings: React.FC = () => {
  const { t } = useTranslation();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const user = useUserStore((state) => state.user);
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
  const getPresignedUploadUrl = useUserStore(
    (state) => state.getPresignedUploadUrl,
  );
  const editProfile = useUserStore((state) => state.editProfile);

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
  } = useForm<EditProfileFormValues>({
    resolver: yupResolver(
      editProfileSchema,
    ) as unknown as Resolver<EditProfileFormValues>,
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
        const { presigned_url, file_key } = await getPresignedUploadUrl(
          file.type,
        );

        const uploadRes = await fetch(presigned_url, {
          method: "PUT",
          body: file,
          headers: { "Content-Type": file.type },
        });

        if (!uploadRes.ok) {
          throw new Error("Failed to upload profile image");
        }

        profileImageKey = file_key;
      } else if (pendingProfileImageAction === "delete") {
        profileImageKey = null;
      }

      const result = await editProfile({
        username: data.username,
        email: data.email,
        password: data.password ?? null,
        description: data.description ?? "",
        file_key: profileImageKey,
      });

      if (!result.success) {
        setSaveError(result.error ?? "Failed to save changes");
      }
    } catch (err: any) {
      setSaveError(err.message ?? "Failed to save changes");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-[640px] bg-background font-sans rounded-2xl">
      <div className="flex flex-col items-center bg-card gap-4 mb-12 p-6 rounded-lg shadow-sm">
        <div className="relative inline-block">
          <img
            src={displayImage ?? placeholderUrl}
            alt={t("user.profile_avatar_alt")}
            className="w-32 h-32 rounded-full object-cover"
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
            colorClasses="bg-primary text-primary-foreground"
            onClick={() => fileInputRef.current?.click()}
          />

          {pendingProfileImageAction !== "delete" &&
            (pendingProfileImageAction === "upload" ||
              user?.profile_picture_url) && (
              <IconButtonSoft
                icon={Trash2}
                srText={t("user.remove_profile_picture")}
                colorClasses="bg-destructive/10 text-destructive hover:bg-destructive/20"
                onClick={setDeleteProfileImage}
              />
            )}

          {pendingProfileImageAction !== "none" && (
            <IconButtonSoft
              icon={X}
              srText={t("user.cancel_image_change")}
              colorClasses="bg-muted text-muted-foreground hover:bg-muted/70 focus-visible:ring-ring/20"
              onClick={clearPendingProfileImage}
            />
          )}
        </div>
      </div>

      <form className="space-y-8" onSubmit={handleSubmit(handleSave)}>
        <div className="bg-card p-6 rounded-lg shadow-sm space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8">
            <div className="space-y-2">
              <label className="block text-sm font-bold text-card-foreground">
                {t("user.username")} <span className="text-destructive">*</span>
              </label>
              <InputStartIcon
                placeholder={t("user.username_placeholder")}
                {...register("username")}
              />
              {errors.username && (
                <p className="text-xs text-destructive">
                  {errors.username.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-bold text-card-foreground">
                {t("user.email")} <span className="text-destructive">*</span>
              </label>
              <InputStartIcon
                type="email"
                placeholder={t("user.email_placeholder")}
                {...register("email")}
              />
              {errors.email && (
                <p className="text-xs text-destructive">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-bold text-card-foreground">
                {t("user.password")}
              </label>
              <InputPassword placeholder="••••••••" {...register("password")} />
              {errors.password && (
                <p className="text-xs text-destructive">
                  {errors.password.message}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-bold text-card-foreground">
              {t("user.description_label")}
            </label>
            <TextArea
              rows={4}
              placeholder={t("user.description_placeholder")}
              className="resize-y min-h-[120px]"
              {...register("description")}
            />
            {errors.description && (
              <p className="text-xs text-destructive">
                {errors.description.message}
              </p>
            )}
          </div>
        </div>

        {saveError && <p className="text-sm text-destructive">{saveError}</p>}

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:justify-start gap-4">
          <ButtonRippleEffect type="submit" disabled={isSaving}>
            {isSaving ? t("user.saving") : t("user.save_changes")}
          </ButtonRippleEffect>

          <ButtonRippleEffect
            type="button"
            variant="destructive"
            onClick={() => setIsDeleteModalOpen(true)}
          >
            {t("user.delete_account")}
          </ButtonRippleEffect>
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
