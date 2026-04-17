"use client";

import { useEffect, useId, useState } from "react";

import { LoaderCircleIcon, SearchIcon } from "lucide-react";

import { Input } from "@/components/ui/input";

interface InputSearchProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
}

const InputSearch = ({
  value: externalValue,
  onChange: externalOnChange,
  placeholder = "Search...",
}: InputSearchProps) => {
  const [internalValue, setInternalValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const isControlled = externalValue !== undefined;
  const value = isControlled ? externalValue : internalValue;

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
    <div className="w-full relative group">
      <div className="flex items-center px-6 py-3 w-full bg-retro-canvas/50 border border-retro-ink/20 transition-colors focus-within:border-retro-ink/50">
        <SearchIcon className="size-5 text-retro-ink/40 mr-3 shrink-0" />
        <Input
          id={id}
          type="search"
          placeholder={placeholder}
          value={value}
          onChange={handleChange}
          className="flex-1 min-w-0 bg-transparent border-none focus-visible:ring-0 focus-visible:ring-offset-0 text-retro-ink placeholder:text-retro-ink/40 p-0 h-auto text-xs md:text-sm uppercase tracking-widest outline-none shadow-none [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none [&::-webkit-search-results-button]:appearance-none [&::-webkit-search-results-decoration]:appearance-none"
        />
        {isLoading && (
          <div className="shrink-0 ml-3 text-retro-ink/60 flex items-center justify-center">
            <LoaderCircleIcon className="size-4 animate-spin" />
            <span className="sr-only">Loading...</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default InputSearch;
