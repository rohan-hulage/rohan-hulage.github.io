import explainly from '../assets/explainly-home.webp'
import rfp from '../assets/rfp-comparison.webp'
import type { Project } from './types'

export const projects: Project[] = [
  {
    name: 'Explainly',
    tagline: 'Turns any topic into a lesson you can follow',
    summary:
      'An interactive learning platform. Ask about a topic and get a simple explanation, real-life examples, step-by-step diagrams and a quiz, at beginner, intermediate or advanced level.',
    highlights: [
      { icon: 'sparkles', text: 'Gemini writes each new lesson, then a second request fact-checks its diagrams' },
      { icon: 'shield', text: 'The prompt and API key stay on the server, with usage limits per visitor' },
      { icon: 'database', text: 'Lessons are saved, so a repeated topic opens without another AI request' },
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'Gemini', 'Tailwind CSS', 'Zustand', 'Vite'],
    repo: 'https://github.com/rohan-hulage/Explainly',
    image: { src: explainly, alt: 'Explainly home page with a search box, level picker and lesson preview' },
  },
  {
    name: 'AutoRFP',
    tagline: 'Runs a request for proposal from first draft to vendor choice',
    summary:
      'An AI-powered procurement system. Describe what you need in plain language and it drafts the RFP, emails vendors, reads their replies and recommends a proposal.',
    highlights: [
      { icon: 'form', text: 'Turns a rough description into a structured RFP' },
      { icon: 'mail', text: 'Reads vendor replies and attachments from the inbox and extracts price, timeline and warranty' },
      { icon: 'scale', text: 'Compares proposals side by side and explains its recommendation' },
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'Prisma', 'Gemini'],
    repo: 'https://github.com/rohan-hulage/AI-Powered-RFP-Management-System',
    image: {
      src: rfp,
      alt: 'AutoRFP screen recommending one vendor, with a table comparing price, timeline, pros and cons',
      note: 'Shown with sample data',
    },
  },
]
