#!/usr/bin/env python3
"""Builds the Nailala Homes site. Edit the details below, then run: python3 build.py

Writes index.html, one page per home, sitemap.xml and robots.txt.
"""
import json
from datetime import date
from html import escape
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).parent

# ---------------------------------------------------------------- settings
# Change SITE when the site moves to its own domain. Keep the trailing slash.
SITE = "https://zionkiwiamarshall-dot.github.io/nailala-homes/"
WHATSAPP = "255712030558"
PHONES = [("+255712030558", "+255 712 030 558"), ("+255765307217", "+255 765 307 217")]
INSTAGRAM = "https://www.instagram.com/nailala.homes/"
RATINGS_DATE = "December 2026"

CDN = "https://a0.muscache.com/im/pictures/hosting/Hosting-"

# Each photo is (file, width, height, description). To use your own files, put
# them in a photos/ folder and write "photos/kawe-1.jpg" as the file.
HOMES = [
    {
        "slug": "kawe", "area": "Kawe", "kind": "Apartment",
        "name": "Kawe beach apartment",
        "title": "Kawe Beach Apartment, Dar es Salaam | Short Stay with Pool",
        "meta": "Furnished one-bedroom apartment near Kawe Beach, Dar es Salaam. Shared pool, wifi, air conditioning and parking. Short and long stays. Book on WhatsApp.",
        "lead": "A one-bedroom apartment a few steps from the beach, with a shared pool.",
        "body": [
            "This is the smallest of our homes and the closest to the sea. It sits in a secure compound with five other homes, and guests share the outdoor pool.",
            "It suits one person or a couple who want a beach base in Dar es Salaam with a kitchen and a desk of their own.",
        ],
        "nearby": "Kawe is on the coast north of the city centre, between Mikocheni and Mbezi Beach.",
        "facts": ["Sleeps 2", "1 bedroom", "1 bathroom"], "sleeps": 2, "beds": 1, "baths": 1,
        "amenities": ["Shared pool", "Close to the beach", "Wifi", "Air conditioning", "Kitchen", "Desk", "TV", "Washing machine", "Free parking", "Pets welcome"],
        "rating": ("5.0", 4), "airbnb": "https://www.airbnb.com/rooms/1142693308114653457",
        "id": "1142693308114653457",
        "photos": [
            ("e8f02c0c-29f6-4a6d-b9d1-80d8a20f8a82", 720, 961, "Living room with a cream sofa, woven rug and tall curtained window"),
            ("17037ae3-ba25-4a47-a198-4f6955099bc6", 720, 1121, "Shared outdoor swimming pool under a blue sky"),
            ("0e0b90e9-2c3b-4b72-826b-fbbd1cfa0d67", 720, 960, "Bedroom with white linen, ceiling fan and soft window light"),
            ("59a7ca31-3882-427e-86fd-8e18a640ec19", 720, 960, "Wooden dining table for two beneath a wall-mounted TV"),
            ("104fe46b-ea50-47f6-8c48-26356c3289c7", 720, 960, "Path beside the apartment lined with potted plants"),
        ],
    },
    {
        "slug": "mikocheni", "area": "Mikocheni", "kind": "House",
        "name": "Mikocheni house",
        "title": "Mikocheni Furnished House, Dar es Salaam | 2-Bedroom Short Stay",
        "meta": "Furnished two-bedroom house in Mikocheni B, Dar es Salaam. Fast wifi, desk, air conditioning, kitchen and parking. Short and long stays. Book on WhatsApp.",
        "lead": "A two-bedroom house in Mikocheni B, set up for remote work and longer stays.",
        "body": [
            "You have the whole front house: two bedrooms, a living room, a full kitchen and a proper desk. There is parking inside the gate for one car.",
            "Mikocheni is our most central area, so this is the one to choose for meetings, shopping and getting around the city. Children are welcome and we can set up a cot.",
        ],
        "nearby": "Shops are close by, and it is easy to reach by car, bike or on foot.",
        "facts": ["Sleeps 4", "2 bedrooms", "2.5 bathrooms"], "sleeps": 4, "beds": 2, "baths": 2.5,
        "amenities": ["Fast wifi", "Desk", "Air conditioning", "Kitchen", "TV", "Washing machine", "Free parking", "Cot on request"],
        "rating": ("4.74", 31), "airbnb": "https://www.airbnb.com/rooms/1143172913261611379",
        "id": "1143172913261611379",
        "photos": [
            ("0450c7af-819c-4252-853a-7a00ca2641a7", 1200, 1600, "Living and dining room with a polished wood table, grey sofa and bright painting"),
            ("efa917f1-8ce6-499f-853a-7ccc1b7a9962", 720, 994, "Grey sofa with patterned cushions beside a cane armchair"),
            ("a42c0bb0-cc82-4813-ad8d-089271ff0dea", 720, 976, "Living room seen past a large potted palm"),
            ("d7d089e6-e117-41fb-b311-9003ca64fa4a", 720, 960, "Bedroom with white bedding, patterned curtains and open shelves"),
            ("8560a88d-1885-457b-a841-64b91d42ae89", 720, 960, "Work desk and chair under a framed botanical print"),
        ],
    },
    {
        "slug": "mbezi", "area": "Mbezi", "kind": "House",
        "name": "Mbezi garden home",
        "title": "Mbezi Holiday Home, Dar es Salaam | Garden and Backup Power",
        "meta": "Furnished holiday home in Mbezi, Dar es Salaam, with a garden, backup generator, wifi and air conditioning. Near Shoppers Plaza. Book on WhatsApp.",
        "lead": "A quiet house with a garden and a backup generator, near Shoppers Plaza Mbezi.",
        "body": [
            "The whole house is yours, along with the garden, outdoor seating and parking. A backup generator helps when the mains power goes off.",
            "Shoppers Plaza Mbezi is nearby for groceries, so it works well for families and for stays of a week or more.",
        ],
        "nearby": "Mbezi is north of the city centre, past Kawe, on the coastal side of Dar es Salaam.",
        # Bedrooms are left out on purpose: the owner's listing says both 2 and 3.
        "facts": ["Sleeps 4", "Private garden", "Backup power"], "sleeps": 4, "beds": None, "baths": None,
        "amenities": ["Backup generator", "Garden and patio", "Wifi", "Air conditioning", "Kitchen", "Desk", "TV", "Washing machine", "Free parking", "Pets welcome"],
        "rating": ("4.61", 18), "airbnb": "https://www.airbnb.com/rooms/962275831927918878",
        "id": "962275831927918878",
        "photos": [
            ("ebb44d91-48a5-4f35-bb20-55b9178fc1b6", 720, 960, "Living room with a grey corner sofa and a row of bright figure paintings"),
            ("9056cfc6-bbcd-42b9-acc9-5c70cf960f0f", 720, 960, "Full view of the living room with TV, breakfast bar and patterned rug"),
            ("542e66f3-2042-4849-a810-0699780fa800", 720, 960, "Corner sofa between two curtained windows"),
            ("f6c5cff7-2dea-4399-b990-6f52f03e7182", 720, 960, "Kitchen with gas cooker, fridge, pans and wooden utensils"),
            ("5a66e945-2178-4a56-b251-7d4a1183b8bc", 720, 1106, "Handwoven basket on a wooden coffee table"),
        ],
    },
    {
        "slug": "tegeta", "area": "Tegeta", "kind": "House",
        "name": "Tegeta garden house",
        "title": "Tegeta Family House, Dar es Salaam | 3 Bedrooms near Kunduchi",
        "meta": "Furnished three-bedroom house in Tegeta, Dar es Salaam, with a big garden and 24-hour security. Five minutes from Kunduchi. Book on WhatsApp.",
        "lead": "Three bedrooms and a big flowering garden, five minutes from Kunduchi.",
        "body": [
            "This is our roomiest home, away from the noise of the city. There are two queen rooms and a king room, and we can add an extra bed if you ask ahead.",
            "The garden is the reason to come: lawn, palms, bougainvillea and a grill for eating outside. There is 24-hour security, and pets are welcome.",
        ],
        "nearby": "Kunduchi's beach, supermarkets, bars and restaurants are about five minutes away.",
        "facts": ["Sleeps 5", "3 bedrooms", "2 bathrooms"], "sleeps": 5, "beds": 3, "baths": 2,
        "amenities": ["Large garden", "24-hour security", "Outdoor grill", "Wifi", "Air conditioning", "Kitchen", "Desk", "TV", "Washing machine", "Free parking", "Pets welcome"],
        "rating": ("5.0", 4), "airbnb": "https://www.airbnb.com/rooms/1338243933047704816",
        "id": "1338243933047704816",
        "photos": [
            ("05b34c38-4609-4a05-ac95-aefd851d548b", 720, 960, "Garden with yellow hedges, palms and pink bougainvillea"),
            ("cf7cb4a2-049c-4d11-b9a4-4508b4819d65", 720, 960, "Bright living room with green armchairs and garden views"),
            ("4d2d65c7-688e-4c95-9fba-bd7e1dfe320d", 720, 960, "Bedroom with a green painted arch, fresh towels and air conditioning"),
            ("e8d42222-d2ce-4d99-a811-8103c3007106", 720, 960, "Living room corner with grey sofa, plants and rose prints"),
            ("8f21db2e-5011-4d04-b383-ae19bff33739", 720, 960, "Wooden dining table with candle and lantern"),
        ],
    },
]

FAQ = [
    ("Where can I stay in Dar es Salaam with Nailala Homes?", "We have furnished homes in four areas: Kawe, Mikocheni, Mbezi and Tegeta. All are north of the city centre, towards the coast."),
    ("Is Nailala Homes a B&B?", "Not quite. You get a whole home with its own kitchen, rather than a room with breakfast. Many guests choose us instead of a B&B or hotel because they want space and privacy."),
    ("Can I rent for a month or longer?", "Yes. We take short stays and long-term rentals. Tell us your dates on WhatsApp and we will send you a rate for the full stay."),
    ("How does electricity work?", "Homes here use prepaid meters. We load 10 units for each day of your stay, so a 10-day booking starts with 100 units. If you use more, you top up, and instructions are in the home."),
    ("Which home should I choose?", "Kawe for the pool and the beach. Mikocheni for work and a central base. Mbezi for a quiet house with backup power. Tegeta for families and groups who want a garden."),
    ("How do I book?", "Send us your dates on WhatsApp. We confirm whether the home is free, give you the price and agree the details with you directly. There is no payment on this website."),
]


# ---------------------------------------------------------------- helpers
def e(s):
    return escape(str(s), quote=True)


def wa(message):
    return f"https://wa.me/{WHATSAPP}?text={quote(message)}"


def ask(home):
    return wa(f"Hello Nailala Homes, I'd like to ask about the {home['name']}.")


def photo_url(home, p, width, base=""):
    if "/" in p[0]:
        return base + p[0]
    return f"{CDN}{home['id']}/original/{p[0]}.jpeg?im_w={width}"


def img(home, p, sizes, base="", eager=False):
    srcset = ""
    if "/" not in p[0]:
        srcset = ' srcset="' + ", ".join(f"{e(photo_url(home, p, w))} {w}w" for w in (480, 720, 960, 1200)) + f'" sizes="{sizes}"'
    load = 'fetchpriority="high"' if eager else 'loading="lazy"'
    return (f'<img src="{e(photo_url(home, p, 720, base))}"{srcset} width="{p[1]}" height="{p[2]}" '
            f'alt="{e(p[3])}, {e(home["area"])}, Dar es Salaam" {load} decoding="async">')


def strip(home, base=""):
    items = "".join(
        f'<li><button type="button" class="shot" data-full="{e(photo_url(home, p, 1200, base))}" data-alt="{e(p[3])}">'
        f'{img(home, p, "(min-width: 60rem) 20vw, 62vw", base)}</button></li>' for p in home["photos"])
    return f'<ul class="strip" tabindex="0" aria-label="Photos of the {e(home["name"])}">{items}</ul>'


def rating(home):
    score, n = home["rating"]
    return f'<a class="rating" href="{home["airbnb"]}" rel="noopener">Rated {score} out of 5 by {n} Airbnb guests</a>'


def ld(data):
    return '<script type="application/ld+json">' + json.dumps(data, ensure_ascii=False).replace("</", "<\\/") + "</script>"


BUSINESS = {
    "@type": "LodgingBusiness", "@id": SITE + "#business", "name": "Nailala Homes", "url": SITE,
    "description": "Furnished homes for short and long stays in Kawe, Mikocheni, Mbezi and Tegeta, Dar es Salaam.",
    "telephone": [p[0] for p in PHONES], "sameAs": [INSTAGRAM],
    "image": [photo_url(h, h["photos"][0], 1200, SITE) for h in HOMES],
    "address": {"@type": "PostalAddress", "addressLocality": "Dar es Salaam", "addressCountry": "TZ"},
    "areaServed": [{"@type": "Place", "name": f"{h['area']}, Dar es Salaam"} for h in HOMES],
    "knowsLanguage": ["en", "sw"],
}


def page(*, title, meta, path, base, body, image, schema):
    url = SITE + path
    areas = "".join(f'<li><a href="{base}{h["slug"]}/">{h["name"]}</a></li>' for h in HOMES)
    phones = "".join(f'<li><a href="tel:{t}">{s}</a></li>' for t, s in PHONES)
    general = wa("Hello Nailala Homes, I'd like to book a stay in Dar es Salaam.")
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)}</title>
<meta name="description" content="{e(meta)}">
<link rel="canonical" href="{url}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="#17382b">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Nailala Homes">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(meta)}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{e(image)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{base}assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://a0.muscache.com">
<link rel="preload" href="{base}assets/reem-kufi.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{base}assets/style.css">
{ld({"@context": "https://schema.org", "@graph": schema})}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <a class="logo" href="{base or './'}" aria-label="Nailala Homes, home page">Nailala<span class="zzz" aria-hidden="true"><i>z</i><i>z</i><i>z</i></span><small>Homes</small></a>
  <nav aria-label="Main">
    <a href="{base}#homes">Homes</a>
    <a href="{base}#questions">Questions</a>
    <a href="{INSTAGRAM}" rel="noopener">Instagram</a>
  </nav>
</header>
<main id="main">
{body}
</main>
<footer class="foot">
  <div>
    <h2>Nailala Homes</h2>
    <p>Furnished homes for short and long stays in Dar es Salaam, Tanzania.</p>
  </div>
  <div><h3>Our homes</h3><ul>{areas}</ul></div>
  <div><h3>Contact</h3><ul>{phones}<li><a href="{e(general)}" rel="noopener">WhatsApp</a></li><li><a href="{INSTAGRAM}" rel="noopener">Instagram @nailala.homes</a></li></ul></div>
</footer>
<a class="dock" href="{e(general)}" rel="noopener">Chat on WhatsApp</a>
<dialog class="viewer" aria-label="Photo viewer">
  <img alt="">
  <p></p>
  <div><button type="button" data-step="-1">Previous</button><button type="button" data-step="1">Next</button><button type="button" data-close>Close</button></div>
</dialog>
<script src="{base}assets/site.js" defer></script>
</body>
</html>
"""


def enquiry(selected=""):
    opts = "".join(f'<option{" selected" if h["slug"] == selected else ""}>{h["name"]}</option>' for h in HOMES)
    return f"""<section class="book" id="book">
  <div>
    <h2>Check your dates</h2>
    <p>Fill this in and WhatsApp opens with the message written for you. We reply with availability and a price.</p>
    <p>Prefer to call? {' or '.join(f'<a href="tel:{t}">{s}</a>' for t, s in PHONES)}</p>
  </div>
  <form data-wa="{WHATSAPP}">
    <label class="wide">Home<select name="home"><option value="">Not sure yet</option>{opts}</select></label>
    <label>Arriving<input type="date" name="from" required></label>
    <label>Leaving<input type="date" name="to" required></label>
    <label class="wide">Guests<input type="number" name="guests" min="1" max="20" value="2" required></label>
    <p class="error" role="alert" hidden></p>
    <button class="btn wide" type="submit">Ask on WhatsApp</button>
  </form>
</section>"""


# ---------------------------------------------------------------- pages
def build_index():
    doors = "".join(
        f'<li class="door {h["slug"]}"><a href="#{h["slug"]}">{img(h, h["photos"][0], "(min-width: 60rem) 23vw, 60vw", eager=i < 2)}'
        f'<span><b>{h["area"]}</b> {h["facts"][0]}</span></a></li>' for i, h in enumerate(HOMES))
    homes = "".join(f"""
<article class="home {h['slug']}" id="{h['slug']}">
  <div class="about">
    <h3>{h['name']}</h3>
    <p class="lead">{h['lead']}</p>
    <ul class="facts">{''.join(f'<li>{f}</li>' for f in h['facts'])}</ul>
    <p>{rating(h)}</p>
    <p class="acts"><a class="btn" href="{e(ask(h))}" rel="noopener">Ask about {h['area']}</a><a class="more" href="{h['slug']}/">See the {h['name']}</a></p>
  </div>
  {strip(h)}
</article>""" for h in HOMES)
    faq = "".join(f"<details><summary>{e(q)}</summary><p>{e(a)}</p></details>" for q, a in FAQ)
    body = f"""
<section class="hero">
  <div class="intro">
    <h1>Sleep well in Dar es Salaam</h1>
    <div>
      <p>Four furnished homes for short and long stays, each with its own kitchen, wifi and air conditioning. Stay a few nights or a few months.</p>
      <a class="btn" href="#book">Check your dates</a>
    </div>
  </div>
  <ul class="doors">{doors}</ul>
</section>
<section class="homes" id="homes">
  <h2>Places to stay in Kawe, Mikocheni, Mbezi and Tegeta</h2>
  {homes}
  <p class="note">Guest ratings are from Airbnb, {RATINGS_DATE}.</p>
</section>
{enquiry()}
<section class="faq" id="questions">
  <h2>Before you book</h2>
  <div>{faq}</div>
</section>
<section class="sw" lang="sw">
  <h2>Karibu Nailala Homes</h2>
  <p>Tunapangisha nyumba zenye samani Dar es Salaam, kwa muda mfupi au mrefu. Tupo Kawe, Mikocheni, Mbezi na Tegeta. Tutumie tarehe zako kwa WhatsApp, nasi tutakujibu kuhusu nafasi na bei.</p>
  <a class="btn" href="{e(wa('Habari Nailala Homes, naomba kuuliza kuhusu nyumba ya kupanga.'))}" rel="noopener">Tuandikie WhatsApp</a>
</section>"""
    schema = [
        BUSINESS,
        {"@type": "WebSite", "@id": SITE + "#site", "url": SITE, "name": "Nailala Homes", "publisher": {"@id": SITE + "#business"}, "inLanguage": "en"},
        {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in FAQ]},
    ]
    return page(title="Nailala Homes | Furnished Places to Stay in Dar es Salaam",
                meta="Furnished holiday homes and apartments in Dar es Salaam, Tanzania. Short and long stays in Kawe, Mikocheni, Mbezi and Tegeta. Check dates on WhatsApp.",
                path="", base="", body=body, image=photo_url(HOMES[3], HOMES[3]["photos"][1], 1200, SITE), schema=schema)


def build_home(h):
    base = "../"
    others = "".join(
        f'<li class="door {o["slug"]}"><a href="../{o["slug"]}/">{img(o, o["photos"][0], "(min-width: 60rem) 30vw, 60vw", base)}<span><b>{o["area"]}</b> {o["facts"][0]}</span></a></li>'
        for o in HOMES if o is not h)
    body = f"""
<article class="single {h['slug']}">
  <div class="about">
    <p class="crumb"><a href="../">Nailala Homes</a> / {h['area']}</p>
    <h1>{h['name']}, Dar es Salaam</h1>
    <p class="lead">{h['lead']}</p>
    <ul class="facts">{''.join(f'<li>{f}</li>' for f in h['facts'])}</ul>
    <p class="acts"><a class="btn" href="{e(ask(h))}" rel="noopener">Ask about {h['area']}</a><a class="more" href="#book">Check your dates</a></p>
  </div>
  {strip(h, base)}
</article>
<section class="detail">
  <div>
    <h2>About this home</h2>
    {''.join(f'<p>{p}</p>' for p in h['body'])}
    <h2>Staying in {h['area']}</h2>
    <p>{h['nearby']}</p>
    <h2>Electricity</h2>
    <p>{FAQ[3][1]}</p>
  </div>
  <div>
    <h2>What you get</h2>
    <ul class="gets">{''.join(f'<li>{a}</li>' for a in h['amenities'])}</ul>
    <p>{rating(h)}</p>
  </div>
</section>
{enquiry(h['slug'])}
<section class="others">
  <h2>Our other homes in Dar es Salaam</h2>
  <ul class="doors">{others}</ul>
</section>"""
    url = f"{SITE}{h['slug']}/"
    place = {
        "@type": h["kind"], "@id": url + "#home", "name": f"{h['name']}, Dar es Salaam", "url": url, "description": h["meta"],
        "image": [photo_url(h, p, 1200, SITE) for p in h["photos"]],
        "address": {"@type": "PostalAddress", "streetAddress": h["area"], "addressLocality": "Dar es Salaam", "addressCountry": "TZ"},
        "occupancy": {"@type": "QuantitativeValue", "maxValue": h["sleeps"]},
        "amenityFeature": [{"@type": "LocationFeatureSpecification", "name": a, "value": True} for a in h["amenities"]],
    }
    if h["beds"]:
        place["numberOfBedrooms"] = h["beds"]
        place["numberOfBathroomsTotal"] = h["baths"]
    schema = [BUSINESS, place, {"@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Nailala Homes", "item": SITE},
        {"@type": "ListItem", "position": 2, "name": h["name"], "item": url}]}]
    return page(title=h["title"], meta=h["meta"], path=h["slug"] + "/", base=base, body=body,
                image=photo_url(h, h["photos"][0], 1200, SITE), schema=schema)


if __name__ == "__main__":
    (ROOT / "index.html").write_text(build_index(), encoding="utf-8")
    for h in HOMES:
        (ROOT / h["slug"]).mkdir(exist_ok=True)
        (ROOT / h["slug"] / "index.html").write_text(build_home(h), encoding="utf-8")
    today = date.today().isoformat()
    urls = "".join(f"<url><loc>{SITE}{p}</loc><lastmod>{today}</lastmod></url>" for p in [""] + [h["slug"] + "/" for h in HOMES])
    (ROOT / "sitemap.xml").write_text(f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">{urls}</urlset>\n')
    (ROOT / "robots.txt").write_text(f"User-agent: *\nAllow: /\n\nSitemap: {SITE}sitemap.xml\n")
    print("Built", 1 + len(HOMES), "pages")
