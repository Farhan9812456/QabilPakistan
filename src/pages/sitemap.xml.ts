// The list of pages for search engines, with both languages linked together.
// Placeholder pages are left out until their text is final.
import { pages, pathFor, texts, type Lang } from '../lib/i18n';
import { siteUrl } from '../lib/site';

const languages: Lang[] = ['en', 'ur'];

const isFinal = (lang: Lang, page: string) =>
  !((page === 'privacy' || page === 'terms') && texts[lang][page].isPlaceholder);

export function GET() {
  if (!siteUrl) {
    console.warn(
      '\n  siteUrl is empty in src/config.ts. Fill it in before you publish:' +
        '\n  the sitemap, hreflang tags and link previews need it.\n',
    );
  }

  const urls = !siteUrl
    ? []
    : pages.flatMap((page) =>
        languages
          .filter((lang) => isFinal(lang, page))
          .map((lang) => {
            const alternates = languages
              .filter((other) => isFinal(other, page))
              .map(
                (other) =>
                  `    <xhtml:link rel="alternate" hreflang="${other}" href="${siteUrl}${pathFor(other, page)}"/>`,
              );
            return `  <url>\n    <loc>${siteUrl}${pathFor(lang, page)}</loc>\n${alternates.join('\n')}\n  </url>`;
          }),
      );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
