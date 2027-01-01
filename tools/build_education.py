#!/usr/bin/env python3
"""Builds the public IKJON Education section (EN + UZ):
   /education/ hub with the course application form, and free resources:
   English level test, IELTS band calculator, Multilevel calculator, IELTS Reading tips, a/an grammar lesson.
   Run: python3 tools/build_education.py
"""
import json, os, html, datetime
ROOT = os.path.join(os.path.dirname(__file__), "..")
SITE = "https://www.ikjon-gearbox.com"
API = "https://script.google.com/macros/s/AKfycbxaC-uM92iLL--ajlkFR5GO5KYmqK9NJAO3cuyZ-AInV-uxExageZ4SHEf-zTWKRccx/exec"
TODAY = datetime.date.today().isoformat()
E = lambda s: html.escape(str(s), quote=True)

BASE = {"en": "/education/", "uz": "/education/uz/"}
SLUG = {
  "level":   {"en": "english-level-test/", "uz": "ingliz-tili-daraja-testi/"},
  "ielts":   {"en": "ielts-band-score-calculator/", "uz": "ielts-ball-kalkulyatori/"},
  "ml":      {"en": "multilevel-score-calculator/", "uz": "multilevel-ball-kalkulyatori/"},
  "reading": {"en": "ielts-reading-tips/", "uz": "ielts-reading-maslahatlari/"},
  "aan":     {"en": "grammar-a-or-an/", "uz": "grammatika-a-yoki-an/"},
}
def url(key, L): return BASE[L] + ("" if key == "hub" else SLUG[key][L])

T = {
 "en": dict(edu="Education", sport="Fitness & Sport", home="Home", signin="Sign in", apply="Apply for a course", other="O'zbekcha", free="Free",
            back="← All free resources", cta_t="Want a teacher to help you?", cta_p="Join an IKJON course in our centre or online. Leave your details and we will contact you.",
            fine="© 2026 IKJON Consulting & Education Centre, Uzbekistan. All rights reserved. IKJON™ and the IKJON logo are trademarks of IKJON Consulting & Education Centre. This website uses no cookies and no tracking.",
            res="Free resources", open="Open"),
 "uz": dict(edu="Ta'lim", sport="Fitnes va sport", home="Bosh sahifa", signin="Kirish", apply="Kursga yozilish", other="English", free="Bepul",
            back="← Barcha bepul resurslar", cta_t="O'qituvchi yordami kerakmi?", cta_p="Markazimizda yoki onlayn IKJON kursiga qo'shiling. Ma'lumotlaringizni qoldiring, biz siz bilan bog'lanamiz.",
            fine="© 2026 IKJON Consulting & Education Centre, O'zbekiston. Barcha huquqlar himoyalangan. IKJON™ va IKJON logotipi IKJON Consulting & Education Centre savdo belgilaridir. Bu sayt cookie yoki kuzatuv vositalaridan foydalanmaydi.",
            res="Bepul resurslar", open="Ochish"),
}

RES = [  # free resources shown on the hub and at the end of each page
 ("level", "🎯", {"en": ("Free English level test", "30 questions, about 10 minutes. Find out if you are A1, A2, B1, B2 or C1 and which course fits you."),
                  "uz": ("Bepul ingliz tili daraja testi", "30 ta savol, taxminan 10 daqiqa. Darajangiz A1, A2, B1, B2 yoki C1 ekanini va sizga mos kursni bilib oling.")}),
 ("ielts", "🧮", {"en": ("IELTS band score calculator", "Turn your correct answers in Listening and Reading into bands and see your overall score."),
                  "uz": ("IELTS ball kalkulyatori", "Listening va Readingdagi to'g'ri javoblaringizni ballga aylantiring va umumiy natijangizni ko'ring.")}),
 ("ml", "🇺🇿", {"en": ("Multilevel (CEFR) score calculator", "Enter your four section scores out of 75 and see your level: below B1, B1, B2 or C1."),
                  "uz": ("Multilevel (CEFR) ball kalkulyatori", "To'rt bo'lim ballarini (75 dan) kiriting va darajangizni ko'ring: B1 dan past, B1, B2 yoki C1.")}),
 ("reading", "📖", {"en": ("IELTS Reading tips for 7+ and 8+", "10 rules our students use, with True / False / Not Given practice."),
                  "uz": ("IELTS Reading: 7+ va 8+ uchun maslahatlar", "O'quvchilarimiz amal qiladigan 10 qoida va True / False / Not Given mashqi.")}),
 ("aan", "✍️", {"en": ("Grammar: a or an?", "The sound rule in one minute, plus 12 practice questions that get harder."),
                  "uz": ("Grammatika: a yoki an?", "Tovush qoidasi bir daqiqada va tobora qiyinlashadigan 12 ta mashq.")}),
]

CSS = """
:root{--navy:#1A4264;--navy2:#12324D;--teal:#0097B2;--orange:#D9711F;--gold:#E7C27D;--bg:#fff;--soft:#F4F7F9;--card:#fff;--ink:#14283A;--muted:#506477;--line:#DDE5EB;--ok:#2F9E44;--bad:#C2255C;
 --sans:"Segoe UI",system-ui,-apple-system,Roboto,"Helvetica Neue",Arial,sans-serif;color-scheme:light}
@media (prefers-color-scheme:dark){:root{--bg:#0D1B27;--soft:#10212F;--card:#132636;--ink:#E6EFF3;--muted:#A3BBCA;--line:#24394B;--teal:#2DB7D1;--orange:#EE8A3C;color-scheme:dark}}
[hidden]{display:none!important}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%;scroll-behavior:smooth;scroll-padding-top:80px}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.65 var(--sans)}a{color:inherit}img{max-width:100%;height:auto;display:block}
a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:3px solid var(--orange);outline-offset:2px}
.wrap{max-width:1100px;margin:0 auto;padding:0 max(18px,env(safe-area-inset-left,0px))}
h1,h2,h3{line-height:1.2;margin:0;letter-spacing:-.01em;text-wrap:balance}p{margin:0 0 12px}
.label{font-size:.78rem;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--teal)}
.top{position:sticky;top:0;z-index:20;background:var(--navy);color:#fff}.top .wrap{display:flex;align-items:center;gap:14px;min-height:62px}
.brand{display:flex;align-items:center;gap:9px;text-decoration:none;font-weight:800;letter-spacing:.18em}.brand img{width:46px;height:34px;object-fit:contain}
.nav{display:flex;gap:2px;margin-left:auto}.nav a{text-decoration:none;color:#D2E2EC;font-size:.93rem;padding:8px 11px;border-radius:6px}.nav a:hover,.nav a[aria-current]{color:#fff;background:rgba(255,255,255,.1)}
.lng{color:#fff;text-decoration:none;font-size:.85rem;border:1px solid rgba(255,255,255,.35);border-radius:6px;padding:5px 9px}
.signin{color:#fff;text-decoration:none;font-size:.88rem;font-weight:700;border:1.5px solid rgba(255,255,255,.5);border-radius:8px;padding:6px 12px;white-space:nowrap}
@media (max-width:820px){.nav a.hide-m{display:none}.nav{margin-left:auto}}
@media (max-width:560px){.nav{display:none}.lng{margin-left:auto}}
.hero{background:linear-gradient(160deg,var(--navy) 0%,#0F3550 60%,#0B4A5C 100%);color:#fff;padding:54px 0 60px}
.hero h1{font-size:clamp(2rem,5vw,3.1rem);margin:10px 0 14px}.hero p{color:#D7E6EF;max-width:680px;font-size:1.08rem}.hero .label{color:var(--gold)}
.btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}
.btn{display:inline-flex;align-items:center;gap:8px;text-decoration:none;font-weight:700;border-radius:10px;padding:12px 18px;border:0;cursor:pointer;font-size:1rem;font-family:inherit}
.btn.main{background:var(--orange);color:#fff}.btn.ghost{background:rgba(255,255,255,.1);color:#fff;border:1.5px solid rgba(255,255,255,.4)}.btn.navy{background:var(--navy);color:#fff}.btn.line{background:var(--card);color:var(--ink);border:1.5px solid var(--line)}
.sec{padding:52px 0}.sec.soft{background:var(--soft)}.sec h2{font-size:clamp(1.6rem,3.4vw,2.2rem);margin:8px 0 10px}.sec .lead{color:var(--muted);max-width:720px}
.grid{display:grid;gap:16px;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));margin-top:22px}
.card{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:18px;display:flex;flex-direction:column;gap:6px;text-decoration:none;transition:border-color .15s,transform .15s}
a.card:hover{border-color:var(--teal);transform:translateY(-2px)}.card .ico{font-size:1.7rem}.card h3{font-size:1.12rem}.card p{color:var(--muted);font-size:.95rem;margin:0}.card .go{margin-top:auto;color:var(--teal);font-weight:700;font-size:.92rem}
.chip{display:inline-block;background:#E7F6EC;color:#2B7A3E;font-size:.72rem;font-weight:800;letter-spacing:.08em;border-radius:999px;padding:2px 8px;width:max-content}
.course{border-top:5px solid var(--cc,var(--teal))}.course ul{margin:6px 0 0;padding-left:18px;color:var(--muted);font-size:.93rem}
.steps{counter-reset:s;display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));margin-top:20px}
.step{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px}.step b{display:flex;align-items:center;gap:10px;font-size:1.02rem}.step b::before{counter-increment:s;content:counter(s);width:30px;height:30px;border-radius:50%;background:var(--navy);color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:.9rem;flex:none}.step p{color:var(--muted);font-size:.93rem;margin:6px 0 0}
.app{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin-top:18px}.app div{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px 14px;font-size:.95rem}.app b{display:block}
form.apply{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:20px;margin-top:20px;display:grid;gap:14px;grid-template-columns:1fr 1fr}
form.apply .full{grid-column:1/-1}@media (max-width:640px){form.apply{grid-template-columns:1fr;padding:16px}}
label.f{display:flex;flex-direction:column;gap:5px;font-weight:700;font-size:.92rem}label.f small{font-weight:400;color:var(--muted)}
input,select,textarea{font:inherit;font-size:16px;color:var(--ink);background:var(--bg);border:1.5px solid var(--line);border-radius:10px;padding:10px 12px;width:100%}textarea{min-height:90px}
.seg{display:flex;flex-wrap:wrap;gap:8px}.seg label{display:flex;align-items:center;gap:6px;border:1.5px solid var(--line);border-radius:10px;padding:8px 12px;font-weight:600;cursor:pointer;font-size:.95rem}.seg input{width:auto}
.seg label:has(input:checked){border-color:var(--teal);background:rgba(0,151,178,.08)}
.consent{display:flex;gap:10px;align-items:flex-start;font-size:.9rem;color:var(--muted)}.consent input{width:20px;height:20px;flex:none;margin-top:2px}
.hp{position:absolute!important;left:-9999px!important;width:1px;height:1px;opacity:0}
.msg{border-radius:12px;padding:12px 14px;font-weight:600}.msg.ok{background:#EBF8EE;color:#1F6B33;border:1.5px solid var(--ok)}.msg.err{background:#FDECEF;color:#9C1C45;border:1.5px solid var(--bad)}
.faq details{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px 16px;margin:8px 0}.faq summary{font-weight:700;cursor:pointer}.faq p{margin:8px 0 0;color:var(--muted)}
.page{padding:34px 0 50px}.page h1{font-size:clamp(1.8rem,4.4vw,2.6rem);margin:8px 0 10px}.crumb{font-size:.9rem;color:var(--muted);text-decoration:none}
.box{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:18px;margin:16px 0}
.note{font-size:.88rem;color:var(--muted)}
.q{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px 16px;margin:10px 0}.q p{font-weight:700;margin:0 0 8px}.q .n{color:var(--teal);margin-right:6px}
.opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}.opts button{font:inherit;font-size:.98rem;text-align:left;background:var(--bg);color:var(--ink);border:1.5px solid var(--line);border-radius:10px;padding:9px 12px;cursor:pointer}
.opts button.sel{border-color:var(--teal);background:rgba(0,151,178,.1)}.opts button.ok{border-color:var(--ok);background:#EBF8EE;color:#1F6B33}.opts button.no{border-color:var(--bad);background:#FDECEF;color:#9C1C45}
.why{font-size:.9rem;color:var(--muted);margin-top:8px}
.bar{height:10px;background:var(--line);border-radius:999px;overflow:hidden;margin:6px 0}.bar i{display:block;height:100%;background:var(--teal)}
.result{background:linear-gradient(160deg,var(--navy),#0B4A5C);color:#fff;border-radius:18px;padding:22px;margin:18px 0}.result h2{color:#fff}.result .big{font-size:3rem;font-weight:800;color:var(--gold);line-height:1}.result p{color:#D7E6EF}
.calc{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px}
.out{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:10px;margin-top:14px}.out div{background:var(--soft);border-radius:12px;padding:12px;text-align:center}.out b{display:block;font-size:1.9rem;color:var(--navy)}.out span{font-size:.85rem;color:var(--muted)}
@media (prefers-color-scheme:dark){.out b{color:var(--gold)}}
table.t{border-collapse:collapse;width:100%;font-size:.95rem;margin:10px 0}table.t th,table.t td{border:1px solid var(--line);padding:7px 10px;text-align:left}table.t th{background:var(--soft)}
.tip{display:flex;gap:14px;align-items:flex-start;margin:14px 0}.tip .num{flex:none;width:40px;height:40px;border-radius:50%;background:var(--tc,var(--teal));color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800}
.tip h3{font-size:1.12rem;margin:6px 0 4px}.tip p{margin:0;color:var(--muted)}
.ex{background:var(--soft);border-left:4px solid var(--teal);border-radius:8px;padding:8px 12px;margin:8px 0;font-size:.95rem}
.cta{background:var(--soft);border:1px solid var(--line);border-radius:18px;padding:22px;margin:30px 0 10px;display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}.cta h2{font-size:1.4rem;margin:0 0 4px}.cta p{margin:0;color:var(--muted)}
.foot{background:var(--navy2);color:#C9D9E4;padding:30px 0;font-size:.88rem}.foot a{color:#fff;margin-right:14px;text-decoration:none}.foot .links{display:flex;flex-wrap:wrap;gap:6px 0;margin-bottom:12px}.foot .links a{display:inline-flex;align-items:center;min-height:28px}
.foot .soc{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;margin:4px 0 16px;padding:14px 0;border-top:1px solid rgba(255,255,255,.14);border-bottom:1px solid rgba(255,255,255,.14)}.foot .soc .ig{display:inline-flex;align-items:center;gap:8px;border:1px solid rgba(255,255,255,.3);border-radius:999px;padding:6px 14px 6px 10px;margin:0}.foot .soc .ig:hover{background:rgba(255,255,255,.1)}
"""

def head(L, title, desc, key, schema):
    alt = {l: SITE + url(key, l) for l in ("en", "uz")}
    csp = ("default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; "
           "connect-src 'self' https://script.google.com https://script.googleusercontent.com; object-src 'none'; base-uri 'self'; form-action 'none'; upgrade-insecure-requests")
    return f"""<!DOCTYPE html>
<html lang="{L}">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="{csp}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{E(title)}</title>
<meta name="description" content="{E(desc)}">
<meta name="theme-color" content="#1A4264">
<link rel="canonical" href="{alt[L]}">
<link rel="alternate" hreflang="en" href="{alt['en']}"><link rel="alternate" hreflang="uz" href="{alt['uz']}"><link rel="alternate" hreflang="x-default" href="{alt['en']}">
<link rel="icon" href="/rehab/icons/favicon-48.png" type="image/png"><link rel="apple-touch-icon" href="/rehab/icons/apple-touch-icon.png">
<meta property="og:type" content="website"><meta property="og:site_name" content="IKJON"><meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(desc)}"><meta property="og:url" content="{alt[L]}"><meta property="og:image" content="{SITE}/brand/lockup-navy.png">
<script type="application/ld+json">{json.dumps(schema, ensure_ascii=False).replace('</', '<\\/')}</script>
<style>{CSS}</style>
</head>"""

def header(L, key):
    t = T[L]; other = "uz" if L == "en" else "en"
    return f"""<body data-lang="{L}" data-api="{API}">
<header class="top"><div class="wrap"><a class="brand" href="/"><img src="/brand/mark-white.png" alt="" width="46" height="34"><span>IKJON</span></a>
<nav class="nav" aria-label="Main"><a href="{BASE[L]}"{' aria-current="page"' if key == 'hub' else ''}>{t['edu']}</a><a class="hide-m" href="/sport/">{t['sport']}</a><a class="hide-m" href="/">{t['home']}</a></nav>
<a class="lng" href="{url(key, other)}" hreflang="{other}" lang="{other}">{t['other']}</a><a class="signin" href="/learn/">🔒 {t['signin']}</a></div></header>"""

def footer(L):
    t = T[L]
    links = "".join(f'<a href="{url(k, L)}">{E(txt[L][0])}</a>' for k, ico, txt in RES)
    ig = ('<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/>'
          '<circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.4" cy="6.6" r="1.3" fill="currentColor"/></svg>')
    follow = ("Follow us on Instagram" if L == "en" else "Instagram'da kuzating")
    soc = (f'<div class="soc"><span>{follow}:</span><a class="ig" href="https://www.instagram.com/ikjon_edu/" target="_blank" rel="noopener">{ig}<b>@ikjon_edu</b></a>'
           f'<a class="ig" href="mailto:ikjongearbox@gmail.com">✉ ikjongearbox@gmail.com</a></div>')
    return f"""<footer class="foot"><div class="wrap"><div class="links"><a href="{BASE[L]}">{t['edu']}</a>{links}<a href="/sport/">{t['sport']}</a></div>{soc}<p>{E(t['fine'])}</p></div></footer>
<script src="/education/assets/edu.js" defer></script>
</body></html>"""

def cta(L):
    t = T[L]
    return f'<div class="cta"><div><h2>{t["cta_t"]}</h2><p>{t["cta_p"]}</p></div><a class="btn main" href="{BASE[L]}#apply">{t["apply"]} →</a></div>'

def more(L, skip):
    t = T[L]
    cards = "".join(f'<a class="card" href="{url(k, L)}"><span class="ico">{ico}</span><h3>{E(txt[L][0])}</h3><p>{E(txt[L][1])}</p><span class="go">{t["open"]} →</span></a>' for k, ico, txt in RES if k != skip)
    return f'<h2 style="margin-top:34px">{t["res"]}</h2><div class="grid">{cards}</div>'

def write(path, s):
    full = os.path.join(ROOT, path.strip("/"), "index.html"); os.makedirs(os.path.dirname(full), exist_ok=True)
    open(full, "w", encoding="utf-8").write(s); print("built", path, len(s))

ORG = {"@type": "EducationalOrganization", "name": "IKJON Consulting & Education Centre", "url": SITE + "/", "logo": SITE + "/brand/lockup-navy.png", "address": {"@type": "PostalAddress", "addressCountry": "UZ"}}
exec(open(os.path.join(os.path.dirname(__file__), "education_content.py"), encoding="utf-8").read())
