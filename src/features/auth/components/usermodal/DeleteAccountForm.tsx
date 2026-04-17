import { useState } from "react";
import { DialogTitle, DialogDescription } from "@headlessui/react";
import { useTranslation } from "react-i18next";

import ButtonRippleEffect from "@/components/shadcn-studio/button/ButtonRippleEffect";
import { useDeleteAccountMutation } from "@/features/auth/api/index";
import ErrorMessage from "@/components/ErrorMessage";

interface DeleteAccountFormProps {
  closeModal: () => void;
}

export default function DeleteAccountForm({
  closeModal,
}: DeleteAccountFormProps) {
  const [error, setError] = useState<string | null>(null);

  const { t } = useTranslation();
  const deleteAccountMutation = useDeleteAccountMutation();

  const onSubmit = async () => {
    try {
      await deleteAccountMutation.mutateAsync();
      closeModal();
    } catch (err: any) {
      setError(err.message || "We couldn't delete your account. Try again");
    }
  };

  return (
    <div className="flex flex-col text-retro-ink">
      <DialogTitle className="mb-2 font-heading text-4xl font-black leading-none tracking-widest uppercase">
        {t("user.delete_account")}
      </DialogTitle>
      <DialogDescription className="mb-4 font-mono text-xs tracking-[0.12em] uppercase text-retro-ink/55">
        {t("user.delete_account_description")}
      </DialogDescription>

      {error && <ErrorMessage message={error} />}

      <ButtonRippleEffect
        text={t("user.delete_account")}
        className="mt-2 block h-12 w-full rounded-none border border-destructive/60 bg-destructive/15 px-4 text-sm font-heading font-black tracking-[0.14em] uppercase text-destructive hover:bg-destructive/25"
        onClick={onSubmit}
      />
    </div>
  );
}
