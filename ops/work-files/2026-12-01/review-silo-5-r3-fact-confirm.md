# Saved verbatim by the main session from the guardian's message.

GUARDIAN: fact-checker (silo 5 confirm)
  VERDICT: REJECTED (1 BLOCKING, a sentence added after round 3; one-line fix)
  
  Governing skill: bmf-site-build, house formats per GUARDIAN-BRIEF.md. This was a confirmation check, not a full re-review.
  
  ROUND-3 ITEMS
  1. BLOCKING "התמדה חשובה יותר מאורך האימון": FIXED. pre-workout-endurance now reads "לפי האתר, כדאי להגיע לאימונים באופן קבוע, גם כשהם קצרים". It matches "Show up regularly, even for short sessions". The bullet and the pillar are consistent.
  2. BLOCKING "חזרה לפעילות נעשית בהדרגה" attributed to MedlinePlus: FIXED. The FAQ now reads "המשך פעילות אחרי פציעה עלול להחמיר אותה. את החזרה לפעילות כדאי לתאם עם הרופא או הפיזיותרפיסט". The first half is supported by Sports Injuries. The second half is no longer attributed to MedlinePlus.
  3. MINOR orthotics: FIXED. It now says "לפי MedlinePlus, מדרסים ... הם חלק מאפשרויות הטיפול. כדאי לבחור אותם עם רופא או פיזיותרפיסט".
  4. MINOR "אין הוכחה שהוא משפר סיבולת": FIXED. It now says "לא מצאנו הוכחה ... ו-MedlinePlus לא מדרג אותו לכך", in the pillar and in the bullet.
  5. MINOR warm-up attribution in the pillar "בקצרה": FIXED. It now matches the sports-injuries list wording.
  6. MINOR 2019 guideline: FIXED. The cartilage spoke now says "לשחיקת ברך".
  7. MINOR fatigue sentence: FIXED. "ככלל" was added in both places.
  
  NEW SENTENCES CHECKED
  
  muscle-soreness
  - Unexplained severe pain as a reason to see a doctor: OK. https://medlineplus.gov/ency/article/003178.htm says "You have severe, unexplained pain."
  - Evening use: see #2.
  - Low-impact exercise: see #3.
  
  post-workout-recovery
  - 4 kcal per gram: OK. https://medlineplus.gov/ency/article/002467.htm says "One gram of protein supplies 4 calories."
  - Post-exercise use of Aloe Cooling Lotion (walk, run, bike): OK. pages.json line 2646 says "לאחר הליכה ארוכה, ריצה או רכיבה על אופניים".
  - Protein needs in children, teens and pregnancy: see #1.
  
  pre-workout-endurance
  - L-arginine with blood-pressure drugs: OK. https://medlineplus.gov/druginfo/natural/875.html rates it "Moderate, be cautious with this combination".
  - Sildenafil: OK. The page says "might cause blood pressure to go too low". It also says most people seem fine together. The draft leaves that out, which is acceptable because it is cautionary.
  - Stop 2 weeks before surgery: OK. The page says "at least 2 weeks before a scheduled surgery", because it "might interfere with blood pressure control during and after surgery".
  
  ISSUES
  
  1. [BLOCKING] overstated, stronger than the source
     Quote: "לפי האתר, ילדים, מתבגרים ונשים בהריון זקוקים לחלבון גם לצמיחה ולהתפתחות, ולכן הכמויות שלהן שונות משל מבוגרים." (post-workout-recovery, "מה הגוף צריך אחרי אימון"; the draft has "שלהם")
     Problem: The source says protein is important for growth and development in children, teens and pregnant women. It says only children and teens "may need different amounts, depending on their age". It gives no different amounts for pregnancy, and it does not draw a "therefore" from growth to amounts.
     Evidence: https://medlineplus.gov/ency/article/002467.htm. Quoted: "Protein is also important for growth and development in children, teens, and pregnant women." and "Children and teens may need different amounts, depending on their age." The recommended 10% to 35% is stated for healthy adults only.
     Fix: "לפי האתר, חלבון חשוב גם לצמיחה ולהתפתחות אצל ילדים, מתבגרים ונשים בהריון. ילדים ומתבגרים עשויים להזדקק לכמויות שונות, לפי הגיל."
  
  2. [MINOR] precision, wording not on the product page
     Quote: "לפי עמוד המוצר, אפשר להשתמש בקרם גם בערב, לעיסוי קל אחרי ישיבה ממושכת מול המחשב או לפני השינה." (muscle-soreness, "עיסוי עם קרם")
     Problem: The page says "לשימוש לפני השינה" and "לעיסוי והרגעת הגוף לאחר יום עמוס", and "אחרי ישיבה ממושכת מול המחשב" for office workers. The word "בערב" is not there. The sentence also sits in the MSM gel paragraph, so "הקרם" is slightly ambiguous.
     Evidence: src/data/pages.json line 2646 (Aloe Cooling Lotion).
     Fix: "לפי עמוד המוצר, אפשר להשתמש בקרם גם לעיסוי קל לפני השינה או אחרי יום עמוס, וגם אחרי ישיבה ממושכת מול המחשב." Move it into the lotion paragraph, before the MSM gel sentence.
  
  3. [MINOR] attribution not literal
     Quote: "MedlinePlus כולל בהמלצות גם פעילות סדירה בעומס נמוך." (muscle-soreness, "מה עושים בימים הראשונים")
     Problem: The Muscle aches page has no "low-impact" wording. It lists walking, cycling and swimming as good aerobic activities, says "Regular exercise can help restore proper muscle tone", and advises avoiding high-impact aerobics and weight lifting while injured.
     Evidence: https://medlineplus.gov/ency/article/003178.htm
     Fix: "MedlinePlus מציין הליכה, רכיבה על אופניים ושחייה כפעילות מתאימה, ואומר שפעילות סדירה עוזרת להחזיר את טונוס השריר."
  
  Claims checked: about 25 new or changed (client 4 / official 17 / data 0 / common knowledge 1 / example 3), plus the 7 round-3 items.
  Totals: 1 blocking, 2 minor
  Fixing #1 and re-checking that one sentence would clear it. Per the 3-round cap, if the caller treats a verified one-sentence fix as acceptable, this can be closed without a fourth round.
