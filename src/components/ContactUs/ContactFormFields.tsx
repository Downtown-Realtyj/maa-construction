import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { SERVICES } from '../../data/content';

const inputClassName =
  'h-12 rounded-[6px] border border-stone bg-ivory px-3.5 text-[15px] text-graphite outline-none transition-colors duration-150 placeholder:text-muted/70 focus:border-evergreen [.show-errors_&:invalid]:border-[#b4533f]'

const labelClassName = 'text-[13px] font-medium text-graphite'

type InputFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
}

export function InputField({ label, required = false, id, name, ...inputProps }: InputFieldProps) {
  const fieldId = id ?? name

  return (
    <label htmlFor={fieldId} className="flex flex-col gap-2">
      <span className={labelClassName}>
        {label}
        {required && ' *'}
      </span>

      <input
        {...inputProps}
        id={fieldId}
        name={name}
        required={required}
        className={inputClassName}
      />
    </label>
  )
}

export function ServiceField() {
  return (
    <label htmlFor="service" className="flex flex-col gap-2">
      <span className={labelClassName}>Service Required *</span>

      <select
        id="service"
        name="service"
        required
        defaultValue=""
        className={`${inputClassName} peer`}
      >
        <option value="" disabled>
          Select a service
        </option>

        {SERVICES.map((service) => (
          <option key={service.id} value={service.name}>
            {service.name}
          </option>
        ))}

        <option value="Multiple services">Multiple services</option>
      </select>
    </label>
  )
}

type TextareaFieldProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string
}

export function TextareaField({
  label,
  required = false,
  id,
  name,
  ...textareaProps
}: TextareaFieldProps) {
  const fieldId = id ?? name

  return (
    <label htmlFor={fieldId} className="flex flex-col gap-2 sm:col-span-2">
      <span className={labelClassName}>
        {label}
        {required && ' *'}
      </span>

      <textarea
        {...textareaProps}
        id={fieldId}
        name={name}
        required={required}
        className="min-h-33 resize-y rounded-md border border-stone bg-ivory px-3.5 py-3 text-[15px] text-graphite outline-none transition-colors duration-150 placeholder:text-muted/70 focus:border-evergreen [.show-errors_&:invalid]:border-[#b4533f]"
      />
    </label>
  )
}
