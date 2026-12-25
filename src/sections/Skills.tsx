import SkillVisual from '../components/SkillVisual.tsx'
import Tags from '../components/Tags.tsx'
import { skills } from '../content/skills.ts'
import styles from './Skills.module.css'

export default function Skills() {
  return (
    <section id="skills" className="section wrap" aria-labelledby="skills-title">
      <h2 id="skills-title">Skills</h2>
      <div className={styles.grid}>
        {skills.map((group) => (
          <article key={group.name} className={`${styles.tile} ${styles[group.visual]}`}>
            <h3>{group.name}</h3>
            {group.visual !== 'none' && (
              <div className={styles.visual}>
                <SkillVisual kind={group.visual} />
              </div>
            )}
            <Tags items={group.skills} label={group.name} />
          </article>
        ))}
      </div>
    </section>
  )
}
