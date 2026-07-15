"use client";

import * as React from "react";

import { useEffect } from "react";

import { Command as CommandPrimitive, useCommandState } from "cmdk";
import { XIcon } from "lucide-react";

import {
  Command,
  CommandGroup,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { cn } from "@/lib/utils";

export interface Option {
  value: string;
  label: string;
  disable?: boolean;

  fixed?: boolean;

  [key: string]: string | boolean | undefined;
}
interface GroupOption {
  [key: string]: Option[];
}

interface MultipleSelectorProps {
  value?: Option[];
  defaultOptions?: Option[];

  options?: Option[];
  placeholder?: string;

  loadingIndicator?: React.ReactNode;

  emptyIndicator?: React.ReactNode;

  delay?: number;

  triggerSearchOnFocus?: boolean;

  onSearch?: (value: string) => Promise<Option[]>;

  onSearchSync?: (value: string) => Option[];
  onChange?: (options: Option[]) => void;

  maxSelected?: number;

  onMaxSelected?: (maxLimit: number) => void;

  hidePlaceholderWhenSelected?: boolean;
  disabled?: boolean;

  groupBy?: string;
  className?: string;
  badgeClassName?: string;

  selectFirstItem?: boolean;

  creatable?: boolean;

  commandProps?: React.ComponentPropsWithoutRef<typeof Command>;

  inputProps?: Omit<
    React.ComponentPropsWithoutRef<typeof CommandPrimitive.Input>,
    "value" | "placeholder" | "disabled"
  >;

  hideClearAllButton?: boolean;
}

export interface MultipleSelectorRef {
  selectedValue: Option[];
  input: HTMLInputElement;
  focus: () => void;
  reset: () => void;
}

export function useDebounce<T>(value: T, delay?: number): T {
  const [debouncedValue, setDebouncedValue] = React.useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay || 500);

    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}

function transToGroupOption(options: Option[], groupBy?: string) {
  if (options.length === 0) {
    return {};
  }

  if (!groupBy) {
    return {
      "": options,
    };
  }

  const groupOption: GroupOption = {};

  options.forEach((option) => {
    const key = (option[groupBy] as string) || "";

    if (!groupOption[key]) {
      groupOption[key] = [];
    }

    groupOption[key].push(option);
  });

  return groupOption;
}

function removePickedOption(groupOption: GroupOption, picked: Option[]) {
  const cloneOption = JSON.parse(JSON.stringify(groupOption)) as GroupOption;
  const pickedSet = new Set(picked.map((p) => p.value));

  for (const [key, value] of Object.entries(cloneOption)) {
    cloneOption[key] = value.filter((val) => !pickedSet.has(val.value));
  }

  return cloneOption;
}

function isOptionsExist(groupOption: GroupOption, targetOption: Option[]) {
  const targetSet = new Set(targetOption.map((p) => p.value));

  for (const [, value] of Object.entries(groupOption)) {
    if (value.some((option) => targetSet.has(option.value))) {
      return true;
    }
  }

  return false;
}

const CommandEmpty = ({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Empty>) => {
  const render = useCommandState((state) => state.filtered.count === 0);

  if (!render) return null;

  return (
    <div
      className={cn(
        "px-2 py-4 text-center text-xs uppercase tracking-widest text-text-secondary",
        className,
      )}
      role="presentation"
      {...props}
    />
  );
};

CommandEmpty.displayName = "CommandEmpty";

interface CreatableItemProps {
  creatable: boolean;
  inputValue: string;
  debouncedSearchTerm: string;
  isLoading: boolean;
  options: GroupOption;
  selected: Option[];
  maxSelected: number;
  onSearch?: (value: string) => Promise<Option[]>;
  onMaxSelected?: (maxLimit: number) => void;
  onSelect: (value: string) => void;
}

function CreatableItem({
  creatable,
  inputValue,
  debouncedSearchTerm,
  isLoading,
  options,
  selected,
  maxSelected,
  onSearch,
  onMaxSelected,
  onSelect,
}: CreatableItemProps) {
  if (!creatable) return null;

  if (
    isOptionsExist(options, [{ value: inputValue, label: inputValue }]) ||
    selected.find((s) => s.value === inputValue)
  ) {
    return null;
  }

  const Item = (
    <CommandItem
      value={inputValue}
      className="cursor-pointer px-4 py-2 text-xs uppercase tracking-widest text-foreground/80 transition-colors hover:bg-surface-quiet aria-selected:bg-surface-muted aria-selected:text-foreground"
      onMouseDown={(e) => {
        e.preventDefault();
        e.stopPropagation();
      }}
      onSelect={(value: string) => {
        if (selected.length >= maxSelected) {
          onMaxSelected?.(selected.length);
          return;
        }
        onSelect(value);
      }}
    >
      {`Create "${inputValue}"`}
    </CommandItem>
  );

  if (!onSearch && inputValue.length > 0) {
    return Item;
  }

  if (onSearch && debouncedSearchTerm.length > 0 && !isLoading) {
    return Item;
  }

  return null;
}

const EMPTY_DEFAULT_OPTIONS: Option[] = [];

const MultipleSelector = ({
  value,
  onChange,
  placeholder,
  defaultOptions: arrayDefaultOptions = EMPTY_DEFAULT_OPTIONS,
  options: arrayOptions,
  delay,
  onSearch,
  onSearchSync,
  loadingIndicator,
  emptyIndicator,
  maxSelected = Number.MAX_SAFE_INTEGER,
  onMaxSelected,
  hidePlaceholderWhenSelected,
  disabled,
  groupBy,
  className,
  badgeClassName,
  selectFirstItem = true,
  creatable = false,
  triggerSearchOnFocus = false,
  commandProps,
  inputProps,
  hideClearAllButton = false,
}: MultipleSelectorProps) => {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [open, setOpen] = React.useState(false);
  const [onScrollbar, setOnScrollbar] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  const [selected, setSelected] = React.useState<Option[]>(value || []);

  const [options, setOptions] = React.useState<GroupOption>(() =>
    transToGroupOption(arrayDefaultOptions, groupBy),
  );

  const [inputValue, setInputValue] = React.useState("");
  const debouncedSearchTerm = useDebounce(inputValue, delay || 500);

  const handleClickOutside = (event: Event) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node) &&
      inputRef.current &&
      !inputRef.current.contains(event.target as Node)
    ) {
      setOpen(false);
      inputRef.current.blur();
    }
  };

  const handleUnselect = React.useCallback(
    (option: Option) => {
      const newOptions = selected.filter((s) => s.value !== option.value);

      setSelected(newOptions);
      onChange?.(newOptions);
    },
    [onChange, selected],
  );

  const handleKeyDown = React.useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      const input = inputRef.current;

      if (input) {
        if (e.key === "Delete" || e.key === "Backspace") {
          if (input.value === "" && selected.length > 0) {
            const lastSelectOption = selected[selected.length - 1];

            if (!lastSelectOption.fixed) {
              handleUnselect(selected[selected.length - 1]);
            }
          }
        }

        if (e.key === "Escape") {
          input.blur();
        }
      }
    },
    [handleUnselect, selected],
  );

  useEffect(() => {
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("touchend", handleClickOutside, { passive: true } as AddEventListenerOptions);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchend", handleClickOutside, { passive: true } as AddEventListenerOptions);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchend", handleClickOutside, { passive: true } as AddEventListenerOptions);
    };
  }, [open]);

  useEffect(() => {
    if (value) {
      setSelected(value);
    }
  }, [value]);

  useEffect(() => {
    if (!arrayOptions || onSearch) {
      return;
    }

    const newOption = transToGroupOption(arrayOptions || [], groupBy);

    if (JSON.stringify(newOption) !== JSON.stringify(options)) {
      setOptions(newOption);
    }
  }, [arrayDefaultOptions, arrayOptions, groupBy, onSearch, options]);

  useEffect(() => {
    const doSearchSync = () => {
      const res = onSearchSync?.(debouncedSearchTerm);

      setOptions(transToGroupOption(res || [], groupBy));
    };

    const exec = async () => {
      if (!onSearchSync || !open) return;

      if (triggerSearchOnFocus) {
        doSearchSync();
      }

      if (debouncedSearchTerm) {
        doSearchSync();
      }
    };

    void exec();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearchTerm, groupBy, open, triggerSearchOnFocus]);

  useEffect(() => {
    const doSearch = async () => {
      setIsLoading(true);
      const res = await onSearch?.(debouncedSearchTerm);

      setOptions(transToGroupOption(res || [], groupBy));
      setIsLoading(false);
    };

    const exec = async () => {
      if (!onSearch || !open) return;

      if (triggerSearchOnFocus) {
        await doSearch();
      }

      if (debouncedSearchTerm) {
        await doSearch();
      }
    };

    void exec();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearchTerm, groupBy, open, triggerSearchOnFocus]);

  const EmptyItem = React.useCallback(() => {
    if (!emptyIndicator) return undefined;

    if (onSearch && !creatable && Object.keys(options).length === 0) {
      return (
      <CommandItem
        value="-"
        disabled
        className="px-4 py-2 text-center text-xs uppercase tracking-widest text-text-secondary"
      >
        {emptyIndicator}
        </CommandItem>
      );
    }

    return <CommandEmpty>{emptyIndicator}</CommandEmpty>;
  }, [creatable, emptyIndicator, onSearch, options]);

  const selectables = React.useMemo<GroupOption>(
    () => removePickedOption(options, selected),
    [options, selected],
  );

  const commandFilter = React.useCallback(() => {
    if (commandProps?.filter) {
      return commandProps.filter;
    }

    if (creatable) {
      return (value: string, search: string) => {
        return value.toLowerCase().includes(search.toLowerCase()) ? 1 : -1;
      };
    }

    return undefined;
  }, [creatable, commandProps?.filter]);

  return (
    <Command
      ref={dropdownRef}
      {...commandProps}
      onKeyDown={(e) => {
        handleKeyDown(e);
        commandProps?.onKeyDown?.(e);
      }}
      className={cn(
        "h-auto overflow-visible bg-transparent",
        commandProps?.className,
      )}
      shouldFilter={
        commandProps?.shouldFilter !== undefined
          ? commandProps.shouldFilter
          : !onSearch
      }
      filter={commandFilter()}
    >
      <div
        role="button"
        tabIndex={0}
        className={cn(
          "relative min-h-[46px] w-full flex flex-wrap items-center rounded-md border border-border bg-surface-page/90 transition-colors focus-within:border-focus-ring focus-within:ring-2 focus-within:ring-focus-ring/30 outline-none has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-disabled:opacity-50",
          {
            "p-1.5": selected.length !== 0,
            "px-6 py-3": selected.length === 0,
            "cursor-text": !disabled && selected.length !== 0,
          },
          !hideClearAllButton && "pr-10",
          className,
        )}
        onClick={() => {
          if (disabled) return;
          inputRef?.current?.focus();
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            if (disabled) return;
            inputRef?.current?.focus();
          }
        }}
      >
        <div className="flex flex-wrap gap-1">
          {selected.map((option) => {
            return (
              <div
                key={option.value}
                className={cn(
                  "animate-fadeIn relative inline-flex h-8 cursor-default items-center rounded-md border border-border bg-surface-muted px-3 pr-8 text-[10px] font-bold uppercase tracking-widest text-foreground transition-all hover:bg-surface-quiet disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 data-fixed:pr-3",
                  badgeClassName,
                )}
                data-fixed={option.fixed}
                data-disabled={disabled || undefined}
              >
                {option.label}
                <button
                  className="absolute -inset-y-px -right-px flex w-8 items-center justify-center rounded-r-md border-l border-border p-0 text-text-secondary transition-colors outline-none hover:bg-surface-quiet hover:text-foreground focus-visible:bg-surface-quiet focus-visible:text-foreground focus-visible:ring-0"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleUnselect(option);
                    }
                  }}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                  onClick={() => handleUnselect(option)}
                  aria-label="Remove"
                >
                  <XIcon size={14} aria-hidden="true" />
                </button>
              </div>
            );
          })}
          <CommandPrimitive.Input
            {...inputProps}
            ref={inputRef}
            value={inputValue}
            disabled={disabled}
            onValueChange={(value) => {
              setInputValue(value);
              inputProps?.onValueChange?.(value);
            }}
            onBlur={(event) => {
              if (!onScrollbar) {
                setOpen(false);
              }

              inputProps?.onBlur?.(event);
            }}
            onFocus={(event) => {
              setOpen(true);

              if (triggerSearchOnFocus) {
                onSearch?.(debouncedSearchTerm);
              }

              inputProps?.onFocus?.(event);
            }}
            placeholder={
              hidePlaceholderWhenSelected && selected.length !== 0
                ? ""
                : placeholder
            }
            className={cn(
              "flex-1 min-w-0 border-none bg-transparent text-xs uppercase tracking-widest text-foreground placeholder:text-text-tertiary outline-none shadow-none disabled:cursor-not-allowed md:text-sm [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none",
              {
                "w-full": hidePlaceholderWhenSelected,
                "px-1": selected.length === 0,
                "ml-3 mt-0.5": selected.length !== 0,
              },
              inputProps?.className,
            )}
          />
          <button
            type="button"
            onClick={() => {
              setSelected(selected.filter((s) => s.fixed));
              onChange?.(selected.filter((s) => s.fixed));
            }}
            className={cn(
              "absolute right-2 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-md text-text-secondary transition-colors outline-none hover:bg-surface-quiet hover:text-foreground",
              (hideClearAllButton ||
                disabled ||
                selected.length < 1 ||
                selected.filter((s) => s.fixed).length === selected.length) &&
                "hidden",
            )}
            aria-label="Clear all"
          >
            <XIcon size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="relative">
        <div
          className={cn(
            "absolute top-2 z-10 w-full overflow-hidden rounded-md border border-border bg-surface-page shadow-floating backdrop-blur-md",
            "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
            !open && "hidden",
          )}
          data-state={open ? "open" : "closed"}
        >
          {open && (
            <CommandList
              className="text-foreground shadow-lg outline-none"
              onMouseLeave={() => {
                setOnScrollbar(false);
              }}
              onMouseEnter={() => {
                setOnScrollbar(true);
              }}
              onMouseUp={() => {
                inputRef?.current?.focus();
              }}
            >
              {isLoading ? (
                <>{loadingIndicator}</>
              ) : (
                <>
                  {EmptyItem()}
                  <CreatableItem
                    creatable={creatable}
                    inputValue={inputValue}
                    debouncedSearchTerm={debouncedSearchTerm}
                    isLoading={isLoading}
                    options={options}
                    selected={selected}
                    maxSelected={maxSelected}
                    onSearch={onSearch}
                    onMaxSelected={onMaxSelected}
                    onSelect={(value: string) => {
                      setInputValue("");
                      const newOptions = [...selected, { value, label: value }];
                      setSelected(newOptions);
                      onChange?.(newOptions);
                    }}
                  />
                  {!selectFirstItem && (
                    <CommandItem value="-" className="hidden" />
                  )}
                  {Object.entries(selectables).map(([key, dropdowns]) => (
                    <CommandGroup
                      key={key}
                      heading={key}
                      className="h-full overflow-auto text-text-secondary uppercase tracking-widest text-[10px] [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-bold"
                    >
                      <>
                        {dropdowns.map((option) => {
                          return (
                            <CommandItem
                              key={option.value}
                              value={option.value}
                              disabled={option.disable}
                              onMouseDown={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                              }}
                              onSelect={() => {
                                if (selected.length >= maxSelected) {
                                  onMaxSelected?.(selected.length);

                                  return;
                                }

                                setInputValue("");
                                const newOptions = [...selected, option];

                                setSelected(newOptions);
                                onChange?.(newOptions);
                              }}
                              className={cn(
                                "cursor-pointer px-4 py-2 text-xs uppercase tracking-widest text-foreground/80 transition-colors hover:bg-surface-quiet aria-selected:bg-surface-muted aria-selected:text-foreground",
                                option.disable &&
                                  "pointer-events-none cursor-not-allowed opacity-50",
                              )}
                            >
                              {option.label}
                            </CommandItem>
                          );
                        })}
                      </>
                    </CommandGroup>
                  ))}
                </>
              )}
            </CommandList>
          )}
        </div>
      </div>
    </Command>
  );
};

MultipleSelector.displayName = "MultipleSelector";
export default MultipleSelector;
