import { describe, expect, it } from 'vitest'
import { cleanTranscript, titleFrom, wordCount } from '@/lib/transcript'

describe('cleanTranscript', () => {
  it('strips filler words (WF-105)', () => {
    expect(cleanTranscript('um so I think uh we should you know ship it')).toBe('So I think we should ship it.')
  })

  it('adds capitalisation and a final period (WF-106)', () => {
    expect(cleanTranscript('hello team. this is great')).toBe('Hello team. This is great.')
  })

  it('applies spoken punctuation commands (WF-107)', () => {
    expect(cleanTranscript('is this ready question mark yes period')).toBe('Is this ready? Yes.')
    expect(cleanTranscript('first point comma second point')).toBe('First point, second point.')
  })

  it('handles "new line" and "new paragraph"', () => {
    expect(cleanTranscript('hi team new paragraph see you')).toBe('Hi team.\n\nSee you.')
    expect(cleanTranscript('line one new line line two')).toBe('Line one\nLine two.')
  })

  it('turns spoken ordinals into a numbered list (WF-109)', () => {
    expect(cleanTranscript('agenda colon first budget second hiring third launch')).toBe(
      'Agenda:\n1. Budget\n2. Hiring\n3. Launch'
    )
  })

  it('capitalises the pronoun i', () => {
    expect(cleanTranscript('i think i can')).toBe('I think I can.')
  })

  it('returns empty text for empty input', () => {
    expect(cleanTranscript('   ')).toBe('')
  })
})

describe('wordCount', () => {
  it('counts words, ignoring list markers and extra whitespace', () => {
    expect(wordCount('Hello  team.\n1. Budget')).toBe(3)
    expect(wordCount('')).toBe(0)
  })
})

describe('titleFrom', () => {
  it('uses the first few words of the first sentence', () => {
    expect(titleFrom('Quick note to self about the design review. More text.')).toBe(
      'Quick note to self about the design…'
    )
    expect(titleFrom('Short one.')).toBe('Short one')
  })
})
