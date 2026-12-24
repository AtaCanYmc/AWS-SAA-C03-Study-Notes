import type { Language } from './i18n';

export const REPO_URL = 'https://github.com/AtaCanYmc/AWS-SAA-C03-Study-Notes';
export const TOTAL_QUESTIONS = 1766;

/** Study modules. `folder` is the directory name under `notes/<lang>/`. */
export const MODULES = [
  { id: '01', count: 684, folder: '01-aws-certified-solutions-architect-associate-saa-c03' },
  { id: '02', count: 1019, folder: '02-aws-saa-c03-question-bank-1019' },
  { id: '03', count: 63, folder: '03-caa-exam-questions-explained' }
] as const;

/** Exam domains with the scoring weights from the official SAA-C03 exam guide. */
export const DOMAINS = [
  { id: '1', weight: 30 },
  { id: '2', weight: 26 },
  { id: '3', weight: 24 },
  { id: '4', weight: 20 }
] as const;

/** Question domains are localized ("Domain 1: ..."), so compare on the shared prefix. */
export const isInDomain = (questionDomain: string, domainId: string) =>
  questionDomain.startsWith(`Domain ${domainId}:`);

export const notesUrl = (lang: Language, folder: string) =>
  `${REPO_URL}/tree/main/notes/${lang}/${folder}`;
