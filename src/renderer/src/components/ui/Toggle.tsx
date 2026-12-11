/** Switch control built on Radix. */
import * as Switch from '@radix-ui/react-switch'

interface Props {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  id?: string
  'aria-label'?: string
}

export function Toggle({ checked, onCheckedChange, id, ...rest }: Props) {
  return (
    <Switch.Root
      id={id}
      checked={checked}
      onCheckedChange={onCheckedChange}
      aria-label={rest['aria-label']}
      className="no-drag relative h-6 w-11 cursor-pointer rounded-full border border-line bg-surface-chip transition data-[state=checked]:border-accent data-[state=checked]:bg-accent"
    >
      <Switch.Thumb className="block h-4 w-4 translate-x-1 rounded-full bg-primary transition-transform data-[state=checked]:translate-x-6" />
    </Switch.Root>
  )
}
