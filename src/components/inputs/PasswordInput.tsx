import { useState, useRef, forwardRef } from "react";
import type { InputHTMLAttributes } from "react";
import OpenEyeIcon from "../../assets/icons/openeye.svg?react";
import CloseEyeIcon from "../../assets/icons/closeeye.svg?react";

interface PasswordInputProps extends InputHTMLAttributes<HTMLInputElement> {}

const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ className = "", ...rest }, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    const internalRef = useRef<HTMLInputElement>(null);

    const togglePassword = () => {
      const input = internalRef.current;
      if (!input) return;

      const start = input.selectionStart;
      const end = input.selectionEnd;

      setShowPassword((prev) => !prev);

      requestAnimationFrame(() => {
        if (input && start !== null && end !== null) {
          input.focus();
          input.setSelectionRange(start, end);
        }
      });
    };

    return (
      <div className="relative">
        <input
          ref={(node) => {
            internalRef.current = node;
            if (typeof ref === "function") ref(node);
            else if (ref) ref.current = node;
          }}
          type={showPassword ? "text" : "password"}
          className={`block w-full p-4 rounded outline-none bg-bg-secondary text-text-primary focus:ring-2 focus:ring-primary ${className}`}
          {...rest}
        />
        <button
          type="button"
          onClick={togglePassword}
          className="absolute inset-y-0 right-0 flex items-center pr-3 text-text-tertiary"
          tabIndex={-1}
        >
          {showPassword ? <OpenEyeIcon /> : <CloseEyeIcon />}
        </button>
      </div>
    );
  }
);

export default PasswordInput;
