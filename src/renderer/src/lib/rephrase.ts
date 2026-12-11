/**
 * AI Rephrase (WF-108), mocked with deterministic rules so the prototype works
 * offline. Each tone is a list of text substitutions plus an optional
 * greeting and closing. `variant` lets "Regenerate" produce a different result.
 */

export type Tone = 'formal' | 'casual' | 'concise' | 'friendly'
export const TONES: Tone[] = ['formal', 'casual', 'concise', 'friendly']

type Rule = [RegExp, string]

const EXPAND_CONTRACTIONS: Rule[] = [
  [/\bdon't\b/gi, 'do not'],
  [/\bdoesn't\b/gi, 'does not'],
  [/\bcan't\b/gi, 'cannot'],
  [/\bwon't\b/gi, 'will not'],
  [/\bit's\b/gi, 'it is'],
  [/\bI'm\b/g, 'I am'],
  [/\bwe're\b/gi, 'we are'],
  [/\bgonna\b/gi, 'going to'],
  [/\bwanna\b/gi, 'want to']
]

const CONTRACT: Rule[] = [
  [/\bdo not\b/gi, "don't"],
  [/\bdoes not\b/gi, "doesn't"],
  [/\bcannot\b/gi, "can't"],
  [/\bwill not\b/gi, "won't"],
  [/\bit is\b/gi, "it's"],
  [/\bI am\b/g, "I'm"],
  [/\bwe are\b/gi, "we're"]
]

/** Hedges and filler phrases that add length without meaning. */
const HEDGES: Rule[] = [
  [/\bso basically\b,?\s*/gi, ''],
  [/\bbasically\b,?\s*/gi, ''],
  [/\bI think\s+/gi, ''],
  [/\bjust\s+/gi, ''],
  [/\breally\s+/gi, ''],
  [/\bAnd also\b/g, 'Also'],
  [/,\s*so\b/gi, ',']
]

const FORMAL_WORDS: Rule[] = [
  [/^(hey|hi|hello)\b/i, 'Hi'],
  [/\bway better\b/gi, 'more effectively'],
  [/\bstuff\b/gi, 'matter'],
  [/\btake a look at\b/gi, 'review'],
  [/\bASAP\b/g, 'as soon as possible']
]

const greetings = ['Hi there! ', 'Hey! ', 'Hope you are doing well! ']
const closings = ['Thanks so much!', 'Appreciate it!', 'Cheers!']

const apply = (text: string, rules: Rule[]) => rules.reduce((s, [re, to]) => s.replace(re, to), text)

/** Re-capitalise sentence starts and tidy spacing after substitutions. */
const tidy = (s: string) =>
  s
    .replace(/\s{2,}/g, ' ')
    .replace(/\s+([,.?!])/g, '$1')
    .replace(/(^|[.?!]\s+)([a-z])/g, (_, p: string, c: string) => p + c.toUpperCase())
    .trim()

/** Rephrase `text` in the given tone. Same input → same output. */
export function rephrase(text: string, tone: Tone, variant = 0): string {
  const pick = <T>(list: T[]) => list[variant % list.length]
  switch (tone) {
    case 'formal':
      return tidy(apply(apply(apply(text, HEDGES), EXPAND_CONTRACTIONS), FORMAL_WORDS))
    case 'casual':
      return tidy(apply(text, CONTRACT).replace(/^(hello|hi)\b/i, 'Hey'))
    case 'concise':
      return tidy(apply(apply(text, HEDGES), FORMAL_WORDS).replace(/^(hi|hey|hello)( team)?,?\s*/i, ''))
    case 'friendly': {
      const body = tidy(apply(text, CONTRACT))
      const hasGreeting = /^(hi|hey|hello)\b/i.test(body)
      return `${hasGreeting ? '' : pick(greetings)}${body} ${pick(closings)}`
    }
  }
}

/** Words removed and added between two versions (shown as "-26 / +18" in the UI). */
export function wordDiff(before: string, after: string): { removed: number; added: number } {
  const words = (s: string) => s.toLowerCase().match(/[a-z0-9']+/g) ?? []
  const remaining = new Map<string, number>()
  for (const w of words(before)) remaining.set(w, (remaining.get(w) ?? 0) + 1)

  let added = 0
  for (const w of words(after)) {
    const n = remaining.get(w) ?? 0
    if (n > 0) remaining.set(w, n - 1)
    else added++
  }
  const removed = [...remaining.values()].reduce((a, b) => a + b, 0)
  return { removed, added }
}
