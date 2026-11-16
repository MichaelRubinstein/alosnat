import { shortTitle, type Page } from './content';

const products: Record<string, [title: string, description: string]> = {
  'forever-kids': ['פוראוור קידס', 'טבליות לעיסה בטעם תפוז וענבים עם ויטמינים ומינרלים.'],
  'aloe-lips-soothes-dry-chapped-lips-all-year-round': ['שפתון אלו ליפס', 'שפתון לטיפוח השפתיים על בסיס אלוורה.'],
  'aloe-lips-12-units-in-new-packaging': ['שפתון אלו ליפס · מארז 12', 'מארז של 12 שפתוני אלו ליפס.'],
  'natures-super-food-bee-pollen-tablets': ['פוראוור בי פולן', 'טבליות המכילות אבקת פרחים ממוצרי הכוורת.'],
  'forever-absorbent-c': ['פוראוור אבסורבנט סי', 'תוסף ויטמין C עם סובין שיבולת שועל.'],
  'aloe-cooling-lotion-for-back-pain-tired-muscles-joint-relaxation': ['אלו קולינג לושן', 'תחליב קירור לעיסוי הגוף על בסיס אלוורה.'],
  'argi': ['פוראוור ארג׳י פלוס', 'אבקה להכנת משקה עם ל־ארגינין.'],
  'infinte-restoring-cream': ['קרם לחות לפנים מסדרת אינפיניט', 'קרם פנים מסדרת אינפיניט של פוראוור.'],
  'aloefirst-an-addition-to-your-first-aid-kit': ['תרסיס אלו פירסט', 'תרסיס אלוורה לשימוש חיצוני.'],
  'aloe-ever-sheild-deodorant': ['דאודורנט אלו אוור שילד', 'דאודורנט מוצק עם אלוורה.'],
  'forever-hydrating-serum': ['סרום לחות לפנים', 'סרום לפנים עם חומצה היאלורונית.'],
  'aloe-propolis-cream-nourishes-and-relieves-irritated-dry-and-cracked-skin': ['קרם אלו פרופוליס', 'קרם לטיפוח העור עם אלוורה ופרופוליס.'],
  'forever-b12-plus': ['פוראוור B12 פלוס', 'טבליות עם ויטמין B12 וחומצה פולית.'],
  'alo-liquid-soap': ['סבון אלוורה נוזלי', 'סבון נוזלי על בסיס אלוורה.'],
  'smoothing-exfoliator': ['פילינג לפנים', 'תכשיר פילינג לשגרת טיפוח הפנים.'],
  'gentelmans-pride-aftershave': ['ג׳נטלמנס פרייד · תחליב לאחר גילוח', 'תחליב לטיפוח העור לאחר הגילוח.'],
  'infinte-by-forever-firming-serum': ['סרום לפנים מסדרת אינפיניט', 'סרום לשגרת טיפוח הפנים מסדרת אינפיניט.'],
  'dandruff-treatment-shampoo-organic-aloe-vera-and-jojoba-without-salts': ['שמפו אלוורה וחוחובה', 'שמפו לשיער עם אלוורה וחוחובה.'],
  'infinte-by-forever-hydrating-cleanser': ['קרם ניקוי לפנים מסדרת אינפיניט', 'תכשיר ניקוי קרמי לשגרת טיפוח הפנים.'],
  'aloe-bio-cellulose-mask': ['מסכת אלו ביו צלולוז', 'מסכת בד לפנים על בסיס אלוורה ותאית.'],
  'forever-daily': ['פוראוור דיילי', 'תוסף עם תערובת ויטמינים ומינרלים.'],
  'aloe-msm-relieves-pain-and-inflammation': ['ג׳ל אלוורה עם MSM', 'ג׳ל אלוורה למריחה חיצונית המכיל MSM.'],
  'aloe-vera-and-jojoba-softening-hair-conditioner-from-forever': ['מרכך שיער אלוורה וחוחובה', 'מרכך שיער עם אלוורה וחוחובה לשימוש אחרי חפיפה.'],
  'forever-factor-r3': ['קרם פנים R3 פקטור', 'קרם לשגרת טיפוח הפנים של פוראוור.'],
  'awakening-eye-cream': ['קרם לטיפוח אזור העיניים', 'קרם לשימוש באזור שסביב העיניים.'],
  'garcinia-plus-aids-in-weight-loss': ['פוראוור גרסיניה פלוס', 'תוסף תזונה מסדרת פוראוור.'],
  'aloe-body-lotion-for-all-skin-types': ['אלו לושן · תחליב גוף', 'תחליב גוף במרקם קל ובניחוח פרחוני.'],
  'aloe-body-wash': ['תחליב רחצה אלוורה', 'תחליב לניקוי הגוף במקלחת.'],
  'forever-aloe-scrub': ['אלו סקראב', 'תכשיר פילינג לפנים ולגוף.'],
  'bee-propolis-the-natural-antibiotics': ['פוראוור בי פרופוליס', 'טבליות המכילות פרופוליס ממוצרי הכוורת.'],
  'best-sunscreen-for-face-and-body': ['אלו סאן סקרין SPF 30', 'קרם הגנה עם אלוורה לשימוש בפנים ובגוף.'],
  'natural-aloe-vera-gel-for-immediate-treatment-and-relaxation': ['ג׳ל אלוורה למריחה', 'ג׳ל אלוורה לשימוש חיצוני.'],
  'alo-avocado-pace-and-body-soap': ['סבון אבוקדו', 'סבון מוצק לפנים ולגוף עם חמאת אבוקדו.'],
  'forever-royal-jelly-relieves-tension-and-stress': ['פוראוור מזון מלכות', 'טבליות מזון מלכות ממוצרי הכוורת.'],
  'forever-garlic-thyme': ['פוראוור שום וקורנית', 'כמוסות עם שום וקורנית.'],
  'forever-fiber': ['פוראוור פייבר', 'אבקת סיבים בשקיות אישיות, לערבוב במשקה.'],
  'forever-lean-decreases-the-absorption-of-calories-from-fats-and-carbohydrates': ['פוראוור לין', 'תוסף תזונה מסדרת פוראוור.'],
  'aloe-activator-forever-living': ['אלו אקטיבטור', 'נוזל אלוורה לשגרת טיפוח העור.'],
  'fields-of-green-an-essential-supplement-to-a-healthy-diet': ['פוראוור עשב דגנים', 'תוסף עם עשב שעורה, עשב חיטה ואספסת.'],
  'aloe-moisturizing-lotion': ['תחליב לחות אלוורה', 'תחליב לחות לפנים, לידיים ולגוף.'],
  'forever-calcium': ['פוראוור קלציום', 'תוסף עם סידן, מינרלים וויטמינים.'],
  'mask-powder-forever-living-products': ['אבקה להכנת מסכת פנים', 'אבקה להכנת מסכת פנים בשילוב אלו אקטיבטור.'],
  'forever-bright-toothgel': ['ג׳ל צחצוח פוראוור ברייט', 'ג׳ל לצחצוח שיניים עם אלוורה ופרופוליס.'],
  'forever-move-for-muscle-and-joint-inflammation': ['פוראוור מוב', 'תוסף תזונה מסדרת פוראוור.'],
  'sonya-aloe-deep-moisturinzing-cream': ['קרם לחות לפנים מסדרת סוניה', 'קרם פנים עם אלוורה מסדרת סוניה.'],
  'forever-alpha-e-factor': ['אלפא אי פקטור', 'שמן לטיפוח עור הפנים והגוף.'],
  'lean-9-to-detoxify-the-body-without-starvation-and-fad-diets': ['מארז קלין 9', 'מארז קלין 9 מסדרת פוראוור.'],
  'peach-flavored-aloe-vera-drink-for-weight-loss-clean-9-program-alosnat': ['קלין 9 עם משקה אלוורה ואפרסק', 'מארז קלין 9 עם משקה אלוורה בטעם אפרסק.'],
  'for-a-healthy-lifestyle-aloe-vera-with-cranberry-clean-9-program-with-alosnat': ['קלין 9 עם משקה אלוורה וחמוציות', 'מארז קלין 9 עם משקה אלוורה בטעם חמוציות.'],
  'aloe-vera-with-cranberry-antioxidant-drink-that-really-works': ['משקה אלוורה וחמוציות', 'משקה ג׳ל אלוורה עם חמוציות ותפוחים.'],
  'forever-cranberry-aloe-vera-gel-natural-antioxidants-in-one-drink': ['משקה אלוורה וחמוציות · מארז', 'מארז משקה ג׳ל אלוורה עם חמוציות ותפוחים.'],
  'forever-living-organic-alovera-drinking-pack': ['ג׳ל אלוורה לשתייה · מארז', 'מארז משקה ג׳ל אלוורה בטעם טבעי.'],
  'forever-artic-see': ['פוראוור סופר אומגה 3', 'תוסף אומגה 3 עם DHA ו־EPA.'],
  'forever-ivision': ['פוראוור איי ויז׳ן', 'תוסף תזונה מסדרת פוראוור.'],
  'start-your-week-with-forever-alovera-drink-bits-and-peaches': ['משקה אלוורה ואפרסק · מארז', 'מארז משקה ג׳ל אלוורה בטעם אפרסק.'],
  'feel-alert-with-forever-natural-aloe-vera-drinking-gel': ['ג׳ל אלוורה לשתייה', 'משקה ג׳ל אלוורה בטעם טבעי.'],
  'alovera-gel-mango': ['משקה אלוורה ומנגו', 'משקה ג׳ל אלוורה בטעם מנגו.'],
  'forever-aloe-peaches': ['משקה אלוורה ואפרסק', 'משקה ג׳ל אלוורה בטעם אפרסק.'],
  'forever-freedom-aloe-vera': ['משקה פוראוור פרידום', 'משקה אלוורה עם MSM.'],
  'forever-freedom-joint-supplement': ['משקה פוראוור פרידום · מארז', 'מארז משקה אלוורה מסדרת פרידום.'],
};

const categoryTitles: Record<string, string> = {
  'aloe-vera-gel-drink': 'משקאות אלוורה לשתייה',
  'boost-the-immune-system-with-forever-living-products': 'משקאות אלוורה ותוספי תזונה',
  'weight-management-natural-detox': 'מארזי תזונה ותוספים',
  'gift-boxes-forever-living-products': 'מארזי מתנה של פוראוור',
};

function slug(path: string) {
  return path.split('/').filter(Boolean).at(-1) || '';
}

export function productPresentation(page: Pick<Page, 'path' | 'heading'>) {
  const [title, description] = products[slug(page.path)] ?? [page.heading.split('|')[0].trim(), 'פרטי מוצר, תמונות ואפשרויות הזמנה.'];
  return { title, description };
}

export function catalogCategoryTitle(page: Page) {
  return categoryTitles[slug(page.path)] ?? shortTitle(page);
}
