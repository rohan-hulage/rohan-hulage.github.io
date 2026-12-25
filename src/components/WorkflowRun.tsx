import { useEffect, useState, type CSSProperties } from 'react'
import { scenarios } from '../content/scenarios.ts'
import type { FlowNode } from '../content/types.ts'
import Icon from './Icon.tsx'
import styles from './WorkflowRun.module.css'

const STEP_MS = 950

/** Node centres on a 100 x 100 canvas, in the order the steps run. */
const spots = [
  { x: 50, y: 11 },
  { x: 50, y: 37 },
  { x: 17, y: 65 },
  { x: 50, y: 65 },
  { x: 83, y: 65 },
  { x: 50, y: 91 },
]

/** Each edge lights up when the step it leads to has started. */
const edges = [
  { step: 1, d: 'M50 11 V37' },
  { step: 2, d: 'M50 37 C50 54 17 48 17 65' },
  { step: 3, d: 'M50 37 V65' },
  { step: 4, d: 'M50 37 C50 54 83 48 83 65' },
  { step: 5, d: 'M17 65 C17 82 50 75 50 91' },
  { step: 5, d: 'M50 65 V91' },
  { step: 5, d: 'M83 65 C83 82 50 75 50 91' },
]

/**
 * Plays an example automation once per selection. The finished state is what
 * gets prerendered, and what people who prefer reduced motion see.
 */
export default function WorkflowRun() {
  const [scenario, setScenario] = useState(scenarios[0])
  const [run, setRun] = useState(0)
  const nodes: FlowNode[] = [scenario.trigger, scenario.engine, ...scenario.tools, scenario.result]
  const [step, setStep] = useState(nodes.length)
  const finished = step >= nodes.length

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let current = 0
    const tick = () => {
      setStep(current)
      if (current === spots.length) window.clearInterval(timer)
      current += 1
    }
    const timer = window.setInterval(tick, STEP_MS)
    const start = window.setTimeout(tick, 0)
    return () => {
      window.clearInterval(timer)
      window.clearTimeout(start)
    }
  }, [scenario, run])

  const state = (index: number) => (index < step ? styles.done : index === step ? styles.active : '')

  return (
    <section className={styles.panel} aria-label="Example automations">
      <div className={styles.tabs} role="group" aria-label="Choose an example">
        {scenarios.map((item) => (
          <button key={item.id} type="button" aria-pressed={item.id === scenario.id} onClick={() => setScenario(item)}>
            {item.tab}
          </button>
        ))}
      </div>

      <div className={styles.canvas}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {edges.map((edge) => (
            <path key={edge.d} d={edge.d} className={`${styles.edge} ${state(edge.step)}`} />
          ))}
        </svg>
        <ol className={styles.nodes}>
          {nodes.map((node, index) => (
            <li
              key={`${scenario.id}-${node.label}`}
              className={`${styles.node} ${index === 1 ? styles.engine : ''} ${state(index)}`}
              style={{ '--x': `${spots[index].x}%`, '--y': `${spots[index].y}%` } as CSSProperties}
            >
              <span className={styles.nodeIcon}>
                <Icon name={node.icon} size={index === 1 ? 22 : 18} />
              </span>
              {node.label}
            </li>
          ))}
        </ol>
      </div>

      <div className={styles.log}>
        <ol>
          {nodes.map((node, index) => (
            <li key={`${scenario.id}-${node.log}`} className={state(index)}>
              {node.log}
            </li>
          ))}
        </ol>
      </div>

      <div className={styles.footer}>
        <span>Illustrative examples with sample data</span>
        <button type="button" onClick={() => setRun(run + 1)} disabled={!finished}>
          <Icon name="rerun" size={16} />
          Run again
        </button>
      </div>
    </section>
  )
}
