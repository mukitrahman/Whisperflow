/**
 * Snippet (voice shortcut) logic for WF-201: validation and text expansion.
 */
import type { Snippet } from '@/data/types'

export interface SnippetDraft {
  name: string
  trigger: string
  content: string
}

export type SnippetErrors = Partial<Record<keyof SnippetDraft, string>>

/** "/SignOff " → "signoff"; spaces become dashes ("bug report" → "bug-report"). */
export function normalizeTrigger(input: string): string {
  return input.trim().replace(/^\/+/, '').toLowerCase().replace(/\s+/g, '-')
}

/**
 * Check a snippet before saving. Returns an empty object when valid.
 * `editingId` is the snippet being edited, so it doesn't clash with its own trigger.
 */
export function validateSnippet(draft: SnippetDraft, existing: Snippet[], editingId?: string): SnippetErrors {
  const errors: SnippetErrors = {}
  const trigger = normalizeTrigger(draft.trigger)

  if (!draft.name.trim()) errors.name = 'Give your snippet a name'

  if (!trigger) errors.trigger = 'Add a trigger word'
  else if (!/^[a-z0-9-]+$/.test(trigger)) errors.trigger = 'Use letters, numbers or dashes only'
  else if (existing.some((s) => s.trigger === trigger && s.id !== editingId)) {
    errors.trigger = `/${trigger} is already in use`
  }

  if (!draft.content.trim()) errors.content = 'Snippet content cannot be empty'
  return errors
}

/**
 * Expand every "/trigger" (typed) or "slash trigger" (spoken) into its snippet content.
 * Unknown triggers are left untouched. Returns the new text and the ids used,
 * so the caller can bump usage counts.
 */
export function expandSnippets(text: string, snippets: Snippet[]): { text: string; usedIds: string[] } {
  const byTrigger = new Map(snippets.map((s) => [s.trigger, s]))
  const usedIds: string[] = []

  const out = text.replace(/(?:\/|\bslash\s+)([a-z0-9-]+)\b/gi, (match, raw: string) => {
    const snippet = byTrigger.get(raw.toLowerCase())
    if (!snippet) return match
    usedIds.push(snippet.id)
    return snippet.content
  })
  return { text: out, usedIds }
}
