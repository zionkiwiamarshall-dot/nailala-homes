// Date form: checks the dates, then opens WhatsApp with the message written out.
const form = document.querySelector("form[data-wa]");
if (form) {
  const { from, to, home, guests } = form.elements;
  const error = form.querySelector(".error");
  const iso = (d) => new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const nice = (v) => new Date(v + "T12:00").toLocaleDateString(document.documentElement.lang === "sw" ? "sw" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
  from.min = to.min = iso(new Date());
  from.addEventListener("change", () => { to.min = from.value || from.min; });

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
    const text = form.dataset.message.replace(/{(\w+)}/g, (_, key) => values[key]);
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
