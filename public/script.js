const search = document.getElementById("tocSearch");
const searchStatus = document.getElementById("searchStatus");
const toc = document.getElementById("tocList");
const backToTop = document.getElementById("backToTop");

function sectionText(id) {
  const target = document.getElementById(id);
  if (!target) return "";
  if (!/^H[1-6]$/.test(target.tagName)) return target.textContent ?? "";

  const level = Number(target.tagName.slice(1));
  let text = target.textContent ?? "";
  let sibling = target.nextElementSibling;
  while (sibling) {
    if (/^H[1-6]$/.test(sibling.tagName) && Number(sibling.tagName.slice(1)) <= level) break;
    text += ` ${sibling.textContent ?? ""}`;
    sibling = sibling.nextElementSibling;
  }
  return text;
}

if (search && toc) {
  search.addEventListener("input", () => {
    const query = search.value.trim().toLocaleLowerCase();
    let matches = 0;
    const items = [...toc.querySelectorAll("li")];

    for (const item of items) {
      const link = item.querySelector(":scope > a");
      const targetId = link?.getAttribute("href")?.slice(1);
      const ownMatch =
        !query ||
        `${link?.textContent ?? ""} ${sectionText(targetId ?? "")}`
          .toLocaleLowerCase()
          .includes(query);
      item.dataset.ownMatch = String(ownMatch);
      if (ownMatch && link) matches += 1;
    }

    for (const item of items.reverse()) {
      const childMatch = [...(item.querySelector(":scope > ul")?.children ?? [])].some(
        (child) => child instanceof HTMLLIElement && child.classList.contains("has-match"),
      );
      const hasMatch = item.dataset.ownMatch === "true" || childMatch;
      item.classList.toggle("hidden-item", !hasMatch);
      item.classList.toggle("has-match", hasMatch);
    }

    if (searchStatus) {
      searchStatus.textContent = query ? `${matches} matching sections` : "";
    }
  });
}

if (toc) {
  const links = [...toc.querySelectorAll('a[href^="#"]')];
  const headings = links
    .map((link) => document.getElementById(link.hash.slice(1)))
    .filter((element) => element instanceof HTMLElement);

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      for (const link of links) {
        link.classList.toggle("active", link.hash === `#${visible.target.id}`);
      }
    },
    { rootMargin: "-15% 0px -70% 0px", threshold: [0, 0.25, 0.5] },
  );
  headings.forEach((heading) => observer.observe(heading));
}

function updateBackToTop() {
  backToTop?.classList.toggle("visible", window.scrollY > 500);
}

window.addEventListener("scroll", updateBackToTop, { passive: true });
updateBackToTop();
backToTop?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
