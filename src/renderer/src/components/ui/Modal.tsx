/** Design-system modal built on Radix Dialog: flat surface, hairline border, no shadow. */
import * as Dialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import type { ReactNode } from 'react'

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  children: ReactNode
  footer?: ReactNode
  /** Width class override; defaults to a medium modal. */
  width?: string
  /** false keeps the page behind reachable (used for non-blocking notices). */
  modal?: boolean
}

export function Modal({ open, onOpenChange, title, description, children, footer, width = 'max-w-[520px]', modal = true }: Props) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange} modal={modal}>
      <Dialog.Portal>
        <Dialog.Overlay className="wf-overlay fixed inset-0 z-40 animate-fade-in" />
        <Dialog.Content
          className={`wf-card fixed left-1/2 top-1/2 z-50 w-[92vw] ${width} -translate-x-1/2 -translate-y-1/2 p-6 animate-fade-in`}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <Dialog.Title className="title text-primary">{title}</Dialog.Title>
              {description ? (
                <Dialog.Description className="body mt-1 text-secondary">{description}</Dialog.Description>
              ) : null}
            </div>
            <Dialog.Close asChild>
              <button
                aria-label="Close"
                className="no-drag rounded-md p-1.5 text-secondary transition hover:bg-surface-chip hover:text-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </Dialog.Close>
          </div>
          <div className="mt-4">{children}</div>
          {footer ? <div className="mt-6 flex items-center justify-end gap-2">{footer}</div> : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
