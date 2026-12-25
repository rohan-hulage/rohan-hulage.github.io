import type { AnchorHTMLAttributes } from 'react'
import Icon, { type IconName } from './Icon.tsx'
import styles from './ButtonLink.module.css'

interface Props extends AnchorHTMLAttributes<HTMLAnchorElement> {
  icon?: IconName
  look?: 'primary' | 'quiet'
}

export default function ButtonLink({ icon, look = 'quiet', children, ...link }: Props) {
  return (
    <a className={`${styles.button} ${styles[look]}`} {...link}>
      {icon && <Icon name={icon} size={18} />}
      {children}
    </a>
  )
}
