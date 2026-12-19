import type { PaletteColor } from './types';

/** The skills drawer. Group names are translated in content/i18n.ts (skillGroups). */
export const skills: { group: 'build' | 'integrate' | 'ai' | 'ship' | 'consult'; color: PaletteColor; items: string[] }[] = [
  {
    group: 'build',
    color: 'cobalt',
    items: ['TypeScript', 'React', 'Next.js', 'React Native', 'Expo', 'Node.js', 'tRPC', 'Prisma', 'Drizzle', 'PostgreSQL', 'Tailwind', 'Material UI'],
  },
  {
    group: 'integrate',
    color: 'terracotta',
    items: ['Microsoft Graph', 'Entra ID', 'Microsoft 365', 'Business Central', 'Teams bots', 'Adaptive Cards', 'SharePoint', 'OAuth2', 'OData', 'OpenAPI'],
  },
  {
    group: 'ai',
    color: 'plum',
    items: ['Agentic AI', 'Azure AI Foundry', 'Azure Document Intelligence', 'LangChain', 'OpenAI'],
  },
  {
    group: 'ship',
    color: 'turquoise',
    items: ['Turborepo', 'pnpm', 'BullMQ', 'Azure', 'S3', 'Git', 'better-auth'],
  },
  {
    group: 'consult',
    color: 'saffron',
    items: ['Requirements analysis', 'Solution architecture', 'System integration', 'Data & information governance'],
  },
];
