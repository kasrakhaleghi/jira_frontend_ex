import type { InputHTMLAttributes } from "react";

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}
export function TextField({
  label,
  error,
  id,
  className = "",
  disabled = false,
  ...props
}: TextFieldProps) {
  const inputId = id || props.name;
  const inputStyles = [
    "w-full rounded-lg border px-4 py-2.5 text-sm outline-none transition-colors",
    "placeholder:text-gray-400",
    "focus:border-blue-500 focus:ring-2 focus:ring-blue-100",
    "disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400",
    error
      ? "border-red-500 focus:border-red-500 focus:ring-red-100"
      : "border-gray-300",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="flex w-full flex-col gap-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-gray-700"
        >
          {label}
        </label>
      )}

      <input
        id={inputId}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        aria-describedby={error && inputId ? `${inputId}-error` : undefined}
        className={inputStyles}
        {...props}
      />

      {error && (
        <p
          id={inputId ? `${inputId}-error` : undefined}
          className="text-xs text-red-500"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}