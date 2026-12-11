/** Text input and textarea using the design-system control styles. */
import { forwardRef, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react'

const field = 'wf-input no-drag'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { invalid, className = '', ...rest },
  ref
) {
  return (
    <input
      ref={ref}
      className={`${field} ${invalid ? 'border-danger' : ''} ${className}`}
      {...rest}
    />
  )
})

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { invalid, className = '', ...rest },
  ref
) {
  return (
    <textarea
      ref={ref}
      className={`${field} min-h-24 resize-none ${invalid ? 'border-danger' : ''} ${className}`}
      {...rest}
    />
  )
})

interface FieldProps {
  label: string
  htmlFor?: string
  error?: string
  hint?: string
  children: React.ReactNode
}

/** Label + input wrapper with an optional validation message. */
export function Field({ label, htmlFor, error, hint, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="label text-secondary">
        {label}
      </label>
      {children}
      {error ? (
        <span className="label text-danger">{error}</span>
      ) : hint ? (
        <span className="label text-secondary">{hint}</span>
      ) : null}
    </div>
  )
}
