/**
 * Data for the 11.12.2026 design concept (home, the skin hub, the burns guide) under /concept/.
 * Text comes from the approved site data (topics.json, pages.json); only labels and the day's moments are new.
 */
import topics from '../data/topics.json';
import { findPage, productName, shop, type Page } from './content';

export type Topic = (typeof topics)[number];
export type Guide = { slug: string; title: string; answer?: string };

/** Each world: a short spine label, its tint from Osnat's logo colours (soft = light tint, deep = yellow, gold or green fill; never a text colour) and, where one exists, its photo. */
export const worlds: Record<string, { label: string; ask: string; soft: string; deep: string; image?: string }> = {
  'postpartum-recovery': { label: 'אחרי לידה', ask: 'התקופה אחרי לידה', soft: '#fef0c5', deep: '#fdc516', image: '/media/editorial/maternity-960.jpg' },
  'natural-digestive-reset-and-detox': { label: 'עיכול', ask: 'עיכול', soft: '#f9eacc', deep: '#e7ad34', image: '/media/home/digestion-640.webp' },
  'natural-relief-for-skin-conditions': { label: 'עור', ask: 'עור', soft: '#e5f0cf', deep: '#88bd23', image: '/media/home/skin-800.webp' },
  'boosting-immunity-naturally-guide': { label: 'חיוניות', ask: 'חיוניות', soft: '#fef0c5', deep: '#fdc516', image: '/media/home/nutrition-640.webp' },
  'natural-joint-relief-and-sports-recovery': { label: 'מפרקים', ask: 'מפרקים', soft: '#f9eacc', deep: '#e7ad34' },
  'fluoride-free-natural-hygiene': { label: 'פה והיגיינה', ask: 'פה והיגיינה', soft: '#e5f0cf', deep: '#88bd23', image: '/media/home/personal-640.webp' },
  'build-a-wellness-business-from-home': { label: 'עסק מהבית', ask: 'עסק מהבית', soft: '#f9eacc', deep: '#e7ad34', image: '/media/home/event-720.webp' },
};

/** Pages built in the concept so far; every other link goes to the current site. */
const built = new Set(['/', '/natural-relief-for-skin-conditions/', '/natural-relief-for-skin-conditions/burns-and-sunburns/']);
export const cx = (path: string) => (built.has(path) ? '/concept' + path : path);

export const topicList = topics.map((t) => ({ ...t, w: worlds[t.slug] }));
export const topicBySlug = (slug: string) => topicList.find((t) => t.slug === slug)!;
export const guidesOf = (t: Topic) => (t.guides as Guide[]).map((g) => ({ ...g, href: `/${t.slug}/${g.slug}/` }));

/** The visitor's own words: the first clause of every guide title, e.g. "חניכיים מדממות בזמן צחצוח". */
export const complaints = topicList.flatMap((t) =>
  guidesOf(t).map((g) => ({ text: g.title.split(':')[0].trim(), href: g.href, topic: t.slug, w: t.w }))
);

/** A product page as a card: its neutral name, photo and the exact product in the official store. */
export function product(path: string) {
  const p = findPage(path) as Page | undefined;
  if (!p) return undefined;
  return { href: path, name: productName(p), image: p.image, store: p.purchaseUrl || shop, exact: !!p.purchaseUrl };
}

/**
 * The Israeli day: each moment is a real situation one of the guides covers, with the guide's own wording.
 * `from`/`to` are local hours in Asia/Jerusalem; the moment that holds the current hour is shown first.
 */
export const moments = [
  { from: 5, to: 7, time: '05:00', title: 'השכמה עם תינוק', guide: '/postpartum-recovery/postpartum-exhaustion/', topic: 'postpartum-recovery' },
  { from: 7, to: 10, time: '07:00', title: 'צחצוח שיניים בבוקר', guide: '/fluoride-free-natural-hygiene/bleeding-gums/', topic: 'fluoride-free-natural-hygiene' },
  { from: 10, to: 14, time: '10:00', title: 'שעות שמש חזקה', quote: 'לפי MedlinePlus, כדאי להימנע משמש חזקה בין 10:00 ל-14:00.', guide: '/natural-relief-for-skin-conditions/burns-and-sunburns/', topic: 'natural-relief-for-skin-conditions' },
  { from: 14, to: 17, time: '14:00', title: 'חוזרים מהגן', guide: '/boosting-immunity-naturally-guide/childrens-immunity/', topic: 'boosting-immunity-naturally-guide' },
  { from: 17, to: 20, time: '17:00', title: 'אחרי האימון', guide: '/natural-joint-relief-and-sports-recovery/muscle-soreness/', topic: 'natural-joint-relief-and-sports-recovery' },
  { from: 20, to: 22, time: '20:00', title: 'ארוחת ערב', guide: '/natural-digestive-reset-and-detox/bloating-and-gas/', topic: 'natural-digestive-reset-and-detox' },
  { from: 22, to: 29, time: '22:00', title: 'מקלחת לפני השינה', guide: '/natural-relief-for-skin-conditions/dry-cracked-skin/', topic: 'natural-relief-for-skin-conditions' },
];

/** Each moment's line is the first sentence of its guide's own answer (approved text, not new copy). */
const firstSentence = (t = '') => (t.match(/^[^.]+\./)?.[0] ?? t).trim();
export const day = moments.map((m) => {
  const [, topicSlug, guideSlug] = m.guide.split('/');
  const g = (topicBySlug(topicSlug).guides as Guide[]).find((x) => x.slug === guideSlug)!;
  return { ...m, range: `${String(m.from).padStart(2, '0')}:00-${String(m.to % 24).padStart(2, '0')}:00`, line: (m as { quote?: string }).quote ?? firstSentence(g.answer), guideTitle: g.title };
});

export const TLV = { lat: 32.08, lon: 34.78, tz: 'Asia/Jerusalem' };

/** Approved text with blank-line paragraphs and "- " lists, as blocks to render. */
export function blocks(text: string) {
  return text.split(/\n\n+/).map((chunk) => {
    const lines = chunk.split('\n');
    const items = lines.filter((l) => l.startsWith('- ')).map((l) => l.slice(2));
    const lead = lines.filter((l) => !l.startsWith('- ')).join(' ');
    return { lead, items };
  });
}
export const slugify = (h: string, i: number) => `s${i + 1}`;

// Public home links stay on the original site routes.
export const linkForPage = (pathname: string) => pathname === '/' ? (path: string) => path : cx;
