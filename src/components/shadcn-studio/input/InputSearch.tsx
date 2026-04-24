"use client";

import { useEffect, useId, useState } from "react";

import { LoaderCircleIcon, SearchIcon } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Input } from "@/components/ui/input";

interface InputSearchProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
}

const InputSearch = ({
  value: externalValue,
  onChange: externalOnChange,
  placeholder,
}: InputSearchProps) => {
  const [internalValue, setInternalValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { t } = useTranslation();

  const isControlled = externalValue !== undefined;
  const value = isControlled ? externalValue : internalValue;
  const resolvedPlaceholder = placeholder ?? t("common.search", "Search...");

  const id = useId();

  useEffect(() => {
    if (value) {
      setIsLoading(true);

      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 500);

      return () => clearTimeout(timer);
    }

    setIsLoading(false);
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    if (!isControlled) setInternalValue(newValue);
    externalOnChange?.(newValue);
  };

  return (
    <div className="relative w-full">
      <SearchIcon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-text-tertiary" />
      <Input
        id={id}
        type="search"
        placeholder={resolvedPlaceholder}
        value={value}
        onChange={handleChange}
        className="h-11 rounded-md border-border bg-surface-page/90 pl-10 pr-10 text-foreground shadow-floating placeholder:text-text-tertiary focus-visible:bg-surface-page [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none [&::-webkit-search-results-button]:appearance-none [&::-webkit-search-results-decoration]:appearance-none"
      />
      {isLoading && (
        <div className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center justify-center text-text-secondary">
          <LoaderCircleIcon className="size-4 animate-spin" />
          <span className="sr-only">{t("common.loading", "Loading...")}</span>
        </div>
      )}
    </div>
  );
};

export default InputSearch;
