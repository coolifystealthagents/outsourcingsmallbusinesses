export const site = {
  "domain": "OutsourcingSmallBusinesses.com",
  "slug": "outsourcingsmallbusinesses",
  "brand": "Outsourcing Small Businesses",
  "primary": "outsourcing for small businesses",
  "audience": "small business owners deciding what to outsource first",
  "angle": "simple outsourcing roadmaps for admin, support, finance, marketing, and ops",
  "style": "Small business playbook",
  "dark": "#1a2e05",
  "color": "#65a30d",
  "accent": "#2563eb",
  "heroImage": "/filipino-support-workspace.jpg",
  "serviceImage": "/filipino-support-workspace.jpg",
  "alt": "professional working at a laptop in a bright workspace",
  "badge": "Small biz ops"
} as const;

export const services = [
  {
    "slug": "operations-support",
    "title": "Operations support",
    "desc": "Operations support for small businesses that need SOPs, follow-up, task tracking, and owner review without adding another full-time manager.",
    "buyerProblem": "The owner is still chasing tasks, checking handoffs, and answering the same internal questions every week.",
    "bestTasks": [
      "update SOPs from Loom videos, checklists, and owner notes",
      "track open tasks across email, Slack, Asana, Trello, or Monday",
      "prepare weekly operations summaries before the owner reviews them",
      "follow up with vendors, staff, and customers using approved scripts"
    ],
    "qualityControls": [
      "daily done list with links to the work",
      "owner approval rules for refunds, vendor changes, and unusual requests",
      "weekly scorecard for late tasks, blocked work, and repeated errors"
    ],
    "firstWeek": [
      "pick 10 recurring tasks and mark which ones need owner approval",
      "record one clean example for each task",
      "grant limited tool access and test one sample handoff",
      "review the first five completed tasks before adding more"
    ],
    "faqs": [
      {
        "q": "What operations work should a small business outsource first?",
        "a": "Start with repeatable follow-up, SOP updates, task tracking, and weekly summaries. Keep pricing, hiring, refunds, and vendor decisions with the owner until the approval rules are clear."
      },
      {
        "q": "How do we stop outsourced operations support from creating more work?",
        "a": "Give the staff member examples, a short done list, and a daily review point. If a task needs a new decision every time, clean up the process before handing it off."
      }
    ]
  },
  {
    "slug": "customer-support",
    "title": "Customer support",
    "desc": "Customer support outsourcing for small businesses that need faster replies, better ticket notes, and clear escalation rules.",
    "buyerProblem": "Customer messages sit too long, but the owner does not want a Filipino team member making refund or account decisions alone.",
    "bestTasks": [
      "answer common email, chat, and helpdesk questions from approved macros",
      "tag tickets by issue type, urgency, product, or customer status",
      "prepare refund or account-change notes for owner approval",
      "send follow-up messages after orders, appointments, or service calls"
    ],
    "qualityControls": [
      "saved replies for common questions",
      "escalation list for refunds, angry customers, billing issues, and legal threats",
      "weekly review of response time, reopened tickets, and customer complaints"
    ],
    "firstWeek": [
      "sort the last 50 tickets into common issue groups",
      "write or clean up five approved replies",
      "run the first support shift in draft mode",
      "review every escalated ticket before changing access"
    ],
    "faqs": [
      {
        "q": "Can outsourced customer support handle refunds?",
        "a": "They can prepare the details and send approved replies. Refund approval should stay with the owner or manager unless the rule is simple, written down, and tested."
      },
      {
        "q": "What tools should we prepare before hiring support help?",
        "a": "Prepare helpdesk access, saved replies, order lookup rules, customer tags, and a short list of issues that must be escalated."
      }
    ]
  },
  {
    "slug": "admin-support",
    "title": "Admin support",
    "desc": "Admin support for small businesses that need calendar help, inbox cleanup, data entry, document prep, and simple reporting.",
    "buyerProblem": "Small admin jobs steal hours from sales, service delivery, and owner follow-up.",
    "bestTasks": [
      "calendar updates, appointment reminders, and meeting prep",
      "inbox sorting, draft replies, and follow-up reminders",
      "CRM cleanup, spreadsheet updates, and simple data entry",
      "document formatting, file naming, and vendor form prep"
    ],
    "qualityControls": [
      "one inbox label system with examples",
      "approval rules for sending messages, moving meetings, and changing records",
      "weekly admin cleanup report with open items and blockers"
    ],
    "firstWeek": [
      "choose one inbox, one calendar, and one spreadsheet or CRM view",
      "write five examples of what good admin support looks like",
      "start in draft-only mode for customer-facing messages",
      "check the first week's work against a small scorecard"
    ],
    "faqs": [
      {
        "q": "What admin tasks are safe to outsource first?",
        "a": "Calendar cleanup, inbox sorting, document prep, CRM updates, and data entry are usually safe starting points when access is limited and examples are clear."
      },
      {
        "q": "Should an admin assistant send emails for the owner?",
        "a": "Start with drafts. Let the owner approve the first replies, then move simple messages to approved templates after quality is consistent."
      }
    ]
  },
  {
    "slug": "reporting-and-qa",
    "title": "Reporting and QA",
    "desc": "Reporting and QA support for small businesses that need clean numbers, checked work, and simple weekly scorecards.",
    "buyerProblem": "The owner sees problems too late because nobody is checking work, numbers, and open issues in one place.",
    "bestTasks": [
      "prepare weekly KPI snapshots from existing tools",
      "check completed work against a short QA list",
      "flag missing fields, late tasks, duplicate records, and broken links",
      "summarize customer issues, team blockers, and owner decisions needed"
    ],
    "qualityControls": [
      "source links for every number in the weekly report",
      "sample checks before trusting a new report",
      "clear owner-only decisions for money, staffing, compliance, and customer risk"
    ],
    "firstWeek": [
      "pick five numbers the owner already checks",
      "write where each number comes from",
      "build the first report by hand before automating anything",
      "review mistakes and update the QA list"
    ],
    "faqs": [
      {
        "q": "Can outsourced staff own business reporting?",
        "a": "They can gather numbers, check work, and prepare a weekly view. The owner or manager should still decide what the numbers mean and what changes to make."
      },
      {
        "q": "What makes a good QA checklist for outsourced work?",
        "a": "A good checklist is short, visible, and tied to real mistakes. It should include examples, pass/fail rules, and the person who approves exceptions."
      }
    ]
  }
] as const;

export const blogPosts: { slug: string; title: string; excerpt: string; minutes: number; publicationDate?: string; imagePath?: string }[] = [
  {"slug": "outsourcing-accounting-services-for-small-business", "title": "Outsourcing Accounting Services for Small Business", "excerpt": "Explore outsourcing accounting services for small business with practical steps, examples, and checks for deciding how to apply it to your workflow.", "minutes": 13, "publicationDate": "2026-12-31", "imagePath": "/thumbnails/outsourcing-accounting-services-for-small-business.png"},
  {"slug": "outsource-digital-marketing", "title": "outsource digital marketing", "excerpt": "A practical overview of outsourcing digital marketing for small businesses, covering benefits, service types, and management tips.", "minutes": 7, "publicationDate": "2026-12-30", "imagePath": "/thumbnails/outsource-digital-marketing.png"},
  {"slug": "small-business-operations-consultant", "title": "small business operations consultant", "excerpt": "Insights into the value of small business operations consultants, including benefits, selection tips, and impact measurement.", "minutes": 7, "publicationDate": "2026-12-29", "imagePath": "/thumbnails/small-business-operations-consultant.png"},
  {
    "slug": "outsource-invoice-data-entry",
    "title": "What to document before outsourcing invoice data entry",
    "excerpt": "Prepare a clean invoice queue with source links, exception codes, and a second-person check.",
    "minutes": 9,
    "publicationDate": "2026-08-10"
  },
  {
    "slug": "outsource-competitor-research",
    "title": "A small-business process for outsourcing competitor research",
    "excerpt": "Define sources, comparison fields, and freshness checks before delegating research updates.",
    "minutes": 9,
    "publicationDate": "2026-08-10"
  },
  {
    "slug": "services-of-a-virtual-assistant",
    "title": "Services of a Virtual Assistant",
    "excerpt": "An informative blog outlining the various services virtual assistants provide and how small businesses can benefit from their support.",
    "minutes": 4,
    "publicationDate": "2026-12-15",
    "imagePath": "/thumbnails/services-of-a-virtual-assistant.png"
  },
  {
    "slug": "outsourced-bookkeeping-service",
    "title": "Outsourced Bookkeeping Service",
    "excerpt": "A practical blog discussing how small businesses can leverage outsourced bookkeeping services to improve financial accuracy and reduce overhead.",
    "minutes": 4,
    "publicationDate": "2026-12-16",
    "imagePath": "/thumbnails/outsourced-bookkeeping-service.png"
  },
  {
    "slug": "payroll-services-outsourcing",
    "title": "Payroll Services Outsourcing",
    "excerpt": "An insightful blog on the advantages and operational details of outsourcing payroll services for small businesses, emphasizing compliance and cost benefits.",
    "minutes": 5,
    "publicationDate": "2026-12-17",
    "imagePath": "/thumbnails/payroll-services-outsourcing.png"
  },
  {
    "slug": "customer-care-outsourcing-service",
    "title": "Customer Care Outsourcing Service",
    "excerpt": "Explore effective customer care outsourcing services tailored for small businesses, highlighting top solutions and practical guidance for operational support.",
    "minutes": 6,
    "publicationDate": "2026-12-18",
    "imagePath": "/thumbnails/customer-care-outsourcing-service.png"
  },
  {
    "slug": "outsourcing-human-resources-for-small-business",
    "title": "Outsourcing Human Resources for Small Business",
    "excerpt": "A comprehensive blog exploring the benefits and considerations of outsourcing human resources functions for small businesses to improve efficiency and compliance.",
    "minutes": 6,
    "publicationDate": "2026-12-19",
    "imagePath": "/thumbnails/outsourcing-human-resources-for-small-business.png"
  }
];

export const stats = [
  { label: 'Hiring location', value: 'Philippines', note: 'Filipino talent only' },
  { label: 'Planning approach', value: 'Scope first', note: 'define the work before matching' },
  { label: 'Owner control', value: 'Approval lines', note: 'keep sensitive decisions visible' },
] as const;

export const staffingOffer = {
  partner: 'our staffing team',
  promise: 'Get a managed Filipino staffing plan built around the work you need removed from your plate.',
  fit: [
    'business owners who need reliable Filipino talent but do not want to screen alone',
    'teams that want trained support, backup coverage, and a clear manager path',
    'companies that need help with admin, operations, customer support, calls, bookkeeping, development, or marketing work',
  ],
  included: [
    'role planning call to turn your task list into a clear staffing scope',
    'candidate matching based on skills, schedule, tools, and communication needs',
    'onboarding guidance for SOPs, scorecards, reporting, and safe tool access',
    'managed support so quality, attendance, and replacement questions do not sit only on the owner',
  ],
  proof: [
    'clear task scope before hiring',
    'weekly reporting rhythm',
    'named accountability and escalation path',
    'simple handoff plan for tools, SOPs, and quality checks',
  ],
} as const;

export const leadQuestions = [
  'What work do you want off your plate first?',
  'Which tools, inboxes, phones, CRMs, or systems will the staff member use?',
  'What hours, time zone, and response time do you need?',
  'Who checks quality during the first two weeks?',
  'What should the staff member never decide without approval?',
] as const;

export const staffingProcess = [
  { step: '1', title: 'Map the role', body: 'We turn messy tasks into one clear role with outcomes, tools, limits, and a first-week checklist.' },
  { step: '2', title: 'Match the staff', body: 'The staffing team can match Filipino talent to the work, schedule, communication style, and skill level you need.' },
  { step: '3', title: 'Launch with control', body: 'Start with SOPs, sample work, limited access, daily review, and a simple scorecard so quality is easy to see.' },
  { step: '4', title: 'Scale what works', body: 'Once the first tasks are stable, add more work, better reporting, and stronger delegation without guessing.' },
] as const;

export const staffingFitNote = 'Every plan is built for talent recruited and hired in the Philippines. Role scope, schedule, skills, tools, and management needs determine the fit.';
