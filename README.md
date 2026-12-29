# Nailala Homes

Website for Nailala Homes: furnished short and long stays in Kawe, Mikocheni, Mbezi and Tegeta, Dar es Salaam.

It is a plain static site, so it runs on GitHub Pages, Railway, Netlify or any web host.

## Changing something

All text, phone numbers, homes and photos are in `build.py`. Edit it, then run:

    python3 build.py

That rewrites `index.html`, one page per home, `sitemap.xml` and `robots.txt`. Do not edit those by hand.
Colours and layout are in `assets/style.css`.

## Before launch

- **Photos.** They load from the owner's Airbnb listings for now and will vanish if a listing changes. Get the originals, put them in `photos/`, and point to them in `build.py`.
- **Domain.** Change `SITE` in `build.py` to the real domain and rebuild, or search engines will index the wrong address.
- **WhatsApp.** Confirm `WHATSAPP` in `build.py` is the number that receives messages.
- **Mbezi.** The owner's listing gives both 2 and 3 bedrooms. Confirm, then add it.
- **Search.** Add the site to Google Search Console, submit `sitemap.xml`, and create a Google Business Profile.

Fonts: Reem Kufi and Figtree, both SIL Open Font License.
