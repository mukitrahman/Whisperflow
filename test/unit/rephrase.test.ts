import { describe, expect, it } from 'vitest'
import { rephrase, TONES, wordDiff } from '@/lib/rephrase'

const original =
  "Hey team, so basically I think we should go with the token bucket approach because it handles burst traffic way better. And also we don't have error messages yet. Can someone take a look at this stuff?"

describe('rephrase', () => {
  it('offers the four tones from the design', () => {
    expect(TONES).toEqual(['formal', 'casual', 'concise', 'friendly'])
  })

  it('formal: expands contractions and removes casual words', () => {
    const out = rephrase(original, 'formal')
    expect(out).toMatch(/^Hi team,/)
    expect(out).toContain('do not')
    expect(out).not.toMatch(/basically|stuff|way better/)
  })

  it('casual: uses contractions and a casual greeting', () => {
    const out = rephrase('Hello team, I do not think it is ready.', 'casual')
    expect(out).toBe("Hey team, I don't think it's ready.")
  })

  it('concise: drops hedges and is shorter than the original', () => {
    const out = rephrase(original, 'concise')
    expect(out).not.toMatch(/\bbasically\b|\bI think\b/)
    expect(out.length).toBeLessThan(original.length)
  })

  it('friendly: adds a warm closing', () => {
    expect(rephrase('Can you review this?', 'friendly')).toMatch(/Thanks so much!$/)
  })

  it('is deterministic, and a new variant gives a different result for Regenerate', () => {
    expect(rephrase(original, 'formal')).toBe(rephrase(original, 'formal'))
    expect(rephrase(original, 'friendly', 1)).not.toBe(rephrase(original, 'friendly', 0))
  })
})

describe('wordDiff', () => {
  it('counts words removed and added between two texts', () => {
    expect(wordDiff('a b c d', 'a b e')).toEqual({ removed: 2, added: 1 })
  })
})
