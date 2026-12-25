import type { CurrentJob, Education, PastJob } from './types'

export const currentJob: CurrentJob = {
  role: 'Software Engineer',
  company: 'Jet2 Travel Technologies',
  period: 'July 2024 to present',
  areas: [
    {
      icon: 'bot',
      title: 'AI agents',
      detail:
        'Build employee self-service agents with Microsoft Copilot Studio and Amazon Quick that give faster access to internal knowledge.',
    },
    {
      icon: 'workflow',
      title: 'Workflow automation',
      detail:
        'Automate approvals, notifications and cross-team handoffs with Power Automate, PowerShell and AWS services, cutting manual processing effort.',
    },
    {
      icon: 'app',
      title: 'Business apps',
      detail:
        'Develop Power Apps, SPFx web parts and Amazon Quick apps for multiple departments, replacing spreadsheets with role-based solutions on SharePoint and Dataverse.',
    },
    {
      icon: 'plug',
      title: 'Integrations',
      detail:
        'Connect SharePoint, Outlook, Teams, OneDrive and Microsoft Graph through REST APIs, custom connectors and PCF components.',
    },
    {
      icon: 'shield',
      title: 'Identity and access',
      detail:
        'Manage access requests in ServiceNow and Microsoft Entra ID, including security groups and role assignments, to least-privilege standards.',
    },
    {
      icon: 'rocket',
      title: 'Delivery',
      detail:
        'Own the work from requirements and technical design through Azure DevOps CI/CD releases, hyper-care and support.',
    },
  ],
}

export const learning =
  'Now exploring Python, LangChain and LangGraph for AI agents, and identifying business use cases for them.'

export const pastJobs: PastJob[] = [
  {
    role: 'Associate Software Engineer Intern',
    company: 'Akrity Computing',
    period: 'March 2024 to May 2024',
    points: [
      'Developed and deployed web applications to the cloud with Ruby on Rails, JavaScript, HTML and CSS.',
      'Supported infrastructure provisioning and CI/CD pipeline configuration.',
    ],
  },
  {
    role: 'Software Engineer Intern',
    company: 'Persistent Systems',
    period: 'January 2023 to May 2023',
    points: [
      'Developed REST APIs for enterprise applications with Java and Spring Boot.',
      'Tested backend code with JUnit and managed versions with Git.',
    ],
  },
]

export const education: Education = {
  qualification: 'BE in Computer Engineering',
  school: 'Dr. D. Y. Patil Institute of Technology, Pimpri',
  period: 'August 2019 to July 2023',
  result: 'CGPA 8.28 out of 10',
}
