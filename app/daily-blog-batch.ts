export const dailyBlogPublicationDate = '2026-08-10';

export const dailyBlogSourceDates = {
  'outsource-competitor-research': '2026-08-10',
  'outsource-invoice-data-entry': '2026-08-10',
} as const;

export const dailyBlogBatch = [
  ['outsource-invoice-data-entry', 'What to document before outsourcing invoice data entry', 'Prepare a clean invoice queue with source links, exception codes, and a second-person check.', 'invoice data entry'],
  ['outsource-competitor-research', 'A small-business process for outsourcing competitor research', 'Define sources, comparison fields, and freshness checks before delegating research updates.', 'competitor research'],
] as const;

export const dailyBlogSlugs = dailyBlogBatch.map(([slug]) => slug);
