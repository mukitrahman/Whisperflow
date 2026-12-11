/** WF-201: create / edit / delete a snippet. */
import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Field, Input, Textarea } from '@/components/ui/Input'
import { Modal } from '@/components/ui/Modal'
import { normalizeTrigger, validateSnippet } from '@/lib/snippets'
import { useApp } from '@/store/AppStore'
import type { Snippet } from '@/data/types'

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  snippet?: Snippet
}

export function SnippetModal({ open, onOpenChange, snippet }: Props) {
  const { state, dispatch } = useApp()
  const [form, setForm] = useState({
    name: snippet?.name ?? '',
    trigger: snippet?.trigger ?? '',
    content: snippet?.content ?? ''
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const submit = () => {
    const result = validateSnippet(form, state.snippets, snippet?.id)
    setErrors(result)
    if (Object.keys(result).length) return
    const payload: Snippet = {
      id: snippet?.id ?? `sn-${Date.now()}`,
      name: form.name.trim(),
      trigger: normalizeTrigger(form.trigger),
      content: form.content,
      language: snippet?.language ?? 'EN',
      category: snippet?.category ?? 'Work',
      quiet: snippet?.quiet ?? false,
      uses: snippet?.uses ?? 0
    }
    if (snippet) dispatch({ type: 'updateSnippet', id: snippet.id, patch: payload })
    else dispatch({ type: 'addSnippet', snippet: payload })
    onOpenChange(false)
  }

  const remove = () => {
    if (!snippet) return
    dispatch({ type: 'deleteSnippet', id: snippet.id })
    onOpenChange(false)
  }

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={snippet ? 'Edit snippet' : 'Create new snippet'}
      description="Say the trigger during dictation to insert the content."
      width="max-w-[560px]"
      footer={
        <>
          {snippet ? (
            <Button variant="danger" onClick={remove} className="mr-auto">
              <Trash2 className="h-4 w-4" /> Delete
            </Button>
          ) : null}
          <Button variant="secondary" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={submit}>{snippet ? 'Save changes' : 'Create snippet'}</Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <Field label="Snippet name" error={errors.name}>
          <Input
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            placeholder="Email Sign-off"
            invalid={!!errors.name}
          />
        </Field>
        <Field label="Trigger" hint="Say this phrase to insert the snippet" error={errors.trigger}>
          <div className="flex items-stretch rounded-md border border-line bg-surface-chip focus-within:border-accent">
            <span className="flex items-center border-r border-line px-3 body text-secondary">/</span>
            <input
              value={form.trigger.replace(/^\/+/, '')}
              onChange={(e) => setForm((f) => ({ ...f, trigger: e.target.value }))}
              placeholder="signoff"
              className="w-full bg-transparent px-3 py-3 body text-primary outline-none"
            />
          </div>
        </Field>
        <Field label="Content" error={errors.content}>
          <Textarea
            rows={6}
            value={form.content}
            onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
            placeholder="Best regards,&#10;Farhan"
            invalid={!!errors.content}
          />
        </Field>
      </div>
    </Modal>
  )
}
