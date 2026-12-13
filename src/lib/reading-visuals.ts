import topics from '../data/topics.json';
import type { Page } from './content';

const topicPhotos: Record<string, string> = {
  'postpartum-recovery': 'postpartum',
  'natural-digestive-reset-and-detox': 'drink',
  'natural-relief-for-skin-conditions': 'skincare',
  'boosting-immunity-naturally-guide': 'nutrition',
  'natural-joint-relief-and-sports-recovery': 'movement',
  'fluoride-free-natural-hygiene': 'care',
};
export const authorPortrait = '/media/editorial/osnat-face-240.jpg';

export function topicForArticle(page: Page) {
  return topics.find(topic => topic.title === page.category ||
    (topic.slug === 'postpartum-recovery' && /הירי?ון ולידה/.test(page.category)));
}

export function topicPhoto(slug: string) {
  const key = topicPhotos[slug];
  if (key) return responsivePhoto(key);
  return { src: '/media/topics/forever-event.jpg', srcset: undefined };
}

function responsivePhoto(key: string) {
  const prefix = '/media/editorial/' + key;
  return { src: prefix + '-960.jpg', srcset: prefix + '-480.jpg 480w, ' + prefix + '-960.jpg 960w' };
}

export function articlePhoto(page: Page) {
  if (page.path === '/Blog/the-history-of-alovera-the-magical-plant/') return responsivePhoto('aloe');
  if (page.image) return { src: page.image, srcset: undefined };
  const topic = topicForArticle(page);
  if (!topic) return responsivePhoto('aloe');
  const path = page.path;
  if (topic.slug === 'postpartum-recovery' && /pregnan|hospital-bag|before-childbirth|late-pregnancy/.test(path)) return responsivePhoto('maternity');
  if (/ingredient|polysaccharide|diy-aloe/.test(path)) return responsivePhoto('ingredients');
  if (topic.slug === 'natural-relief-for-skin-conditions' && /sun|skin-barrier|washing|cleanse|winter/.test(path)) return responsivePhoto('skin');
  return topicPhoto(topic.slug);
}
