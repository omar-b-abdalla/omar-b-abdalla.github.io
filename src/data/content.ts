/**
 * The site's content in one language. English comes from site.ts; Arabic takes its words
 * from site.ar.ts and everything else (links, email, which projects are selected) from site.ts.
 */
import type { Lang } from '../i18n/strings';
import { education, experience, honors, person, projects } from './site';
import { educationAr, experienceAr, honorsAr, personAr, projectsAr, subjectsAr, topicsAr } from './site.ar';

export function content(lang: Lang) {
  if (lang === 'en') return { person, projects, education, experience, honors };
  return {
    person: { ...person, ...personAr },
    projects: projects.map((p, i) => ({ ...p, ...projectsAr[i] })),
    education: educationAr,
    experience: experienceAr,
    honors: honorsAr,
  };
}

/** A note topic's name in the given language. */
export function topicName(lang: Lang, topic: string): string {
  return lang === 'ar' ? topicsAr[topic] ?? topic : topic;
}

/** A subject's title and summary in the given language, falling back to English. */
export function subjectText(lang: Lang, slug: string, title: string, summary: string) {
  const ar = lang === 'ar' ? subjectsAr[slug] : undefined;
  return { title: ar?.title ?? title, summary: ar?.summary ?? summary };
}
