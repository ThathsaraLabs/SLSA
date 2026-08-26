/* SLSA-Korea Photo Gallery & Lightbox Viewer */
const galleryImages = [
  { id: 1, src: "assets/gallery/1.jpg", titleEn: "Busan International Student Festival", titleKo: "부산 세계 유학생 축제", category: "international", year: 2026 },
  { id: 2, src: "assets/gallery/2.jpg", titleEn: "Mixed Reality Poson Celebration", titleKo: "혼합현실 포손 기념 행사", category: "culture", year: 2026 },
  { id: 3, src: "assets/gallery/3.jpeg", titleEn: "Pulse of Sri Lanka Volunteer Team", titleKo: "펄스 오브 스리랑카 자원봉사단", category: "community", year: 2026 },
  { id: 4, src: "assets/gallery/4.jpg", titleEn: "Seoul International Travel Fair Booth", titleKo: "서울국제관광전 스리랑카 홍보 부스", category: "international", year: 2026 },
  { id: 5, src: "assets/gallery/5.jpg", titleEn: "Sinhala & Tamil New Year Celebration", titleKo: "싱할라 및 타밀 설날 축제", category: "culture", year: 2026 },
  { id: 6, src: "assets/gallery/6.jpg", titleEn: "Embassy Official Discussion", titleKo: "주한 스리랑카 대사관 공식 간담회", category: "embassy", year: 2026 },
  { id: 7, src: "assets/gallery/7.jpeg", titleEn: "Student Cultural Showcase", titleKo: "유학생 문화 공연 현장", category: "culture", year: 2026 },
  { id: 8, src: "assets/gallery/8.jpg", titleEn: "SLSA Executive Committee Meeting", titleKo: "SLSA 임원진 정기 회의", category: "embassy", year: 2026 },
  { id: 9, src: "assets/gallery/9.jpg", titleEn: "Community Gathering & Student Support", titleKo: "유학생 교류 및 정착 지원 모임", category: "community", year: 2026 },
  { id: 10, src: "assets/gallery/10.jpg", titleEn: "Cultural Exhibition & Traditional Crafts", titleKo: "스리랑카 전통 공예품 및 문화 전시", category: "culture", year: 2026 },
  { id: 11, src: "assets/gallery/11.jpg", titleEn: "Academic & Professional Networking", titleKo: "학술 및 전문가 네트워킹 세션", category: "community", year: 2026 },
  { id: 12, src: "assets/gallery/12.jpg", titleEn: "SLSA Annual Community Gathering", titleKo: "SLSA 연례 유학생 친목 행사", category: "community", year: 2026 }
];

let currentLightboxIndex = 0;
let filteredImages = [...galleryImages];

function initGallery() {
  const container = document.getElementById("gallery-grid");
  if (!container) return;

  const currentLang = localStorage.getItem("slsa-language") || "en";

  renderGalleryGrid(galleryImages, currentLang);
  setupGalleryFilters();
  setupLightbox();
}

function renderGalleryGrid(images, currentLang) {
  const container = document.getElementById("gallery-grid");
  if (!container) return;

  filteredImages = images;

  if (images.length === 0) {
    container.innerHTML = `<div class="col-span-full text-center py-12 text-gray-500">No images available in this category.</div>`;
    return;
  }

  container.innerHTML = images.map((img, index) => {
    const title = currentLang === "ko" ? img.titleKo : img.titleEn;
    return `
      <div class="gallery-item group relative overflow-hidden rounded-xl bg-gray-100 cursor-pointer card-hover shadow-sm" data-category="${img.category}" onclick="openLightbox(${index})">
        <div class="aspect-w-4 aspect-h-3 w-full h-64 sm:h-72 overflow-hidden">
          <img src="${img.src}" alt="${title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy">
        </div>
        <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          <div>
            <span class="text-xs font-semibold text-amber-400 uppercase tracking-wider block mb-1">${img.category}</span>
            <h4 class="text-white font-bold text-base leading-snug">${title}</h4>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function setupGalleryFilters() {
  const filterBtns = document.querySelectorAll(".gallery-filter-btn");
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => {
        b.classList.remove("bg-red-900", "text-white", "shadow-sm");
        b.classList.add("bg-gray-100", "text-gray-700", "hover:bg-gray-200");
      });
      btn.classList.remove("bg-gray-100", "text-gray-700", "hover:bg-gray-200");
      btn.classList.add("bg-red-900", "text-white", "shadow-sm");

      const category = btn.getAttribute("data-filter");
      const currentLang = localStorage.getItem("slsa-language") || "en";

      if (category === "all") {
        renderGalleryGrid(galleryImages, currentLang);
      } else {
        const filtered = galleryImages.filter(img => img.category === category);
        renderGalleryGrid(filtered, currentLang);
      }
    });
  });
}

function setupLightbox() {
  const lightbox = document.getElementById("lightbox");
  if (!lightbox) return;

  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");

  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  if (prevBtn) prevBtn.addEventListener("click", prevLightboxImage);
  if (nextBtn) nextBtn.addEventListener("click", nextLightboxImage);

  // Close when clicking outside image
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox || e.target.id === "lightbox-overlay") {
      closeLightbox();
    }
  });

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("hidden")) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") prevLightboxImage();
      if (e.key === "ArrowRight") nextLightboxImage();
    }
  });

  // Touch swipe support
  let touchStartX = 0;
  let touchEndX = 0;
  lightbox.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  lightbox.addEventListener("touchend", (e) => {
    touchEndX = e.changedTouches[0].screenX;
    if (touchEndX < touchStartX - 50) nextLightboxImage();
    if (touchEndX > touchStartX + 50) prevLightboxImage();
  }, { passive: true });
}

function openLightbox(index) {
  const lightbox = document.getElementById("lightbox");
  const imgElement = document.getElementById("lightbox-img");
  const captionElement = document.getElementById("lightbox-caption");

  if (!lightbox || !imgElement) return;

  currentLightboxIndex = index;
  const currentLang = localStorage.getItem("slsa-language") || "en";
  const item = filteredImages[currentLightboxIndex];

  if (!item) return;

  imgElement.src = item.src;
  imgElement.alt = currentLang === "ko" ? item.titleKo : item.titleEn;
  if (captionElement) {
    captionElement.textContent = currentLang === "ko" ? item.titleKo : item.titleEn;
  }

  lightbox.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  const lightbox = document.getElementById("lightbox");
  if (lightbox) {
    lightbox.classList.add("hidden");
    document.body.style.overflow = "";
  }
}

function prevLightboxImage() {
  if (filteredImages.length === 0) return;
  currentLightboxIndex = (currentLightboxIndex - 1 + filteredImages.length) % filteredImages.length;
  openLightbox(currentLightboxIndex);
}

function nextLightboxImage() {
  if (filteredImages.length === 0) return;
  currentLightboxIndex = (currentLightboxIndex + 1) % filteredImages.length;
  openLightbox(currentLightboxIndex);
}

document.addEventListener("DOMContentLoaded", initGallery);
