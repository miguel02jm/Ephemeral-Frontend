import { useState } from "react";
import { DialogTitle, DialogDescription } from "@headlessui/react";
import { useTranslation } from "react-i18next";

import PrimaryButton from "../../buttons/PrimaryButton";
import { useAuthStore } from "../../../stores/authStore";
import { useUserStore } from "../../../stores/userStore";
import ErrorMessage from "../../ErrorMessage";

interface DeleteAccountFormProps {
  closeModal: () => void;
}

export default function DeleteAccountForm({
  closeModal,
}: DeleteAccountFormProps) {
  const [error, setError] = useState<string | null>(null);

  const { t } = useTranslation();

  const accessToken = useAuthStore((state) => state.accessToken);
  const deleteAccount = useUserStore((state) => state.deleteAccount);

  const onSubmit = async () => {
    try {
      await deleteAccount(accessToken);
      closeModal();
    } catch (err: any) {
      setError(err.message || "We couldn´t delete your account. Try again");
    }
  };

  return (
    <div className="flex flex-col">
      <DialogTitle className="text-3xl font-bold text-text-primary font-secondary uppercase mb-2">
        {t("delete_account")}
      </DialogTitle>
      <DialogDescription className="text-text-tertiary mb-4 font-primary">
        {t("delete_account_description")}
      </DialogDescription>

      {error && <ErrorMessage message={error} />}

      <PrimaryButton
        text={t("delete_account")}
        className="px-4 py-2 bg-primary font-primary font-bold text-text-secondary rounded mb-4 w-full block"
        onClick={onSubmit}
      />
    </div>
  );
}
