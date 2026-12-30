# Nailala Homes

Website for Nailala Homes: furnished short and long stays in Mikocheni, Mbezi Beach, Mbezi and Tegeta, Dar es Salaam.

It is a plain static site, so it runs on GitHub Pages, Railway, Netlify or any web host.

## Changing something

English text, phone numbers, homes and photos are in `build.py`. Swahili text is in `swahili.py`. Edit them, then run:

    pip install pillow   (once)
    python3 build.py

That rewrites the English pages, the Swahili pages in `sw/`, `sitemap.xml` and `robots.txt`. Do not edit those by hand.
Colours and layout are in `assets/style.css`.

## 3D houses

`3d/` holds the 3D viewer. A home gets its button from `"model": True` in `build.py`. Room sizes were judged by eye from the owner's videos and photos.

## Before launch

- **Photos.** Mikocheni uses the owner's own files in `photos/` (one bedroom photo is still from Airbnb). The other homes load from the owner's Airbnb listings for now and will vanish if a listing changes. Get the originals, put them in `photos/`, and point to them in `build.py`.
- **Domain.** Change `SITE` in `build.py` to the real domain and rebuild, or search engines will index the wrong address.
- **Mbezi.** The owner's listing gives both 2 and 3 bedrooms. Confirm, then add it.
- **Swahili.** Have a fluent speaker read every page in `sw/`.
- **Search.** Add the site to Google Search Console, submit `sitemap.xml`, and create a Google Business Profile.

Fonts: Source Serif 4 (headings), Figtree (text) and Reem Kufi (logo), all SIL Open Font License.

## The 3D houses

- Each house is one file: `3d/mbezi-beach.js`, `3d/mikocheni.js`, `3d/mbezi.js`, `3d/tegeta.js`. Shared pieces are in `3d/kit.js` and `3d/real.js`.
- `3d/photos/` holds surfaces cut from the owner's photos: floors, rugs, paintings, curtains, cookers and so on (`mb-` Mbezi Beach, `mz-` Mbezi, `tg-` Tegeta, no prefix Mikocheni).
- `3d/light-<house>.webp` holds the daylight, worked out in advance. After changing a house, run `python3 tools/light.py <house>` and commit the new file. After changing `kit.js` or `real.js`, run it for all four. If the light no longer matches a house, that house falls back to plain lighting.
