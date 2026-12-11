import { describe, expect, it } from 'vitest'
import { expandSnippets, normalizeTrigger, validateSnippet } from '@/lib/snippets'
import type { Snippet } from '@/data/types'

const base: Snippet = {
  id: 's1',
  name: 'Email Sign-off',
  trigger: 'signoff',
  content: 'Best regards, Farhan',
  language: 'EN',
  category: 'Email',
  quiet: false,
  uses: 3
}

describe('normalizeTrigger', () => {
  it('strips a leading slash, spaces and upper case', () => {
    expect(normalizeTrigger('/SignOff ')).toBe('signoff')
    expect(normalizeTrigger('bug report')).toBe('bug-report')
  })
})

describe('validateSnippet', () => {
  const draft = { name: 'Hello', trigger: 'hello', content: 'Hi there!' }

  it('accepts a complete, unique snippet', () => {
    expect(validateSnippet(draft, [base])).toEqual({})
  })

  it('requires name, trigger and content', () => {
    expect(validateSnippet({ name: ' ', trigger: '', content: '' }, [])).toEqual({
      name: 'Give your snippet a name',
      trigger: 'Add a trigger word',
      content: 'Snippet content cannot be empty'
    })
  })

  it('rejects invalid characters in the trigger', () => {
    expect(validateSnippet({ ...draft, trigger: 'he!!o' }, []).trigger).toMatch(/letters, numbers/)
  })

  it('rejects a duplicate trigger, but not the snippet being edited', () => {
    expect(validateSnippet({ ...draft, trigger: '/signoff' }, [base]).trigger).toBe('/signoff is already in use')
    expect(validateSnippet({ ...draft, trigger: 'signoff' }, [base], 's1')).toEqual({})
  })
})

describe('expandSnippets', () => {
  it('replaces /trigger with the snippet content and reports which were used', () => {
    expect(expandSnippets('Thanks! /signoff', [base])).toEqual({
      text: 'Thanks! Best regards, Farhan',
      usedIds: ['s1']
    })
  })

  it('also expands the spoken form "slash signoff"', () => {
    expect(expandSnippets('Thanks. slash signoff', [base]).text).toBe('Thanks. Best regards, Farhan')
  })

  it('leaves unknown triggers alone', () => {
    expect(expandSnippets('see /unknown', [base])).toEqual({ text: 'see /unknown', usedIds: [] })
  })
})
