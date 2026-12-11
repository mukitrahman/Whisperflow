/** Split auth layout: product carousel on the left, form panel on the right. */
import type { ReactNode } from 'react'
import { WhisperFlowLogo } from '@/components/brand/WhisperFlowLogo'
import { AuthCarousel } from './AuthCarousel'

interface Props {
  heading: string
  subheading: string
  children: ReactNode
}

export function AuthShell({ heading, subheading, children }: Props) {
  return (
    <div className="flex h-screen bg-base text-primary">
      <div className="drag absolute left-0 right-0 top-0 h-8" />

      <section className="relative hidden flex-1 flex-col overflow-hidden border-r border-line bg-sidebar p-12 lg:flex">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-accent-subtle blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-accent-subtle blur-[90px]" />

        <div className="relative z-10 flex items-center gap-3">
          <WhisperFlowLogo className="h-6 w-auto" />
        </div>

        <AuthCarousel />

        <p className="label relative z-10 text-center text-secondary">
          Built for support teams and product managers
        </p>
      </section>

      <section className="flex w-full items-center justify-center bg-base p-8 lg:w-[480px] lg:border-l lg:border-line">
        <div className="w-full max-w-[360px]">
          <h2 className="title">{heading}</h2>
          <p className="body mt-1 text-secondary">{subheading}</p>
          <div className="mt-8">{children}</div>
        </div>
      </section>
    </div>
  )
}
