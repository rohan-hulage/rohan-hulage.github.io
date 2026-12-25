import type { IconName } from '../components/Icon.tsx'

export interface Profile {
  name: string
  availability: string
  headline: string
  intro: string
  facts: { icon: IconName; text: string }[]
  /** Leave empty to hide the email button and point people to LinkedIn. */
  email: string
  linkedin: string
  github: string
  resume: string
}

export interface FlowNode {
  icon: IconName
  label: string
  /** What the run log says when this node finishes. */
  log: string
}

/** One example automation: a trigger, an engine, three tools and a result. */
export interface Scenario {
  id: string
  tab: string
  trigger: FlowNode
  engine: FlowNode
  tools: [FlowNode, FlowNode, FlowNode]
  result: FlowNode
}

export interface Job {
  role: string
  company: string
  period: string
}

export interface CurrentJob extends Job {
  areas: { icon: IconName; title: string; detail: string }[]
}

export interface PastJob extends Job {
  points: string[]
}

export interface Education {
  qualification: string
  school: string
  period: string
  result: string
}

export interface Project {
  name: string
  tagline: string
  summary: string
  highlights: { icon: IconName; text: string }[]
  stack: string[]
  repo: string
  live?: string
  image: { src: string; alt: string; note?: string }
}

export type SkillVisual = 'chat' | 'hub' | 'events' | 'app' | 'access' | 'none'

export interface SkillGroup {
  name: string
  visual: SkillVisual
  skills: string[]
}
