import { useState } from "react";
import { DialogTitle, DialogDescription } from "@headlessui/react";
import { useTranslation } from "react-i18next";

import ButtonRippleEffect from "@/components/shadcn-studio/button/ButtonRippleEffect";
import { useUserStore } from "@/features/auth/store/userStore";
import ErrorMessage from "@/components/ErrorMessage";

interface DeleteAccountFormProps {
  closeModal: () => void;
}

export default function DeleteAccountForm({
  closeModal,
}: DeleteAccountFormProps) {
  const [error, setError] = useState<string | null>(null);

  const { t } = useTranslation();

  const deleteAccount = useUserStore((state) => state.deleteAccount);

  const onSubmit = async () => {
    try {
      const result = await deleteAccount();
      if (!result.success) {
        setError(result.error || "We couldn't delete your account. Try again");
        return;
      }
      closeModal();
    } catch (err: any) {
      setError(err.message || "We couldn't delete your account. Try again");
    }
  };

  return (
    <div className="flex flex-col">
      <DialogTitle className="text-3xl font-bold text-foreground font-heading uppercase mb-2">
        {t("user.delete_account")}
      </DialogTitle>
      <DialogDescription className="text-text-tertiary mb-4 text-muted-foreground">
        {t("user.delete_account_description")}
      </DialogDescription>

      {error && <ErrorMessage message={error} />}

      <ButtonRippleEffect
        text={t("user.delete_account")}
        className="px-4 py-2 bg-primary text-primary-foreground font-bold rounded mb-4 w-full block"
        onClick={onSubmit}
      />
    </div>
  );
}
