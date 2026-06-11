export type Difficulty = 'easy' | 'medium' | 'hard'
export type VizType = 'sliding' | 'hashmap' | 'fixed_slide' | null

export interface Approach {
  name: string
  dot: 'dot-brute' | 'dot-better' | 'dot-optimal'
  tcClass: 'green' | 'amber' | 'red'
  scClass: 'green' | 'amber' | 'red'
  tc: string
  sc: string
  idea: string
  code: string
  viz: VizType
  defaultArr?: number[]
  defaultK?: number
}

export interface Question {
  id: string
  slug: string
  title: string
  difficulty: Difficulty
  topic: string
  tags: string[]
  desc: string
  approaches: Approach[]
}

export interface VizState {
  type: VizType
  arr: number[]
  k: number
  done: boolean
  left: number; right: number; sum: number; maxLen: number
  step: number; hsum: number; hmap: Record<number, number>
  newEntry: number | null; remMatch: number | null; hmaxLen: number
  fStep: number; fWin: number; fMax: number; fk: number
}
