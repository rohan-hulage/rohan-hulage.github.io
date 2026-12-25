import avatar from '../assets/avatar.webp'
import { profile } from '../content/profile.ts'
import ButtonLink from './ButtonLink.tsx'
import styles from './Header.module.css'
import ThemeToggle from './ThemeToggle.tsx'

const links = [
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`wrap ${styles.bar}`}>
        <a className={styles.name} href="#main">
          <img src={avatar} alt="" width="38" height="38" />
          {profile.name}
        </a>
        <nav className={styles.nav} aria-label="Sections">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className={styles.actions}>
          <ThemeToggle />
          <ButtonLink href={profile.resume} download icon="download" look="primary">
            Resume
          </ButtonLink>
        </div>
      </div>
    </header>
  )
}
