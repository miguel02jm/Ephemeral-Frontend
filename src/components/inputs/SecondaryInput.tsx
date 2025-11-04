import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  IconBrandYoutube,
  IconFileText,
  IconPhoto,
  IconMessageCircle,
  IconSend,
  IconX,
} from "@tabler/icons-react";

interface SecondaryInputProps {
  messages: any[];
  setMessages: (messages: any[]) => void;
  className?: string;
}

export default function SecondaryInput({
  messages,
  setMessages,
  className = "",
}: SecondaryInputProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState("");

  const options = [
    {
      id: "youtube",
      label: "Youtube",
      icon: IconBrandYoutube,
      placeholder: "Paste YouTube link here...",
    },
    {
      id: "document",
      label: "Document",
      icon: IconFileText,
      placeholder: "Write or paste your document here...",
    },
    {
      id: "picture",
      label: "Picture",
      icon: IconPhoto,
      placeholder: "Paste image link here...",
    },
    {
      id: "text",
      label: "Text",
      icon: IconMessageCircle,
      placeholder: "Write your message here...",
    },
  ];

  const handleOptionClick = (optionId: string) => {
    if (selectedOption === optionId) {
      setSelectedOption(null);
      setInputValue("");
    } else {
      setSelectedOption(optionId);
      setInputValue("");
    }
  };

  const handleSubmit = () => {
    if (inputValue.trim()) {
      const newMessage = {
        id: Date.now(),
        type: selectedOption,
        content: inputValue,
        timestamp: new Date(),
      };
      setMessages([...messages, newMessage]);
      setInputValue("");
      setSelectedOption(null);
    }
  };

  const selectedOptionData = options.find((opt) => opt.id === selectedOption);

  return (
    <div className={`relative ${className}`}>
      {/* extended Input */}
      <AnimatePresence>
        {selectedOption && (
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            exit={{ scaleX: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="absolute inset-0 z-20 origin-right"
          >
            <div className="bg-gradient-to-r from-primary via-primary to-accent rounded p-[2px] h-full">
              <div className="bg-bg-secondary rounded h-full flex items-center gap-3 px-4">
                {selectedOptionData && (
                  <>
                    <selectedOptionData.icon className="w-5 h-5 text-primary flex-shrink-0" />
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          handleSubmit();
                        }
                      }}
                      placeholder={selectedOptionData.placeholder}
                      className="flex-1 text-text-primary outline-none placeholder-text-tertiary"
                      autoFocus
                    />
                    <motion.button
                      whileHover={{ scale: 1.25 }}
                      onClick={() => setSelectedOption(null)}
                      className="text-text-primary p-1"
                      aria-label="Close"
                    >
                      <IconX className="text-text-primary"></IconX>
                    </motion.button>
                    <button
                      onClick={handleSubmit}
                      disabled={!inputValue.trim()}
                      className="bg-primary hover:bg-primary/80 disabled:bg-primary/30 disabled:cursor-not-allowed text-text-primary p-2 rounded transition-colors"
                      aria-label="Send"
                    >
                      <IconSend className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Options Bar */}
      <div className="relative z-10 bg-bg-secondary rounded flex gap-2 p-2">
        {options.map((option) => {
          const Icon = option.icon;
          const isSelected = selectedOption === option.id;

          return (
            <motion.button
              key={option.id}
              onClick={() => handleOptionClick(option.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`
                flex-1 flex flex-col items-center justify-center gap-1.5 p-1 rounded
                transition-all duration-200 border border-text-primary bg-bg-primary
                ${
                  isSelected
                    ? "bg-primary/20 text-primary"
                    : "bg-bg-tertiary text-text-primary hover:bg-bg-tertiary/70 hover:text-text-primary"
                }
              `}
              aria-label={option.label}
            >
              <div className="relative">
                <Icon className="w-6 h-6" />
                {isSelected && (
                  <motion.div
                    layoutId="selectedIndicator"
                    className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full"
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 30,
                    }}
                  />
                )}
              </div>
              <span className="text-xs font-medium">{option.label}</span>
            </motion.button>
          );
        })}

        {/* Send button when there isn´t an option selected */}
        <motion.button
          whileHover={!selectedOption ? { scale: 1.05 } : {}}
          whileTap={!selectedOption ? { scale: 0.95 } : {}}
          className={`
            flex items-center justify-center p-3 rounded
            transition-all duration-200
            ${
              selectedOption
                ? "bg-bg-tertiary/30 text-text-secondary/30 cursor-not-allowed"
                : "bg-primary text-text-primary"
            }
          `}
          disabled={!!selectedOption}
          aria-label="Submit"
        >
          <IconSend className="w-6 h-6" />
        </motion.button>
      </div>
    </div>
  );
}
