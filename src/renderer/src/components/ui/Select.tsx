/** Minimal select wrapper over a native <select>, styled with the design tokens. */
import { forwardRef, type SelectHTMLAttributes } from 'react'
import { ChevronDown } from 'lucide-react'

interface Option {
  value: string
  label: string
}

interface Props extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'children'> {
  options: Option[]
}

export const Select = forwardRef<HTMLSelectElement, Props>(function Select(
  { options, className = '', ...rest },
  ref
) {
  return (
    <div className={`relative ${className}`}>
      <select
        ref={ref}
        className="wf-input no-drag cursor-pointer appearance-none pr-10"
        {...rest}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value} label={o.label} className="bg-surface text-primary" />
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary" />
    </div>
  )
})
