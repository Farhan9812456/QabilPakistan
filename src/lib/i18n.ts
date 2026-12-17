import en from '../i18n/en';
import ur from '../i18n/ur';

export type Lang = 'en' | 'ur';
export type PageId = '' | 'privacy' | 'terms' | 'delete-account';

export const pages: PageId[] = ['', 'privacy', 'terms', 'delete-account'];

export const texts = { en, ur };

/** Address of a page in a language: pathFor('ur', 'privacy') is /ur/privacy/ */
export function pathFor(lang: Lang, page: PageId = ''): string {
  return `${lang === 'ur' ? '/ur' : ''}/${page ? `${page}/` : ''}`;
}

/** Every page in src/pages/[...lang] is built once per language. */
export const languagePaths = [
  { params: { lang: undefined }, props: { lang: 'en' as Lang } },
  { params: { lang: 'ur' }, props: { lang: 'ur' as Lang } },
];
