import React from 'react';
import { clsx } from 'clsx';

export type InputVariant = 'filled' | 'outlined' | 'ghost';
export type InputSize = 'sm' | 'md' | 'lg';

export interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  variant?: InputVariant;
  size?: InputSize;
  type?: React.HTMLInputTypeAttribute;
  loading?: boolean;
  clearable?: boolean;
  passwordToggle?: boolean;
  id?: string;
  name?: string;
}

export const InputField = React.forwardRef<HTMLInputElement, InputFieldProps>(
  (
    {
      value,
      onChange,
      label,
      placeholder,
      helperText,
      errorMessage,
      disabled,
      invalid,
      variant = 'outlined',
      size = 'md',
      type = 'text',
      loading = false,
      clearable = false,
      passwordToggle = false,
      id,
      name,
      ...rest
    },
    ref
  ) => {
    const inputId = React.useId();
    const resolvedId = id ?? inputId;
    const [showPassword, setShowPassword] = React.useState(false);

    const sizeStyles = {
      sm: 'h-9 text-sm px-3 rounded-xl',
      md: 'h-11 text-base px-4 rounded-2xl',
      lg: 'h-12 text-lg px-5 rounded-2xl'
    } satisfies Record<InputSize, string>;

    const variantStyles = {
      outlined:
        'border border-gray-300 dark:border-gray-700 bg-white/80 dark:bg-gray-900/60 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/30',
      filled:
        'border border-transparent bg-gray-100 dark:bg-gray-800 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/30',
      ghost:
        'border border-transparent bg-transparent hover:bg-gray-100/60 dark:hover:bg-gray-800/60 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/30'
    } satisfies Record<InputVariant, string>;

    const invalidStyles = invalid
      ? 'border-red-500 focus:border-red-500 focus:ring-red-100 dark:focus:ring-red-900/30'
      : '';

    const disabledStyles = disabled ? 'opacity-60 cursor-not-allowed' : '';

    const inputType = type === 'password' && passwordToggle ? (showPassword ? 'text' : 'password') : type;

    const describedByIds: string[] = [];
    if (helperText) describedByIds.push(`${resolvedId}-help`);
    if (invalid && errorMessage) describedByIds.push(`${resolvedId}-error`);

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={resolvedId} className="block mb-1 text-sm font-medium">
            {label}
          </label>
        )}
        <div className={clsx('relative flex items-center', disabledStyles)}>
          <input
            ref={ref}
            id={resolvedId}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            disabled={disabled}
            type={inputType}
            aria-invalid={invalid || undefined}
            aria-describedby={describedByIds.join(' ') || undefined}
            className={clsx(
              'w-full outline-none transition focus:outline-none',
              'placeholder:text-gray-400 dark:placeholder:text-gray-500',
              sizeStyles[size],
              variantStyles[variant],
              invalidStyles
            )}
            {...rest}
          />

          {/* Loading spinner */}
          {loading && (
            <span
              role="status"
              aria-live="polite"
              className="absolute right-3 inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"
            />
          )}

          {/* Clear button */}
          {clearable && !disabled && !!value && (
            <button
              type="button"
              aria-label="Clear input"
              onClick={(e) => {
                if (!onChange) return;
                const target = { value: '' } as HTMLInputElement;
                const event = { target } as React.ChangeEvent<HTMLInputElement>;
                onChange(event);
              }}
              className="absolute right-3 text-sm px-2 py-1 rounded-lg border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              Clear
            </button>
          )}

          {/* Password toggle */}
          {type === 'password' && passwordToggle && (
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-3 text-xs px-2 py-1 rounded-lg border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          )}
        </div>

        {/* Helper & Error messages */}
        {helperText && !invalid && (
          <p id={`${resolvedId}-help`} className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            {helperText}
          </p>
        )}
        {invalid && errorMessage && (
          <p id={`${resolvedId}-error`} className="mt-1 text-xs text-red-600 dark:text-red-400">
            {errorMessage}
          </p>
        )}
      </div>
    );
  }
);

InputField.displayName = 'InputField';

export default InputField;