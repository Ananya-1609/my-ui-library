import React from "react";
import classNames from "classnames";

export interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  variant?: "filled" | "outlined" | "ghost";
  size?: "sm" | "md" | "lg";
}

const InputField: React.FC<InputFieldProps> = ({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid = false,
  variant = "outlined",
  size = "md",
}) => {
  const sizeClasses = {
    sm: "py-1 px-2 text-sm",
    md: "py-2 px-3 text-base",
    lg: "py-3 px-4 text-lg",
  };

  const variantClasses = {
    filled: "bg-gray-100 border-transparent focus:bg-white",
    outlined: "border border-gray-300 bg-white",
    ghost: "border-transparent bg-transparent",
  };

  const inputClass = classNames(
    "rounded-md w-full outline-none transition",
    sizeClasses[size],
    variantClasses[variant],
    {
      "opacity-50 cursor-not-allowed": disabled,
      "border-red-500": invalid,
      "focus:ring-2 focus:ring-blue-500": !invalid,
    }
  );

  return (
    <div className="flex flex-col gap-1">
      {label && <label className="font-medium">{label}</label>}
      <input
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        aria-invalid={invalid}
        className={inputClass}
      />
      {invalid && errorMessage ? (
        <span className="text-red-500 text-sm">{errorMessage}</span>
      ) : (
        helperText && <span className="text-gray-500 text-sm">{helperText}</span>
      )}
    </div>
  );
};

export default InputField;
