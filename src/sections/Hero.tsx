import ButtonLink from '../components/ButtonLink.tsx'
import Icon from '../components/Icon.tsx'
import WorkflowRun from '../components/WorkflowRun.tsx'
import { profile } from '../content/profile.ts'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <div className={`wrap ${styles.hero}`}>
      <div className={styles.copy}>
        <p className={styles.status}>{profile.availability}</p>
        <h1>{profile.headline}</h1>
        <p className={styles.intro}>{profile.intro}</p>
        <div className={styles.actions}>
          <ButtonLink href={profile.resume} download icon="download" look="primary">
            Download resume
          </ButtonLink>
          {profile.email && (
            <ButtonLink href={`mailto:${profile.email}`} icon="mail">
              Email me
            </ButtonLink>
          )}
          <ButtonLink href={profile.linkedin}>LinkedIn</ButtonLink>
          <ButtonLink href={profile.github}>GitHub</ButtonLink>
        </div>
        <ul className={styles.facts}>
          {profile.facts.map((fact) => (
            <li key={fact.text}>
              <Icon name={fact.icon} size={18} />
              {fact.text}
            </li>
          ))}
        </ul>
      </div>
      <WorkflowRun />
    </div>
  )
}
