import avatar from '../assets/avatar.webp'
import ButtonLink from '../components/ButtonLink.tsx'
import { profile } from '../content/profile.ts'
import styles from './Contact.module.css'

export default function Contact() {
  return (
    <footer id="contact" className="wrap">
      <div className={styles.panel}>
        <img src={avatar} alt="Illustration of Abhishek" width="200" height="200" loading="lazy" />
        <div>
          <h2>Have something worth automating?</h2>
          <p>I’m open to AI automation and software engineering roles. Tell me about yours.</p>
          <div className={styles.actions}>
            {profile.email ? (
              <a className={styles.main} href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            ) : (
              <a className={styles.main} href={profile.linkedin}>
                Message me on LinkedIn
              </a>
            )}
            <ButtonLink href={profile.resume} download icon="download">
              Download resume
            </ButtonLink>
            {profile.email && <ButtonLink href={profile.linkedin}>LinkedIn</ButtonLink>}
            <ButtonLink href={profile.github}>GitHub</ButtonLink>
          </div>
        </div>
      </div>
    </footer>
  )
}
