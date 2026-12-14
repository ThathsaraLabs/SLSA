const filter = document.querySelector("#university-filter");
const search = document.querySelector("#university-search");
const count = document.querySelector("#university-count");
const universities = Array.from(document.querySelectorAll("#university-list li"), card => ({
  card,
  terms: card.textContent.toLowerCase()
}));

function filterUniversities() {
  const terms = search.value.trim().toLowerCase().split(/\s+/);
  let visible = 0;

  for (const university of universities) {
    const matches = terms.every(term => university.terms.includes(term));
    university.card.hidden = !matches;
    visible += Number(matches);
  }

  count.textContent = visible
    ? `Showing ${visible} of ${universities.length} universities`
    : "No universities match your search.";
}

filter.hidden = false;
search.addEventListener("input", filterUniversities);
filterUniversities();

for (const image of document.querySelectorAll(".study-mark img")) {
  const showLogo = () => image.classList.add("study-image-ready");
  if (image.complete && image.naturalWidth) showLogo();
  else image.addEventListener("load", showLogo, { once: true });
}

const campus = document.querySelector(".study-campus");
const campusImage = campus.querySelector("img");
const hideUnavailablePhoto = () => { campus.hidden = true; };
if (campusImage.complete && !campusImage.naturalWidth) hideUnavailablePhoto();
else campusImage.addEventListener("error", hideUnavailablePhoto, { once: true });
