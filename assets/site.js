// Wording, home names and rates for this page, written by build.py.
const data = JSON.parse(document.querySelector("#data").textContent);
const money = (amount) => amount.toLocaleString("en-US");
const fill = (text, values) => text.replace(/{(\w+)}/g, (_, key) => values[key]);

// Photos: when a download drops, its blurred preview stays and it is tried again.
const blank = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
const lost = new Map();
function retry(photo) {
  if (!photo.closest(".views, .doors, .strip, .viewer") || photo.src === blank) return;
  const was = lost.get(photo) || { src: photo.src, srcset: photo.srcset, tries: 0 };
  lost.set(photo, was);
  photo.classList.add("lost");
  photo.removeAttribute("srcset");
  photo.src = blank;
  if (was.tries < 5) setTimeout(() => again(photo), 600 * 2 ** was.tries++);
}
function again(photo) {
  const was = lost.get(photo);
  if (!was || photo.src !== blank) return;
  const fresh = (url) => url + (url.includes("?") ? "&" : "?") + "again=" + was.tries;
  if (was.srcset) photo.srcset = was.srcset.split(", ").map((part) => { const [url, size] = part.split(" "); return `${fresh(url)} ${size}`; }).join(", ");
  photo.src = fresh(was.src);
}
document.addEventListener("error", ({ target }) => { if (target.tagName === "IMG") retry(target); }, true);
document.addEventListener("load", ({ target }) => {
  if (target.tagName !== "IMG" || target.src === blank) return;
  target.classList.remove("lost");
  lost.delete(target);
}, true);
document.querySelectorAll("img").forEach((photo) => { if (photo.currentSrc && photo.loading !== "lazy" && photo.complete && !photo.naturalWidth) retry(photo); });
// Back online or back on the page: fetch whatever is still missing.
const recover = () => { if (!document.hidden) lost.forEach((was, photo) => { was.tries = Math.min(was.tries, 2); again(photo); }); };
addEventListener("online", recover);
document.addEventListener("visibilitychange", recover);

// Date form: checks the dates, then opens WhatsApp with the message written out.
document.querySelectorAll("form[data-wa]").forEach((form) => {
  const { from, to, home, guests } = form.elements;
  const error = form.querySelector(".error");
  const iso = (d) => new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const nice = (v) => new Date(v + "T12:00").toLocaleDateString(document.documentElement.lang === "sw" ? "sw" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
  from.min = to.min = iso(new Date());
  from.addEventListener("change", () => { to.min = from.value || from.min; });

  // iPhones and iPads leave empty date boxes blank, so say what goes there.
  [from, to].forEach((input) => {
    input.after(Object.assign(document.createElement("span"), { className: "hint", textContent: form.dataset.hint, ariaHidden: "true" }));
    const mark = () => input.classList.toggle("empty", !input.value);
    ["input", "change"].forEach((type) => input.addEventListener(type, mark));
    mark();
  });

  // Shows a running total for homes that have a nightly rate.
  const total = form.querySelector(".total");
  form.addEventListener("input", () => {
    const { rate, usd } = data.homes[home.selectedOptions[0].dataset.slug] || {};
    const nights = Math.round((Date.parse(to.value) - Date.parse(from.value)) / 86400000);
    total.hidden = !(rate && nights > 0);
    if (!total.hidden) total.textContent = fill(data.total, { nights, rate: money(rate), total: money(rate * nights), usd: usd ? fill(data.about, { amount: money(usd * nights) }) : "" });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const bad = to.value <= from.value;
    error.hidden = !bad;
    error.textContent = bad ? form.dataset.error : "";
    if (bad) return to.focus();
    const values = {
      place: home.value ? form.dataset.the + home.value : form.dataset.any,
      from: nice(from.value), to: nice(to.value), guests: guests.value,
    };
    const text = fill(form.dataset.message, values);
    window.location.href = `https://wa.me/${form.dataset.wa}?text=${encodeURIComponent(text)}`;
  });
});

// Photo viewer: steps through the photos of the home that was opened.
const viewer = document.querySelector(".viewer");
let shots = [], at = 0;
function show(i) {
  at = (i + shots.length) % shots.length;
  const { full, alt } = shots[at].dataset;
  const image = viewer.querySelector("img");
  lost.delete(image);
  image.src = full;
  image.alt = alt;
  viewer.querySelector("p").textContent = `${alt} (${at + 1} / ${shots.length})`;
}
document.querySelectorAll(".shot").forEach((shot) => shot.addEventListener("click", () => {
  shots = [...shot.closest(".strip").querySelectorAll(".shot")];
  show(shots.indexOf(shot));
  viewer.showModal();
}));
viewer.addEventListener("click", (event) => {
  if (event.target === viewer || "close" in event.target.dataset) viewer.close();
  else if (event.target.dataset.step) show(at + Number(event.target.dataset.step));
});
viewer.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") show(at + 1);
  if (event.key === "ArrowLeft") show(at - 1);
});

// Slideshow: each home's photos move along by themselves while on screen.
// It waits while someone touches, hovers over or opens a photo, and stays still for
// people whose device is set to reduce motion.
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelectorAll(".slides").forEach((slides) => {
  const strip = slides.querySelector(".strip");
  const items = [...strip.children];
  const controls = slides.querySelector(".controls");
  const toggle = controls.querySelector("[data-play]");
  let playing = !calm, seen = false, over = false, restUntil = 0;

  const start = (item) => item.getBoundingClientRect().left - strip.getBoundingClientRect().left - parseFloat(getComputedStyle(strip).paddingLeft);
  function go(step) {
    const now = items.reduce((best, item, i) => (Math.abs(start(item)) < Math.abs(start(items[best])) ? i : best), 0);
    const atEnd = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 4;
    const next = step > 0 ? (atEnd ? 0 : now + 1) : now === 0 ? items.length - 1 : now - 1;
    strip.scrollTo({ left: strip.scrollLeft + start(items[Math.min(next, items.length - 1)]), behavior: calm ? "auto" : "smooth" });
  }
  function label() {
    toggle.classList.toggle("paused", !playing);
    toggle.setAttribute("aria-label", playing ? toggle.dataset.pause : toggle.dataset.start);
  }
  const rest = () => { restUntil = Date.now() + 6000; };

  controls.hidden = false;
  label();
  controls.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button === toggle) { playing = !playing; restUntil = 0; label(); } else { go(Number(button.dataset.go)); rest(); }
  });
  strip.addEventListener("pointerenter", (event) => { over = event.pointerType === "mouse"; });
  strip.addEventListener("pointerleave", () => { over = false; });
  ["pointerdown", "touchmove", "wheel", "keydown"].forEach((type) => strip.addEventListener(type, rest, { passive: true }));
  new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; }, { threshold: 0.4 }).observe(strip);
  setInterval(() => {
    if (playing && seen && !over && !viewer.open && !document.hidden && Date.now() > restUntil) go(1);
  }, 3200);
});

// Opening photos: each home takes a turn, with its name below.
const hero = document.querySelector(".hero");
if (hero) {
  const views = [...hero.querySelectorAll(".views img")];
  const captions = [...hero.querySelectorAll(".captions a")];
  const marks = [...hero.querySelectorAll(".marks button:not(.hold)")];
  const hold = hero.querySelector(".hold");
  let turn = 0, playing = !calm, seen = true, since = Date.now();
  const face = (i) => {
    turn = i % views.length;
    since = Date.now();
    [views, captions, marks].forEach((set) => set.forEach((item, n) => item.classList.toggle("on", n === turn)));
  };
  const label = () => {
    hold.classList.toggle("paused", !playing);
    hold.setAttribute("aria-label", playing ? hold.dataset.pause : hold.dataset.start);
  };
  hero.querySelectorAll(".views, .captions").forEach((box) => box.classList.add("live"));
  hero.querySelector(".marks").hidden = false;
  marks.forEach((mark, i) => mark.addEventListener("click", () => face(i)));
  hold.addEventListener("click", () => { playing = !playing; label(); });
  face(0);
  label();
  const load = () => views.slice(1).forEach((view) => {
    if (view.dataset.srcset) { view.sizes = "100vw"; view.srcset = view.dataset.srcset; }
    view.src = view.dataset.src;
  });
  document.readyState === "complete" ? load() : addEventListener("load", load);
  setInterval(() => {
    const next = views[(turn + 1) % views.length];
    const busy = hero.querySelector(".intro").contains(document.activeElement);
    if (playing && seen && !busy && !document.hidden && next.complete && next.naturalWidth && !next.classList.contains("lost") && Date.now() - since > 6000) face(turn + 1);
  }, 500);

  // The menu turns solid once the photos have scrolled away.
  new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting;
    document.querySelector(".top").classList.toggle("solid", !seen);
  }, { rootMargin: "-80px 0px 0px" }).observe(hero);

  // Phones: picking a home fills in the date form further down.
  hero.querySelector(".find").addEventListener("submit", (event) => {
    event.preventDefault();
    const { home } = document.querySelector("#book form").elements;
    const picked = [...home.options].findIndex((o) => o.dataset.slug === event.target.elements.home.value);
    home.selectedIndex = Math.max(picked, 0);
    document.querySelector("#book").scrollIntoView();
  });
}

// Finder: shows only the homes that have everything the guest picked.
const finder = document.querySelector(".finder");
if (finder) {
  finder.hidden = false;
  const homes = [...document.querySelectorAll(".home")];
  const chips = [...finder.querySelectorAll("button")];
  const found = finder.querySelector(".found");
  finder.addEventListener("click", (event) => {
    const chip = event.target.closest("button");
    if (!chip) return;
    chip.setAttribute("aria-pressed", chip.getAttribute("aria-pressed") !== "true");
    const wanted = chips.filter((c) => c.getAttribute("aria-pressed") === "true").map((c) => c.dataset.tag);
    const shown = homes.filter((h) => wanted.every((tag) => h.dataset.tags.split(" ").includes(tag)));
    homes.forEach((h) => { h.hidden = !shown.includes(h); });
    found.textContent = !wanted.length ? "" : shown.length ? fill(data.match, { n: shown.length }) : data.none;
  });
}

// Saved homes: kept on this device, and asked about together on WhatsApp.
const dock = document.querySelector(".dock");
const dockStart = { text: dock.textContent, href: dock.href };
let saved = [];
try { saved = JSON.parse(localStorage.getItem("nailala-saved") || "[]").filter((slug) => data.homes[slug]); } catch {}
const saves = document.querySelectorAll("[data-save]");
function showSaved() {
  saves.forEach((button) => {
    const on = saved.includes(button.dataset.save);
    button.hidden = false;
    button.setAttribute("aria-pressed", on);
    button.textContent = on ? data.saved : data.save;
  });
  const names = saved.map((slug) => data.the + data.homes[slug].name);
  const list = names.length > 1 ? `${names.slice(0, -1).join(", ")} ${data.and} ${names.at(-1)}` : names[0];
  dock.textContent = saved.length ? fill(data.askSaved, { n: saved.length }) : dockStart.text;
  dock.href = saved.length ? `https://wa.me/${data.wa}?text=${encodeURIComponent(fill(data.savedMessage, { names: list }))}` : dockStart.href;
}
saves.forEach((button) => button.addEventListener("click", () => {
  const slug = button.dataset.save;
  saved = saved.includes(slug) ? saved.filter((s) => s !== slug) : [...saved, slug];
  try { localStorage.setItem("nailala-saved", JSON.stringify(saved)); } catch {}
  showSaved();
}));
showSaved();

// Share: the phone's own share menu, or copy the link.
const share = document.querySelector(".share");
if (share && (navigator.share || navigator.clipboard)) {
  share.hidden = false;
  share.addEventListener("click", async () => {
    const url = document.querySelector("link[rel=canonical]").href;
    try {
      if (navigator.share) return await navigator.share({ title: document.title, url });
      await navigator.clipboard.writeText(url);
      share.textContent = data.copied;
    } catch {}
  });
}

// Map: loads only when asked, so the page stays quick on mobile data.
const map = document.querySelector(".map");
map?.querySelector("a").addEventListener("click", (event) => {
  event.preventDefault();
  const frame = Object.assign(document.createElement("iframe"), { src: map.dataset.map, title: map.dataset.title });
  map.classList.add("open");
  map.replaceChildren(frame);
});

// 3D: fetches the viewer's code while the guest reads, and the house as soon as they reach for the button.
const model = document.querySelector(".btn.model");
if (model && !navigator.connection?.saveData) {
  const early = (rel, href, as) => document.head.append(Object.assign(document.createElement("link"), { rel, href, crossOrigin: "anonymous" }, as && { as }));
  addEventListener("load", () => setTimeout(() => model.dataset.code.split(" ").forEach((file) => early("prefetch", file, "script")), 2500));
  ["pointerenter", "touchstart", "focus"].forEach((type) => model.addEventListener(type, () => early("prefetch", model.dataset.light, "fetch"), { once: true, passive: true }));
}
