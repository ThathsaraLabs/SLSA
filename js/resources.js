(() => {
  const dialog = document.querySelector(".report-dialog");
  if (typeof dialog.showModal !== "function") return;

  const reportHash = "#agm-report";
  const share = document.querySelector("#report-share");
  const shareStatus = document.querySelector("#report-share-status");
  const shareFallback = document.querySelector("#report-share-fallback");
  const shareInput = shareFallback.querySelector("input");
  const pageCount = 44;
  const narrow = matchMedia("(max-width: 44rem)");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const book = dialog.querySelector(".reader-book");
  const left = dialog.querySelector(".reader-left");
  const right = dialog.querySelector(".reader-right");
  const sheet = dialog.querySelector(".reader-sheet");
  const front = dialog.querySelector(".reader-front");
  const back = dialog.querySelector(".reader-back");
  const fold = dialog.querySelector(".reader-fold");
  const first = dialog.querySelector("#reader-first");
  const previous = dialog.querySelector("#reader-prev");
  const next = dialog.querySelector("#reader-next");
  const status = dialog.querySelector("#reader-status");
  const hint = dialog.querySelector("#reader-hint");
  const images = new Map();
  let page = 0;
  let activeTurn = null;
  let trigger;
  let touchStart;

  function pageUrl(index) {
    return `assets/agm-2026/${String(index + 1).padStart(2, "0")}.webp?v=14-9de7950c`;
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
    const lastSpread = pageCount % 2 === 0 ? pageCount - 1 : pageCount - 2;
    return Math.max(0, Math.min(narrow.matches ? pageCount - 1 : lastSpread, page + direction * step));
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
    hint.hidden = page !== 0;
    first.disabled = page === 0;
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
    for (const animation of turn?.animations ?? []) animation.cancel();
    sheet.hidden = true;
  }

  function animateCurl(forward) {
    // Each pair locates the crease at the top and bottom of the sheet.
    const crease = [[100, 100], [99, 88], [84, 64], [62, 38], [35, 14], [12, 2], [0, 0]];
    const faceFrames = crease.map(([top, bottom]) => ({
      clipPath: `polygon(0 0, ${top}% 0, ${bottom}% 100%, 0 100%)`
    }));
    const foldFrames = crease.map(([top, bottom], index) => {
      const width = [0, 10, 16, 15, 12, 6, 0][index];
      const topEdge = Math.min(100, top + width / 2);
      const bottomEdge = Math.min(100, bottom + width);
      return { clipPath: `polygon(${top}% 0, ${topEdge}% 0, ${bottomEdge}% 100%, ${bottom}% 100%)` };
    });
    const options = {
      duration: 520,
      easing: "cubic-bezier(.3,.05,.25,1)",
      direction: forward ? "normal" : "reverse",
      fill: "both"
    };
    return [front.animate(faceFrames, options), fold.animate(foldFrames, options)];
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
    // A backward curl reveals the preceding page over the current one.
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
    const folded = forward ? "rotateY(-180deg)" : "rotateY(180deg)";
    turn.animations = single ? animateCurl(forward) : [sheet.animate(
      [{ transform: "rotateY(0deg)" }, { transform: folded }],
      { duration: 650, easing: "cubic-bezier(.35,.05,.2,1)", fill: "forwards" }
    )];
    try {
      await Promise.all(turn.animations.map(animation => animation.finished));
    } catch {
      return;
    }
    if (activeTurn !== turn) return;
    page = destination;
    resetTurn();
    render();
  }

  function syncReportLink() {
    if (location.hash === reportHash && !dialog.open) {
      dialog.showModal();
      render();
    } else if (location.hash !== reportHash && dialog.open) {
      dialog.close();
    }
  }

  if (location.protocol === "https:" || location.protocol === "http:") {
    share.hidden = false;
    share.addEventListener("click", async () => {
      const url = new URL(reportHash, location.href).href;
      try {
        await navigator.clipboard.writeText(url);
        shareFallback.hidden = true;
        shareStatus.textContent = "Flipbook link copied.";
      } catch {
        shareFallback.hidden = false;
        shareInput.value = url;
        shareInput.focus();
        shareInput.select();
        shareStatus.textContent = "Copy the link below to share the flipbook.";
      }
    });
  }

  for (const opener of document.querySelectorAll("[data-open-report]")) {
    opener.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      trigger = opener;
      history.replaceState(null, "", reportHash);
      syncReportLink();
    });
  }
  dialog.addEventListener("close", () => {
    resetTurn();
    if (location.hash === reportHash) history.replaceState(null, "", location.pathname + location.search);
    trigger?.focus();
    trigger = null;
  });
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
  first.addEventListener("click", () => {
    resetTurn();
    page = 0;
    render();
    next.focus({ preventScroll: true });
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
  window.addEventListener("hashchange", syncReportLink);
  syncReportLink();
  narrow.addEventListener("change", () => {
    resetTurn();
    if (!narrow.matches && page > 0 && page % 2 === 0) page -= 1;
    if (dialog.open) render();
  });
})();
