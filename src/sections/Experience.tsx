import Icon from '../components/Icon.tsx'
import { currentJob, education, learning, pastJobs } from '../content/experience.ts'
import styles from './Experience.module.css'

export default function Experience() {
  return (
    <section id="experience" className="section wrap" aria-labelledby="experience-title">
      <h2 id="experience-title">Experience</h2>

      <article className={styles.current}>
        <header>
          <div>
            <h3>{currentJob.company}</h3>
            <p>{currentJob.role}</p>
          </div>
          <p className={styles.period}>{currentJob.period}</p>
        </header>
        <ul className={styles.areas}>
          {currentJob.areas.map((area) => (
            <li key={area.title}>
              <span className={styles.areaIcon}>
                <Icon name={area.icon} />
              </span>
              <h4>{area.title}</h4>
              <p>{area.detail}</p>
            </li>
          ))}
        </ul>
        <p className={styles.learning}>
          <Icon name="sparkles" />
          {learning}
        </p>
      </article>

      <div className={styles.earlier}>
        {pastJobs.map((job) => (
          <article key={job.company}>
            <p className={styles.period}>{job.period}</p>
            <h3>{job.company}</h3>
            <p>{job.role}</p>
            <ul>
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
        <article>
          <p className={styles.period}>{education.period}</p>
          <h3>{education.qualification}</h3>
          <p>{education.school}</p>
          <p className={styles.grade}>
            <Icon name="degree" />
            {education.result}
          </p>
        </article>
      </div>
    </section>
  )
}
