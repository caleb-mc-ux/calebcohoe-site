// Email links: the address is put together here, in the visitor's browser,
// so it never appears whole in the page source that scrapers read.
document.querySelectorAll("a.email").forEach((a) => {
  const address = a.dataset.u + "@" + a.dataset.d;
  a.href = "mailto:" + address + (a.dataset.s ? "?subject=" + encodeURIComponent(a.dataset.s) : "");
  if (!a.dataset.keep) a.textContent = address;
});

// Research page: filter publications by topic. Without JavaScript every entry shows.
const pubs = document.querySelector("[data-pubs]");
if (pubs) {
  const chips = [...document.querySelectorAll(".chip[data-topic]")];
  const entries = [...pubs.querySelectorAll("[data-tags]")];
  const blocks = [...pubs.querySelectorAll("[data-block]")];
  const empty = pubs.querySelector(".no-match");
  const apply = (topic) => {
    entries.forEach((e) => { e.hidden = topic !== "all" && !e.dataset.tags.split(" ").includes(topic); });
    blocks.forEach((b) => { b.hidden = !b.querySelector("[data-tags]:not([hidden])"); });
    chips.forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.topic === topic)));
    if (empty) empty.hidden = entries.some((e) => !e.hidden);
  };
  chips.forEach((c) => c.addEventListener("click", () => apply(c.dataset.topic)));
  document.querySelectorAll("[data-show-topic]").forEach((b) => b.addEventListener("click", () => {
    apply(b.dataset.showTopic);
    document.getElementById("publications").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }));
  const fromHash = new URLSearchParams(location.hash.slice(1)).get("topic");
  if (fromHash && chips.some((c) => c.dataset.topic === fromHash)) apply(fromHash);
}
