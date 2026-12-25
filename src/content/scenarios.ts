import type { Scenario } from './types'

/** Example runs for the workflow panel at the top of the page. */
export const scenarios: Scenario[] = [
  {
    id: 'question',
    tab: 'Answer a question',
    trigger: { icon: 'message', label: 'Question in Teams', log: '“How do I request a new laptop?”' },
    engine: { icon: 'bot', label: 'Copilot Studio agent', log: 'Agent works out what is being asked' },
    tools: [
      { icon: 'search', label: 'SharePoint', log: 'Finds the equipment policy' },
      { icon: 'database', label: 'Dataverse', log: 'Finds the right request form' },
      { icon: 'users', label: 'Microsoft Graph', log: 'Checks who the manager is' },
    ],
    result: { icon: 'check', label: 'Answer with source', log: 'Replies with the steps, the form and the policy' },
  },
  {
    id: 'approval',
    tab: 'Route an approval',
    trigger: { icon: 'form', label: 'Request submitted', log: 'New purchase request from Power Apps' },
    engine: { icon: 'workflow', label: 'Power Automate flow', log: 'Flow picks the approval route' },
    tools: [
      { icon: 'user-check', label: 'Manager approval', log: 'Manager approves in Teams' },
      { icon: 'cloud', label: 'AWS Lambda', log: 'Order details sent to the next system' },
      { icon: 'database', label: 'Dataverse', log: 'Record updated' },
    ],
    result: { icon: 'bell', label: 'Team notified', log: 'Outlook and Teams messages sent' },
  },
  {
    id: 'access',
    tab: 'Grant access',
    trigger: { icon: 'ticket', label: 'ServiceNow request', log: 'Access request received' },
    engine: { icon: 'workflow', label: 'Access workflow', log: 'Workflow reads the role needed' },
    tools: [
      { icon: 'shield', label: 'Least privilege', log: 'Smallest suitable role chosen' },
      { icon: 'key', label: 'Entra ID', log: 'Role assignment prepared' },
      { icon: 'users', label: 'Security group', log: 'Added to the right group' },
    ],
    result: { icon: 'check', label: 'Access granted', log: 'Request closed and recorded' },
  },
]
