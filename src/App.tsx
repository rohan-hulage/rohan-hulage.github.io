import Header from './components/Header.tsx'
import Contact from './sections/Contact.tsx'
import Experience from './sections/Experience.tsx'
import Hero from './sections/Hero.tsx'
import Projects from './sections/Projects.tsx'
import Skills from './sections/Skills.tsx'

export default function App() {
  return (
    <>
      <a className="skipLink" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
      </main>
      <Contact />
    </>
  )
}
