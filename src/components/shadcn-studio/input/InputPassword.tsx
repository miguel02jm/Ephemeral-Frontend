"use client";

import { useState, useRef } from "react";
import type { InputHTMLAttributes } from "react";

import { EyeIcon, EyeOffIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/core/lib/utils";
import { useTranslation } from "react-i18next";

interface InputPasswordProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  showLabel?: boolean;
}

const InputPassword = (
  { label, showLabel = false, className, ref, ...rest }: InputPasswordProps & { ref?: React.Ref<HTMLInputElement> },
) => {
    const { t } = useTranslation();
    const [isVisible, setIsVisible] = useState(false);
    const internalRef = useRef<HTMLInputElement>(null);

    const togglePassword = () => {
      const input = internalRef.current;
      if (!input) return;

      const start = input.selectionStart;
      const end = input.selectionEnd;

      setIsVisible((prev) => !prev);

      requestAnimationFrame(() => {
        if (input && start !== null && end !== null) {
          input.focus();
          input.setSelectionRange(start, end);
        }
      });
    };

    return (
      <div className="w-full space-y-2">
        {showLabel && label && (
          <Label className="text-sm font-medium text-text-primary">
            {label}
          </Label>
        )}
        <div className="relative">
          <Input
            ref={(node) => {
              internalRef.current = node;
              if (typeof ref === "function") ref(node);
              else if (ref) ref.current = node;
            }}
            type={isVisible ? "text" : "password"}
            className={cn("pr-9", className)}
            {...rest}
          />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={togglePassword}
            className="text-muted-foreground focus-visible:ring-ring/50 absolute inset-y-0 right-0 my-auto flex h-full items-center justify-center rounded-l-none hover:bg-transparent"
            tabIndex={-1}
          >
            <span className="flex items-center justify-center">
              {isVisible ? <EyeOffIcon /> : <EyeIcon />}
            </span>
            <span className="sr-only">
              {isVisible ? t("common.hide_password") : t("common.show_password")}
            </span>
          </Button>
        </div>
      </div>
    );
};

InputPassword.displayName = "InputPassword";

export default InputPassword;
