# Builds the guardian review file for the Tab 1 pages + UI strings from the built site (dist/).
import json, sys
from bs4 import BeautifulSoup
def main_text(path):
    s=BeautifulSoup(open('dist'+path+'index.html',encoding='utf8').read(),'html.parser')
    m=s.find('main')
    for x in m(['script','style','form','svg']): x.decompose()
    for x in m.select('.reading-recommendations'): x.decompose()
    out=[]
    for el in m.find_all(['h1','h2','h3','p','li','summary','figcaption','blockquote','a','strong']):
        if el.name in('a','strong') and el.find_parent(['p','li','summary','h2','h3']): continue
        if el.name=='p' and el.find_parent(['blockquote']): continue
        t=' '.join(el.get_text(' ',strip=True).split()).replace(' .','.')
        if t and (not out or out[-1][1]!=t): out.append((el.name,t))
    return '\n'.join(f'[{n}] {t}' for n,t in out)
hdr=BeautifulSoup(open('dist/index.html',encoding='utf8').read(),'html.parser').find(attrs={'data-site-header':True})
nav=sorted(set(' '.join(a.get_text(' ',strip=True).split()) for a in hdr.find_all(['a','button']) if a.get_text(strip=True)))
names=json.load(open('src/data/product-names.json',encoding='utf8'))
head=open(sys.argv[1],encoding='utf8').read()
doc=head+f"""
## A. About page /forever-living-products-osnat-shemesh-schur/
{main_text('/forever-living-products-osnat-shemesh-schur/')}

## B. Contact page /contact-me/
{main_text('/contact-me/')}

## C. Article /Blog/the-history-of-alovera-the-magical-plant/ (body + FAQ; the end-of-page cards of old articles are removed from this file)
{main_text('/Blog/the-history-of-alovera-the-magical-plant/')}

## D. Thank-you page /thank-you/
{main_text('/thank-you/')}

## E. Site UI strings (shown on many pages)
- Header nav and buttons: {' | '.join(nav)}
- Medical note on every health pillar and guide: המידע כאן כללי ולא מחליף בדיקה או ייעוץ של רופא, רוקח או איש מקצוע אחר. אם התסמינים נמשכים או מחמירים, כדאי לפנות לגורם רפואי.
- Note on the business pillar and guides: מכירה ישירה היא עסק: ההכנסה תלויה במכירות ובזמן שמשקיעים, והיא שונה מאדם לאדם.
- FAQ panel foot: נשארה לכם שאלה? | button: לשאול את אסנת | eyebrow: שאלות נפוצות
- Guide page labels: במדריך הזה | המוצרים במדריך | בקצרה: | איך משלבים את זה בשגרה | הצעדים הראשונים (business) | בבסיס השגרה | אפשר להוסיף | לפרטים על המוצר | מה יש בכל מוצר | לשאול את אסנת בוואטסאפ | מקורות | עוד בנושא [נושא] | לכל המדריכים בנושא [נושא] ←
- Guide FAQ heading pattern, examples: שאלות נפוצות: עצירות | שאלות נפוצות: תפרים וקרעים אחרי לידה | שאלות נפוצות: להצטרף לצוות של אסנת
- Pillar labels: מוצרי פוראוור בתחום | לכל המוצרים בתחום | שאלות על [נושא], e.g. שאלות על ספורט, תנועה ומפרקים
- Product card names ({len(names)}):
""" + '\n'.join(f'  - {v}' for v in names.values()) + '\n'
open(sys.argv[2],'w',encoding='utf8').write(doc); print(len(doc.split()))
