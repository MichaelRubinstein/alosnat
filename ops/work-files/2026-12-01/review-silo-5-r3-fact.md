# Saved verbatim by the main session from the guardian's message.

GUARDIAN: fact-checker
Round 3 of 3, silo 5 (alosnat.com, sport, joints and recovery)
VERDICT: REJECTED (2 BLOCKING, both in sentences the writer added or changed this round. Each is a one-line fix.)
Governing skill: bmf-site-build, with the house formats from GUARDIAN-BRIEF.md. Card names and Writer notes were not flagged.

Previous issues (F1-F5, all MINOR in round 2): F1, F2 and F3 are closed. F4 and F5 are carried as MINOR (#3 and #6 below). None of them blocks.
- F1 (pregnancy, L-arginine FAQ): closed. I re-fetched https://medlineplus.gov/druginfo/natural/875.html. It says short-term oral use in pregnancy is possibly safe, and long-term use isn't well studied so it advises avoiding it.
- F2 (tendinitis, "אפשרויות נוספות"): closed. https://medlineplus.gov/tendinitis.html says "Other treatments include ultrasound, physical therapy, steroid injections, and surgery." The draft matches.
- F3 (muscle soreness, "כאב אחרי אימון חריג הוא תופעה מוכרת"): unchanged. It is a non-numeric, common-knowledge sentence, and it no longer reads as attributed to the site. Closed.
- F4 (orthotics, "נבחרים עם איש מקצוע"): unchanged, still MINOR. See #3.
- F5 (2019 guideline): the pillar now reads "המליצה נגד" and is fine. The cartilage spoke keeps "בתוקף". The NCCIH page says "strongly recommended against" for knee OA, so it is supported. One small precision is left. See #6.

Re-fetched this round: MedlinePlus L-arginine, Exercise and Physical Fitness, Protein in diet, Sports Injuries, Muscle aches, Osteoarthritis, Tendinitis, and NCCIH glucosamine and chondroitin. Product facts for ARGI+ (/products/argi/), B12 Plus and Fiber were checked against src\data\pages.json.

Product facts that check out against pages.json:
- ARGI+: one sachet a day; 10 g serving with 240 ml water, aloe drinking gel or another drink; 5 g L-arginine per serving; 30 sachets; vitamin D, B vitamins, grape skin and pomegranate; berry flavour; "תוסף לאורח חיים פעיל"; the page gives no timing relative to training.
- B12 Plus: tablets combining B12 and folic acid; the page makes no link to training.
- Fiber: 5 g per personal packet; four fibre types; gluten-free; a gap of half an hour from other supplements; "drink plenty of water"; can also be sprinkled on food.

Other new or changed claims that check out:
- L-arginine becomes nitric oxide, which helps vessels widen.
- Rated a moderate interaction with blood-pressure drugs and with sildenafil ("Be cautious with this combination").
- Stop at least 2 weeks before surgery.
- Avoid after a recent heart attack and while breastfeeding.
- Natural sources: red meat, poultry, fish and dairy.
- Protein 10-35% of calories; 7 g per 30 g; egg, quarter cup tofu and half cup beans; 14 g in the example is correct (7+7).
- Stop exercising and seek help for pain, shortness of breath or dizziness.
- Build up slowly and show up regularly even for short sessions.
- Check with a provider if you have trouble moving or balancing.
- A statin is named as a medicine that can cause muscle pain.
- NCCIH: warfarin and bleeding, glucosamine and blood sugar, hip OA vs placebo, no major safety problems in large studies, "discuss with your provider".
- Not warming up or stretching enough is listed as a cause of sports injuries.

ISSUES

1. [BLOCKING] overstated / attributed claim not in the source
   Quote: "לפי האתר, התמדה חשובה יותר מאורך האימון." (pre-workout-endurance, "איך מעלים סיבולת ומתי עוצרים")
   Problem: The sentence is attributed to the site, but the page does not compare consistency with session length.
   Evidence: https://medlineplus.gov/exerciseandphysicalfitness.html says only "Build up your activity level slowly" and "Show up regularly, even for short sessions". It never says consistency matters more than length.
   Fix: "לפי האתר, כדאי להגיע לאימונים באופן קבוע, גם כשהם קצרים. גם אימון קצר וקבוע עוזר להמשיך להתקדם."

2. [BLOCKING] attributed claim not in the source
   Quote: "לפי MedlinePlus, המשך פעילות אחרי פציעה עלול להחמיר אותה, וחזרה לפעילות נעשית בהדרגה." (inflammation-and-stiffness, FAQ "מה עושים אם הכאב סביב המרפק חוזר אחרי שהוא נעלם?")
   Problem: The first half is supported. The second half, "gradual return to activity", is attributed to MedlinePlus, but neither the Tendinitis nor the Sports Injuries page says it.
   Evidence: Sports Injuries says "If you get hurt, stop playing. Continuing to play or exercise can cause more harm." Tendinitis says nothing about returning to activity.
   Fix: "לפי MedlinePlus, המשך פעילות אחרי פציעה עלול להחמיר אותה. את החזרה לפעילות כדאי לתאם עם הרופא או הפיזיותרפיסט."

3. [MINOR] F4 carried over, attribution
   Quote: "מדרסים (תוספות לנעליים) ותמיכה לברך נבחרים עם איש מקצוע, למשל רופא או פיזיותרפיסט." (cartilage-and-joint-pain)
   Problem: The Osteoarthritis page lists braces and custom shoe inserts as treatment options. It does not say they are chosen with a professional. This is reasonable general guidance, but it is not sourced.
   Fix: "לפי MedlinePlus, מדרסים (תוספות לנעליים) ותמיכה לברך הם חלק מאפשרויות הטיפול. כדאי לבחור אותם עם רופא או פיזיותרפיסט."

4. [MINOR] absence claim without a source
   Quote: "אין הוכחה שהוא משפר סיבולת." (pillar "איפה הראיות נגמרות"; the pre-workout bullet says "אין הוכחה שהתוסף משפר סיבולת")
   Problem: The MedlinePlus L-arginine page gives no rating for exercise performance. It says only that there isn't enough reliable information for other uses. A flat "אין הוכחה" next to a MedlinePlus attribution reads as if MedlinePlus said it.
   Fix: "לא מצאנו הוכחה שהוא משפר סיבולת, ו-MedlinePlus לא מדרג אותו לכך." In the bullet: "לא מצאנו הוכחה שהתוסף משפר סיבולת."

5. [MINOR] attribution stretches the source
   Quote: "לפי MedlinePlus, עוזרים העלאה הדרגתית של הפעילות, חימום לפני אימון ומנוחה אחרי מאמץ." (pillar "בקצרה")
   Problem: Gradual build-up is supported. MedlinePlus lists skipping warm-up and stretching as a cause of injuries. It does not directly recommend warming up. Rest after exertion appears on the Muscle aches page.
   Fix: "לפי MedlinePlus, עוזרים העלאה הדרגתית של הפעילות ומנוחה אחרי מאמץ, ודילוג על חימום ועל מתיחות מופיע ברשימת הסיבות לפציעות."

6. [MINOR] F5, precision
   Quote: "הנחיה אחת מ-2019 ... המליצה בתוקף נגד גלוקוזאמין וכונדרואיטין, לבד או ביחד." (cartilage spoke)
   Problem: The NCCIH page states this guideline for knee OA. For hand OA the same guideline conditionally recommends chondroitin. The section is about the knee, so this is only a precision point.
   Fix: "...המליצה בתוקף נגד גלוקוזאמין וכונדרואיטין לשחיקת ברך, לבד או ביחד."

7. [MINOR] general advice next to a source, not from it
   Quote: "עייפות חריגה שחוזרת בלי הסבר מצריכה בדיקה אצל רופא." (pre-workout bullet 1, and "עייפות שחוזרת בלי הסבר ... שייכת לבדיקה אצל רופא" in the body)
   Problem: The Exercise page does not mention fatigue. The sentence is sensible general guidance, but it sits right after "לפי MedlinePlus".
   Fix: Keep the sentence, but move it out of the MedlinePlus sentence, or add "ככלל" at the start.

Claims checked: about 120 (client 30 / official 60 / data 6 / common knowledge 14 / example 10)
Totals: 2 blocking, 5 minor
Fixing #1 and #2 and re-checking only those two sentences would clear this report. Round 3 is the cap, so the piece goes out as NOT APPROVED unless the caller treats a verified single-sentence fix as acceptable.