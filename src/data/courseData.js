export const roadmapDays = [
  {
    id: 'day-1',
    day: 1,
    week: 1,
    title: 'Agency View vs. Sub-Accounts & Snapshots',
    estimatedTime: '45 min',
    focusTool: 'GHL Agency & Sub-Account Settings',
    summary:
      'Map out how GoHighLevel (GHL) separates your agency control panel from individual client workspaces, and package your baseline setup into a Snapshot (a saved account template).',
    tasks: [
      'Audit your existing 6-month GHL sub-account (client workspace) to list active pipelines, custom fields, and tags.',
      'Open Agency Settings to review user roles, permissions, and how sub-accounts inherit settings.',
      'Create one clean Snapshot (saved template) from your sandbox sub-account so you can clone or restore builds safely.',
    ],
  },
  {
    id: 'day-2',
    day: 2,
    week: 1,
    title: 'Custom Fields, Custom Values & Tag Hygiene',
    estimatedTime: '45 min',
    focusTool: 'GHL Settings -> Custom Fields & Values',
    summary:
      'Replace hardcoded text with Custom Values (shared placeholders like business phone or booking link) and organize Custom Fields (contact data slots) like a clean database.',
    tasks: [
      'Group your Custom Fields into clear folders (Lead Info, Attribution, Onboarding) instead of one long list.',
      'Create 5 Custom Values (global variables) for your calendar link, support email, and review link.',
      'Set a clear tag naming rule (for example: status:new-lead, source:meta-ads, trigger:enrich-n8n) to prevent tag clutter.',
    ],
  },
  {
    id: 'day-3',
    day: 3,
    week: 1,
    title: 'Email Deliverability (SPF, DKIM, DMARC) & A2P 10DLC',
    estimatedTime: '50 min',
    focusTool: 'GHL Domains & Trust Center',
    summary:
      'Verify that your automated emails land in the inbox and your US SMS messages pass carrier rules before building high-volume workflows.',
    tasks: [
      'Check your sending domain in GHL Email Services to confirm SPF, DKIM, and DMARC (email security records that prevent spam filtering) all show verified.',
      'Review Trust Center -> A2P 10DLC (US carrier registration for automated SMS) status and verify your opt-in checkbox wording on forms.',
      'Send a test email and SMS from a workflow to your own phone and inbox to confirm delivery.',
    ],
  },
  {
    id: 'day-4',
    day: 4,
    week: 1,
    title: 'Native Workflows: Triggers, Filters & If/Else Logic',
    estimatedTime: '50 min',
    focusTool: 'GHL Automation -> Workflows',
    summary:
      'Translate your n8n or Make branching experience into GHL Workflow triggers, trigger filters, and If/Else paths.',
    tasks: [
      'Practice adding specific Trigger Filters (conditions checked before a workflow even starts) to avoid unnecessary runs.',
      'Build a multi-branch If/Else step checking contact tags, custom fields, and reply status.',
      'Check Workflow Settings for "Allow Re-entry" and "Stop on Response" so contacts do not get stuck in repeat loops.',
    ],
  },
  {
    id: 'day-5',
    day: 5,
    week: 1,
    title: 'Goal Events, Wait Steps & Loop Prevention',
    estimatedTime: '45 min',
    focusTool: 'GHL Workflow Builder',
    summary:
      'Use Goal Events (checkpoints that pull a contact forward when they book or pay) to keep follow-up sequences clean and accurate.',
    tasks: [
      'Add a Goal Event (such as "Appointment Booked" or "Tag Added") to jump a contact out of a multi-day nurture sequence.',
      'Test Wait Steps using both fixed delays (Wait 2 hours) and time-window delays (Wait until 9:00 AM contact timezone).',
      'Review Execution Logs (the run history tab) to trace how a test contact moved step by step.',
    ],
  },
  {
    id: 'day-6',
    day: 6,
    week: 1,
    title: 'Calendars, Round-Robin Routing & Missed-Call Text-Back',
    estimatedTime: '60 min',
    focusTool: 'GHL Calendars & Phone Numbers',
    summary:
      'Set up Round-Robin calendars (even rotation across team members) and instant SMS follow-up for missed calls and no-shows.',
    tasks: [
      'Configure a Round-Robin calendar with buffer times and a 24-hour, 2-hour, and 15-minute reminder workflow.',
      'Enable Missed-Call Text-Back or build a Call Status workflow for busy, no-answer, and voicemail outcomes.',
      'Complete Sandbox Project 1: Speed-to-Lead Pipeline & Round-Robin Booking.',
    ],
  },
  {
    id: 'day-7',
    day: 7,
    week: 1,
    title: 'Week 1 Consolidation & Pipeline Stage Automation',
    estimatedTime: '45 min',
    focusTool: 'GHL Opportunities & Pipelines',
    summary:
      'Connect pipeline stage changes to automated cleanup actions so your sales board always reflects reality.',
    tasks: [
      'Build a workflow triggered by Opportunity Stage Changed that updates custom fields and removes old nurture tags.',
      'Test a No-Show recovery branch that moves the opportunity card and sends a one-click re-booking link.',
      'Take the first 5 questions of the scenario quiz to check your native GHL foundation.',
    ],
  },
  {
    id: 'day-8',
    day: 8,
    week: 2,
    title: 'Outbound Webhooks: GHL to n8n & Make.com',
    estimatedTime: '55 min',
    focusTool: 'GHL Webhook Action + n8n/Make',
    summary:
      'Send structured JSON (text-based data packets) from a GHL workflow to an external n8n or Make webhook URL.',
    tasks: [
      'Create a Webhook trigger node in n8n (or Custom Webhook in Make) and copy the test URL.',
      'Add a GHL Outbound Webhook action (POST method) and map {{contact.id}}, {{contact.email}}, and custom fields.',
      'Inspect the incoming JSON payload in n8n or Make to verify field names and data types.',
    ],
  },
  {
    id: 'day-9',
    day: 9,
    week: 2,
    title: 'GHL API v2 & Private Integration Tokens',
    estimatedTime: '60 min',
    focusTool: 'GHL Private Integrations + HTTP Request',
    summary:
      'Send enriched data back into GHL safely using Private Integration Tokens (secret access keys scoped to one sub-account).',
    tasks: [
      'Generate a Private Integration Token in GHL Sub-Account Settings with only the scopes you need (Contacts, Opportunities).',
      'Set up an HTTP Request node in n8n or Make with headers: Authorization: Bearer <token> and Version: 2021-07-28.',
      'Complete Sandbox Project 2: GHL <-> n8n JSON Webhook Enricher.',
    ],
  },
  {
    id: 'day-10',
    day: 10,
    week: 2,
    title: 'Stripe Payments, Failed-Payment Recovery & Onboarding',
    estimatedTime: '55 min',
    focusTool: 'GHL Payments & Stripe Triggers',
    summary:
      'Automate what happens when a card succeeds or fails, turning billing events into reliable onboarding and recovery workflows.',
    tasks: [
      'Map out the two main billing triggers: Payment Received (start onboarding) and Payment Failed (start recovery).',
      'Build a polite 3-step failed-payment follow-up with a Goal Event that stops the sequence as soon as payment succeeds.',
      'Complete Sandbox Project 3: Stripe Failed-Payment Recovery.',
    ],
  },
  {
    id: 'day-11',
    day: 11,
    week: 2,
    title: 'Google Sheets & Apps Script Reporting Sync',
    estimatedTime: '55 min',
    focusTool: 'GHL + Google Sheets / Apps Script',
    summary:
      'Push clean lead, booking, and revenue events into Google Sheets and use Apps Script (Google spreadsheet automation) for daily summaries.',
    tasks: [
      'Design a flat reporting sheet with columns: Date, Contact ID, Source, Pipeline Stage, and Booking Status.',
      'Connect GHL workflow events (via webhook or Apps Script Web App) to append or update rows without duplicates.',
      'Complete Sandbox Project 4: Google Sheets / Apps Script Reporting Sync.',
    ],
  },
  {
    id: 'day-12',
    day: 12,
    week: 2,
    title: 'Conversation AI & RAG Knowledge Base Setup',
    estimatedTime: '50 min',
    focusTool: 'GHL Conversation AI & Agent Studio',
    summary:
      'Configure GHL Conversation AI with a RAG Knowledge Base (business FAQs and website links the AI reads before replying) and calendar booking.',
    tasks: [
      'Upload 1 FAQ document or website URL into a GHL Knowledge Base and test answers inside the bot trainer.',
      'Set clear bot rules: tone, handoff trigger (when to pause AI and notify a human), and supported channels (SMS, Web Chat).',
      'Test a workflow that hands a replied missed-call lead over to Conversation AI.',
    ],
  },
  {
    id: 'day-13',
    day: 13,
    week: 2,
    title: 'Voice AI, Debugging & Loop Auditing',
    estimatedTime: '50 min',
    focusTool: 'GHL Voice AI & Execution Logs',
    summary:
      'Understand 2026 Voice AI phone agents and practice auditing broken workflows, failed webhooks, and duplicate contacts.',
    tasks: [
      'Review Voice AI prompt structure: greeting, qualifying questions, calendar booking action, and fallback transfer.',
      'Practice diagnosing a simulated failure: missing custom field, expired token, or infinite re-entry loop.',
      'Check Contact Deduplication settings so email and phone matches do not create split records.',
    ],
  },
  {
    id: 'day-14',
    day: 14,
    week: 2,
    title: 'SOP Documentation & Final Readiness Check',
    estimatedTime: '45 min',
    focusTool: 'Assessment & System SOPs',
    summary:
      'Document one complete system as a clear SOP (Standard Operating Procedure, or step-by-step guide) and finish your final readiness check.',
    tasks: [
      'Write a short 1-page SOP for one of your 4 sandbox builds listing Trigger, Steps, External Tools, and Failure Checks.',
      'Finish all 10 scenario quiz questions and review any missed explanations.',
      'Complete the 5-point Skill Self-Assessment to see which days or lessons to revisit.',
    ],
  },
];

export const conceptTranslation = [
  {
    id: 'trigger',
    familiarConcept: 'Webhook / App Trigger',
    familiarTool: 'n8n / Make / Zapier',
    ghlEquivalent: 'Workflow Trigger + Filters',
    notes:
      'Events like Form Submitted, Tag Added, or Pipeline Stage Changed start the run. Always add Trigger Filters so only matching contacts enter.',
  },
  {
    id: 'router',
    familiarConcept: 'Router / Switch / IF Node',
    familiarTool: 'n8n / Make',
    ghlEquivalent: 'If/Else Branch',
    notes:
      'Splits one workflow into multiple paths based on tags, custom fields, or appointment status.',
  },
  {
    id: 'variables',
    familiarConcept: 'Set Node / Env Variables',
    familiarTool: 'n8n / Apps Script',
    ghlEquivalent: 'Custom Values & Custom Fields',
    notes:
      'Custom Values store account-wide constants (like {{custom_values.booking_link}}). Custom Fields store per-contact data (like {{contact.lead_score}}).',
  },
  {
    id: 'delay',
    familiarConcept: 'Wait / Sleep / Schedule',
    familiarTool: 'n8n / Make / Zapier',
    ghlEquivalent: 'Wait Step + Goal Event',
    notes:
      'Wait steps pause for hours, days, or a time window. Goal Events pull a contact forward immediately if they book or pay.',
  },
  {
    id: 'http-out',
    familiarConcept: 'HTTP Request (Outbound)',
    familiarTool: 'n8n / Apps Script UrlFetchApp',
    ghlEquivalent: 'Webhook Action (POST)',
    notes:
      'Sends a JSON (structured text data) payload from GHL to an n8n, Make, or Apps Script Web App URL.',
  },
  {
    id: 'http-in',
    familiarConcept: 'Inbound API Update',
    familiarTool: 'n8n HTTP Node / Make Custom API',
    ghlEquivalent: 'GHL API v2 + Private Integration Token',
    notes:
      'Uses Bearer token auth and header Version: 2021-07-28 to update contacts, tags, or opportunities from outside GHL.',
  },
  {
    id: 'error-log',
    familiarConcept: 'Executions / Scenario History',
    familiarTool: 'n8n / Make',
    ghlEquivalent: 'Workflow Execution Logs & Enrollment History',
    notes:
      'Shows every contact who entered, which branch they took, and any skipped or failed webhook step.',
  },
  {
    id: 'blueprint',
    familiarConcept: 'JSON Export / Blueprint',
    familiarTool: 'n8n / Make',
    ghlEquivalent: 'GHL Snapshot',
    notes:
      'Packages pipelines, workflows, custom fields, calendars, and funnels into a reusable template.',
  },
];

export const lessons = [
  {
    id: 'lesson-1',
    title: '1. GHL Platform Architecture & Snapshots',
    category: 'Platform Setup',
    readTime: '4 min read',
    keyTakeaway:
      'GHL splits work into Agency View (global settings and templates) and Sub-Accounts (individual workspaces where workflows actually run).',
    sections: [
      {
        heading: 'How Agency View and Sub-Accounts Work Together',
        body: 'If you have used one GHL account for 6 months, you have mostly worked inside a single Sub-Account (one isolated workspace with its own contacts, calendars, and workflows). Agency View sits one level above and controls billing, user permissions, phone/email providers, and Snapshots.',
        bullets: [
          'Build and test automations inside a dedicated sandbox Sub-Account.',
          'Use Snapshots (saved account templates) to back up your workflows, custom fields, and pipelines before making big edits.',
          'Keep Custom Values (global placeholders) separate from Custom Fields (contact-level data) so templates stay easy to update.',
        ],
      },
      {
        heading: 'Clean Data Structure Before Building',
        body: 'Employers expect clean CRM hygiene. Group custom fields into folders, name tags with prefixes like status: or source:, and turn on contact deduplication (automatic merging by email or phone) so workflows do not fire twice for the same person.',
      },
    ],
    focusVideo: {
      title: "The Only GoHighLevel Tutorial You'll Ever Need (2026 Full Course)",
      channel: 'Nuno Tavares | Automated Marketer',
      publishedDate: 'Sep 4, 2026',
      duration: '8h 18m',
      url: 'https://www.youtube.com/watch?v=EOCoGEUvao4',
      whyThisVideo:
        '39 manual chapters with live GHL UI walkthroughs covering Agency vs. Sub-account separation and Snapshots, backed by 49 positive learner comments.',
      channelReputation:
        'Cited on Reddit (r/gohighlevel) as a strong technical resource; HighLevel Certified Administrator with Udemy, Substack, and Skool communities.',
      keyChapters: [
        {
          label: 'Agency vs. Sub-Account',
          time: '39:58',
          url: 'https://www.youtube.com/watch?v=EOCoGEUvao4&t=2398s',
        },
        {
          label: 'Snapshots Setup',
          time: '1:16:56',
          url: 'https://www.youtube.com/watch?v=EOCoGEUvao4&t=4616s',
        },
        {
          label: 'Sub-Account & Team',
          time: '1:43:05',
          url: 'https://www.youtube.com/watch?v=EOCoGEUvao4&t=6185s',
        },
      ],
    },
  },
  {
    id: 'lesson-2',
    title: '2. Native Workflows, Goal Events & Loop Safety',
    category: 'Native Workflows',
    readTime: '5 min read',
    keyTakeaway:
      'Think of a GHL Workflow as a visual state machine: Triggers let contacts in, If/Else branches route them, and Goal Events pull them forward when they convert.',
    sections: [
      {
        heading: 'Triggers, Filters, and Re-Entry Rules',
        body: 'In n8n or Make, every run processes one item. In GHL, workflows run on Contacts or Opportunities. Always check Workflow Settings before publishing:',
        bullets: [
          'Allow Re-entry: Keep OFF for one-time onboarding; turn ON for recurring events like appointment reminders or missed calls.',
          'Stop on Response: Useful for cold or warm follow-up so the bot stops texting once a human replies.',
          'Trigger Filters: Narrow the trigger at the door (for example, Form is "Quote Request" AND Tag does not include "customer").',
        ],
      },
      {
        heading: 'Using Goal Events Instead of Messy Branches',
        body: 'Instead of checking "Did they book?" after every single Wait step, place a Goal Event (an automatic checkpoint) near the end of your sequence. When the contact books an appointment or pays an invoice, GHL immediately jumps them to the Goal Event and skips the remaining reminders.',
      },
    ],
    focusVideo: {
      title: 'GoHighLevel Workflows Tutorial 2026 (Beginner to Advanced)',
      channel: 'GHL Wizard',
      publishedDate: 'Feb 22, 2026',
      duration: '37m 33s',
      url: 'https://www.youtube.com/watch?v=pgKCulPwEqg',
      whyThisVideo:
        '23 manual chapters covering Triggers, Advanced Actions, Workflow Settings (re-entry and stop-on-response), and AI Workflow Builder, with 66 active learner comments.',
      channelReputation:
        'Declan O\'Reilly ("The GHL Wizard") is a HighLevel SaaSPRENEUR award recipient known for GHL AI automation and snapshot workflows.',
      keyChapters: [
        {
          label: 'Triggers vs. Actions',
          time: '01:52',
          url: 'https://www.youtube.com/watch?v=pgKCulPwEqg&t=112s',
        },
        {
          label: 'Advanced Actions',
          time: '14:14',
          url: 'https://www.youtube.com/watch?v=pgKCulPwEqg&t=854s',
        },
        {
          label: 'Workflow Settings',
          time: '26:13',
          url: 'https://www.youtube.com/watch?v=pgKCulPwEqg&t=1573s',
        },
      ],
    },
  },
  {
    id: 'lesson-3',
    title: '3. Speed-to-Lead Pipelines & Round-Robin Calendars',
    category: 'Core Patterns',
    readTime: '4 min read',
    keyTakeaway:
      'Fast lead routing combines a form or ad trigger, Round-Robin owner assignment, instant SMS/email, and automated no-show recovery.',
    sections: [
      {
        heading: 'The 60-Second Speed-to-Lead Pattern',
        body: 'Speed-to-Lead is the number one workflow pattern requested in GHL automation roles. When a lead submits a form or completes a quiz, GHL should respond in under 60 seconds.',
        bullets: [
          'Assign User (Round-Robin): Rotates new leads evenly across sales reps.',
          'Create/Update Opportunity: Places a card in the "New Lead" pipeline stage.',
          'Send Instant SMS + Email + Internal Notification (or Slack webhook).',
          'Missed-Call Text-Back: If an inbound call ends as busy, no-answer, or voicemail, send a friendly SMS right away.',
        ],
      },
      {
        heading: 'No-Show Recovery Without Manual Checking',
        body: 'Pair every calendar with a reminder workflow (24 hours, 2 hours, and 15 minutes before). Add a second workflow triggered by Appointment Status = No-Show to move the pipeline card and send a polite re-booking link.',
      },
    ],
    focusVideo: {
      title: 'Round-Robin Calendars, Pipelines & Automations (from 2026 Full Course)',
      channel: 'Nuno Tavares | Automated Marketer',
      publishedDate: 'Sep 4, 2026',
      duration: 'Starts at 2:26:41',
      url: 'https://www.youtube.com/watch?v=EOCoGEUvao4&t=8801s',
      whyThisVideo:
        'Jumps straight to live 2026 UI builds for Round-Robin calendars, sales pipelines, and lead-response automations from the highest-rated 2026 GHL course.',
      channelReputation:
        'Cited on Reddit (r/gohighlevel) as a strong technical resource; HighLevel Certified Administrator with Udemy, Substack, and Skool communities.',
      keyChapters: [
        {
          label: 'Calendar Round Robin',
          time: '2:26:41',
          url: 'https://www.youtube.com/watch?v=EOCoGEUvao4&t=8801s',
        },
        {
          label: 'Pipelines',
          time: '3:05:40',
          url: 'https://www.youtube.com/watch?v=EOCoGEUvao4&t=11140s',
        },
        {
          label: 'Automations',
          time: '3:08:42',
          url: 'https://www.youtube.com/watch?v=EOCoGEUvao4&t=11322s',
        },
      ],
    },
  },
  {
    id: 'lesson-4',
    title: '4. Two-Way Webhooks: GHL <-> n8n & Make.com',
    category: 'Middleware & Webhooks',
    readTime: '5 min read',
    keyTakeaway:
      'Use GHL for CRM state and messaging, and offload heavy data enrichment, AI scoring, or multi-app sync to n8n or Make via JSON webhooks.',
    sections: [
      {
        heading: 'Outbound: Sending Data Out of GHL',
        body: 'Inside any GHL workflow, add the Webhook action (or Custom Webhook). GHL sends an HTTP POST request containing JSON (structured text data) with the contact fields and any custom data you map.',
        bullets: [
          'Always include {{contact.id}} in your payload so n8n or Make knows which record to update later.',
          'Add {{contact.email}}, {{contact.phone}}, and only the custom fields the external scenario actually needs.',
          'Use the n8n or Make test webhook URL first so you can inspect the exact JSON keys.',
        ],
      },
      {
        heading: 'Inbound: Sending Data Back to GHL',
        body: 'Once n8n or Make finishes enriching a lead or logging a Google Sheet row, it can either call an Inbound Webhook trigger in GHL or call GHL API v2 directly using an HTTP Request node.',
      },
    ],
    focusVideo: {
      title: 'n8n Webhook Tutorial: Send & Receive GoHighLevel Data (2026)',
      channel: 'Dan Wardrope',
      publishedDate: 'Aug 4, 2026',
      duration: '15m 57s',
      url: 'https://www.youtube.com/watch?v=wLJMAhoZpG8',
      whyThisVideo:
        '16 exact chapters walking through n8n Webhook triggers, GHL Outbound Webhooks, pinning JSON data, fixing JSON errors, and switching to the production URL.',
      channelReputation:
        'Founder of FlexxDigital, referenced on Reddit (r/gohighlevel) and Skool (B2B Leads Lab / Automation Agency Ninjas), and a GoHighLevel trial partner.',
      keyChapters: [
        {
          label: 'n8n Webhook Trigger',
          time: '01:18',
          url: 'https://www.youtube.com/watch?v=wLJMAhoZpG8&t=78s',
        },
        {
          label: 'Send Test Data from GHL',
          time: '02:18',
          url: 'https://www.youtube.com/watch?v=wLJMAhoZpG8&t=138s',
        },
        {
          label: 'Switch to Production URL',
          time: '13:03',
          url: 'https://www.youtube.com/watch?v=wLJMAhoZpG8&t=783s',
        },
      ],
    },
  },
  {
    id: 'lesson-5',
    title: '5. GHL API v2 & Private Integration Tokens',
    category: 'API & Auth',
    readTime: '4 min read',
    keyTakeaway:
      'Private Integration Tokens let n8n, Make, or Apps Script talk to one GHL sub-account securely without complex OAuth (multi-step login) servers.',
    sections: [
      {
        heading: 'Why Private Integration Tokens Matter',
        body: 'In older setups, connecting to GHL API v2 required building a full OAuth app with token refresh loops. For single-account or internal automation, GHL Private Integrations give you a static Bearer token (a secret access key) scoped strictly to the permissions you choose.',
        bullets: [
          'Generate the token under Sub-Account Settings -> Private Integrations.',
          'Grant only the scopes you need (for example: Contacts Read/Write, Opportunities Read/Write).',
          'In n8n or Make HTTP Request nodes, pass two headers: Authorization: Bearer YOUR_TOKEN and Version: 2021-07-28.',
        ],
      },
      {
        heading: 'Connecting Google Sheets & Apps Script',
        body: 'If you already use Google Apps Script (JavaScript inside Google Sheets), you can deploy a script as a Web App to receive GHL webhooks, or use UrlFetchApp.fetch() to push sheet updates back to GHL API v2 on a schedule.',
      },
    ],
    focusVideo: {
      title: 'GHL Private Integration Token (PIT), Headers & Location ID in n8n (2026)',
      channel: 'Dan Wardrope',
      publishedDate: 'Aug 4, 2026',
      duration: 'Starts at 05:28',
      url: 'https://www.youtube.com/watch?v=wLJMAhoZpG8&t=328s',
      whyThisVideo:
        'Shows the exact 2026 GHL Private Integration Token setup, Authorization Bearer header, Version and Content-Type headers, and Location ID mapping in n8n.',
      channelReputation:
        'Founder of FlexxDigital, referenced on Reddit (r/gohighlevel) and Skool (B2B Leads Lab / Automation Agency Ninjas), and a GoHighLevel trial partner.',
      keyChapters: [
        {
          label: 'Authorization Header',
          time: '05:28',
          url: 'https://www.youtube.com/watch?v=wLJMAhoZpG8&t=328s',
        },
        {
          label: 'Create GHL PIT Token',
          time: '06:28',
          url: 'https://www.youtube.com/watch?v=wLJMAhoZpG8&t=388s',
        },
        {
          label: 'Version & Content-Type Headers',
          time: '07:14',
          url: 'https://www.youtube.com/watch?v=wLJMAhoZpG8&t=434s',
        },
      ],
    },
  },
  {
    id: 'lesson-6',
    title: '6. Deliverability (SPF/DKIM/DMARC) & A2P 10DLC',
    category: 'Compliance & Reliability',
    readTime: '4 min read',
    keyTakeaway:
      'Even the best workflow fails if emails go to spam or carriers block SMS. Verify DNS records and A2P 10DLC registration early.',
    sections: [
      {
        heading: 'Email Security Records in Plain English',
        body: 'When you connect a dedicated sending domain in GHL, you add DNS records (domain settings) so inbox providers trust your automated emails:',
        bullets: [
          'SPF (Sender Policy Framework): Lists which servers are allowed to send email for your domain.',
          'DKIM (DomainKeys Identified Mail): Adds a digital signature proving the email was not altered.',
          'DMARC: Tells Gmail and Outlook what to do if SPF or DKIM fails.',
        ],
      },
      {
        heading: 'A2P 10DLC for US SMS',
        body: 'To send automated texts to US numbers via LC Phone, your business profile and campaign must be approved in the GHL Trust Center. Make sure your web forms include clear SMS opt-in consent checkboxes and links to a Privacy Policy and Terms page.',
      },
    ],
    focusVideo: {
      title: 'GoHighLevel A2P 10DLC Registration Step By Step | Get Approved On 1st Try',
      channel: 'Hasib Ashad',
      publishedDate: 'Mar 7, 2026',
      duration: '36m 31s',
      url: 'https://www.youtube.com/watch?v=8QdbzPavgJE',
      whyThisVideo:
        '12 chapters covering 2026 A2P carrier rules, IRS tax info matching, opt-in form consent rules, and Trust Center submission, with 94 active learner comments.',
      channelReputation:
        'Frequently recommended on Reddit (r/gohighlevel) for clear step-by-step GHL tutorials; runs the AI Agency Hub Skool community and has a Trustpilot profile.',
      keyChapters: [
        {
          label: 'Opt-in Form Rules',
          time: '14:49',
          url: 'https://www.youtube.com/watch?v=8QdbzPavgJE&t=889s',
        },
        {
          label: 'Business Profile Setup',
          time: '25:56',
          url: 'https://www.youtube.com/watch?v=8QdbzPavgJE&t=1556s',
        },
        {
          label: 'Trust Center Registration',
          time: '29:16',
          url: 'https://www.youtube.com/watch?v=8QdbzPavgJE&t=1756s',
        },
      ],
    },
  },
  {
    id: 'lesson-7',
    title: '7. 2026 AI Agents: Conversation AI, RAG & Voice AI',
    category: 'AI Automation',
    readTime: '5 min read',
    keyTakeaway:
      'Modern GHL bots use a RAG Knowledge Base (your real docs and URLs) to answer questions accurately and book directly onto your calendar.',
    sections: [
      {
        heading: 'Conversation AI & Knowledge Bases',
        body: 'GHL Conversation AI handles SMS, Web Chat, WhatsApp, and Instagram DMs. Instead of guessing answers, it reads from your RAG Knowledge Base (Retrieval-Augmented Generation, meaning the AI looks up your uploaded FAQs and website pages before replying).',
        bullets: [
          'Start in Suggestive mode while testing, then switch to Autopilot mode once answers are accurate.',
          'Connect a GHL Calendar so the bot can offer open time slots and book calls automatically.',
          'Add an escalation rule: if a lead asks for billing help or gets frustrated, pause the bot and notify a human.',
        ],
      },
      {
        heading: 'Voice AI & Debugging Best Practices',
        body: 'GHL Voice AI agents can answer inbound calls or place outbound qualification calls and book appointments live. Just like text workflows, keep prompts short, test edge cases, and document every trigger and handoff in a 1-page SOP (Standard Operating Procedure).',
      },
    ],
    focusVideo: {
      title: 'NEW GoHighLevel Voice AI Agent Tutorial 2026 (BEST Features & Upgrades)',
      channel: 'Sean Standberry',
      publishedDate: 'Jul 14, 2026',
      duration: '13m 37s',
      url: 'https://www.youtube.com/watch?v=traNTfd7HEk',
      whyThisVideo:
        '10 chapters demonstrating 2026 single-prompt AI agents, Prompt Optimizer, Custom Actions, and workflow-triggered outbound calling, with 14 engaged comments.',
      channelReputation:
        'Multi-year GoHighLevel Gold SaaS Award winner and agency owner praised for transparent walkthroughs of GHL\'s newest AI tools.',
      keyChapters: [
        {
          label: 'Build Agent with One Prompt',
          time: '01:17',
          url: 'https://www.youtube.com/watch?v=traNTfd7HEk&t=77s',
        },
        {
          label: 'Prompt Optimizer',
          time: '06:37',
          url: 'https://www.youtube.com/watch?v=traNTfd7HEk&t=397s',
        },
        {
          label: 'Custom Actions & Outbound Calling',
          time: '08:20',
          url: 'https://www.youtube.com/watch?v=traNTfd7HEk&t=500s',
        },
      ],
    },
  },
];

export const sandboxProjects = [
  {
    id: 'project-1',
    number: 1,
    title: 'Speed-to-Lead Pipeline & Round-Robin Booking',
    goal: 'Route every new form lead to a sales rep in under 60 seconds, send instant SMS and email, and recover no-shows automatically.',
    toolsUsed: 'GHL Forms, Round-Robin Calendar, Opportunities Pipeline, Native Workflows',
    steps: [
      {
        title: 'Create a 4-stage Pipeline',
        instruction:
          'In Opportunities -> Pipelines, create a pipeline with stages: New Lead, Contacted, Booked, and No-Show.',
      },
      {
        title: 'Set up a Round-Robin Calendar',
        instruction:
          'In Calendars, create a Round-Robin calendar assigned to 1 or 2 test users with a 15-minute buffer.',
      },
      {
        title: 'Build the Speed-to-Lead Workflow',
        instruction:
          'Set the trigger to Form Submitted (filtered to your test form). Add actions: Assign to User (Round-Robin), Create/Update Opportunity in "New Lead", Send SMS, and Send Email.',
      },
      {
        title: 'Add Booking & No-Show Recovery',
        instruction:
          'Add a second workflow triggered by Customer Booked Appointment to move the stage to "Booked" and send 24h/2h/15m reminders. Add an If/Else branch (or separate trigger) for Appointment Status = No-Show that moves the card to "No-Show" and sends a re-booking link.',
      },
    ],
    expectedResult:
      'Submitting your test form creates a contact, assigns an owner, places a card in "New Lead", and sends an SMS/email within 60 seconds. Marking a test booking as "No-Show" moves the card and sends a re-booking text.',
    criteria: [
      { id: 'p1-c1', label: 'Pipeline has New Lead, Contacted, Booked, and No-Show stages' },
      { id: 'p1-c2', label: 'Form submission creates an opportunity and assigns an owner' },
      { id: 'p1-c3', label: 'Test lead receives SMS and email in under 60 seconds' },
      { id: 'p1-c4', label: 'No-Show status moves the card and sends a re-booking link' },
    ],
  },
  {
    id: 'project-2',
    number: 2,
    title: 'GHL <-> n8n JSON Webhook Enricher',
    goal: 'Send a new GHL contact to n8n via JSON webhook, classify or enrich the lead in n8n, and write the result back to GHL using API v2.',
    toolsUsed: 'GHL Outbound Webhook, n8n Webhook + HTTP Request, GHL Private Integration Token',
    steps: [
      {
        title: 'Create a GHL Custom Field & Private Token',
        instruction:
          'Create a text Custom Field called "Enriched Summary". Then go to Settings -> Private Integrations and create a token with Contacts Read/Write scope.',
      },
      {
        title: 'Start the n8n Webhook Listener',
        instruction:
          'In n8n, add a Webhook node (POST method) and copy the Test URL. Add a Set or AI node to generate a short summary or lead score from the contact email/company.',
      },
      {
        title: 'Send Outbound Webhook from GHL',
        instruction:
          'In a GHL workflow (triggered by Tag Added: "enrich-me"), add a Webhook action pointing to your n8n URL. Include contact_id ({{contact.id}}), email ({{contact.email}}), and full_name ({{contact.name}}).',
      },
      {
        title: 'Write Back to GHL via HTTP Request',
        instruction:
          'In n8n, add an HTTP Request node (PUT to https://services.leadconnectorhq.com/contacts/{{ $json.contact_id }}) with headers Authorization: Bearer YOUR_TOKEN and Version: 2021-07-28 to update the custom field and add tag "enriched-done".',
      },
    ],
    expectedResult:
      'Adding the "enrich-me" tag to a test contact triggers n8n, processes the JSON payload, and updates the contact in GHL with the "Enriched Summary" field and "enriched-done" tag.',
    criteria: [
      { id: 'p2-c1', label: 'GHL workflow sends {{contact.id}} in a valid JSON POST payload' },
      { id: 'p2-c2', label: 'n8n receives the webhook and processes the contact data' },
      { id: 'p2-c3', label: 'Private Integration Token uses minimal Contacts Read/Write scopes' },
      { id: 'p2-c4', label: 'n8n HTTP Request updates the GHL contact custom field and tag' },
    ],
  },
  {
    id: 'project-3',
    number: 3,
    title: 'Stripe Failed-Payment Recovery',
    goal: 'Automatically detect failed Stripe charges, notify the customer politely, and stop reminders the moment payment succeeds.',
    toolsUsed: 'GHL Payments / Stripe Integration, Goal Events, Internal Notifications',
    steps: [
      {
        title: 'Connect Stripe & Verify Trigger',
        instruction:
          'Confirm Stripe is connected under Payments -> Integrations (use Stripe Test Mode if testing safely). Create a workflow triggered by Payment Failed.',
      },
      {
        title: 'Build a 3-Step Recovery Sequence',
        instruction:
          'Send a friendly Day 0 email and SMS with the billing update link. Add a Wait 2 days step, send a Day 2 reminder, Wait 3 days, and send a final Day 5 reminder.',
      },
      {
        title: 'Add a Goal Event for Payment Received',
        instruction:
          'Place a Goal Event at the end of the workflow listening for Payment Received (or Tag Added: "payment-recovered"). Set it to pull the contact out of the Wait steps immediately.',
      },
      {
        title: 'Add Internal Alert for Unresolved Failures',
        instruction:
          'If the contact reaches the end without hitting the Goal Event, send an internal Slack or email notification so a team member can follow up manually.',
      },
    ],
    expectedResult:
      'A failed payment starts the polite reminder sequence, and a successful retry immediately cancels remaining reminders via the Goal Event.',
    criteria: [
      { id: 'p3-c1', label: 'Payment Failed trigger enrolls contact into recovery sequence' },
      { id: 'p3-c2', label: 'Messages include clear billing update instructions without harsh wording' },
      { id: 'p3-c3', label: 'Goal Event stops remaining Wait steps when payment succeeds' },
      { id: 'p3-c4', label: 'Internal team alert fires if payment stays unresolved after Day 5' },
    ],
  },
  {
    id: 'project-4',
    number: 4,
    title: 'Google Sheets / Apps Script Reporting Sync',
    goal: 'Log every new booked appointment into a clean Google Sheet and prevent duplicate rows using Google Apps Script.',
    toolsUsed: 'GHL Workflow Webhook, Google Sheets, Google Apps Script Web App',
    steps: [
      {
        title: 'Prepare the Google Sheet',
        instruction:
          'Create a Google Sheet named "GHL Booking Log" with headers in Row 1: Timestamp, Contact ID, Full Name, Email, Status, and Source.',
      },
      {
        title: 'Write a Simple Apps Script doPost(e) Receiver',
        instruction:
          'Open Extensions -> Apps Script. Write a short doPost(e) function that parses JSON.parse(e.postData.contents), checks if the Contact ID already exists, and appends or updates the row.',
      },
      {
        title: 'Deploy as a Web App',
        instruction:
          'Click Deploy -> New deployment -> Web app (Execute as: Me, Who has access: Anyone) and copy the Web App URL.',
      },
      {
        title: 'Connect GHL Appointment Workflow',
        instruction:
          'In GHL, create a workflow triggered by Appointment Status Changed and add a Webhook POST action pointing to your Apps Script URL with contact_id, name, email, status, and source.',
      },
    ],
    expectedResult:
      'Each test booking or status change (Confirmed, Cancelled, No-Show) appears in your Google Sheet cleanly without creating duplicate rows for the same Contact ID.',
    criteria: [
      { id: 'p4-c1', label: 'Google Sheet has clear column headers including Contact ID' },
      { id: 'p4-c2', label: 'Apps Script Web App parses incoming JSON from GHL' },
      { id: 'p4-c3', label: 'Duplicate Contact IDs update the existing row instead of duplicating' },
      { id: 'p4-c4', label: 'GHL appointment status changes sync to the sheet within seconds' },
    ],
  },
];

export const quizQuestions = [
  {
    id: 'q1',
    question:
      'You are building an automation inside a 6-month-old GHL sub-account and want a safe backup of your pipelines, custom fields, and workflows before editing. What should you create first?',
    options: [
      'A new Private Integration Token',
      'A GHL Snapshot from Agency View',
      'A Custom Value folder',
      'An A2P 10DLC campaign',
    ],
    correctIndex: 1,
    explanation:
      'A Snapshot packages your sub-account pipelines, workflows, custom fields, and calendars into a saved template so you can restore or clone them safely.',
  },
  {
    id: 'q2',
    question:
      'Where should you store a booking link or support email that is reused across 12 different emails and SMS templates so you only have to update it in one place?',
    options: [
      'Contact Custom Fields',
      'Contact Tags',
      'Custom Values',
      'Workflow Execution Logs',
    ],
    correctIndex: 2,
    explanation:
      'Custom Values act like global variables for the whole sub-account (for example {{custom_values.booking_link}}), whereas Custom Fields store data per contact.',
  },
  {
    id: 'q3',
    question:
      'A lead is in a 10-day nurture workflow, but books an appointment on Day 2. What is the cleanest way to pull them out of the remaining 8 days of follow-up?',
    options: [
      'Add an If/Else check before every single Wait step',
      'Use a Goal Event listening for Appointment Booked',
      'Turn on Allow Re-entry in Workflow Settings',
      'Delete the contact and re-import them',
    ],
    correctIndex: 1,
    explanation:
      'A Goal Event acts as a checkpoint: as soon as the contact books, GHL pulls them forward to the Goal step and skips the remaining nurture messages.',
  },
  {
    id: 'q4',
    question:
      'A client reports that contacts are receiving the exact same welcome SMS over and over again every few minutes. What is the first thing you should check?',
    options: [
      'DNS DMARC record settings',
      'Workflow Execution Logs and Allow Re-entry / self-triggering tags',
      'Round-Robin calendar buffer times',
      'Stripe Test Mode toggle',
    ],
    correctIndex: 1,
    explanation:
      'Infinite loops usually happen when "Allow Re-entry" is enabled and an action inside the workflow (like adding a tag or updating a field) re-triggers the same workflow.',
  },
  {
    id: 'q5',
    question:
      'In a Speed-to-Lead workflow, which combination ensures leads are distributed fairly across 3 sales reps and contacted right away?',
    options: [
      'Manual CSV export + daily Apps Script email',
      'Form Submitted trigger + Assign User (Round-Robin) + Instant SMS/Email',
      'Voice AI outbound call + A2P 10DLC registration',
      'Pipeline Stage Changed trigger + 24-hour Wait step',
    ],
    correctIndex: 1,
    explanation:
      'Speed-to-Lead relies on an instant trigger (Form Submitted), Round-Robin assignment to rotate reps evenly, and immediate SMS/email within 60 seconds.',
  },
  {
    id: 'q6',
    question:
      'When sending an outbound Webhook (POST) from GHL to n8n or Make, why is it important to include {{contact.id}} in the JSON payload?',
    options: [
      'It is required by Google Sheets to open the file',
      'It gives n8n or Make the exact record ID needed to update that contact back in GHL',
      'It automatically verifies SPF and DKIM records',
      'It replaces the need for an Authorization header',
    ],
    correctIndex: 1,
    explanation:
      'Including {{contact.id}} lets your external workflow target the exact contact when calling GHL API v2 to update fields or tags.',
  },
  {
    id: 'q7',
    question:
      'You are connecting a self-hosted n8n instance to a single GHL sub-account via HTTP Request nodes. Which authentication method is simplest and safest?',
    options: [
      'Sharing your personal GHL login password in the URL',
      'A Private Integration Token with only the required scopes plus Version: 2021-07-28 header',
      'Disabling authentication on the sub-account',
      'Sending data only through email attachments',
    ],
    correctIndex: 1,
    explanation:
      'Private Integration Tokens provide scoped Bearer authentication for one sub-account without needing to host an OAuth refresh server.',
  },
  {
    id: 'q8',
    question:
      'Automated emails from a GHL sub-account are landing in Gmail spam folders. Which three domain DNS records should you verify first?',
    options: [
      'GET, POST, and PUT',
      'SPF, DKIM, and DMARC',
      'JSON, CSV, and XML',
      'EIN, LLC, and URL',
    ],
    correctIndex: 1,
    explanation:
      'SPF, DKIM, and DMARC prove to inbox providers that GHL is authorized to send email on behalf of your domain.',
  },
  {
    id: 'q9',
    question:
      'You want GHL Conversation AI to answer customer questions accurately using your real pricing and FAQ pages instead of guessing. What feature should you configure?',
    options: [
      'A2P 10DLC Trust Center',
      'RAG Knowledge Base (uploaded docs and website URLs)',
      'Stripe Failed-Payment trigger',
      'Contact Deduplication',
    ],
    correctIndex: 1,
    explanation:
      'A RAG (Retrieval-Augmented Generation) Knowledge Base lets Conversation AI look up your uploaded FAQs and website pages before drafting each reply.',
  },
  {
    id: 'q10',
    question:
      'You built a Google Sheets sync using Apps Script and GHL webhooks. When an appointment changes from "Booked" to "No-Show", you want the existing row updated rather than creating a second row. How should your script handle this?',
    options: [
      'Always call sheet.appendRow() on every webhook',
      'Search the Contact ID column first; update that row if found, or append only if missing',
      'Clear the entire spreadsheet before writing each row',
      'Disable webhook triggers for status changes',
    ],
    correctIndex: 1,
    explanation:
      'Checking for an existing Contact ID before writing turns your sync into an upsert (update if present, insert if new), keeping reporting accurate.',
  },
];

export const skillAreas = [
  {
    id: 'skill-architecture',
    title: 'GHL Sub-Account Architecture & Data Hygiene',
    description:
      'Agency vs. sub-accounts, Snapshots, Custom Values, Custom Fields, and tag naming rules.',
    reviewDays: [1, 2],
    reviewLessons: [{ id: 'lesson-1', title: '1. GHL Platform Architecture & Snapshots' }],
  },
  {
    id: 'skill-workflows',
    title: 'Native Workflows, Pipelines & Goal Events',
    description:
      'Triggers with filters, If/Else branches, Round-Robin routing, Goal Events, and loop prevention.',
    reviewDays: [4, 5, 6, 7],
    reviewLessons: [
      { id: 'lesson-2', title: '2. Native Workflows, Goal Events & Loop Safety' },
      { id: 'lesson-3', title: '3. Speed-to-Lead Pipelines & Round-Robin Calendars' },
    ],
  },
  {
    id: 'skill-webhooks',
    title: 'Webhooks, n8n/Make & GHL API v2',
    description:
      'Sending JSON webhooks out of GHL and writing enriched data back with Private Integration Tokens.',
    reviewDays: [8, 9, 11],
    reviewLessons: [
      { id: 'lesson-4', title: '4. Two-Way Webhooks: GHL <-> n8n & Make.com' },
      { id: 'lesson-5', title: '5. GHL API v2 & Private Integration Tokens' },
    ],
  },
  {
    id: 'skill-compliance',
    title: 'Deliverability, A2P 10DLC & Billing Recovery',
    description:
      'SPF/DKIM/DMARC email setup, US SMS A2P compliance, and Stripe failed-payment recovery.',
    reviewDays: [3, 10],
    reviewLessons: [{ id: 'lesson-6', title: '6. Deliverability (SPF/DKIM/DMARC) & A2P 10DLC' }],
  },
  {
    id: 'skill-ai',
    title: 'Conversation AI, Voice AI & Debugging SOPs',
    description:
      'Training RAG Knowledge Bases, setting human handoff rules, auditing logs, and writing clear SOPs.',
    reviewDays: [12, 13, 14],
    reviewLessons: [{ id: 'lesson-7', title: '7. 2026 AI Agents: Conversation AI, RAG & Voice AI' }],
  },
];

export const dayCurriculumMap = {
  'day-1': { lessonId: 'lesson-1' },
  'day-2': {},
  'day-3': { lessonId: 'lesson-6' },
  'day-4': { lessonId: 'lesson-2' },
  'day-5': {},
  'day-6': { lessonId: 'lesson-3', projectId: 'project-1' },
  'day-7': { quizRange: [0, 5], quizTitle: 'Week 1 Knowledge Check (Questions 1-5)' },
  'day-8': { lessonId: 'lesson-4' },
  'day-9': { lessonId: 'lesson-5', projectId: 'project-2' },
  'day-10': { projectId: 'project-3' },
  'day-11': { projectId: 'project-4' },
  'day-12': { lessonId: 'lesson-7' },
  'day-13': {},
  'day-14': {
    quizRange: [5, 10],
    quizTitle: 'Final Knowledge Check (Questions 6-10)',
    includeSelfCheck: true,
  },
};
