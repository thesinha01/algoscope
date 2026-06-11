import { useState, useRef, useCallback } from 'react'
import type { VizState, VizType } from '../types'

export type LogEntry = { id: number; html: string }

export function makeInitialState(type: VizType, arr: number[], k: number): VizState {
  const a = [...arr]
  const safeK = Math.max(1, Math.min(k, a.length))
  return {
    type, arr: a, k, done: false,
    left: 0, right: 0, sum: a[0] ?? 0, maxLen: 0,
    step: 0, hsum: 0, hmap: {}, newEntry: null, remMatch: null, hmaxLen: 0,
    fStep: safeK, fWin: a.slice(0, safeK).reduce((s, x) => s + x, 0),
    fMax: a.slice(0, safeK).reduce((s, x) => s + x, 0), fk: safeK,
  }
}

export function useViz(type: VizType, defaultArr: number[], defaultK: number) {
  const [state, setState] = useState<VizState>(() => makeInitialState(type, defaultArr, defaultK))
  const [logs, setLogs] = useState<LogEntry[]>([])
  const logIdRef = useRef(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const addLog = useCallback((html: string) => {
    setLogs(prev => [...prev, { id: logIdRef.current++, html }])
  }, [])

  const reset = useCallback((arr?: number[], k?: number) => {
    if (intervalRef.current) { clearInterval(intervalRef.current); intervalRef.current = null }
    setState(makeInitialState(type, arr ?? defaultArr, k ?? defaultK))
    setLogs([])
  }, [type, defaultArr, defaultK])

  const stepOnce = useCallback(() => {
    setState(prev => {
      if (prev.done) return prev
      return doStep(prev, addLog)
    })
  }, [addLog])

  const runAll = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    intervalRef.current = setInterval(() => {
      setState(prev => {
        if (prev.done) { clearInterval(intervalRef.current!); intervalRef.current = null; return prev }
        return doStep(prev, addLog)
      })
    }, 380)
  }, [addLog])

  return { state, logs, stepOnce, runAll, reset }
}

function doStep(st: VizState, log: (h: string) => void): VizState {
  if (st.type === 'sliding') return stepSliding(st, log)
  if (st.type === 'hashmap') return stepHashmap(st, log)
  if (st.type === 'fixed_slide') return stepFixed(st, log)
  return st
}

function stepSliding(st: VizState, log: (h: string) => void): VizState {
  if (st.right >= st.arr.length) return { ...st, done: true }
  let { left, right, sum, maxLen, arr, k } = st
  while (left <= right && sum > k) {
    log(`<span class="chip chip-r">shrink</span> sum=${sum}&gt;k, remove arr[${left}]=${arr[left]}`)
    sum -= arr[left]; left++
  }
  log(`<span class="chip chip-b">R=${right}</span> L=${left} sum=${sum}`)
  if (sum === k) {
    const len = right - left + 1
    if (len > maxLen) maxLen = len
    log(`<span class="chip chip-g">match!</span> [${left}..${right}] len=${len} → maxLen=${maxLen}`)
  }
  right++
  if (right < arr.length) sum += arr[right]
  const done = right >= arr.length
  if (done) log(`<span class="chip chip-g">done</span> maxLen = ${maxLen}`)
  return { ...st, left, right, sum, maxLen, done }
}

function stepHashmap(st: VizState, log: (h: string) => void): VizState {
  if (st.step >= st.arr.length) return { ...st, done: true }
  const i = st.step, val = st.arr[i]
  let { hsum, hmap, hmaxLen, k } = st
  hsum += val
  const rem = hsum - k
  let newEntry: number | null = null, remMatch: number | null = null
  log(`<span class="chip chip-b">i=${i}</span> val=${val} → sum=${hsum} rem=${rem}`)
  if (hsum === k) { hmaxLen = i + 1; log(`<span class="chip chip-g">sum==k</span> len=${i + 1} → maxLen=${hmaxLen}`) }
  if (Object.prototype.hasOwnProperty.call(hmap, rem)) {
    remMatch = rem
    const len = i - hmap[rem]
    if (len > hmaxLen) hmaxLen = len
    log(`<span class="chip chip-a">rem found</span> map[${rem}]=${hmap[rem]} len=${len} → maxLen=${hmaxLen}`)
  } else log(`rem ${rem} not in map`)
  const newMap = { ...hmap }
  if (!Object.prototype.hasOwnProperty.call(newMap, hsum)) {
    newEntry = hsum; newMap[hsum] = i
    log(`<span class="chip chip-b">map.put</span>(${hsum}, ${i})`)
  } else log(`sum ${hsum} already in map`)
  const done = i + 1 >= st.arr.length
  if (done) log(`<span class="chip chip-g">done</span> maxLen = ${hmaxLen}`)
  return { ...st, step: i + 1, hsum, hmap: newMap, hmaxLen, newEntry, remMatch, done }
}

function stepFixed(st: VizState, log: (h: string) => void): VizState {
  if (st.fStep >= st.arr.length) return { ...st, done: true }
  let { fStep, fWin, fMax, fk, arr } = st
  const out = arr[fStep - fk], inn = arr[fStep]
  fWin += inn - out
  if (fWin > fMax) fMax = fWin
  log(`<span class="chip chip-b">slide</span> +${inn} −${out} → win=${fWin} → max=${fMax}`)
  fStep++
  const done = fStep >= arr.length
  if (done) log(`<span class="chip chip-g">done</span> maxSum = ${fMax}`)
  return { ...st, fStep, fWin, fMax, done }
}
