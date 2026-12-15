(() => {
  const dialog = document.querySelector(".report-dialog");
  if (typeof dialog.showModal !== "function") return;

  const pageCount = 43;
  const narrow = matchMedia("(max-width: 44rem)");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const book = dialog.querySelector(".reader-book");
  const left = dialog.querySelector(".reader-left");
  const right = dialog.querySelector(".reader-right");
  const sheet = dialog.querySelector(".reader-sheet");
  const front = dialog.querySelector(".reader-front");
  const back = dialog.querySelector(".reader-back");
  const previous = dialog.querySelector("#reader-prev");
  const next = dialog.querySelector("#reader-next");
  const status = dialog.querySelector("#reader-status");
  const images = new Map();
  let page = 0;
  let activeTurn = null;
  let trigger;
  let touchStart;

  function pageUrl(index) {
    return `assets/agm-2026/${String(index + 1).padStart(2, "0")}.webp`;
  }

  function spread(index) {
    if (narrow.matches || index === 0) return [null, index];
    return [index, index + 1 < pageCount ? index + 1 : null];
  }

  function paint(image, index) {
    image.hidden = index === null;
    if (index === null) return;
    image.src = pageUrl(index);
    image.alt = image.classList.contains("reader-face") ? "" : `Report page ${index + 1}`;
  }

  function target(direction) {
    const step = narrow.matches || page === 0 || (page === 1 && direction < 0) ? 1 : 2;
    return Math.max(0, Math.min(narrow.matches ? pageCount - 1 : pageCount - 2, page + direction * step));
  }

  function loadPage(index) {
    if (!images.has(index)) {
      const image = new Image();
      image.src = pageUrl(index);
      images.set(index, image.decode().catch(() => images.delete(index)));
    }
    return images.get(index);
  }

  function render() {
    const [leftPage, rightPage] = spread(page);
    book.toggleAttribute("data-single", narrow.matches);
    paint(left, leftPage);
    paint(right, rightPage);
    previous.disabled = target(-1) === page;
    next.disabled = target(1) === page;
    const label = leftPage !== null && rightPage !== null
      ? `Pages ${leftPage + 1}–${rightPage + 1}`
      : `Page ${(leftPage ?? rightPage) + 1}`;
    status.value = `${label} of ${pageCount}`;

    const nearby = new Set([...spread(target(-1)), ...spread(target(1))]);
    nearby.delete(null);
    if (dialog.open) for (const index of nearby) loadPage(index);
  }

  function resetTurn() {
    const turn = activeTurn;
    activeTurn = null;
    turn?.animation?.cancel();
    sheet.hidden = true;
  }

  async function turnPage(direction) {
    const destination = target(direction);
    if (activeTurn || destination === page) return;
    if (reducedMotion.matches || !sheet.animate) {
      page = destination;
      render();
      return;
    }

    const turn = {};
    activeTurn = turn;
    const [oldLeft, oldRight] = spread(page);
    const [newLeft, newRight] = spread(destination);
    const forward = direction > 0;
    const single = narrow.matches;
    // On phones the sheet turns around the same spine in either direction.
    // A backward turn brings the preceding page down over the current one.
    const frontPage = single && !forward ? newRight : forward ? oldRight : oldLeft;
    const backPage = single ? null : forward ? newLeft : newRight;
    await Promise.all([frontPage, backPage, newLeft, newRight].filter(index => index !== null).map(loadPage));
    if (activeTurn !== turn) return;

    if (forward) paint(right, newRight);
    else if (!single) paint(left, newLeft);
    paint(front, frontPage);
    paint(back, backPage);
    sheet.dataset.direction = forward ? "next" : "prev";
    sheet.hidden = false;
    const edge = "rotateY(-94deg)";
    const flat = "rotateY(0deg)";
    const folded = forward ? "rotateY(-180deg)" : "rotateY(180deg)";
    const poses = single ? (forward ? [flat, edge] : [edge, flat]) : [flat, folded];
    turn.animation = sheet.animate(
      poses.map(transform => ({ transform })),
      { duration: single ? 540 : 650, easing: "cubic-bezier(.35,.05,.2,1)", fill: "forwards" }
    );
    try {
      await turn.animation.finished;
    } catch {
      return;
    }
    if (activeTurn !== turn) return;
    page = destination;
    resetTurn();
    render();
  }

  for (const opener of document.querySelectorAll("[data-open-report]")) {
    opener.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      trigger = opener;
      dialog.showModal();
      render();
    });
  }
  dialog.addEventListener("close", () => {
    resetTurn();
    trigger?.focus();
  });
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
  previous.addEventListener("click", () => turnPage(-1));
  next.addEventListener("click", () => turnPage(1));
  dialog.addEventListener("keydown", event => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    turnPage(event.key === "ArrowRight" ? 1 : -1);
  });
  book.addEventListener("pointerdown", event => {
    if (event.pointerType === "touch" && event.isPrimary) touchStart = event.clientX;
  });
  book.addEventListener("pointercancel", () => { touchStart = undefined; });
  book.addEventListener("pointerup", event => {
    if (touchStart === undefined || !event.isPrimary) return;
    const distance = event.clientX - touchStart;
    touchStart = undefined;
    if (Math.abs(distance) >= 45) turnPage(distance < 0 ? 1 : -1);
  });
  narrow.addEventListener("change", () => {
    resetTurn();
    if (!narrow.matches && page > 0 && page % 2 === 0) page -= 1;
    if (dialog.open) render();
  });
})();
