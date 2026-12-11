/**
 * Transcript clean-up: the "AI processing layer", simulated with rules.
 * Covers filler removal (WF-105), auto-punctuation (WF-106), spoken
 * punctuation commands (WF-107) and spoken lists (WF-109).
 */

/** Filler words and phrases removed from dictation. Longest first so phrases win. */
const FILLERS = ['you know', 'i mean', 'um', 'uh', 'erm', 'hmm']

/** Spoken commands → the text they produce. Markers are resolved in a later pass. */
const COMMANDS: Array<[RegExp, string]> = [
  [/\s*\bnew paragraph\b\s*/gi, ' ¶¶ '],
  [/\s*\bnew line\b\s*/gi, ' ¶ '],
  [/\s*\bquestion mark\b/gi, '?'],
  [/\s*\bexclamation (?:mark|point)\b/gi, '!'],
  [/\s*\bfull stop\b/gi, '.'],
  [/\s*\bperiod\b/gi, '.'],
  [/\s*\bcomma\b/gi, ','],
  [/\s*\bcolon\b/gi, ':']
]

const ORDINALS = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth']

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

/** Capitalise sentence starts and "i", and end the block with a period if it has none. */
function punctuate(block: string, addFinalPeriod: boolean): string {
  let s = block.trim().replace(/\bi\b/g, 'I')
  if (!s) return s
  s = capitalize(s).replace(/([.?!:]\s+)([a-z])/g, (_, p: string, c: string) => p + c.toUpperCase())
  if (addFinalPeriod && !/[.?!:,]$/.test(s)) s += '.'
  return s
}

/**
 * "agenda: first budget second hiring third launch" → "Agenda:\n1. Budget\n2. Hiring\n3. Launch".
 * Only applies when "first" is followed by at least "second", so ordinary use of "first" is untouched.
 */
function formatList(text: string): string | null {
  const m = text.match(/^(.*?)\bfirst\b\s+(.+)$/i)
  // A list needs an intro ending in a colon ("agenda colon first …") and at least a "second" item.
  if (!m || !m[1].trim().endsWith(':') || !/\bsecond\b/i.test(m[2])) return null
  const items = `first ${m[2]}`
    .split(new RegExp(`\\b(?:${ORDINALS.join('|')})\\b`, 'i'))
    .map((x) => x.trim().replace(/[,.]$/, ''))
    .filter(Boolean)
  const intro = punctuate(m[1], false)
  const list = items.map((item, i) => `${i + 1}. ${capitalize(item)}`).join('\n')
  return intro ? `${intro}\n${list}` : list
}

/** Turn raw dictation into clean, punctuated text. */
export function cleanTranscript(raw: string): string {
  let s = ` ${raw.trim()} `
  if (!s.trim()) return ''

  for (const filler of FILLERS) s = s.replace(new RegExp(`\\s+${filler}\\b,?`, 'gi'), ' ')
  for (const [pattern, replacement] of COMMANDS) s = s.replace(pattern, replacement)
  s = s.replace(/\s+/g, ' ').trim()

  const list = formatList(s)
  if (list) return list

  // Paragraphs (¶¶) get punctuated as sentences; plain line breaks (¶) don't force a period.
  return s
    .split(/\s*¶¶\s*/)
    .map((para) => {
      const lines = para.split(/\s*¶\s*/)
      return lines.map((line, i) => punctuate(line, i === lines.length - 1)).join('\n')
    })
    .join('\n\n')
}

/** Words in a text, ignoring list numbers like "1.". */
export function wordCount(text: string): number {
  return text.split(/\s+/).filter((w) => w && !/^\d+\.$/.test(w)).length
}

/** A short title for a history entry: the first sentence, up to 7 words. */
export function titleFrom(text: string): string {
  const first = text.split(/[.?!\n]/)[0].trim()
  const words = first.split(/\s+/)
  return words.length > 7 ? `${words.slice(0, 7).join(' ')}…` : first
}
