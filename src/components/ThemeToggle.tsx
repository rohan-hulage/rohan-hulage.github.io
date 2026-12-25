import Icon from './Icon.tsx'
import styles from './ThemeToggle.module.css'

/** The theme lives on <html data-theme>, set before first paint by index.html. */
function toggleTheme() {
  const root = document.documentElement
  const next = root.dataset.theme === 'light' ? 'dark' : 'light'
  root.dataset.theme = next
  try {
    localStorage.setItem('theme', next)
  } catch {
    // Storage can be blocked; the choice then lasts for this visit only.
  }
}

export default function ThemeToggle() {
  return (
    <button type="button" className={styles.toggle} onClick={toggleTheme} aria-label="Switch between light and dark">
      <span className={styles.sun}>
        <Icon name="sun" />
      </span>
      <span className={styles.moon}>
        <Icon name="moon" />
      </span>
    </button>
  )
}
