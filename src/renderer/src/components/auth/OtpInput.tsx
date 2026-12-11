/** A 6-character email code. The prototype accepts any six characters. */
import { Field, Input } from '@/components/ui/Input'

interface Props {
  value: string
  onChange: (value: string) => void
  error?: string
  hint?: string
  disabled?: boolean
  autoFocus?: boolean
}

export function OtpInput({ value, onChange, error, hint, disabled, autoFocus }: Props) {
  return (
    <Field label="Verification code" htmlFor="otp" error={error} hint={hint}>
      <Input
        id="otp"
        name="otp"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        maxLength={6}
        autoComplete="one-time-code"
        inputMode="text"
        autoFocus={autoFocus}
        disabled={disabled}
        spellCheck={false}
        placeholder="6-character code"
        invalid={!!error}
        className="text-center text-[17px] tracking-[0.25em]"
      />
    </Field>
  )
}
