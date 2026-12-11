/** Design-system button. Primary is for the single main action in a view. */
import { forwardRef, type ButtonHTMLAttributes } from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

const variants: Record<ButtonVariant, string> = {
  primary: 'wf-btn wf-btn--primary',
  secondary: 'wf-btn',
  danger: 'wf-btn wf-btn--danger',
  ghost: 'wf-btn wf-btn--ghost'
}

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
}

export const Button = forwardRef<HTMLButtonElement, Props>(function Button(
  { variant = 'secondary', size = 'md', className = '', ...rest },
  ref
) {
  return (
    <button
      ref={ref}
      data-size={size}
      className={`${variants[variant]} no-drag ${className}`}
      {...rest}
    />
  )
})
