import type { Profile } from './types'

export const profile: Profile = {
  name: 'Abhishek Hulage',
  availability: 'Open to new roles',
  headline: 'AI agents and automation for enterprise teams',
  intro:
    'I’m an AI automation engineer. I build self-service agents connected to Microsoft 365 and enterprise systems, and automate business processes with Power Automate, Amazon Quick and AWS.',
  facts: [
    { icon: 'briefcase', text: '2+ years in enterprise automation' },
    { icon: 'building', text: 'Jet2 Travel Technologies' },
    { icon: 'pin', text: 'Pune, Maharashtra' },
  ],
  email: '',
  linkedin: 'https://www.linkedin.com/in/abhishek-hulage/',
  github: 'https://github.com/rohan-hulage',
  resume: `${import.meta.env.BASE_URL}Abhishek_Hulage_Resume.pdf`,
}
