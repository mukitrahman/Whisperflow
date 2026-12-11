/**
 * Usage and quota logic (WF-122, WF-123, WF-125, WF-404).
 * Pure functions: no store, no I/O.
 */
import type { PlanId } from '@/data/types'

/** Show the usage warning once this share of the monthly limit is used. */
export const WARNING_THRESHOLD = 0.85

export type UsageLevel = 'ok' | 'warning' | 'exceeded'

export interface UsageSummary {
  used: number
  /** null means unlimited. */
  limit: number | null
  remaining: number | null
  /** 0–100, rounded. Always 0 for unlimited plans. */
  percent: number
  level: UsageLevel
}

const PLAN_LIMITS: Record<PlanId, number | null> = {
  free: 60,
  pro: 500,
  enterprise: null
}

/** Monthly dictation minutes included in a plan (null = unlimited). */
export function planLimit(plan: PlanId): number | null {
  return PLAN_LIMITS[plan]
}

/** Summarise minutes used against a limit, including the warning level. */
export function usageSummary(used: number, limit: number | null): UsageSummary {
  if (limit === null) return { used, limit, remaining: null, percent: 0, level: 'ok' }
  const ratio = used / limit
  return {
    used,
    limit,
    remaining: Math.max(0, limit - used),
    percent: Math.min(100, Math.round(ratio * 100)),
    level: ratio >= 1 ? 'exceeded' : ratio >= WARNING_THRESHOLD ? 'warning' : 'ok'
  }
}

/** "1m 42s" — used for history entry durations. */
export function formatDuration(totalSec: number): string {
  const m = Math.floor(totalSec / 60)
  const s = totalSec % 60
  return `${m}m ${String(s).padStart(2, '0')}s`
}

/** "0:42" — the live recording clock. */
export function formatClock(totalSec: number): string {
  const m = Math.floor(totalSec / 60)
  const s = totalSec % 60
  return `${m}:${String(s).padStart(2, '0')}`
}
