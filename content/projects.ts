import type { Project } from './types';

/*
 * HOW TO ADD A PROJECT
 * 1. Copy one of the entries below and give it a new `id`.
 * 2. Pick a `color` and a `motif` (your editor autocompletes both).
 *    New project with no fitting animation? Use motif 'stack'.
 * 3. Push. The GitHub Action rebuilds the tiles, the project page and all five READMEs.
 * Only `en` is required in translated fields; other languages fall back to English.
 * Order here = order on the profile.
 */
export const projects: Project[] = [
  {
    id: 'agentic-ai-sales-billing',
    title: 'Agentic AI for sales billing',
    client: { en: 'Pharma corporation', es: 'Corporación farmacéutica', ca: 'Corporació farmacèutica', de: 'Pharmakonzern', it: 'Gruppo farmaceutico' },
    role: 'Technical consultant & developer',
    color: 'cobalt',
    motif: 'approval',
    story:
      'As a billing team, we want the monthly sales-billing data prepared, checked and delivered automatically, with a person approving every release.',
    built: [
      'One of the core developers of an agentic AI pilot connected to the sales system and the data warehouse.',
      'Turned business stories and acceptance criteria into technical requirements.',
      'Built a TypeScript Teams bot on Azure for monthly and ad-hoc deliveries, with completeness and plausibility checks.',
      'GDPR consent flow through a REST API, and four-eyes approvals with Adaptive Cards.',
      'LLM-based column matching on Azure AI Foundry, password-protected Excel output, SharePoint archiving and e-mail/SFTP delivery.',
    ],
    stack: ['TypeScript', 'Microsoft Teams', 'Adaptive Cards', 'Azure', 'Azure AI Foundry', 'SharePoint'],
  },
  {
    id: 'timesheet-processing',
    title: 'Timesheet processing & invoicing',
    client: { en: 'ERP software', es: 'Software ERP', ca: 'Programari ERP', de: 'ERP-Software', it: 'Software ERP' },
    role: 'Solution architect & AI engineer',
    color: 'saffron',
    motif: 'scan',
    story:
      'As a finance team, we want timesheets in any client format read automatically, so every invoice is right the first time.',
    built: [
      'Automated extraction of timesheet data from PDFs with OCR, Azure Document Intelligence and a LangChain pipeline, across several client formats.',
      'Progress streaming and authenticated access for the processing API.',
      'A data model that invoices several timesheets in the same period, where corrected timesheets supersede earlier ones.',
      "Coverage analysis comparing submitted hours with each client's allocation pattern, so missing or differing timesheets stand out.",
    ],
    stack: ['TypeScript', 'Azure Document Intelligence', 'LangChain', 'OCR', 'PostgreSQL'],
  },
  {
    id: 'robot-training-data',
    title: 'Robot training data integration',
    client: { en: 'Robotics company', es: 'Empresa de robótica', ca: 'Empresa de robòtica', de: 'Robotikunternehmen', it: 'Azienda di robotica' },
    role: 'API developer',
    color: 'turquoise',
    motif: 'delivery',
    story:
      "As a robotics platform team, we want every training session's data to arrive exactly once, even when the network doesn't cooperate.",
    built: [
      "Connected the client's operations system, which handles everything around a training session such as bookings, with the platform we build for them, as part of the project team.",
      "Specified the session-level data API (training time, episodes, datasets, data volume) together with the client's platform team.",
      'Designed reliable delivery: retry rules on the sending side, idempotent processing on the receiving side, no double counting.',
      "Brought the operations system's data into our platform: live cell health and per-project training data.",
    ],
    stack: ['TypeScript', 'REST API', 'OpenAPI', 'Idempotency', 'Retries'],
  },
  {
    id: 'microsoft-365-integration',
    title: 'Microsoft 365 integration',
    client: { en: 'ERP software', es: 'Software ERP', ca: 'Programari ERP', de: 'ERP-Software', it: 'Software ERP' },
    role: 'Integrations engineer',
    color: 'terracotta',
    motif: 'sync',
    story:
      'As an HR admin, I want the org chart and vacations to stay in sync with Microsoft 365, so nobody keeps them up to date twice.',
    built: [
      'An organisation chart with a hierarchy diagram, where admins edit managers right in the chart.',
      'Sync from Microsoft Entra ID with a preview before syncing, manual user matching, and sync of managers and employee attributes.',
      'Approved vacations synced to Outlook calendars through Microsoft Graph, with out-of-office replies that respect half days.',
      'An organisation-wide calendar for company closings and public holidays, plus a sync of past leaves.',
    ],
    stack: ['TypeScript', 'Microsoft Graph', 'Entra ID', 'Outlook', 'tRPC'],
  },
  {
    id: 'patient-apps',
    title: 'Patient mobile & web apps',
    client: { en: 'Health app', es: 'App de salud', ca: 'App de salut', de: 'Gesundheits-App', it: 'App per la salute' },
    role: 'Full-stack engineer',
    color: 'olive',
    motif: 'mobile',
    story:
      "As a patient, I want my documents, appointments and how I'm feeling in one place, on my phone or on the web.",
    built: [
      'Type-safe backend API for documents, dashboard data and AI chat, on PostgreSQL and S3 object storage.',
      'React Native client on a reusable design system, with a patient dashboard: health summaries, upcoming appointments, and a mood and pain check-in.',
      'End-to-end document management: upload with live status and retry, search, filters, bulk selection, in-app PDF viewer, and sharing that merges PDFs on the server.',
      'Google sign-in, including filling user profiles from the Google account and the production setup.',
    ],
    stack: ['TypeScript', 'React Native', 'Expo', 'PostgreSQL', 'S3', 'Google Sign-In'],
  },
];
