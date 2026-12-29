// Date form: checks the dates, then opens WhatsApp with the message written out.
const form = document.querySelector("form[data-wa]");
if (form) {
  const { from, to, home, guests } = form.elements;
  const error = form.querySelector(".error");
  const iso = (d) => new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const nice = (v) => new Date(v + "T12:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  from.min = to.min = iso(new Date());
  from.addEventListener("change", () => { to.min = from.value || from.min; });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const bad = to.value <= from.value;
    error.hidden = !bad;
    error.textContent = bad ? "Choose a leaving date after your arrival date." : "";
    if (bad) return to.focus();
    const place = home.value ? `the ${home.value}` : "a home in Dar es Salaam";
    const text = `Hello Nailala Homes, I'd like to stay at ${place} from ${nice(from.value)} to ${nice(to.value)}, for ${guests.value} guest${guests.value === "1" ? "" : "s"}. Is it available, and what is the price?`;
    window.location.href = `https://wa.me/${form.dataset.wa}?text=${encodeURIComponent(text)}`;
  });
}

// Photo viewer: steps through the photos of the home that was opened.
const viewer = document.querySelector(".viewer");
let shots = [], at = 0;
function show(i) {
  at = (i + shots.length) % shots.length;
  const { full, alt } = shots[at].dataset;
  const image = viewer.querySelector("img");
  image.src = full;
  image.alt = alt;
  viewer.querySelector("p").textContent = `${alt} (${at + 1} of ${shots.length})`;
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
