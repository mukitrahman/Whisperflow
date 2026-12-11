/** Two-column Settings layout: left sub-nav + outlet for the active tab. */
import { Outlet } from 'react-router-dom'
import { SettingsNav } from '@/components/layout/SettingsNav'

export function SettingsLayout() {
  return (
    <div className="flex h-full">
      <SettingsNav />
      <div className="flex-1 overflow-y-auto px-8">
        <Outlet />
      </div>
    </div>
  )
}

/** Shared frame for every Settings tab: title, description and a vertical section stack. */
export function SettingsPage({
  title,
  description,
  children
}: {
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <div className="mx-auto max-w-[720px]">
      <h1 className="title text-primary">{title}</h1>
      <p className="body mt-1 text-secondary">{description}</p>
      <div className="mt-8 flex flex-col gap-8">{children}</div>
    </div>
  )
}

/** A row with a title, help text, and a right-aligned control (toggle, select, etc). */
export function SettingsRow({
  title,
  description,
  control
}: {
  title: string
  description: string
  control: React.ReactNode
}) {
  return (
    <div className="flex items-center justify-between gap-6">
      <div>
        <div className="body-strong text-primary">{title}</div>
        <div className="body mt-1 text-secondary">{description}</div>
      </div>
      <div className="flex-shrink-0">{control}</div>
    </div>
  )
}

/** Card grouping several SettingsRows under one heading. */
export function SettingsSection({
  title,
  children
}: {
  title?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <section className="wf-card p-6">
      {title ? <h2 className="label mb-4 text-secondary">{title}</h2> : null}
      <div className="flex flex-col gap-5">{children}</div>
    </section>
  )
}
