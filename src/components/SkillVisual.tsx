import type { SkillVisual as Visual } from '../content/types.ts'
import Icon, { type IconName } from './Icon.tsx'
import styles from './SkillVisual.module.css'

const connected: { icon: IconName; label: string }[] = [
  { icon: 'mail', label: 'Outlook' },
  { icon: 'message', label: 'Teams' },
  { icon: 'cloud', label: 'OneDrive' },
  { icon: 'database', label: 'SharePoint' },
]

/** Small illustrations of what each skill group is used for. */
export default function SkillVisual({ kind }: { kind: Visual }) {
  switch (kind) {
    case 'chat':
      return (
        <div className={styles.chat} aria-hidden="true">
          <p className={styles.user}>Which of my team’s access requests are still open?</p>
          <div className={styles.agent}>
            <span className={styles.badge}>
              <Icon name="bot" />
            </span>
            <div>
              <p>Two are waiting for your approval. Shall I open them?</p>
              <p className={styles.trace}>
                <span>
                  <Icon name="check" size={15} /> Checked ServiceNow
                </span>
                <span>
                  <Icon name="check" size={15} /> Checked Entra ID
                </span>
              </p>
            </div>
          </div>
        </div>
      )
    case 'hub':
      return (
        <div className={styles.hub} aria-hidden="true">
          <span className={styles.badge}>
            <Icon name="workflow" />
          </span>
          <ul>
            {connected.map((item) => (
              <li key={item.label}>
                <Icon name={item.icon} size={17} /> {item.label}
              </li>
            ))}
          </ul>
        </div>
      )
    case 'events':
      return (
        <ol className={styles.events} aria-hidden="true">
          <li>EventBridge</li>
          <li>Lambda</li>
          <li>SNS</li>
        </ol>
      )
    case 'app':
      return (
        <div className={styles.app} aria-hidden="true">
          <p>
            Request<b>Pending</b>
          </p>
          <p>
            Asset<b className={styles.ok}>Approved</b>
          </p>
          <p>
            Onboarding<b className={styles.ok}>Approved</b>
          </p>
        </div>
      )
    case 'access':
      return (
        <div className={styles.access} aria-hidden="true">
          <p>
            Reader <i className={styles.on} />
          </p>
          <p>
            Contributor <i />
          </p>
          <p>
            Owner <i />
          </p>
        </div>
      )
    case 'none':
      return null
  }
}
