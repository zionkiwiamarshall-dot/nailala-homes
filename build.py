#!/usr/bin/env python3
"""Builds the Nailala Homes site. Edit the details below, then run: python3 build.py

Writes the English pages, the Swahili pages in sw/, sitemap.xml and robots.txt.
Swahili text is in swahili.py.
"""
import base64
import hashlib
import io
import json
import re
from datetime import date
from html import escape
from pathlib import Path
from urllib.parse import quote

from PIL import Image

from swahili import SW

ROOT = Path(__file__).parent

# ---------------------------------------------------------------- settings
# Change SITE when the site moves to its own domain. Keep the trailing slash.
SITE = "https://zionkiwiamarshall-dot.github.io/nailala-homes/"
WHATSAPP = "255712030558"
PHONES = [("+255712030558", "+255 712 030 558"), ("+255765307217", "+255 765 307 217")]
INSTAGRAM = "https://www.instagram.com/nailala.homes/"
RATINGS_DATE = "December 2026"

# Nightly prices are set in dollars ("rate" on each home) and shown in shillings.
# Update these two together: https://www.bot.go.tz/ExchangeRate/excRates (USD, mean rate).
SHILLINGS = 2783.66
SHILLINGS_DATE = "30 December 2026"
# Tanzania's 2025 currency rules say prices must be advertised in shillings.
# Set this to False to take the dollar amounts off the whole site.
SHOW_DOLLARS = True

CDN = "https://a0.muscache.com/im/pictures/hosting/Hosting-"

# Each photo is (file, width, height, description). To use your own files, put
# them in the photos/ folder and write "photos/tegeta-1.jpg" as the file. The lighter
# WebP copies the pages use are made by this script. Replacing a photo? Delete its old .webp copies.
HOMES = [
    {
        # Guest numbers, wifi and air conditioning are left out until the owner confirms them.
        "model": True,
        "tags": ["garden"],
        "around": ["Mbezi Beach", "Kunduchi Beach", "Shoppers Plaza Mbezi"],
        "slug": "mbezi-beach", "area": "Mbezi Beach", "kind": "House",
        "name": "Mbezi Beach dome house",
        "title": "Mbezi Beach House, Dar es Salaam | Furnished 2-Bedroom Stay",
        "meta": "Furnished two-bedroom house in Mbezi Beach, Dar es Salaam, with a blue dome, a garden, an open kitchen and two bathrooms. Ask for dates on WhatsApp.",
        "lead": "A house with a blue dome, a round bedroom and a garden to sit in.",
        "body": [
            "The living room opens onto the garden through a wall of glass doors. It runs into an open kitchen with a stone-topped island, gas hob, microwave, small fridge and washing machine.",
            "One bedroom sits under the dome, with curved walls and a row of paintings above the bed. There is a second bedroom, and two bathrooms with blue patterned tiles. Outside, woven chairs are set out on the grass near a big shade tree.",
        ],
        "nearby": "Mbezi Beach is on the coast, north of the city centre.",
        "rate": 120,
        "facts": ["2 bedrooms", "2 bathrooms", "Garden seating"], "sleeps": None, "beds": 2, "baths": 2,
        "amenities": ["Garden seating", "Kitchen", "Washing machine", "TV"],
        "photos": [
            ("photos/mbezi-beach-1.jpg", 804, 1080, "Cream house with a blue dome and blue roof, with woven chairs on the grass"),
            ("photos/mbezi-beach-2.jpg", 804, 1080, "Living room with a grey sofa, woven wall baskets and round glass tables"),
            ("photos/mbezi-beach-3.jpg", 804, 1080, "Living room with glass doors open to the garden and a large round rug"),
            ("photos/mbezi-beach-4.jpg", 804, 1080, "Two cane chairs in front of tall net curtains"),
            ("photos/mbezi-beach-5.jpg", 804, 1080, "Living room with a wall-mounted TV and a brass lantern"),
            ("photos/mbezi-beach-6.jpg", 804, 1080, "Open kitchen with a white island, wooden shelves and washing machine"),
            ("photos/mbezi-beach-7.jpg", 804, 1080, "Kitchen island with a stone top and patterned white base"),
            ("photos/mbezi-beach-8.jpg", 804, 1080, "Kitchen sink, dish rack and washing machine under a wooden shelf"),
            ("photos/mbezi-beach-9.jpg", 804, 1080, "Plates and bowls on a wooden shelf above the kitchen sink"),
            ("photos/mbezi-beach-10.jpg", 804, 1080, "Round bedroom with a double bed, yellow lamp and garden windows"),
            ("photos/mbezi-beach-11.jpg", 804, 1080, "Double bed with patterned orange cushions under a row of paintings"),
            ("photos/mbezi-beach-12.jpg", 804, 1080, "Seven tall paintings above a wooden headboard"),
            ("photos/mbezi-beach-13.jpg", 804, 1080, "White open wardrobe with fresh linen beside the bedroom window"),
            ("photos/mbezi-beach-14.jpg", 804, 1080, "Yellow lamp on a wooden bedside table"),
            ("photos/mbezi-beach-15.jpg", 804, 1080, "Second bedroom with a wooden bed, teal cushion and bedside lamp"),
            ("photos/mbezi-beach-16.jpg", 804, 1080, "Bathroom with blue patterned tiles and a carved wooden washstand"),
            ("photos/mbezi-beach-17.jpg", 804, 1080, "Bathroom with a walk-in shower and blue patterned tiles"),
            ("photos/mbezi-beach-18.jpg", 804, 1080, "Blue dome seen past a big shade tree and potted palms"),
            ("photos/mbezi-beach-19.jpg", 804, 1080, "Front of the house with tall glass doors and a paved garden path"),
        ],
    },
    {
        "model": True,
        "tags": ["central", "four"],
        "around": ["Mlimani City Mall", "Mwenge Woodcarvers Market", "Coco Beach"],
        "slug": "mikocheni", "area": "Mikocheni", "kind": "House",
        "name": "Mikocheni house",
        "title": "Mikocheni Furnished House, Dar es Salaam | 2-Bedroom Short Stay",
        "meta": "Furnished two-bedroom house in Mikocheni B, Dar es Salaam, for {price}. Fast wifi, desk, air conditioning, kitchen and parking. Book on WhatsApp.",
        "lead": "A two-bedroom house in Mikocheni B, set up for remote work and longer stays.",
        "body": [
            "You have the whole front house: two bedrooms, a living room, a full kitchen and a proper desk. The kitchen has a gas cooker, microwave, fridge, pots and dishes. There is parking inside the gate for one car.",
            "Mikocheni is our most central area, so this is the one to choose for meetings, shopping and getting around the city. Children are welcome and we can set up a cot.",
        ],
        "nearby": "Shops are close by, and it is easy to reach by car, bike or on foot.",
        "rate": 70,
        "facts": ["Sleeps 4", "2 bedrooms", "2.5 bathrooms"], "sleeps": 4, "beds": 2, "baths": 2.5,
        "amenities": ["Fast wifi", "Desk", "Air conditioning", "Kitchen", "TV", "Washing machine", "Free parking", "Cot on request"],
        "rating": ("4.74", 31), "airbnb": "https://www.airbnb.com/rooms/1143172913261611379",
        "id": "1143172913261611379",
        "photos": [
            ("photos/mikocheni-1.jpg", 810, 1080, "Living and dining room with a polished wood table, grey sofa and bright painting"),
            ("photos/mikocheni-2.jpg", 796, 1080, "Living room with a grey sofa, large painting and potted palm"),
            ("photos/mikocheni-3.jpg", 782, 1080, "Grey sofa with patterned cushions beside a cane armchair"),
            ("d7d089e6-e117-41fb-b311-9003ca64fa4a", 720, 960, "Bedroom with white bedding, patterned curtains and open shelves"),
            ("photos/mikocheni-5.jpg", 810, 1080, "Bedroom wardrobe with fresh towels and iron, and the bed seen in a wall mirror"),
            ("photos/mikocheni-6.jpg", 810, 1080, "Work desk and chair under a framed botanical print"),
            ("photos/mikocheni-7.jpg", 810, 1080, "Kitchen with gas cooker, microwave, kettle and dishes"),
            ("photos/mikocheni-8.jpg", 810, 1080, "Kitchen shelf with plates, bowls, mugs, glasses and pots"),
            ("photos/mikocheni-9.jpg", 810, 1080, "Dining table with black chairs, next to the kitchen"),
            ("photos/mikocheni-10.jpg", 810, 1080, "Cane armchair in the living room, with the desk area behind"),
        ],
    },
    {
        "model": True,
        "tags": ["garden", "power", "pets", "four"],
        "around": ["Shoppers Plaza Mbezi", "Mbezi Beach", "Kawe Beach"],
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
        "rate": 50,
        "facts": ["Sleeps 4", "Private garden", "Backup power"], "sleeps": 4, "beds": None, "baths": None,
        "amenities": ["Backup generator", "Garden and patio", "Wifi", "Air conditioning", "Kitchen", "Desk", "TV", "Washing machine", "Free parking", "Pets welcome"],
        "rating": ("4.61", 18), "airbnb": "https://www.airbnb.com/rooms/962275831927918878",
        "id": "962275831927918878",
        "photos": [
            ("photos/mbezi-1.jpg", 810, 1080, "Living room with a grey corner sofa, a breakfast table and a row of bright figure paintings"),
            ("photos/mbezi-2.jpg", 810, 1080, "Grey corner sofa beneath tall cream curtains, with nesting coffee tables"),
            ("photos/mbezi-3.jpg", 702, 1080, "Handwoven basket on a wooden table in front of the wall-mounted TV"),
            ("photos/mbezi-4.jpg", 810, 1080, "Bedroom with a double bed, textured artwork, wall fan and open wardrobe"),
            ("photos/mbezi-5.jpg", 810, 1080, "Double bed beside a garden window, with a small side table"),
            ("photos/mbezi-6.jpg", 810, 1080, "Second bedroom with windows on two sides and a wall fan"),
            ("photos/mbezi-7.jpg", 810, 1080, "Second bedroom with a double bed, gold and white artwork and air conditioning"),
            ("photos/mbezi-8.jpg", 810, 1080, "Kitchen corner with fridge, gas cooker, pans and wooden utensils"),
            ("photos/mbezi-9.jpg", 810, 1080, "Shower room with grey tiles"),
            ("9056cfc6-bbcd-42b9-acc9-5c70cf960f0f", 720, 960, "Full view of the living room with TV, breakfast bar and patterned rug"),
        ],
    },
    {
        "model": True,
        "tags": ["garden", "pets", "four"],
        "around": ["Kunduchi Beach", "Kunduchi Wet 'n' Wild", "Bahari Beach"],
        "slug": "tegeta", "area": "Tegeta", "kind": "House",
        "name": "Tegeta garden house",
        "title": "Tegeta Family House, Dar es Salaam | 3 Bedrooms near Kunduchi",
        "meta": "Furnished three-bedroom house in Tegeta, Dar es Salaam, with a big garden and 24-hour security. Five minutes from Kunduchi. Book on WhatsApp.",
        "lead": "Three bedrooms and a big flowering garden, five minutes from Kunduchi.",
        "body": [
            "This is our roomiest home, away from the noise of the city. There are two queen rooms and a king room, and we can add an extra bed if you ask ahead.",
            "The garden is the reason to come: lawn, palms, bougainvillea and a grill for eating outside. A screened porch leads in from the driveway. There is 24-hour security, and pets are welcome.",
        ],
        "nearby": "Kunduchi's beach, supermarkets, bars and restaurants are about five minutes away.",
        "rate": 65,
        "facts": ["Sleeps 5", "3 bedrooms", "2 bathrooms"], "sleeps": 5, "beds": 3, "baths": 2,
        "amenities": ["Large garden", "24-hour security", "Outdoor grill", "Wifi", "Air conditioning", "Kitchen", "Desk", "TV", "Washing machine", "Free parking", "Pets welcome"],
        "rating": ("5.0", 4), "airbnb": "https://www.airbnb.com/rooms/1338243933047704816",
        "id": "1338243933047704816",
        "photos": [
            ("photos/tegeta-1.jpg", 810, 1080, "Garden with pink bougainvillea, mango trees and a green lawn"),
            ("photos/tegeta-2.jpg", 810, 1080, "Living room with a grey sofa, green armchairs and garden windows"),
            ("photos/tegeta-3.jpg", 810, 1080, "Living room with a wooden coffee table, patterned rug and rose prints"),
            ("photos/tegeta-4.jpg", 810, 1080, "Grey sofa and throw below two framed rose prints"),
            ("photos/tegeta-5.jpg", 810, 1080, "Sofa, side table and leafy plant beside the garden window"),
            ("photos/tegeta-6.jpg", 810, 1080, "Living room corner with a tall mirror and air conditioning"),
            ("photos/tegeta-7.jpg", 810, 1080, "Pale wood coffee table with a trailing plant"),
            ("photos/tegeta-8.jpg", 810, 1080, "Main bedroom with a large bed, green painted arch and air conditioning"),
            ("photos/tegeta-9.jpg", 810, 1080, "Main bedroom in evening light, with the dressing room behind"),
            ("photos/tegeta-10.jpg", 810, 1080, "Dressing room with open shelves and a hanging rail"),
            ("photos/tegeta-11.jpg", 810, 1080, "Bedroom with a pink wall, black iron bed and fresh towels"),
            ("photos/tegeta-12.jpg", 810, 1080, "Bedroom with a black iron bed, white linen and a wall light"),
            ("photos/tegeta-13.jpg", 810, 1080, "Kitchen with dark wood cupboards and glass-fronted shelves"),
            ("photos/tegeta-14.jpg", 810, 1080, "Long wooden worktop and sink beneath the kitchen window"),
            ("photos/tegeta-15.jpg", 810, 1080, "Gas cooker with oven, next to the washing machine"),
            ("photos/tegeta-16.jpg", 810, 1080, "Screened porch with red tiles, looking out to the driveway"),
            ("photos/tegeta-17.jpg", 810, 1080, "Evergreen tree and clipped hedge beside the driveway"),
            ("8f21db2e-5011-4d04-b383-ae19bff33739", 720, 960, "Wooden dining table with candle and lantern"),
        ],
    },
]

FAQ = [
    ("Where can I stay in Dar es Salaam with Nailala Homes?", "We have furnished homes in four areas: Mikocheni, Mbezi Beach, Mbezi and Tegeta. All are north of the city centre, towards the coast."),
    ("Is Nailala Homes a B&B?", "Not quite. You get a whole home with its own kitchen, rather than a room with breakfast. It suits you if you want more space and privacy than a B&B or hotel."),
    ("Can I rent for a month or longer?", "Yes. We take short stays and long-term rentals. Tell us your dates on WhatsApp and we will send you a rate for the full stay."),
    ("How does electricity work?", "Homes here use prepaid meters. We load 10 units for each day of your stay, so a 10-day booking starts with 100 units. If you use more, you top up, and instructions are in the home."),
    ("Which home should I choose?", "Mbezi Beach for a house with character and a garden to sit in. Mikocheni for work and a central base. Mbezi for a quiet house with backup power. Tegeta for families and groups who want a garden."),
    ("How do I book?", "Send us your dates on WhatsApp. We confirm whether the home is free, give you the price and agree the details with you directly. There is no payment on this website."),
]


# What guests can filter by. The first word matches "tags" on each home.
FILTERS = [("central", "Central, good for work"), ("garden", "Private garden"),
           ("power", "Backup power"), ("pets", "Pets welcome"), ("four", "Sleeps 4 or more")]
OUTSIDE = {"Garden seating", "Garden and patio", "Large garden", "Outdoor grill", "Free parking"}
GOOD_TO_KNOW = {"Pets welcome", "Cot on request", "Backup generator", "24-hour security"}


# ---------------------------------------------------------------- helpers
LANG = "en"


def T(text, **values):
    """The text in the language being built, with any {values} filled in."""
    out = SW[text] if LANG == "sw" else text
    for key, value in values.items():
        out = out.replace("{" + key + "}", str(value))
    return out


def cap(s):
    return s[0].upper() + s[1:]


def e(s):
    return escape(str(s), quote=True)


def asset(name):
    """File name plus a code that changes with its contents, so browsers never show an old copy."""
    return f"{name}?v={hashlib.sha256((ROOT / 'assets' / name).read_bytes()).hexdigest()[:8]}"


def wa(message):
    return f"https://wa.me/{WHATSAPP}?text={quote(message)}"


def ask(home):
    return wa(T("Hello Nailala Homes, I'd like to ask about the {name}.", name=T(home["name"])))


def photo_url(home, p, width, base=""):
    if "/" in p[0]:
        return base + p[0]
    return f"{CDN}{home['id']}/original/{p[0]}.jpeg?im_w={width}"


def light(p, width=0):
    """The WebP copy of a local photo, made here if it is missing. It is about a third smaller than the JPEG."""
    source = ROOT / p[0]
    copy = source.with_name(source.stem + (f"-{width}" if width else "") + ".webp")
    if not copy.exists():
        photo = Image.open(source).convert("RGB")
        if width:
            photo = photo.resize((width, round(width * photo.height / photo.width)), Image.LANCZOS)
        photo.save(copy, "WEBP", quality=80, method=6)
    return "photos/" + copy.name


def blur(p):
    """A tiny blurred copy written into the page, shown until the real photo arrives."""
    if "/" not in p[0]:
        return ""
    out = io.BytesIO()
    small = Image.open(ROOT / p[0]).convert("RGB").resize((12, 16), Image.LANCZOS)
    small.save(out, "WEBP", quality=40)
    return f' style="background-image:url(data:image/webp;base64,{base64.b64encode(out.getvalue()).decode()})"'


def img(home, p, sizes, base="", eager=False, wait=False):
    srcset = ""
    if "/" not in p[0]:
        srcset = ' srcset="' + ", ".join(f"{e(photo_url(home, p, w))} {w}w" for w in (480, 720, 960, 1200)) + f'" sizes="{sizes}"'
        src = photo_url(home, p, 720)
    else:
        src = base + light(p)
        files = [(light(p, 480), 480), (light(p), p[1])]
        # A sharper, larger copy for the opening photos on big screens.
        large = ROOT / p[0].replace(".jpg", "-large.webp")
        if sizes.endswith("100vw") and large.exists():
            files.append(("photos/" + large.name, Image.open(large).width))
        srcset = ' srcset="' + ", ".join(f"{base}{f} {w}w" for f, w in files) + f'" sizes="{sizes}"'
    # wait: site.js loads it once the page is ready, so it never holds up the photos on screen.
    if wait:
        srcset = srcset.replace(" srcset=", " data-srcset=")
        return f'<img data-src="{e(src)}"{srcset} width="{p[1]}" height="{p[2]}" alt=""{blur(p)}>'
    load = {True: 'fetchpriority="high"', None: "", False: 'loading="lazy"'}[eager]
    return (f'<img src="{e(src)}"{srcset} width="{p[1]}" height="{p[2]}" '
            f'alt="{e(", ".join(filter(None, (T(p[3]), home["area"], "Dar es Salaam"))))}" {load}{blur(p)}>')


def shillings(home):
    """The nightly price in shillings, to the nearest thousand."""
    return round(home["rate"] * SHILLINGS / 1000) * 1000


def nightly(home):
    return T("TSh {amount} per night", amount=f"{shillings(home):,}")


def price(home):
    if not home.get("rate"):
        return ""
    dollars = f' <span>{T("about ${rate}", rate=home["rate"])}</span>' if SHOW_DOLLARS else ""
    return f'<p class="price">{nightly(home)}{dollars}</p>'


def icon(path):
    return f'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="{path}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'


def strip(home, base=""):
    items = "".join(
        f'<li><button type="button" class="shot" data-full="{e(base + light(p) if "/" in p[0] else photo_url(home, p, 1200))}" data-alt="{e(T(p[3]))}">'
        f'{img(home, p, "(min-width: 60rem) 27vw, 74vw", base)}</button></li>' for p in home["photos"])
    label = e(T("Photos of the {name}", name=T(home["name"])))
    controls = (f'<button type="button" data-go="-1" aria-label="{T("Previous")}">{icon("M15 5l-7 7 7 7")}</button>'
                f'<button type="button" data-play data-pause="{T("Pause slideshow")}" data-start="{T("Play slideshow")}">'
                f'<span class="on">{icon("M9 6v12M15 6v12")}</span><span class="off">{icon("M8 5l11 7-11 7z")}</span></button>'
                f'<button type="button" data-go="1" aria-label="{T("Next")}">{icon("M9 5l7 7-7 7")}</button>')
    return (f'<div class="slides"><ul class="strip" tabindex="0" aria-label="{label}">{items}</ul>'
            f'<div class="controls" role="group" aria-label="{label}" hidden>{controls}</div></div>')


def rating(home, link=True):
    if "rating" not in home:
        return ""
    score, n = home["rating"]
    text = T("Rated {score} out of 5 by {n} Airbnb guests", score=score, n=n)
    return f'<p><a class="rating" href="{home["airbnb"]}" rel="noopener">{text}</a></p>' if link else f"<p>{text}</p>"


def save_button(home):
    return f'<button type="button" class="save" data-save="{home["slug"]}" aria-pressed="false" hidden>{T("Save")}</button>'


def model_link(home, assets=""):
    if not home.get("model"):
        return ""
    lang = "?lang=sw" if LANG == "sw" else ""
    page = (ROOT / "3d/index.html").read_text()   # its files, so site.js can fetch them early
    code = re.findall(r'(?:href|src)="(app/[^"]+)"', page) + re.findall(rf'"{home["slug"]}":"(app/[^"]+)"', page)
    return f'<a class="btn model" data-code="{" ".join(f"{assets}3d/{c}" for c in code)}" data-light="{assets}3d/light-{home["slug"]}.webp" href="{assets}3d/{lang}#{home["slug"]}">{T("See it in 3D")}</a>'


def grouped(home):
    groups = [("Inside", [a for a in home["amenities"] if a not in OUTSIDE | GOOD_TO_KNOW]),
              ("Outside", [a for a in home["amenities"] if a in OUTSIDE]),
              ("Good to know", [a for a in home["amenities"] if a in GOOD_TO_KNOW])]
    return "".join(f'<h3>{T(name)}</h3><ul class="gets">{"".join(f"<li>{T(a)}</li>" for a in items)}</ul>' for name, items in groups if items)


def page_data():
    """Names, rates and wording that site.js needs, in the page's language."""
    data = {
        "wa": WHATSAPP,
        "homes": {h["slug"]: {"name": T(h["name"]), "rate": shillings(h), "usd": h["rate"] if SHOW_DOLLARS else 0} for h in HOMES},
        "the": "the " if LANG == "en" else "",
        "and": T("and"),
        "save": T("Save"), "saved": T("Saved"),
        "askSaved": T("Ask about saved homes ({n})"),
        "savedMessage": T("Hello Nailala Homes, I'd like to ask about these homes: {names}."),
        "match": T("Homes that match: {n}"),
        "none": T("No home has all of these. Try removing one."),
        "total": T("Nights: {nights}. At TSh {rate} per night, that is TSh {total}{usd}. We confirm the final price on WhatsApp."),
        "about": T(", about ${amount}"),
        "copied": T("Link copied"),
    }
    return '<script type="application/json" id="data">' + json.dumps(data, ensure_ascii=False).replace("</", "<\\/") + "</script>"


def ld(data):
    return '<script type="application/ld+json">' + json.dumps(data, ensure_ascii=False).replace("</", "<\\/") + "</script>"


BUSINESS = {
    "@type": "LodgingBusiness", "@id": SITE + "#business", "name": "Nailala Homes", "url": SITE,
    "description": "Furnished homes for short and long stays in Mikocheni, Mbezi Beach, Mbezi and Tegeta, Dar es Salaam.",
    "telephone": [p[0] for p in PHONES], "sameAs": [INSTAGRAM],
    "image": [photo_url(h, h["photos"][0], 1200, SITE) for h in HOMES],
    "address": {"@type": "PostalAddress", "addressLocality": "Dar es Salaam", "addressCountry": "TZ"},
    "areaServed": [{"@type": "Place", "name": f"{h['area']}, Dar es Salaam"} for h in HOMES],
    "knowsLanguage": ["en", "sw"],
}


def page(*, title, meta, path, base, body, image, schema, front=False):
    # base leads to this language's home page, assets to the site root.
    assets = base + ("../" if LANG == "sw" else "")
    english, swahili = SITE + path, SITE + "sw/" + path
    url = swahili if LANG == "sw" else english
    switch = (f'<a href="{assets + path or "./"}" lang="en" hreflang="en">English</a>' if LANG == "sw"
              else f'<a href="{assets}sw/{path}" lang="sw" hreflang="sw">Kiswahili</a>')
    areas = "".join(f'<li><a href="{base}{h["slug"]}/">{cap(T(h["name"]))}</a></li>' for h in HOMES)
    phones = "".join(f'<li><a href="tel:{t}">{s}</a></li>' for t, s in PHONES)
    general = wa(T("Hello Nailala Homes, I'd like to book a stay in Dar es Salaam."))
    return f"""<!doctype html>
<html lang="{LANG}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)}</title>
<meta name="description" content="{e(meta)}">
<link rel="canonical" href="{url}">
<link rel="alternate" hreflang="en" href="{english}">
<link rel="alternate" hreflang="sw" href="{swahili}">
<link rel="alternate" hreflang="x-default" href="{english}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="#f5e5db">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Nailala Homes">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(meta)}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{e(image)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{assets}assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://a0.muscache.com">
<link rel="preload" href="{assets}assets/josefin-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{assets}assets/{asset("style.css")}">
{ld({"@context": "https://schema.org", "@graph": schema})}
</head>
<body{' class="front"' if front else ""}>
<a class="skip" href="#main">{T("Skip to content")}</a>
<header class="top">
  <a class="logo" href="{base or './'}" aria-label="Nailala Homes, home page">Nailala<span class="zzz" aria-hidden="true"><i>z</i><i>z</i><i>z</i></span><small>Homes</small></a>
  <nav aria-label="Main">
    <a href="{base}#homes">{T("Homes")}</a>
    <a href="{base}#questions">{T("Questions")}</a>
    <a href="{INSTAGRAM}" rel="noopener">Instagram</a>
    {switch}
  </nav>
  <div class="ask"><a class="btn dock" href="{e(general)}" rel="noopener">{T("Chat on WhatsApp")}</a></div>
</header>
<main id="main">
{body}
</main>
<footer class="foot">
  <div>
    <h2>Nailala Homes</h2>
    <p>{T("Furnished homes for short and long stays in Dar es Salaam, Tanzania.")}</p>
  </div>
  <div><h3>{T("Our homes")}</h3><ul>{areas}</ul></div>
  <div><h3>{T("Contact")}</h3><ul>{phones}<li><a href="{e(general)}" rel="noopener">WhatsApp</a></li><li><a href="{INSTAGRAM}" rel="noopener">Instagram @nailala.homes</a></li></ul></div>
</footer>
<dialog class="viewer" aria-label="{T("Photo viewer")}">
  <img alt="">
  <p></p>
  <div><button type="button" data-step="-1">{T("Previous")}</button><button type="button" data-step="1">{T("Next")}</button><button type="button" data-close>{T("Close")}</button></div>
</dialog>
{page_data()}
<script src="{assets}assets/{asset("site.js")}" defer></script>
</body>
</html>
"""


def date_form(selected=""):
    opts = "".join(f'<option data-slug="{h["slug"]}" value="{T(h["name"])}"{" selected" if h["slug"] == selected else ""}>{cap(T(h["name"]))}</option>' for h in HOMES)
    return f"""<form data-wa="{WHATSAPP}" data-error="{e(T('Choose a leaving date after your arrival date.'))}" data-any="{e(T('a home in Dar es Salaam'))}" data-hint="{T("Add date")}" data-the="{'the ' if LANG == 'en' else ''}"
    data-message="{e(T("Hello Nailala Homes, I'd like to stay at {place} from {from} to {to}. Guests: {guests}. Is it available, and what is the price?"))}">
    <label class="wide">{T("Home")}<select name="home"><option value="">{T("Not sure yet")}</option>{opts}</select></label>
    <label>{T("Arriving")}<input type="date" name="from" required></label>
    <label>{T("Leaving")}<input type="date" name="to" required></label>
    <label class="wide">{T("Guests")}<input type="number" name="guests" min="1" max="20" value="2" required></label>
    <p class="total" aria-live="polite" hidden></p>
    <p class="error" role="alert" hidden></p>
    <button class="btn wide" type="submit">{T("Ask on WhatsApp")}</button>
  </form>"""


def enquiry(selected=""):
    return f"""<section class="book" id="book">
  <div>
    <h2>{T("Check your dates")}</h2>
    <p>{T("Fill this in and WhatsApp opens with the message written for you. We reply with availability and a price.")}</p>
    <p>{T("Prefer to call?")} {(" " + T("or") + " ").join(f'<a href="tel:{t}">{s}</a>' for t, s in PHONES)}</p>
  </div>
  {date_form(selected)}
</section>"""


# ---------------------------------------------------------------- pages
COAST = ("photos/coast.jpg", 1200, 664, "Boats on turquoise water seen past bougainvillea and palms")


def slides():
    """The opening slideshow: (home, photo, where to crop on wide screens). The coast photo belongs to no home, so it shows no price."""
    mikocheni = next(h for h in HOMES if h["slug"] == "mikocheni")
    first = [(None, COAST, 50), (mikocheni, mikocheni["photos"][1], 12)]
    return first + [(h, h["photos"][0], 32 if h["slug"] == "mbezi-beach" else 58) for h in HOMES]


def caption(h):
    if not h:
        return f'<a href="#homes"><b>{T("Dar es Salaam coast")}</b><span>{T("See our four homes")}</span></a>'
    dollars = ", " + T("about ${rate}", rate=h["rate"]) if SHOW_DOLLARS else ""
    return (f'<a href="{h["slug"]}/"><b>{cap(T(h["name"]))}</b><span>{", ".join(T(f) for f in h["facts"][:2])}</span>'
            f'{"<span>" + nightly(h) + dollars + "</span>" if h.get("rate") else ""}</a>')


def build_index():
    doors = "".join(
        f'<li class="door {h["slug"]}"><a href="#{h["slug"]}">{img(h, h["photos"][0 if i else 1], "(min-width: 60rem) 23vw, 60vw", base="../" if LANG == "sw" else "", eager=None)}'
        f'<span><b>{h["area"]}</b> {", ".join(T(f) for f in h["facts"][:2])}</span></a></li>' for i, h in enumerate(HOMES))
    homes = "".join(f"""
<article class="home {h['slug']}{' last' if h is HOMES[-1] else ''}" id="{h['slug']}" data-tags="{' '.join(h['tags'])}">
  <div class="about">
    <h3>{cap(T(h['name']))}</h3>
    <p class="lead">{T(h['lead'])}</p>
    <ul class="facts">{''.join(f'<li>{T(f)}</li>' for f in h['facts'])}</ul>
    {price(h)}
    {rating(h, link=False)}
    <p class="acts"><a class="btn" href="{e(ask(h))}" rel="noopener">{T("Ask about {area}", area=h["area"])}</a><a class="more" href="{h['slug']}/">{T("See the {name}", name=T(h["name"]))}</a></p>
  </div>
  {strip(h, "../" if LANG == "sw" else "")}
</article>""" for h in HOMES)
    chips = "".join(f'<button type="button" aria-pressed="false" data-tag="{tag}">{T(label)}</button>' for tag, label in FILTERS)
    faq = "".join(f"<details><summary>{e(T(q))}</summary><p>{e(T(a))}</p></details>" for q, a in FAQ)
    root = "../" if LANG == "sw" else ""
    views = "".join(f'<div style="--wide:{crop}%">{img(h or {"area": ""}, p, "100vw" if h else "(max-aspect-ratio: 1/1) 180vh, 100vw", base=root, eager=True, wait=i > 0)}</div>' for i, (h, p, crop) in enumerate(slides()))
    captions = "".join(caption(h) for h, p, crop in slides())
    marks = "".join(f'<button type="button" aria-label="{i}. {e(cap(T(h["name"])) if h else T("Dar es Salaam coast"))}"><i></i></button>' for i, (h, p, crop) in enumerate(slides(), 1))
    options = "".join(f'<option value="{h["slug"]}">{cap(T(h["name"]))}</option>' for h in HOMES)
    body = f"""
<section class="hero">
  <div class="views" aria-hidden="true">{views}</div>
  <div class="intro">
    <h1>{" ".join(f"<span>{part}</span>" for part in re.split(r"(?<=[.]) ", T("Rest easy. You’re home in Dar.")))}</h1>
    <div>
      <p>{T("Beautifully furnished homes for every reason to stay.")}</p>
    </div>
    <form class="find" action="#book">
      <select name="home" aria-label="{T("Home")}"><option value="">{T("Which home?")}</option>{options}</select>
      <button type="submit" aria-label="{T("Check your dates")}">{icon("M5 12h14M13 6l6 6-6 6")}</button>
    </form>
    <div class="quick">{date_form()}</div>
  </div>
  <div class="now">
    <div class="captions">{captions}</div>
    <div class="marks" hidden>{marks}<button type="button" class="hold" data-pause="{T("Pause slideshow")}" data-start="{T("Play slideshow")}"><span class="on">{icon("M9 6v12M15 6v12")}</span><span class="off">{icon("M8 5l11 7-11 7z")}</span></button></div>
  </div>
</section>
<ul class="doors front-doors">{doors}</ul>
<section class="homes" id="homes">
  <h2>{T("Places to stay in Mikocheni, Mbezi Beach, Mbezi and Tegeta")}</h2>
  <div class="finder" hidden>
    <p id="finder-label">{T("What matters most for your stay?")}</p>
    <div role="group" aria-labelledby="finder-label">{chips}</div>
    <p class="found" aria-live="polite"></p>
  </div>
  {homes}
  <p class="note">{T("Guest ratings are from Airbnb, {when}.", when=T(RATINGS_DATE))}{" " + T("Prices are worked out at the Bank of Tanzania rate of {when}.", when=T(SHILLINGS_DATE)) if SHOW_DOLLARS else ""}</p>
</section>
{enquiry()}
<section class="faq" id="questions">
  <h2>{T("Before you book")}</h2>
  <div>{faq}</div>
</section>"""
    schema = [
        BUSINESS,
        {"@type": "WebSite", "@id": SITE + "#site", "url": SITE, "name": "Nailala Homes", "publisher": {"@id": SITE + "#business"}, "inLanguage": ["en", "sw"]},
        {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": T(q), "acceptedAnswer": {"@type": "Answer", "text": T(a)}} for q, a in FAQ]},
    ]
    return page(title=T("Nailala Homes | Furnished Places to Stay in Dar es Salaam"),
                meta=T("Furnished holiday homes and apartments in Dar es Salaam, Tanzania. Short and long stays in Mikocheni, Mbezi Beach, Mbezi and Tegeta. Check dates on WhatsApp."),
                path="", base="", front=True, body=body, image=photo_url(HOMES[-1], HOMES[-1]["photos"][1], 1200, SITE), schema=schema)


def build_home(h):
    base = "../"
    assets = "../../" if LANG == "sw" else "../"
    maps = lambda place: "https://www.google.com/maps/search/?api=1&amp;query=" + quote(place + ", Dar es Salaam")
    around = "".join(f'<li><a href="{maps(place)}" rel="noopener">{e(place)}</a></li>' for place in h["around"])
    others = "".join(
        f'<li class="door {o["slug"]}"><a href="../{o["slug"]}/">{img(o, o["photos"][0], "(min-width: 60rem) 30vw, 60vw", assets)}<span><b>{o["area"]}</b> {", ".join(T(f) for f in o["facts"][:2])}</span></a></li>'
        for o in HOMES if o is not h)
    body = f"""
<article class="single {h['slug']}">
  <div class="about">
    <p class="crumb"><a href="../">Nailala Homes</a> / {h['area']}</p>
    <h1>{cap(T(h['name']))}, Dar&nbsp;es&nbsp;Salaam</h1>
    <p class="lead">{T(h['lead'])}</p>
    <ul class="facts">{''.join(f'<li>{T(f)}</li>' for f in h['facts'])}</ul>
    {price(h)}
    <p class="acts"><a class="btn" href="{e(ask(h))}" rel="noopener">{T("Ask about {area}", area=h["area"])}</a>{model_link(h, assets)}<a class="more" href="#book">{T("Check your dates")}</a>{save_button(h)}<button type="button" class="share" hidden>{T("Share")}</button></p>
  </div>
  <div id="photos">{strip(h, assets)}</div>
</article>
<nav class="jump" aria-label="{T("On this page")}">
  <a href="#photos">{T("Photos")}</a><a href="#about">{T("About this home")}</a><a href="#gets">{T("What you get")}</a><a href="#area">{T("The area")}</a><a href="#book">{T("Check your dates")}</a>
</nav>
<section class="detail">
  <div id="about">
    <h2>{T("About this home")}</h2>
    {''.join(f'<p>{T(p)}</p>' for p in h['body'])}
    <h2>{T("Electricity")}</h2>
    <p>{T(FAQ[3][1])}</p>
  </div>
  <div id="gets">
    <h2>{T("What you get")}</h2>
    {grouped(h)}
    {rating(h)}
  </div>
</section>
<section class="area" id="area">
  <div>
    <h2>{T("Staying in {area}", area=h["area"])}</h2>
    <p>{T(h['nearby'])}</p>
    <h3>{T("Places to look up nearby")}</h3>
    <ul>{around}</ul>
  </div>
  <div class="map" data-map="https://www.google.com/maps?q={quote(h['area'] + ', Dar es Salaam, Tanzania')}&amp;z=13&amp;output=embed" data-title="{e(T("Map of {area}", area=h["area"]))}">
    <p>{T("The map shows the area, not the exact address.")}</p>
    <a class="btn" href="{maps(h['area'])}" rel="noopener">{T("Open the map")}</a>
  </div>
</section>
{enquiry(h['slug'])}
<section class="others">
  <h2>{T("Our other homes in Dar es Salaam")}</h2>
  <ul class="doors">{others}</ul>
</section>"""
    root = SITE + ("sw/" if LANG == "sw" else "")
    url = f"{root}{h['slug']}/"
    place = {
        "@type": h["kind"], "@id": url + "#home", "name": f"{cap(T(h['name']))}, Dar es Salaam", "url": url, "description": T(h["meta"], price=nightly(h)),
        "image": [photo_url(h, p, 1200, SITE) for p in h["photos"]],
        "address": {"@type": "PostalAddress", "streetAddress": h["area"], "addressLocality": "Dar es Salaam", "addressCountry": "TZ"},
        "amenityFeature": [{"@type": "LocationFeatureSpecification", "name": T(a), "value": True} for a in h["amenities"]],
    }
    if h["sleeps"]:
        place["occupancy"] = {"@type": "QuantitativeValue", "maxValue": h["sleeps"]}
    if h["beds"]:
        place["numberOfBedrooms"] = h["beds"]
        place["numberOfBathroomsTotal"] = h["baths"]
    offer = []
    if h.get("rate"):
        offer = [{"@type": "Offer", "url": url, "offeredBy": {"@id": SITE + "#business"}, "itemOffered": {"@id": url + "#home"},
                  "priceSpecification": {"@type": "UnitPriceSpecification", "price": shillings(h), "priceCurrency": "TZS", "unitCode": "DAY"}}]
    schema = [BUSINESS, place, *offer, {"@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Nailala Homes", "item": root},
        {"@type": "ListItem", "position": 2, "name": cap(T(h["name"])), "item": url}]}]
    return page(title=T(h["title"]), meta=T(h["meta"], price=nightly(h)), path=h["slug"] + "/", base=base, body=body,
                image=photo_url(h, h["photos"][0], 1200, SITE), schema=schema)


if __name__ == "__main__":
    paths = [""] + [h["slug"] + "/" for h in HOMES]
    for LANG, folder in (("en", ROOT), ("sw", ROOT / "sw")):
        folder.mkdir(exist_ok=True)
        (folder / "index.html").write_text(build_index(), encoding="utf-8")
        for h in HOMES:
            (folder / h["slug"]).mkdir(exist_ok=True)
            (folder / h["slug"] / "index.html").write_text(build_home(h), encoding="utf-8")
    # Homes no longer let: old links go to the front page.
    for gone in ("kawe",):
        for pre in ("", "sw/"):
            to = SITE + pre
            (ROOT / pre / gone / "index.html").write_text(f'<!doctype html><html lang="{"sw" if pre else "en"}"><meta charset="utf-8"><title>Nailala Homes</title><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url={to}"><link rel="canonical" href="{to}"><a href="{to}">Nailala Homes</a></html>\n', encoding="utf-8")
    today = date.today().isoformat()
    urls = ""
    for p in paths:
        links = "".join(f'<xhtml:link rel="alternate" hreflang="{code}" href="{SITE}{pre}{p}"/>' for code, pre in (("en", ""), ("sw", "sw/")))
        for pre in ("", "sw/"):
            urls += f"<url><loc>{SITE}{pre}{p}</loc>{links}<lastmod>{today}</lastmod></url>\n"
    (ROOT / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + urls + "</urlset>\n")
    (ROOT / "robots.txt").write_text(f"User-agent: *\nAllow: /\n\nSitemap: {SITE}sitemap.xml\n")
    print("Built", 2 * len(paths), "pages")
