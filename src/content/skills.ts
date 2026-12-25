import type { SkillGroup } from './types'

export const skills: SkillGroup[] = [
  {
    name: 'Agentic AI',
    visual: 'chat',
    skills: ['Python', 'LangChain', 'LangGraph', 'AI Agents', 'Amazon Quick', 'Copilot Studio', 'Prompt Engineering'],
  },
  {
    name: 'Automation',
    visual: 'hub',
    skills: ['Power Automate', 'PowerShell', 'REST APIs', 'Custom Connectors'],
  },
  {
    name: 'AWS and CI/CD',
    visual: 'events',
    skills: ['IAM', 'EC2', 'Lambda', 'S3', 'EventBridge', 'SNS', 'CloudWatch', 'Azure DevOps Pipelines'],
  },
  {
    name: 'Business applications',
    visual: 'app',
    skills: ['Power Apps (Canvas, Model-Driven)', 'SPFx', 'PCF', 'SharePoint', 'Dataverse'],
  },
  {
    name: 'Identity and ITSM',
    visual: 'access',
    skills: ['Microsoft Entra ID', 'Microsoft Graph API', 'ServiceNow', 'DLP and Governance'],
  },
  {
    name: 'Programming and tools',
    visual: 'none',
    skills: ['TypeScript', 'JavaScript', 'React.js', 'Java', 'SQL', 'Git', 'GitHub', 'Harness', 'Visio'],
  },
]
