/**
 * Simulated dictation: streams `demoDictation` one word at a time. No real mic.
 * Shared by the idle screen (start button) and the recording screen (live transcript).
 */
import { useEffect, useRef, useState } from 'react'
import { demoDictation } from '@/data/dummy'

interface Options {
  words?: string[]
  /** Milliseconds per word. */
  speed?: number
  onComplete?: () => void
}

interface State {
  transcript: string
  seconds: number
  recording: boolean
  words: number
  start: () => void
  stop: () => void
  reset: () => void
}

/** Split the scripted text into tokens while keeping punctuation attached. */
const tokens = demoDictation.split(/\s+/)

export function useDictation(options: Options = {}): State {
  const { speed = 160, onComplete } = options
  const list = options.words ?? tokens

  const [recording, setRecording] = useState(false)
  const [index, setIndex] = useState(0)
  const [seconds, setSeconds] = useState(0)

  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const clockRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(
    () => () => {
      tickRef.current && clearInterval(tickRef.current)
      clockRef.current && clearInterval(clockRef.current)
    },
    []
  )

  const stop = () => {
    tickRef.current && clearInterval(tickRef.current)
    clockRef.current && clearInterval(clockRef.current)
    tickRef.current = null
    clockRef.current = null
    setRecording(false)
  }

  const start = () => {
    if (recording) return
    setRecording(true)
    tickRef.current = setInterval(() => {
      setIndex((i) => {
        if (i >= list.length) {
          stop()
          onComplete?.()
          return i
        }
        return i + 1
      })
    }, speed)
    clockRef.current = setInterval(() => setSeconds((s) => s + 1), 1000)
  }

  const reset = () => {
    stop()
    setIndex(0)
    setSeconds(0)
  }

  const transcript = list.slice(0, index).join(' ')
  return { transcript, seconds, recording, words: index, start, stop, reset }
}
