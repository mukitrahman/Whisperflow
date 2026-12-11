import { describe, expect, it } from 'vitest'
import { formatClock, formatDuration, planLimit, usageSummary, WARNING_THRESHOLD } from '@/lib/usage'

describe('usageSummary', () => {
  it('computes used, remaining and percent for a capped plan', () => {
    expect(usageSummary(30, 60)).toEqual({ used: 30, limit: 60, remaining: 30, percent: 50, level: 'ok' })
  })

  it('warns at the threshold (51 of 60 minutes is 85%)', () => {
    expect(WARNING_THRESHOLD).toBe(0.85)
    expect(usageSummary(51, 60).level).toBe('warning')
    expect(usageSummary(50, 60).level).toBe('ok')
  })

  it('is exceeded at or over the limit and never reports negative remaining', () => {
    const s = usageSummary(65, 60)
    expect(s.level).toBe('exceeded')
    expect(s.remaining).toBe(0)
    expect(s.percent).toBe(100)
  })

  it('treats a null limit as unlimited', () => {
    expect(usageSummary(900, null)).toEqual({ used: 900, limit: null, remaining: null, percent: 0, level: 'ok' })
  })
})

describe('planLimit', () => {
  it('maps plans to monthly minute limits', () => {
    expect(planLimit('free')).toBe(60)
    expect(planLimit('pro')).toBe(500)
    expect(planLimit('enterprise')).toBeNull()
  })
})

describe('duration formatting', () => {
  it('formats seconds as "1m 42s" and "0m 28s"', () => {
    expect(formatDuration(102)).toBe('1m 42s')
    expect(formatDuration(28)).toBe('0m 28s')
  })

  it('formats a recording clock as m:ss', () => {
    expect(formatClock(42)).toBe('0:42')
    expect(formatClock(125)).toBe('2:05')
  })
})
