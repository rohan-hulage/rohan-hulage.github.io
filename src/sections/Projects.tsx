import ButtonLink from '../components/ButtonLink.tsx'
import Icon from '../components/Icon.tsx'
import Tags from '../components/Tags.tsx'
import { projects } from '../content/projects.ts'
import styles from './Projects.module.css'

export default function Projects() {
  return (
    <section id="projects" className={`section ${styles.band}`} aria-labelledby="projects-title">
      <div className="wrap">
        <h2 id="projects-title">AI projects</h2>
        <div className={styles.list}>
          {projects.map((project) => (
            <article key={project.name} className={styles.project}>
              <figure className={styles.shot}>
                <img src={project.image.src} alt={project.image.alt} width="1500" height="938" loading="lazy" />
                {project.image.note && <figcaption>{project.image.note}</figcaption>}
              </figure>
              <div>
                <h3>{project.name}</h3>
                <p className={styles.tagline}>{project.tagline}</p>
                <p className={styles.summary}>{project.summary}</p>
                <ul className={styles.highlights}>
                  {project.highlights.map((item) => (
                    <li key={item.text}>
                      <Icon name={item.icon} />
                      {item.text}
                    </li>
                  ))}
                </ul>
                <Tags items={project.stack} label={`${project.name} is built with`} />
                <div className={styles.links}>
                  {project.live && (
                    <ButtonLink href={project.live} icon="external" look="primary">
                      Open the app
                    </ButtonLink>
                  )}
                  <ButtonLink href={project.repo} icon="external">
                    View code on GitHub
                  </ButtonLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
