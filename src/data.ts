import type { EngineeringCapability } from './types'

export const engineeringCapabilities: EngineeringCapability[] = [
  {
    id: 'ai-powered-development',
    title: 'AI-Powered Development',
    shortDescription: 'Accelerate delivery with intelligent coding assistants and autonomous agents.',
    detailedDescription:
      'Apply generative AI throughout the delivery lifecycle to analyze requirements, produce code, and support engineering decisions.',
    category: 'Artificial Intelligence',
    icon: '✦',
    additionalInformation: 'Best suited to well-scoped work with automated validation and human approval gates.',
  },
  {
    id: 'test-automation',
    title: 'Test Automation',
    shortDescription: 'Build reliable quality gates across unit, integration, and end-to-end testing.',
    detailedDescription:
      'Create fast, repeatable feedback loops that validate behavior continuously and reduce manual regression effort.',
    category: 'Quality Engineering',
    icon: '✓',
    additionalInformation: 'Combines test strategy, automation frameworks, and actionable reporting.',
  },
  {
    id: 'devops-cicd',
    title: 'DevOps & CI/CD',
    shortDescription: 'Deliver software safely through automated build and release pipelines.',
    detailedDescription:
      'Standardize how software is built, validated, secured, and promoted across environments.',
    category: 'Platform Engineering',
    icon: '↻',
    additionalInformation: 'Supports repeatable releases while keeping approval and rollback controls visible.',
  },
  {
    id: 'process-automation',
    title: 'Process Automation',
    shortDescription: 'Remove repetitive work with dependable, observable automated workflows.',
    detailedDescription:
      'Connect systems and teams with workflows that enforce business rules and expose progress clearly.',
    category: 'Automation',
    icon: '⚙',
    additionalInformation: 'Focuses on traceability, exception handling, and measurable cycle-time improvements.',
  },
  {
    id: 'application-modernization',
    title: 'Application Modernization',
    shortDescription: 'Evolve legacy applications through pragmatic, low-risk modernization.',
    detailedDescription:
      'Improve maintainability, resilience, and deployment speed while preserving critical business behavior.',
    category: 'Architecture',
    icon: '◇',
    additionalInformation: 'Uses incremental change patterns to reduce migration risk and deliver value early.',
  },
  {
    id: 'developer-experience',
    title: 'Developer Experience',
    shortDescription: 'Help engineering teams move faster with clear tools and paved paths.',
    detailedDescription:
      'Create consistent local environments, documentation, templates, and self-service capabilities.',
    category: 'Engineering Enablement',
    icon: '⌘',
    additionalInformation: 'Optimizes onboarding, feedback speed, and everyday engineering workflows.',
  },
]
