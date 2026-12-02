import allArticles from '../data/editorial-articles.json' with { type: 'json' };
import published from '../data/editorial-published.json' with { type: 'json' };

// Articles are built only once their slug is in editorial-published.json (approved by the three content
// guardians and expanded to the plan). Until then they are not routed, listed or in the sitemap (1.12.2026).
const articles = allArticles.filter(article => published.includes(article.slug));

const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

export const editorialPages = articles.map(article => ({
  path: '/Blog/' + article.slug + '/',
  kind: 'article',
  template: 'Article',
  title: article.title + ' | אלוסנת',
  heading: article.title,
  description: article.description,
  summary: article.description,
  category: article.category ?? 'היריון ולידה',
  image: '',
  imageAlt: '',
  purchaseUrl: '',
  links: [{ href: article.related, text: 'מדריך נוסף' }],
  bodyHtml: article.sections.map(([heading, paragraph]) => '<h2>' + escape(heading) + '</h2><p>' + escape(paragraph) + '</p>').join('')
    + '<p><a href="' + escape(article.related) + '">למדריך נוסף באתר</a></p>'
    + (article.source ? '<p>מקור לקריאה נוספת · <a href="' + escape(article.source) + '">' + escape(article.sourceName) + '</a></p>' : ''),
  text: article.sections.map(section => section.join(' ')).join(' '),
  lastmod: '',
  members: [],
}));
