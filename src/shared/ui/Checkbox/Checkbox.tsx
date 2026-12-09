import { useId } from "react";

interface CheckboxProps {
  label?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  error?: string;
  name?: string;
  id?: string;
}
export function Checkbox({
  label,
  checked,
  onChange,
  disabled = false,
  error,
  name,
  id,
}: CheckboxProps) {
  const generatedId = useId();
  const checkboxId = id || generatedId;
  const errorId = `${checkboxId}-error`;

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center gap-2">
        <input
          id={checkboxId}
          name={name}
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={(event) => onChange(event.target.checked)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={[
            "h-4 w-4 rounded border-gray-300",
            "text-blue-600 focus:ring-2 focus:ring-blue-500",
            "disabled:cursor-not-allowed disabled:opacity-50",
            "cursor-pointer",
          ].join(" ")}
        />

        {label && (
          <label
            htmlFor={checkboxId}
            className={[
              "text-sm text-gray-700",
              disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
            ].join(" ")}
          >
            {label}
          </label>
        )}
      </div>

      {error && (
        <p id={errorId} className="text-xs text-red-500" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}