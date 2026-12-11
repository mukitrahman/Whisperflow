/** App frame used on every authenticated screen: sidebar + centered content column. */
import type { ReactNode } from 'react'
import { AppSidebar } from './AppSidebar'

interface Props {
  children: ReactNode
}

export function AppShell({ children }: Props) {
  return (
    <div className="flex h-screen bg-base">
      <AppSidebar />
      <main className="flex min-w-0 flex-1 flex-col overflow-hidden bg-base">
        <div className="drag h-8 flex-shrink-0" />
        <div className="flex-1 overflow-y-auto">
          <div className="mx-auto w-full max-w-[1000px] px-10 pt-12 pb-12">{children}</div>
        </div>
      </main>
    </div>
  )
}
