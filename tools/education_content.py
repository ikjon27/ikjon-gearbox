# Content of the IKJON Education pages (EN + UZ). Read by tools/build_education.py.
# Facts used: IELTS raw-score tables are approximate (ielts.org: marks "will vary slightly from test version to test version");
# overall band = average of 4 sections rounded to the nearest half band (.25 → up to .5, .75 → up to next whole band) — ielts.org.
# Multilevel: each section 0–75; C1 65–75, B2 51–64, B1 38–50, below B1 0–37; overall from the average of the four sections.

def jdata(id_, obj):
    return f'<script type="application/json" id="{id_}">{json.dumps(obj, ensure_ascii=False).replace("</", "<\\/")}</script>'

COURSES = [
 ("general", "#0097B2", {"en": ("General English (A1–C2)", "From your first words to advanced English: grammar, vocabulary, speaking and writing, one level at a time.",
                                ["Small groups at your level", "Homework and progress in the IKJON app", "A certificate when you finish a level"]),
                         "uz": ("Umumiy ingliz tili (A1–C2)", "Birinchi so'zlardan yuqori darajagacha: grammatika, lug'at, gapirish va yozish — daraja-badaraja.",
                                ["Darajangizga mos kichik guruhlar", "IKJON ilovasida uy vazifasi va natijalar", "Darajani tugatganda sertifikat"])}),
 ("ielts", "#7048E8", {"en": ("IELTS preparation", "Academic and General Training. Strategies for all four skills and a plan for your target band.",
                              ["Full mock tests with model answers", "Writing and speaking feedback from teachers", "Reading and Listening question-type practice"]),
                       "uz": ("IELTS tayyorgarlik", "Academic va General Training. To'rtta ko'nikma uchun strategiyalar va maqsadli ballingiz uchun reja.",
                              ["Namuna javoblari bilan to'liq mock testlar", "O'qituvchidan writing va speaking bo'yicha fikr", "Reading va Listening savol turlari bo'yicha mashq"])}),
 ("multilevel", "#D9711F", {"en": ("Multilevel (CEFR) preparation", "For Uzbekistan's national Multilevel English exam: aim for B1, B2 or C1.",
                                   ["Past-paper style practice and speaking mocks", "A weekly exam digest with new trends", "Writing marked against the exam criteria"]),
                            "uz": ("Multilevel (CEFR) tayyorgarlik", "O'zbekistondagi milliy Multilevel ingliz tili imtihoni uchun: B1, B2 yoki C1 ga intiling.",
                                   ["O'tgan imtihonlar uslubidagi mashqlar va speaking mocklar", "Har haftalik imtihon digesti", "Imtihon mezonlari bo'yicha baholanadigan writing"])}),
 ("kids", "#2F9E44", {"en": ("Kids English", "Friendly first steps in English for young learners, with words, pictures and simple speaking.",
                             ["Short, active lessons", "Words with pictures and Uzbek translations", "A safe app: children see only what the teacher opens"]),
                      "uz": ("Bolalar uchun ingliz tili", "Yosh o'quvchilar uchun ingliz tilidagi qiziqarli ilk qadamlar: so'zlar, rasmlar va oddiy suhbat.",
                             ["Qisqa va faol darslar", "Rasmli so'zlar va o'zbekcha tarjimasi", "Xavfsiz ilova: bola faqat o'qituvchi ochgan narsani ko'radi"])}),
 ("ona", "#1A4264", {"en": ("Ona tili", "Uzbek language lessons for school, exams and confident writing.",
                            ["Grammar and spelling", "Reading and writing skills", "Help with exam preparation"]),
                     "uz": ("Ona tili", "Maktab, imtihonlar va savodli yozish uchun ona tili darslari.",
                            ["Grammatika va imlo", "O'qish va yozish ko'nikmalari", "Imtihonlarga tayyorgarlik"])}),
]
APPF = {"en": [("Grammar Path", "159 units from A1 to C2 with games and practice"), ("IELTS & Multilevel mocks", "Speaking mocks with C1–C2 model answers and past-paper style tests"),
               ("Vocabulary", "Words with Uzbek translations and a Word Trainer"), ("Daily Gear Digest", "A short daily plan built from your weak topics"),
               ("Homework & feedback", "Your teacher sets work and sees what you did"), ("Certificates", "Earned when you genuinely finish a whole course")],
        "uz": [("Grammar Path", "A1 dan C2 gacha 159 ta mavzu, o'yinlar va mashqlar bilan"), ("IELTS va Multilevel mocklar", "C1–C2 namuna javoblari bilan speaking mocklar va imtihon uslubidagi testlar"),
               ("Lug'at", "O'zbekcha tarjimali so'zlar va Word Trainer"), ("Daily Gear Digest", "Zaif mavzularingiz asosida qisqa kundalik reja"),
               ("Uy vazifasi va fikr", "O'qituvchi vazifa beradi va nima qilganingizni ko'radi"), ("Sertifikatlar", "Butun kursni chin dildan tugatganda beriladi")]}
STEPS = {"en": [("Apply", "Fill in the short form below. It takes about two minutes."), ("We contact you", "We call or message you on Telegram within a few days."),
                ("Level check", "A quick level check and, if you like, a trial lesson."), ("Start learning", "Join a group and get your login to the IKJON app.")],
         "uz": [("Ariza qoldiring", "Quyidagi qisqa shaklni to'ldiring — taxminan ikki daqiqa."), ("Biz bog'lanamiz", "Bir necha kun ichida qo'ng'iroq qilamiz yoki Telegramda yozamiz."),
                ("Darajani aniqlash", "Darajangizni tez tekshiramiz va xohlasangiz sinov darsi."), ("O'qishni boshlang", "Guruhga qo'shilasiz va IKJON ilovasi uchun login olasiz.")]}
FAQ = {"en": [("Are the resources really free?", "Yes. The level test, calculators, tips and lessons on this page are free and need no account."),
              ("How much do the courses cost and when are the lessons?", "It depends on the course, your level and the group. We tell you the timetable and the fee when we contact you, before you decide."),
              ("Do you teach online or in the centre?", "Both. Choose what suits you in the form; you can also say \"either\"."),
              ("I don't know my level. Can I still apply?", "Yes. Take the free level test or choose \"Not sure\". We check your level at the start."),
              ("How do I get the IKJON app?", "When you join a course, we create your account and give you a login. Then you use the app on your phone with your group."),
              ("What happens to my details?", "We use them only to contact you about courses. We never share or sell them. Applications we don't accept are deleted within 6 months. For students under 18, a parent's name is needed.")],
       "uz": [("Resurslar haqiqatan bepulmi?", "Ha. Bu sahifadagi daraja testi, kalkulyatorlar, maslahatlar va darslar bepul va hisob talab qilmaydi."),
              ("Kurslar qancha turadi va darslar qachon?", "Bu kurs, darajangiz va guruhga bog'liq. Biz siz bilan bog'langanda, qaror qilishingizdan oldin jadval va narxni aytamiz."),
              ("Onlayn o'qitasizmi yoki markazdami?", "Ikkalasi ham. Shaklda o'zingizga qulayini tanlang yoki \"farqi yo'q\" deb belgilang."),
              ("Darajamni bilmayman. Ariza berishim mumkinmi?", "Ha. Bepul daraja testini topshiring yoki \"Bilmayman\" ni tanlang. Boshida darajangizni tekshiramiz."),
              ("IKJON ilovasini qanday olaman?", "Kursga qo'shilganingizda hisob ochib, login beramiz. So'ng ilovadan guruhingiz bilan telefoningizda foydalanasiz."),
              ("Ma'lumotlarim nima bo'ladi?", "Ulardan faqat kurslar bo'yicha bog'lanish uchun foydalanamiz. Hech kimga bermaymiz va sotmaymiz. Qabul qilinmagan arizalar 6 oy ichida o'chiriladi. 18 yoshgacha bo'lgan o'quvchilar uchun ota-ona ismi kerak.")]}
FORM = {
 "en": dict(h="Apply for a course", p="Leave your details and your goal. We will contact you to agree the level, group and time. Applying is free and doesn't commit you to anything.",
            name="Full name", name_ph="e.g. Aziz Karimov", age="Who is the course for?", child="Child (under 12)", teen="Teen (12–17)", adult="Adult (18+)",
            parent="Parent's full name", parent_s="needed for students under 18", phone="Phone number", phone_ph="+998 90 123 45 67", tg="Telegram username", tg_ph="@username",
            contact_s="Give a phone number or Telegram (or both).", email="Email (optional)", course="Course", fmt="Where?", centre="In the centre", online="Online", either="Either",
            level="Your level now", lv_unknown="Not sure", lv_beg="Complete beginner", purpose="Your goal", purpose_ph="e.g. IELTS 7 for university abroad, speaking for work, school exams",
            time="Best days and times", time_ph="e.g. weekday evenings after 18:00", msg="Anything else? (optional)",
            consent="I agree that IKJON may use these details to contact me about courses. (For students under 18, a parent agrees.)", send="Send my application",
            sending="Sending…", ok="✅ Thank you! Your application {ref} has been received. We will contact you soon. Meanwhile, try our free resources below.",
            fail="Sorry, it could not be sent: {e}. Please try again, or write to ikjongearbox@gmail.com.",
            courses={"general": "General English", "ielts": "IELTS preparation", "multilevel": "Multilevel (CEFR) preparation", "kids": "Kids English", "ona": "Ona tili", "other": "Not sure / other"}),
 "uz": dict(h="Kursga yozilish", p="Ma'lumotlaringiz va maqsadingizni qoldiring. Daraja, guruh va vaqtni kelishish uchun siz bilan bog'lanamiz. Ariza bepul va sizni hech narsaga majburlamaydi.",
            name="Ism familiya", name_ph="masalan, Aziz Karimov", age="Kurs kim uchun?", child="Bola (12 yoshgacha)", teen="O'smir (12–17)", adult="Katta yoshli (18+)",
            parent="Ota-onaning ism familiyasi", parent_s="18 yoshgacha bo'lganlar uchun kerak", phone="Telefon raqami", phone_ph="+998 90 123 45 67", tg="Telegram nomi", tg_ph="@username",
            contact_s="Telefon yoki Telegram yozing (yoki ikkalasini).", email="Email (ixtiyoriy)", course="Kurs", fmt="Qayerda?", centre="Markazda", online="Onlayn", either="Farqi yo'q",
            level="Hozirgi darajangiz", lv_unknown="Bilmayman", lv_beg="Mutlaqo boshlang'ich", purpose="Maqsadingiz", purpose_ph="masalan, xorijda o'qish uchun IELTS 7, ish uchun gapirish, maktab imtihonlari",
            time="Qulay kunlar va vaqt", time_ph="masalan, ish kunlari 18:00 dan keyin", msg="Yana nimadir? (ixtiyoriy)",
            consent="IKJON ushbu ma'lumotlardan kurslar bo'yicha men bilan bog'lanish uchun foydalanishiga roziman. (18 yoshgacha bo'lganlar uchun ota-ona rozi.)", send="Arizani yuborish",
            sending="Yuborilmoqda…", ok="✅ Rahmat! {ref} raqamli arizangiz qabul qilindi. Tez orada siz bilan bog'lanamiz. Hozircha quyidagi bepul resurslardan foydalaning.",
            fail="Kechirasiz, yuborilmadi: {e}. Qayta urinib ko'ring yoki ikjongearbox@gmail.com ga yozing.",
            courses={"general": "Umumiy ingliz tili", "ielts": "IELTS tayyorgarlik", "multilevel": "Multilevel (CEFR) tayyorgarlik", "kids": "Bolalar uchun ingliz tili", "ona": "Ona tili", "other": "Bilmayman / boshqa"}),
}

def form_html(L):
    f = FORM[L]
    lv = f'<option value="unknown">{f["lv_unknown"]}</option><option value="beginner">{f["lv_beg"]}</option>' + "".join(f'<option value="{x}">{x}</option>' for x in ["A1", "A2", "B1", "B2", "C1", "C2"])
    co = "".join(f'<option value="{k}">{E(v)}</option>' for k, v in f["courses"].items())
    return f"""<form class="apply" id="applyForm" novalidate data-ok="{E(f['ok'])}" data-fail="{E(f['fail'])}" data-sending="{E(f['sending'])}" data-send="{E(f['send'])}">
<label class="f full">{f['name']}<input name="name" required maxlength="80" autocomplete="name" placeholder="{E(f['name_ph'])}"></label>
<div class="f full"><b style="font-size:.92rem">{f['age']}</b><div class="seg"><label><input type="radio" name="age" value="adult" checked> {f['adult']}</label><label><input type="radio" name="age" value="teen"> {f['teen']}</label><label><input type="radio" name="age" value="child"> {f['child']}</label></div></div>
<label class="f full" id="parentRow" hidden>{f['parent']} <small>{f['parent_s']}</small><input name="parent" maxlength="80" autocomplete="off"></label>
<label class="f">{f['phone']}<input name="phone" type="tel" inputmode="tel" maxlength="24" autocomplete="tel" placeholder="{E(f['phone_ph'])}"></label>
<label class="f">{f['tg']}<input name="telegram" maxlength="40" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="{E(f['tg_ph'])}"></label>
<p class="note full" style="margin:-6px 0 0">{f['contact_s']}</p>
<label class="f">{f['course']}<select name="course">{co}</select></label>
<label class="f">{f['level']}<select name="level">{lv}</select></label>
<div class="f full"><b style="font-size:.92rem">{f['fmt']}</b><div class="seg"><label><input type="radio" name="format" value="centre"> 🏫 {f['centre']}</label><label><input type="radio" name="format" value="online"> 💻 {f['online']}</label><label><input type="radio" name="format" value="either" checked> {f['either']}</label></div></div>
<label class="f full">{f['purpose']}<textarea name="purpose" maxlength="600" placeholder="{E(f['purpose_ph'])}"></textarea></label>
<label class="f">{f['time']}<input name="time" maxlength="120" placeholder="{E(f['time_ph'])}"></label>
<label class="f">{f['email']}<input name="email" type="email" maxlength="120" autocomplete="email" placeholder="name@gmail.com"></label>
<label class="f full">{f['msg']}<textarea name="message" maxlength="1000" style="min-height:60px"></textarea></label>
<label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
<label class="consent full"><input type="checkbox" name="consent"> <span>{f['consent']}</span></label>
<div class="full" id="applyMsg" role="status" aria-live="polite"></div>
<div class="full"><button class="btn main" type="submit">{f['send']} →</button></div>
</form>"""

# ---------------- hub ----------------
HUB = {"en": dict(title="IKJON Education: English courses, IELTS & Multilevel preparation, free tools",
                  desc="Free English level test, IELTS and Multilevel score calculators, IELTS Reading tips and grammar lessons. Apply for General English, IELTS, Multilevel (CEFR), Kids English or Ona tili courses with IKJON, in our centre or online.",
                  label="IKJON Education · Uzbekistan", h1="English courses and free learning tools", lead="Get ready for university and work. Start with our free level test and exam tools, then join a course in our centre or online: General English, IELTS, Multilevel (CEFR), Kids English and Ona tili.",
                  b2="Take the free level test", res_l="Free for everyone", res_h="Free resources", res_p="No account, no tracking. Use them as often as you like.",
                  co_l="Our courses", co_h="Courses for school, university and work", co_p="Small groups, a clear plan for each level, and the IKJON learning app for practice at home.",
                  st_l="How to join", st_h="Four simple steps", app_l="The IKJON app", app_h="What students get", app_p="Every student gets a login to the IKJON learning app, with lessons opened by their teacher.",
                  faq_h="Questions and answers", ap_l="Apply"),
       "uz": dict(title="IKJON Ta'lim: ingliz tili kurslari, IELTS va Multilevel tayyorgarlik, bepul vositalar",
                  desc="Bepul ingliz tili daraja testi, IELTS va Multilevel ball kalkulyatorlari, IELTS Reading maslahatlari va grammatika darslari. IKJON'dagi umumiy ingliz tili, IELTS, Multilevel (CEFR), bolalar uchun ingliz tili yoki ona tili kurslariga markazda yoki onlayn yoziling.",
                  label="IKJON Ta'lim · O'zbekiston", h1="Ingliz tili kurslari va bepul o'quv vositalari", lead="Universitet va ishga tayyorlaning. Bepul daraja testi va imtihon vositalaridan boshlang, so'ng markazimizda yoki onlayn kursga qo'shiling: umumiy ingliz tili, IELTS, Multilevel (CEFR), bolalar uchun ingliz tili va ona tili.",
                  b2="Bepul daraja testini topshirish", res_l="Hamma uchun bepul", res_h="Bepul resurslar", res_p="Hisob ham, kuzatuv ham yo'q. Xohlagancha foydalaning.",
                  co_l="Kurslarimiz", co_h="Maktab, universitet va ish uchun kurslar", co_p="Kichik guruhlar, har bir daraja uchun aniq reja va uyda mashq qilish uchun IKJON o'quv ilovasi.",
                  st_l="Qanday qo'shilish mumkin", st_h="To'rtta oddiy qadam", app_l="IKJON ilovasi", app_h="O'quvchilar nimaga ega bo'ladi", app_p="Har bir o'quvchi IKJON o'quv ilovasiga login oladi; darslarni o'qituvchisi ochib beradi.",
                  faq_h="Savol va javoblar", ap_l="Ariza")}

def build_hub(L):
    h = HUB[L]; t = T[L]
    res = "".join(f'<a class="card" href="{url(k, L)}"><span class="chip">{t["free"].upper()}</span><span class="ico">{ico}</span><h3>{E(txt[L][0])}</h3><p>{E(txt[L][1])}</p><span class="go">{t["open"]} →</span></a>' for k, ico, txt in RES)
    co = "".join(f'<article class="card course" style="--cc:{c}"><h3>{E(d[L][0])}</h3><p>{E(d[L][1])}</p><ul>{"".join(f"<li>{E(p)}</li>" for p in d[L][2])}</ul><a class="go" href="?course={k}#apply" data-course="{k}">{t["apply"]} →</a></article>' for k, c, d in COURSES)
    st = "".join(f'<div class="step"><b>{E(a)}</b><p>{E(b)}</p></div>' for a, b in STEPS[L])
    ap = "".join(f'<div><b>{E(a)}</b>{E(b)}</div>' for a, b in APPF[L])
    fq = "".join(f'<details><summary>{E(q)}</summary><p>{E(a)}</p></details>' for q, a in FAQ[L])
    schema = {"@context": "https://schema.org", "@graph": [dict(ORG, **{"@id": SITE + "/#org"}),
        {"@type": "WebPage", "name": h["title"], "url": SITE + url("hub", L), "inLanguage": L, "description": h["desc"]},
        {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in FAQ[L]]}] +
        [{"@type": "Course", "name": d[L][0], "description": d[L][1], "provider": {"@id": SITE + "/#org"}, "inLanguage": "en" if k != "ona" else "uz"} for k, c, d in COURSES]}
    body = f"""{head(L, h['title'], h['desc'], 'hub', schema)}
{header(L, 'hub')}
<main>
<section class="hero"><div class="wrap"><span class="label">{h['label']}</span><h1>{h['h1']}</h1><p>{h['lead']}</p>
<div class="btns"><a class="btn main" href="#apply">{t['apply']} →</a><a class="btn ghost" href="{url('level', L)}">🎯 {h['b2']}</a></div></div></section>
<section class="sec"><div class="wrap"><span class="label">{h['res_l']}</span><h2>{h['res_h']}</h2><p class="lead">{h['res_p']}</p><div class="grid">{res}</div></div></section>
<section class="sec soft"><div class="wrap"><span class="label">{h['co_l']}</span><h2>{h['co_h']}</h2><p class="lead">{h['co_p']}</p><div class="grid">{co}</div></div></section>
<section class="sec"><div class="wrap"><span class="label">{h['app_l']}</span><h2>{h['app_h']}</h2><p class="lead">{h['app_p']}</p><div class="app">{ap}</div></div></section>
<section class="sec soft"><div class="wrap"><span class="label">{h['st_l']}</span><h2>{h['st_h']}</h2><div class="steps">{st}</div></div></section>
<section class="sec" id="apply"><div class="wrap"><span class="label">{h['ap_l']}</span><h2>{FORM[L]['h']}</h2><p class="lead">{FORM[L]['p']}</p>{form_html(L)}</div></section>
<section class="sec soft"><div class="wrap faq"><h2>{h['faq_h']}</h2>{fq}</div></section>
</main>
{footer(L)}"""
    write(url("hub", L), body)

# ---------------- level test ----------------
LT_Q = [  # (question, options, answer index, level)
 ("My sister ___ a teacher.", ["is", "are", "am", "be"], 0, "A1"), ("___ you like coffee?", ["Do", "Does", "Are", "Is"], 0, "A1"),
 ("There ___ two books on the table.", ["is", "are", "be", "am"], 1, "A1"), ("He ___ to school every day.", ["go", "goes", "going", "is go"], 1, "A1"),
 ("This is ___ umbrella.", ["a", "an", "the", "–"], 1, "A1"), ("I was born ___ 2010.", ["on", "at", "in", "for"], 2, "A1"),
 ("Yesterday we ___ to the cinema.", ["go", "goes", "went", "gone"], 2, "A2"), ("She is ___ than her brother.", ["tall", "taller", "tallest", "more tall"], 1, "A2"),
 ("I ___ TV when you called me.", ["watched", "was watching", "am watching", "watch"], 1, "A2"), ("How ___ sugar do you want?", ["many", "much", "lot", "few"], 1, "A2"),
 ("I'm going ___ my grandmother this weekend.", ["visit", "to visit", "visiting", "visited"], 1, "A2"), ("My brother is good ___ maths.", ["in", "on", "at", "for"], 2, "A2"),
 ("I ___ in Tashkent since 2020.", ["live", "lived", "have lived", "am living"], 2, "B1"), ("If it rains tomorrow, we ___ at home.", ["stay", "will stay", "would stay", "stayed"], 1, "B1"),
 ("This book ___ by millions of people.", ["has read", "has been read", "is reading", "reads"], 1, "B1"), ("I'm not used to ___ up so early.", ["get", "getting", "got", "gets"], 1, "B1"),
 ("He's the man ___ car was stolen.", ["who", "which", "whose", "that"], 2, "B1"), ("You ___ wear a uniform at our school. It's a rule.", ["have to", "can", "might", "would"], 0, "B1"),
 ("If I ___ harder, I would have passed the exam.", ["studied", "had studied", "have studied", "would study"], 1, "B2"),
 ("By the time we arrived, the film ___.", ["started", "has started", "had already started", "is starting"], 2, "B2"),
 ("She denied ___ the money.", ["to take", "taking", "take", "took"], 1, "B2"), ("You ___ have told me earlier! I waited for an hour.", ["should", "must", "can", "will"], 0, "B2"),
 ("It's high time we ___ a decision.", ["make", "made", "will make", "making"], 1, "B2"), ("The company had to ___ 50 workers because of the crisis.", ["lay off", "put off", "take off", "set off"], 0, "B2"),
 ("Hardly ___ the house when it started to rain.", ["I had left", "had I left", "I left", "did I leave"], 1, "C1"),
 ("___ the bad weather, the match went ahead.", ["Although", "Despite", "However", "Even"], 1, "C1"),
 ("Had I known about the problem, I ___ you.", ["would help", "would have helped", "will help", "had helped"], 1, "C1"),
 ("Her argument was so ___ that nobody could disagree.", ["compelling", "compulsory", "complacent", "compelled"], 0, "C1"),
 ("The new law will come into ___ next month.", ["affect", "effect", "action", "power"], 1, "C1"), ("He is said ___ the company in 2015.", ["to found", "to have founded", "founding", "having founded"], 1, "C1"),
]
LT = {"en": dict(title="Free English Level Test (A1–C1) with instant result | IKJON", desc="Free online English level test: 30 grammar and vocabulary questions, about 10 minutes, instant CEFR result (A1, A2, B1, B2, C1) and the course that fits you. No sign-up.",
                 h1="Free English level test", lead="30 questions from easy (A1) to hard (C1). Choose one answer for each, then see your level. It takes about 10 minutes. Don't guess wildly: skip a question if you really don't know.",
                 start="Show my result", skip="Not answered questions count as wrong.", res="Your estimated level", score="{n} of 30 correct",
                 levels={"A1": "Beginner. You know basic words and simple sentences. Start with General English A1 to build a strong base.",
                         "A2": "Elementary. You can talk about daily life in simple English. General English A2 will make your grammar and speaking more confident.",
                         "B1": "Intermediate. You can handle most everyday situations. Next: General English B1–B2, or Multilevel B1/B2 preparation.",
                         "B2": "Upper-intermediate. You can discuss many topics. You are ready to prepare for IELTS (target 6–6.5+) or Multilevel B2/C1.",
                         "C1": "Advanced. You use complex English well. Aim for IELTS 7+ or Multilevel C1 with focused exam preparation."},
                 again="Try again", applyw="Apply with this level", note="This quick test checks grammar and vocabulary only. It is an estimate, not an official certificate. In class we also check speaking and writing."),
      "uz": dict(title="Bepul ingliz tili daraja testi (A1–C1), natija darhol | IKJON", desc="Bepul onlayn ingliz tili daraja testi: 30 ta grammatika va lug'at savoli, taxminan 10 daqiqa, darhol CEFR natija (A1, A2, B1, B2, C1) va sizga mos kurs. Ro'yxatdan o'tish shart emas.",
                 h1="Bepul ingliz tili daraja testi", lead="Osondan (A1) qiyingacha (C1) 30 ta savol. Har biriga bitta javob tanlang va darajangizni ko'ring. Taxminan 10 daqiqa. Tavakkal belgilamang: bilmasangiz, savolni o'tkazib yuboring.",
                 start="Natijamni ko'rsatish", skip="Javob berilmagan savollar xato hisoblanadi.", res="Taxminiy darajangiz", score="30 tadan {n} ta to'g'ri",
                 levels={"A1": "Boshlang'ich. Oddiy so'z va gaplarni bilasiz. Mustahkam poydevor uchun umumiy ingliz tili A1 dan boshlang.",
                         "A2": "Elementar. Kundalik hayot haqida oddiy ingliz tilida gapira olasiz. A2 kursi grammatika va gapirishingizni mustahkamlaydi.",
                         "B1": "O'rta. Ko'pchilik kundalik vaziyatlarda tushuna olasiz. Keyingi qadam: umumiy ingliz tili B1–B2 yoki Multilevel B1/B2 tayyorgarlik.",
                         "B2": "O'rtadan yuqori. Ko'p mavzularda fikr bildira olasiz. IELTS (6–6.5+) yoki Multilevel B2/C1 tayyorgarlikka tayyorsiz.",
                         "C1": "Yuqori. Murakkab ingliz tilidan yaxshi foydalanasiz. Maqsadli tayyorgarlik bilan IELTS 7+ yoki Multilevel C1 ga intiling."},
                 again="Qaytadan", applyw="Shu daraja bilan ariza berish", note="Bu qisqa test faqat grammatika va lug'atni tekshiradi. Bu taxminiy natija, rasmiy sertifikat emas. Darsda gapirish va yozishni ham tekshiramiz.")}

def build_level(L):
    d = LT[L]; t = T[L]
    qs = "".join(f'<div class="q" data-i="{i}"><p><span class="n">{i + 1}.</span>{E(q)}</p><div class="opts">{"".join(f"<button type=button data-o={j}>{E(o)}</button>" for j, o in enumerate(opts))}</div></div>' for i, (q, opts, a, lv) in enumerate(LT_Q))
    data = {"a": [x[2] for x in LT_Q], "lv": [x[3] for x in LT_Q], "levels": d["levels"], "score": d["score"], "apply": BASE[L] + "#apply"}
    schema = {"@context": "https://schema.org", "@type": "Quiz", "name": d["h1"], "about": "English language proficiency (CEFR)", "educationalLevel": "A1–C1", "inLanguage": "en", "url": SITE + url("level", L), "provider": ORG}
    body = f"""{head(L, d['title'], d['desc'], 'level', schema)}
{header(L, 'level')}
<main class="page"><div class="wrap"><a class="crumb" href="{BASE[L]}">{t['back']}</a><h1>{d['h1']}</h1><p class="lead">{d['lead']}</p>
<div class="box" style="position:sticky;top:64px;z-index:5;padding:10px 16px"><div class="bar"><i id="ltBar" style="width:0%"></i></div><small id="ltCount">0 / 30</small></div>
<div id="lt">{qs}</div>
<p class="note">{d['skip']}</p><button class="btn navy" id="ltGo" type="button">{d['start']} →</button>
<div class="result" id="ltRes" hidden><span class="label" style="color:var(--gold)">{d['res']}</span><div class="big" id="ltLv"></div><p id="ltSc"></p><p id="ltTx"></p>
<div class="btns"><a class="btn main" id="ltApply" href="{BASE[L]}#apply">{d['applyw']} →</a><button class="btn ghost" id="ltAgain" type="button">{d['again']}</button></div></div>
<p class="note">{d['note']}</p>
{jdata("lt-data", data)}
{cta(L)}{more(L, 'level')}</div></main>
<script src="/education/assets/leveltest.js" defer></script>
{footer(L)}"""
    write(url("level", L), body)

# ---------------- IELTS calculator ----------------
IELTS_L = [(39, 9), (37, 8.5), (35, 8), (32, 7.5), (30, 7), (26, 6.5), (23, 6), (18, 5.5), (16, 5), (13, 4.5), (10, 4), (8, 3.5), (6, 3), (4, 2.5), (0, 0)]
IELTS_RA = [(39, 9), (37, 8.5), (35, 8), (33, 7.5), (30, 7), (27, 6.5), (23, 6), (19, 5.5), (15, 5), (13, 4.5), (10, 4), (8, 3.5), (6, 3), (4, 2.5), (0, 0)]
IELTS_RG = [(40, 9), (39, 8.5), (37, 8), (36, 7.5), (34, 7), (32, 6.5), (30, 6), (27, 5.5), (23, 5), (19, 4.5), (15, 4), (12, 3.5), (9, 3), (6, 2.5), (0, 0)]
IC = {"en": dict(title="IELTS Band Score Calculator (Listening, Reading, Overall) | IKJON", desc="Free IELTS band score calculator: convert Listening and Academic or General Training Reading correct answers (out of 40) into bands and work out your overall band with the official rounding rule.",
                 h1="IELTS band score calculator", lead="Type how many answers you got right (out of 40) in Listening and Reading, and your Writing and Speaking bands. You get each band and your overall band.",
                 lis="Listening: correct answers", rea="Reading: correct answers", type_="Reading test", ac="Academic", gt="General Training", wr="Writing band", sp="Speaking band", none="—",
                 out_l="Listening", out_r="Reading", out_w="Writing", out_s="Speaking", out_o="Overall",
                 how_h="How the overall band is worked out", how=["The overall band is the average of your four section bands.", "It is rounded to the nearest half band: an average ending in .25 goes up to .5, and one ending in .75 goes up to the next whole band.", "Example: 6.5 + 6.5 + 5.5 + 6.5 = 25 → 25 ÷ 4 = 6.25 → overall 6.5."],
                 tab_h="Correct answers needed (approximate)", tab_n="IELTS publishes average marks for each band, for example about 30/40 for band 7 and 35/40 for band 8 in Listening and Academic Reading. The exact marks change slightly from test to test, so treat this table as a guide.",
                 band="Band", li="Listening", ra="Academic Reading", rg="General Reading"),
      "uz": dict(title="IELTS ball kalkulyatori (Listening, Reading, umumiy ball) | IKJON", desc="Bepul IELTS ball kalkulyatori: Listening va Academic yoki General Training Reading to'g'ri javoblarini (40 dan) ballga aylantiring va umumiy ballni rasmiy yaxlitlash qoidasi bilan hisoblang.",
                 h1="IELTS ball kalkulyatori", lead="Listening va Readingda nechta to'g'ri javob berganingizni (40 dan) hamda Writing va Speaking ballaringizni kiriting. Har bir bo'lim va umumiy ballingizni olasiz.",
                 lis="Listening: to'g'ri javoblar", rea="Reading: to'g'ri javoblar", type_="Reading turi", ac="Academic", gt="General Training", wr="Writing ball", sp="Speaking ball", none="—",
                 out_l="Listening", out_r="Reading", out_w="Writing", out_s="Speaking", out_o="Umumiy",
                 how_h="Umumiy ball qanday hisoblanadi", how=["Umumiy ball to'rt bo'lim ballarining o'rtachasi.", "U eng yaqin yarim ballgacha yaxlitlanadi: .25 bilan tugasa .5 ga, .75 bilan tugasa keyingi butun ballga ko'tariladi.", "Misol: 6.5 + 6.5 + 5.5 + 6.5 = 25 → 25 ÷ 4 = 6.25 → umumiy 6.5."],
                 tab_h="Kerakli to'g'ri javoblar (taxminiy)", tab_n="IELTS har bir ball uchun o'rtacha to'g'ri javoblar sonini e'lon qiladi, masalan Listening va Academic Readingda 7 ball uchun taxminan 30/40, 8 ball uchun 35/40. Aniq son testdan testga biroz farq qiladi, shuning uchun jadvalni yo'l-yo'riq sifatida qabul qiling.",
                 band="Ball", li="Listening", ra="Academic Reading", rg="General Reading")}

def build_ielts(L):
    d = IC[L]; t = T[L]
    bands = "".join(f'<option value="{b}">{b}</option>' for b in [x / 2 for x in range(18, -1, -1)])
    def rng(tab, b):
        for i, (m, bb) in enumerate(tab):
            if bb == b: hi = 40 if i == 0 else tab[i - 1][0] - 1; return f"{m}–{hi}" if hi != m else f"{m}"
        return "–"
    rows = "".join(f"<tr><td><b>{b}</b></td><td>{rng(IELTS_L, b)}</td><td>{rng(IELTS_RA, b)}</td><td>{rng(IELTS_RG, b)}</td></tr>" for b in [9, 8.5, 8, 7.5, 7, 6.5, 6, 5.5, 5, 4.5, 4])
    schema = {"@context": "https://schema.org", "@type": "WebApplication", "name": d["h1"], "applicationCategory": "EducationalApplication", "operatingSystem": "Any", "offers": {"@type": "Offer", "price": "0", "priceCurrency": "UZS"}, "url": SITE + url("ielts", L), "inLanguage": L, "provider": ORG}
    body = f"""{head(L, d['title'], d['desc'], 'ielts', schema)}
{header(L, 'ielts')}
<main class="page"><div class="wrap"><a class="crumb" href="{BASE[L]}">{t['back']}</a><h1>{d['h1']}</h1><p class="lead">{d['lead']}</p>
<div class="box"><div class="calc">
<label class="f">{d['lis']}<input id="icL" type="number" min="0" max="40" inputmode="numeric" placeholder="0–40"></label>
<label class="f">{d['rea']}<input id="icR" type="number" min="0" max="40" inputmode="numeric" placeholder="0–40"></label>
<label class="f">{d['type_']}<select id="icT"><option value="ac">{d['ac']}</option><option value="gt">{d['gt']}</option></select></label>
<label class="f">{d['wr']}<select id="icW"><option value="">{d['none']}</option>{bands}</select></label>
<label class="f">{d['sp']}<select id="icS"><option value="">{d['none']}</option>{bands}</select></label></div>
<div class="out"><div><b id="oL">–</b><span>{d['out_l']}</span></div><div><b id="oR">–</b><span>{d['out_r']}</span></div><div><b id="oW">–</b><span>{d['out_w']}</span></div><div><b id="oS">–</b><span>{d['out_s']}</span></div><div style="background:var(--navy)"><b id="oO" style="color:var(--gold)">–</b><span style="color:#D7E6EF">{d['out_o']}</span></div></div></div>
<h2 style="margin-top:26px">{d['how_h']}</h2><ul>{"".join(f"<li>{E(x)}</li>" for x in d['how'])}</ul>
<h2 style="margin-top:22px">{d['tab_h']}</h2><table class="t"><tr><th>{d['band']}</th><th>{d['li']}</th><th>{d['ra']}</th><th>{d['rg']}</th></tr>{rows}</table><p class="note">{d['tab_n']} <a href="https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail" rel="noopener" target="_blank">ielts.org</a></p>
{jdata("ic-data", {"L": IELTS_L, "RA": IELTS_RA, "RG": IELTS_RG})}
{cta(L)}{more(L, 'ielts')}</div></main>
<script src="/education/assets/calc.js" defer></script>
{footer(L)}"""
    write(url("ielts", L), body)

# ---------------- Multilevel calculator ----------------
MC = {"en": dict(title="Multilevel (CEFR) Score Calculator: B1, B2, C1 | IKJON", desc="Free Multilevel CEFR exam calculator for Uzbekistan: enter your Listening, Reading, Writing and Speaking scores (0–75) and see your average and level: below B1, B1, B2 or C1.",
                 h1="Multilevel (CEFR) score calculator", lead="Enter your score for each section (0–75). The calculator shows your average and the level it matches. Leave a section empty if you don't have that score yet.",
                 secs=["Listening", "Reading", "Writing", "Speaking"], avg="Average", lvl="Level", below="Below B1",
                 tab_h="Score ranges", tab=[("C1", "65–75", "about 28–35"), ("B2", "51–64", "about 18–27"), ("B1", "38–50", "about 10–17"), ("Below B1", "0–37", "about 0–9")],
                 th=["Level", "Score (0–75)", "Listening or Reading: correct answers of 35"],
                 note="Each section is scored out of 75, and your final level depends on the average of all four sections, so weak writing or speaking can lower it. Correct-answer ranges are approximate: scores are adjusted for question difficulty, so they differ slightly between papers. Your official result comes from the exam centre (UZBMB)."),
      "uz": dict(title="Multilevel (CEFR) ball kalkulyatori: B1, B2, C1 | IKJON", desc="Bepul Multilevel CEFR imtihon kalkulyatori: Listening, Reading, Writing va Speaking ballaringizni (0–75) kiriting va o'rtacha ball hamda darajangizni ko'ring: B1 dan past, B1, B2 yoki C1.",
                 h1="Multilevel (CEFR) ball kalkulyatori", lead="Har bir bo'lim ballini kiriting (0–75). Kalkulyator o'rtacha ball va unga mos darajani ko'rsatadi. Agar biror bo'lim balli hali bo'lmasa, bo'sh qoldiring.",
                 secs=["Listening", "Reading", "Writing", "Speaking"], avg="O'rtacha", lvl="Daraja", below="B1 dan past",
                 tab_h="Ball oraliqlari", tab=[("C1", "65–75", "taxminan 28–35"), ("B2", "51–64", "taxminan 18–27"), ("B1", "38–50", "taxminan 10–17"), ("B1 dan past", "0–37", "taxminan 0–9")],
                 th=["Daraja", "Ball (0–75)", "Listening yoki Reading: 35 tadan to'g'ri javob"],
                 note="Har bir bo'lim 75 balldan baholanadi va yakuniy daraja to'rtta bo'limning o'rtachasiga bog'liq, shuning uchun writing yoki speaking zaif bo'lsa, daraja pasayishi mumkin. To'g'ri javoblar oralig'i taxminiy: ballar savol qiyinligiga qarab hisoblanadi, shuning uchun variantdan variantga biroz farq qiladi. Rasmiy natijani imtihon markazi (UZBMB) beradi.")}

def build_ml(L):
    d = MC[L]; t = T[L]
    inp = "".join(f'<label class="f">{s}<input class="mlI" type="number" min="0" max="75" inputmode="numeric" placeholder="0–75"></label>' for s in d["secs"])
    rows = "".join(f"<tr><td><b>{E(a)}</b></td><td>{b}</td><td>{E(c)}</td></tr>" for a, b, c in d["tab"])
    schema = {"@context": "https://schema.org", "@type": "WebApplication", "name": d["h1"], "applicationCategory": "EducationalApplication", "operatingSystem": "Any", "offers": {"@type": "Offer", "price": "0", "priceCurrency": "UZS"}, "url": SITE + url("ml", L), "inLanguage": L, "provider": ORG}
    body = f"""{head(L, d['title'], d['desc'], 'ml', schema)}
{header(L, 'ml')}
<main class="page"><div class="wrap"><a class="crumb" href="{BASE[L]}">{t['back']}</a><h1>{d['h1']}</h1><p class="lead">{d['lead']}</p>
<div class="box"><div class="calc">{inp}</div>
<div class="out"><div><b id="mlA">–</b><span>{d['avg']}</span></div><div style="background:var(--navy)"><b id="mlL" style="color:var(--gold)">–</b><span style="color:#D7E6EF">{d['lvl']}</span></div></div></div>
<h2 style="margin-top:26px">{d['tab_h']}</h2><table class="t"><tr>{"".join(f"<th>{E(x)}</th>" for x in d['th'])}</tr>{rows}</table><p class="note">{d['note']}</p>
{jdata("ml-data", {"below": d["below"]})}
{cta(L)}{more(L, 'ml')}</div></main>
<script src="/education/assets/calc.js" defer></script>
{footer(L)}"""
    write(url("ml", L), body)

# ---------------- IELTS Reading tips ----------------
RT_TIPS = {"en": [
  ("Skim first and make a map", "Spend about 2 minutes on the title and the first line of each paragraph. Note in a few words what each paragraph is about. It makes every question faster.", "A = history · B = the problem · C = a new study · D = the future"),
  ("Hunt for synonyms, not the same words", "Answers are almost never written with the same words as the question. The text paraphrases it.", "Question: rapid growth → Text: expanded quickly"),
  ("FALSE is not the same as NOT GIVEN", "FALSE means the text says the opposite. NOT GIVEN means the text says nothing about it. Never use your own knowledge.", "Statement: Sales fell in 2020. Text: Sales rose in 2020 → FALSE. Text: A new shop opened in 2020 → NOT GIVEN"),
  ("Answers usually follow the order of the text", "In most question types, the answer to question 6 comes after the answer to question 5. Matching headings and matching information are the exceptions.", None),
  ("About 20 minutes per passage, and no blanks", "Academic Reading is 60 minutes for 3 passages and 40 questions. If you are stuck, guess, mark it and move on: wrong answers don't lose marks.", None),
  ("Part 1: aim for 13 out of 13 in about 17 minutes", "Passage 1 is usually the easiest. Get every answer right and save time for the hardest passage, Part 3.", None),
  ("Obey the word limit", "\"NO MORE THAN TWO WORDS\" means a three-word answer is wrong, even if the meaning is right.", "bridge ✓ · new bridge ✓ · a new bridge ✗"),
  ("Copy the spelling exactly", "Take the word from the text. Singular or plural must match, and one wrong letter means no mark.", "Text: two new machines → machines ✓ · machine ✗ · machins ✗"),
  ("Predict the answer type before you read", "Look at the words around the gap and decide what is missing: a number, a noun or an adjective. Then scan for it.", "built in ___ → a year · made of ___ → a material · a ___ city → an adjective"),
  ("Watch the small words", "Words like all, only, always, never, some and most can change the whole answer in True / False / Not Given.", "Statement: ALL visitors must pay. Text: MOST visitors pay → FALSE")],
 "uz": [
  ("Avval ko'zdan kechiring va xarita tuzing", "Sarlavha va har bir paragrafning birinchi qatoriga taxminan 2 daqiqa sarflang. Har bir paragraf nima haqida ekanini bir-ikki so'z bilan yozing. Bu har bir savolni tezlashtiradi.", "A = tarix · B = muammo · C = yangi tadqiqot · D = kelajak"),
  ("Bir xil so'zni emas, sinonimni qidiring", "Javob deyarli hech qachon savoldagi so'zlar bilan yozilmaydi. Matn uni boshqa so'zlar bilan ifodalaydi.", "Savol: rapid growth → Matn: expanded quickly"),
  ("FALSE va NOT GIVEN bir xil emas", "FALSE — matnda buning teskarisi aytilgan. NOT GIVEN — matnda bu haqda hech narsa yo'q. Hech qachon o'z bilimingizga tayanmang.", "Gap: Sales fell in 2020. Matn: Sales rose in 2020 → FALSE. Matn: A new shop opened in 2020 → NOT GIVEN"),
  ("Javoblar odatda matn tartibida keladi", "Ko'pchilik savol turlarida 6-savolning javobi 5-savol javobidan keyin keladi. Matching headings va matching information bundan mustasno.", None),
  ("Har bir matnga taxminan 20 daqiqa va bo'sh joy qoldirmang", "Academic Reading 60 daqiqa, 3 ta matn va 40 ta savoldan iborat. Qiyin savolda taxmin qiling, belgilab qo'ying va davom eting: noto'g'ri javob uchun ball ayrilmaydi.", None),
  ("1-qism: 17 daqiqada 13 tadan 13 ta", "1-matn odatda eng oson. Hammasini to'g'ri bajaring va eng qiyin 3-qism uchun vaqt tejang.", None),
  ("So'z chegarasiga amal qiling", "\"NO MORE THAN TWO WORDS\" bo'lsa, uch so'zli javob ma'nosi to'g'ri bo'lsa ham xato.", "bridge ✓ · new bridge ✓ · a new bridge ✗"),
  ("So'zni matndan aynan ko'chiring", "So'zni matndan oling. Birlik yoki ko'plik mos bo'lishi kerak, bitta harf xato bo'lsa ham ball berilmaydi.", "Matn: two new machines → machines ✓ · machine ✗ · machins ✗"),
  ("O'qishdan oldin javob turini taxmin qiling", "Bo'sh joy atrofidagi so'zlarga qarang va nima yetishmayotganini aniqlang: son, ot yoki sifat. So'ng matndan qidiring.", "built in ___ → yil · made of ___ → material · a ___ city → sifat"),
  ("Kichik so'zlarga e'tibor bering", "all, only, always, never, some, most kabi so'zlar True / False / Not Given javobini butunlay o'zgartirishi mumkin.", "Gap: ALL visitors must pay. Matn: MOST visitors pay → FALSE")]}
RT_PASS = "The first public library in the town opened in 1924. At first it had only 300 books, most of them given by local families. Membership was free for children, while adults paid a small yearly fee. In 1968 the library moved to a larger building near the river, and today it also offers language classes."
RT_Q = [("The library opened in 1924.", 0, "The text says: \"opened in 1924\"."), ("Local families gave most of the first books.", 0, "\"most of them given by local families\" means the same."),
        ("Adults could use the library for free.", 1, "Adults \"paid a small yearly fee\", the opposite."), ("The library moved because the old building was damaged.", 2, "The text says it moved, but not why."),
        ("Children had to pay a yearly fee.", 1, "Membership \"was free for children\"."), ("The language classes are very popular.", 2, "The text mentions the classes but says nothing about how popular they are.")]
RT = {"en": dict(title="IELTS Reading Tips for Band 7 and 8: 10 Rules + True/False/Not Given Practice | IKJON", desc="10 IELTS Academic Reading tips for band 7+ and 8+: skimming, synonyms, True/False/Not Given, word limits, spelling and timing, with a free True/False/Not Given practice task.",
                 h1="IELTS Reading tips for band 7 and 8", lead="Band 7 in Academic Reading needs about 30 correct answers out of 40, and band 8 about 35. These 10 rules are the ones our students use to get there.",
                 pr_h="Practice: True, False or Not Given?", pr_p="Read the text, then decide for each statement.", opts=["TRUE", "FALSE", "NOT GIVEN"], check="Check my answers", score="{n} of 6 correct"),
      "uz": dict(title="IELTS Reading maslahatlari: 7 va 8 ball uchun 10 qoida + True/False/Not Given mashqi | IKJON", desc="IELTS Academic Reading uchun 7+ va 8+ ballga 10 ta maslahat: skimming, sinonimlar, True/False/Not Given, so'z chegarasi, imlo va vaqt, hamda bepul True/False/Not Given mashqi.",
                 h1="IELTS Reading: 7 va 8 ball uchun maslahatlar", lead="Academic Readingda 7 ball uchun 40 tadan taxminan 30 ta, 8 ball uchun taxminan 35 ta to'g'ri javob kerak. O'quvchilarimiz shu 10 qoida bilan bunga erishadi.",
                 pr_h="Mashq: True, False yoki Not Given?", pr_p="Matnni o'qing va har bir gap uchun javobni tanlang.", opts=["TRUE", "FALSE", "NOT GIVEN"], check="Javoblarni tekshirish", score="6 tadan {n} ta to'g'ri")}

def build_reading(L):
    d = RT[L]; t = T[L]; cols = ["#0097B2", "#7048E8", "#C2255C", "#D9711F", "#2F9E44"]
    tips = "".join(f'<div class="tip" style="--tc:{cols[i % 5]}"><span class="num">{i + 1}</span><div><h3>{E(h)}</h3><p>{E(p)}</p>{f"<div class=ex>{E(ex)}</div>" if ex else ""}</div></div>' for i, (h, p, ex) in enumerate(RT_TIPS[L]))
    qs = "".join(f'<div class="q" data-i="{i}"><p><span class="n">{i + 1}.</span>{E(s)}</p><div class="opts">{"".join(f"<button type=button data-o={j}>{o}</button>" for j, o in enumerate(d["opts"]))}</div><div class="why" hidden>{E(w)}</div></div>' for i, (s, a, w) in enumerate(RT_Q))
    schema = {"@context": "https://schema.org", "@type": "Article", "headline": d["h1"], "inLanguage": L, "url": SITE + url("reading", L), "author": ORG, "publisher": ORG, "dateModified": TODAY}
    body = f"""{head(L, d['title'], d['desc'], 'reading', schema)}
{header(L, 'reading')}
<main class="page"><div class="wrap" style="max-width:860px"><a class="crumb" href="{BASE[L]}">{t['back']}</a><h1>{d['h1']}</h1><p class="lead">{d['lead']}</p>
{tips}
<h2 style="margin-top:30px">{d['pr_h']}</h2><p>{d['pr_p']}</p><div class="box" lang="en"><p style="margin:0">{E(RT_PASS)}</p></div>
<div class="quiz" data-mode="check" data-score="{E(d['score'])}" data-answers="{json.dumps([q[1] for q in RT_Q])}">{qs}<button class="btn navy qcheck" type="button">{d['check']}</button><p class="qres" style="font-weight:800;font-size:1.2rem"></p></div>
{cta(L)}{more(L, 'reading')}</div></main>
<script src="/education/assets/quiz.js" defer></script>
{footer(L)}"""
    write(url("reading", L), body)

# ---------------- a / an ----------------
AAN_Q = [("___ apple", 1, "apple starts with a vowel sound /æ/."), ("___ book", 0, "book starts with a consonant sound /b/."), ("___ hour", 1, "The h is silent: we say /aʊə/."),
         ("___ university", 0, "university starts with the sound /juː/ (\"you\"), a consonant sound."), ("___ honest man", 1, "The h is silent: /ˈɒnɪst/."), ("___ European city", 0, "European starts with /jʊə/ (\"you\")."),
         ("___ MBA", 1, "We say \"em-bee-ay\": the first sound is a vowel /e/."), ("___ one-way ticket", 0, "one starts with the sound /w/."), ("___ umbrella", 1, "umbrella starts with the vowel sound /ʌ/."),
         ("___ useful tip", 0, "useful starts with /juː/, a consonant sound."), ("___ X-ray", 1, "We say \"eks-ray\": the first sound is a vowel /e/."), ("It was ___ honour to meet you.", 1, "honour: the h is silent, so we say \"an honour\".")]
AAN = {"en": dict(title="A or An? The Sound Rule, Examples and Free Practice | IKJON", desc="When to use a or an in English: the sound rule (not the letter) with tricky examples like an hour, a university, an MBA and a one-way ticket, plus 12 free practice questions.",
                  h1="Grammar: a or an?", lead="The rule depends on the first sound of the next word, not the first letter.",
                  r1="Use a before a consonant sound", r1x="a book · a car · a university /juː/ · a European · a one-way ticket /w/",
                  r2="Use an before a vowel sound", r2x="an apple · an umbrella · an hour (silent h) · an honest man · an MBA /em/ · an X-ray /eks/",
                  tip="Tip: say the word aloud. If it starts with a vowel sound, use an.", pr_h="Practice: 12 questions (easy → hard)", check="Check my answers", score="{n} of 12 correct"),
       "uz": dict(title="A yoki An? Tovush qoidasi, misollar va bepul mashq | IKJON", desc="Ingliz tilida a yoki an qachon ishlatiladi: harf emas, tovush qoidasi, an hour, a university, an MBA, a one-way ticket kabi qiyin misollar va 12 ta bepul mashq.",
                  h1="Grammatika: a yoki an?", lead="Qoida keyingi so'zning birinchi harfiga emas, birinchi tovushiga bog'liq.",
                  r1="Undosh tovush oldidan a", r1x="a book · a car · a university /juː/ · a European · a one-way ticket /w/",
                  r2="Unli tovush oldidan an", r2x="an apple · an umbrella · an hour (h o'qilmaydi) · an honest man · an MBA /em/ · an X-ray /eks/",
                  tip="Maslahat: so'zni ovoz chiqarib ayting. Unli tovush bilan boshlansa, an ishlating.", pr_h="Mashq: 12 ta savol (osondan qiyinga)", check="Javoblarni tekshirish", score="12 tadan {n} ta to'g'ri")}

def build_aan(L):
    d = AAN[L]; t = T[L]
    qs = "".join(f'<div class="q" data-i="{i}"><p><span class="n">{i + 1}.</span><span lang="en">{E(s)}</span></p><div class="opts"><button type=button data-o=0>a</button><button type=button data-o=1>an</button></div><div class="why" hidden lang="en">{E(w)}</div></div>' for i, (s, a, w) in enumerate(AAN_Q))
    schema = {"@context": "https://schema.org", "@type": "LearningResource", "name": d["h1"], "learningResourceType": "Lesson and quiz", "educationalLevel": "A1–B1", "inLanguage": L, "url": SITE + url("aan", L), "provider": ORG}
    body = f"""{head(L, d['title'], d['desc'], 'aan', schema)}
{header(L, 'aan')}
<main class="page"><div class="wrap" style="max-width:860px"><a class="crumb" href="{BASE[L]}">{t['back']}</a><h1>{d['h1']}</h1><p class="lead">{d['lead']}</p>
<div class="tip" style="--tc:#0097B2"><span class="num">a</span><div><h3>{d['r1']}</h3><div class="ex" lang="en">{E(d['r1x'])}</div></div></div>
<div class="tip" style="--tc:#D9711F"><span class="num">an</span><div><h3>{d['r2']}</h3><div class="ex" lang="en">{E(d['r2x'])}</div></div></div>
<p><b>{d['tip']}</b></p>
<h2 style="margin-top:26px">{d['pr_h']}</h2>
<div class="quiz" data-mode="check" data-score="{E(d['score'])}" data-answers="{json.dumps([q[1] for q in AAN_Q])}">{qs}<button class="btn navy qcheck" type="button">{d['check']}</button><p class="qres" style="font-weight:800;font-size:1.2rem"></p></div>
{cta(L)}{more(L, 'aan')}</div></main>
<script src="/education/assets/quiz.js" defer></script>
{footer(L)}"""
    write(url("aan", L), body)

for L in ("en", "uz"):
    build_hub(L); build_level(L); build_ielts(L); build_ml(L); build_reading(L); build_aan(L)
