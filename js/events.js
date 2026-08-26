/* SLSA-Korea Events Dataset & Renderer */
const eventsData = [
  {
    id: "busan-international-student-festival-2026",
    titleEn: "SLSA-Korea at the Busan International Student Festival 2026",
    titleKo: "2026 부산 세계 유학생 축제 참가",
    dateEn: "27 June 2026",
    dateKo: "2026년 6월 27일",
    timeEn: "10:00 AM – 3:00 PM",
    timeKo: "오전 10시 – 오후 3시",
    locationEn: "Busan Asiad Main Stadium (Supplementary Stadium), Busan",
    locationKo: "부산 아시아드 주경기장 보조경기장, 부산",
    boothEn: "Booths B05 & B06",
    boothKo: "부스 B05 & B06",
    category: "culture",
    categoryLabelEn: "Culture & International Engagement",
    categoryLabelKo: "문화 및 국제 교류",
    descriptionEn: "SLSA-Korea proudly represented Sri Lanka at the Busan International Student Festival 2026, sharing the country's rich culture, traditions and hospitality with students and visitors from around the world. Visitors to the SLSA booths experienced traditional clothing (Sarong and Osariya), traditional drums and masks, cultural displays, Sinhala writing workshops, flag-colouring activities, and an interactive AI-powered cultural game inspired by traditional Sri Lankan games.",
    descriptionKo: "SLSA-Korea는 2026 부산 세계 유학생 축제에 참가하여 전 세계 유학생 및 관람객들에게 스리랑카의 풍부한 문화와 전통, 따뜻한 환대를 선보였습니다. SLSA 부스에서는 전통 의상(사롱 및 오사리야) 체험, 전통 북과 탈 전시, 싱할라어 이름 쓰기 체험, 국기 색칠하기 활동 및 스리랑카 전통 놀이에서 영감을 얻은 AI 기반 문화 게임 체험 등 다채로운 프로그램이 펼쳐졌습니다.",
    image: "assets/events/1.jpg"
  },
  {
    id: "digital-mihinthalaya-poson-2026",
    titleEn: "First-Ever Mixed Reality Digital Mihinthalaya Experience & Poson Bhakthi Gee",
    titleKo: "최초의 혼합현실(MR) 디지털 미힌탈레 체험 및 포손 박티 기 행사",
    dateEn: "28 June 2026",
    dateKo: "2026년 6월 28일",
    timeEn: "Full Day Programme",
    timeKo: "전일 프로그램",
    locationEn: "Korea Sri Lanka Maha Viharaya, Asan, Republic of Korea",
    locationKo: "한국 스리랑카 마하 비하랴 (아산)",
    boothEn: null,
    boothKo: null,
    category: "culture",
    categoryLabelEn: "Culture, Technology & Heritage",
    categoryLabelKo: "문화, 기술 및 유산",
    descriptionEn: "During the Poson Maha Pinkama, SLSA-Korea supported a groundbreaking programme combining Sri Lankan heritage, religious observance and emerging technology. The event featured the first-ever Mixed Reality (MR) Digital Mihinthalaya experience together with a Poson Bhakthi Gee programme performed by SLSA members. SLSA-Korea also supported the official website launch of the Korea Sri Lanka Maha Viharaya.",
    descriptionKo: "포손 마하 핑카마(Poson Maha Pinkama)를 맞아 SLSA-Korea는 스리랑카의 유산, 종교적 장엄함, 최첨단 기술을 결합한 뜻깊은 프로그램을 지원했습니다. 이 행사에서는 최초의 혼합현실(MR) 디지털 미힌탈레(Mihinthalaya) 성지 체험과 함께 SLSA 회원들이 직접 찬양하는 포손 박티 기(Poson Bhakthi Gee) 공연이 성대히 개최되었습니다. 또한 한국 스리랑카 마하 비하랴의 공식 웹사이트 오픈식도 함께 지원하였습니다.",
    image: "assets/events/2.jpg"
  },
  {
    id: "pulse-of-sri-lanka-2026",
    titleEn: "SLSA-Korea Volunteer Service at “Pulse of Sri Lanka”",
    titleKo: "“펄스 오브 스리랑카” 문화 공연 SLSA-Korea 자원봉사",
    dateEn: "5 June 2026",
    dateKo: "2026년 6월 5일",
    timeEn: "Evening Event",
    timeKo: "저녁 행사",
    locationEn: "Kkumbit Theater, Seongbuk Media Culture Maru, Seoul",
    locationKo: "꿈빛극장 (성북 미디어문화마루), 서울",
    boothEn: null,
    boothKo: null,
    category: "volunteer",
    categoryLabelEn: "Volunteer Service & Cultural Promotion",
    categoryLabelKo: "자원봉사 및 문화 홍보",
    descriptionEn: "SLSA-Korea members contributed volunteer support to “Pulse of Sri Lanka – A Celebration of Dance and Heritage,” a major cultural programme organized by the Embassy of Sri Lanka in the Republic of Korea. The event showcased Sri Lanka's Kandyan and Low Country traditional dance arts to an international audience, contributing to stronger cultural awareness and people-to-people connections between Sri Lanka and Korea.",
    descriptionKo: "SLSA-Korea 회원들은 주한 스리랑카 대사관이 주최한 “Pulse of Sri Lanka – A Celebration of Dance and Heritage” 문화 행사에 전방위 자원봉사단을 파견하였습니다. 캔디안(Kandyan) 및 해안 지방 전통 무용을 대중에게 소개하며 한국과 스리랑카 간의 우호와 민간 문화 교류를 증진하는 데 크게 기여했습니다.",
    image: "assets/events/3.jpg"
  },
  {
    id: "sitf-2026",
    titleEn: "SLSA Represents Sri Lanka at the 41st Seoul International Travel Fair",
    titleKo: "제41회 서울국제관광전(SITF) 스리랑카 홍보 활동",
    dateEn: "4–7 June 2026",
    dateKo: "2026년 6월 4일 – 7일",
    timeEn: "Exhibition Hours",
    timeKo: "박람회 운영 시간",
    locationEn: "COEX Hall C, Seoul, Republic of Korea",
    locationKo: "코엑스 C홀, 서울",
    boothEn: "Sri Lanka Pavilion",
    boothKo: "스리랑카 파빌리온 부스",
    category: "tourism",
    categoryLabelEn: "International & Tourism Promotion",
    categoryLabelKo: "국제 및 관광 홍보",
    descriptionEn: "SLSA-Korea actively participated in supporting Sri Lanka's presence at the 41st Seoul International Travel Fair (SITF 2026), one of Korea's premier international tourism exhibitions. The Sri Lanka Pavilion promoted the country's breathtaking tourism destinations, cultural heritage and warm hospitality, receiving significant recognition including official awards for destination presentation and cultural performance.",
    descriptionKo: "SLSA-Korea는 한국 최고의 국제 관광 박람회 중 하나인 제41회 서울국제관광전(SITF 2026)에서 스리랑카 홍보관 지원 활동에 동참했습니다. 스리랑카 파빌리온은 천혜의 자연 관광지, 풍부한 문화 유산 및 따뜻한 정을 널리 홍보하여 우수 관광지 소개상 및 최우수 문화 공연상을 수상하는 쾌거를 이루었습니다.",
    image: "assets/events/4.jpg"
  },
  {
    id: "new-year-media-feature",
    titleEn: "SLSA-Korea New Year Festival Featured in Sri Lankan Media",
    titleKo: "스리랑카 현지 언론에 보도된 SLSA-Korea 설날 축제",
    dateEn: "April 2026",
    dateKo: "2026년 4월",
    timeEn: "Cultural Event",
    timeKo: "문화 행사",
    locationEn: "Seoul Metropolitan Area, Republic of Korea",
    locationKo: "대한민국 수도권",
    boothEn: null,
    boothKo: null,
    category: "culture",
    categoryLabelEn: "Culture & Media Recognition",
    categoryLabelKo: "문화 및 언론 보도",
    descriptionEn: "SLSA-Korea's Sinhala and Tamil New Year celebration brought together Sri Lankan students, community members and friends across Korea to celebrate traditional culture, games, and community spirit. The festival received prominent media coverage in Sri Lanka, highlighting the Association's dedicated efforts to preserve and celebrate Sri Lankan cultural traditions overseas.",
    descriptionKo: "SLSA-Korea가 개최한 싱할라 및 타밀 설날 축제는 한국 전역의 스리랑카 유학생과 교민이 한자리에 모여 전통 민속놀이와 음식을 나누며 우호를 증진한 행사입니다. 본 행사는 스리랑카 주요 매체에 보도되어 해외 유학생들의 자랑스러운 문화 보존 노력을 높이 인정받았습니다.",
    image: "assets/events/5.jpg"
  },
  {
    id: "embassy-discussion",
    titleEn: "Official Discussion with the Embassy of Sri Lanka in the Republic of Korea",
    titleKo: "주한 스리랑카 대사관과의 공식 정책 간담회",
    dateEn: "2026",
    dateKo: "2026년",
    timeEn: "Diplomatic Meeting",
    timeKo: "공식 간담회",
    locationEn: "Embassy of Sri Lanka, Seoul",
    locationKo: "주한 스리랑카 대사관 (서울)",
    boothEn: null,
    boothKo: null,
    category: "institutional",
    categoryLabelEn: "Student Welfare & Institutional Collaboration",
    categoryLabelKo: "유학생 복지 및 기관 협력",
    descriptionEn: "SLSA-Korea executive representatives held an official discussion with diplomats and leadership at the Embassy of Sri Lanka in Seoul. The meeting focused on strengthening long-term Embassy–SLSA collaboration, enhancing student welfare and protection networks, expanding academic and career development support, and aligning community projects with Sri Lanka's national representation in Korea.",
    descriptionKo: "SLSA-Korea 임원진은 주한 스리랑카 대사관을 방문하여 대사관 외교관 및 관계자들과 공식 간담회를 가졌습니다. 이번 간담회에서는 대사관-SLSA 간의 장기적 협력 강화, 유학생 복지 및 안전망 구축, 학술·취업 지원 확대, 그리고 국익에 부합하는 커뮤니티 프로젝트 추진 방안을 집중 논의하였습니다.",
    image: "assets/events/6.jpg"
  }
];

function renderEventCard(event, currentLang) {
  const title = currentLang === "ko" ? event.titleKo : event.titleEn;
  const date = currentLang === "ko" ? event.dateKo : event.dateEn;
  const location = currentLang === "ko" ? event.locationKo : event.locationEn;
  const categoryLabel = currentLang === "ko" ? event.categoryLabelKo : event.categoryLabelEn;
  const description = currentLang === "ko" ? event.descriptionKo : event.descriptionEn;

  return `
    <div class="bg-white rounded-xl border border-gray-200 overflow-hidden card-hover flex flex-col h-full" data-category="${event.category}">
      <div class="h-48 sm:h-56 overflow-hidden relative bg-gray-100">
        <img src="${event.image}" alt="${title}" class="w-full h-full object-cover transition-transform duration-500 hover:scale-105" loading="lazy">
        <span class="absolute top-3 left-3 px-3 py-1 text-xs font-bold rounded-full bg-white/90 backdrop-blur-md text-red-900 shadow-sm border border-gray-100">
          ${categoryLabel}
        </span>
      </div>
      <div class="p-6 flex-1 flex flex-col justify-between">
        <div>
          <div class="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-gray-500 font-medium mb-3">
            <span class="flex items-center gap-1">
              <svg class="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
              ${date}
            </span>
            <span class="flex items-center gap-1">
              <svg class="w-4 h-4 text-red-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              ${location}
            </span>
          </div>
          <h3 class="text-xl font-bold text-gray-900 mb-3 line-clamp-2 hover:text-red-900 transition-colors">${title}</h3>
          <p class="text-sm text-gray-600 leading-relaxed mb-4">${description}</p>
        </div>
      </div>
    </div>
  `;
}

function initEventsPage() {
  const currentLang = localStorage.getItem("slsa-language") || "en";

  // Render Featured Events on Home Page
  const homeContainer = document.getElementById("featured-events-grid");
  if (homeContainer) {
    const featured = eventsData.slice(0, 3);
    homeContainer.innerHTML = featured.map(e => renderEventCard(e, currentLang)).join("");
  }

  // Render Full Events Page
  const fullContainer = document.getElementById("events-grid");
  if (fullContainer) {
    fullContainer.innerHTML = eventsData.map(e => renderEventCard(e, currentLang)).join("");

    // Category Filter Buttons
    const filterBtns = document.querySelectorAll(".event-filter-btn");
    filterBtns.forEach(btn => {
      btn.addEventListener("click", (evt) => {
        filterBtns.forEach(b => {
          b.classList.remove("bg-red-900", "text-white", "shadow-sm");
          b.classList.add("bg-gray-100", "text-gray-700", "hover:bg-gray-200");
        });
        btn.classList.remove("bg-gray-100", "text-gray-700", "hover:bg-gray-200");
        btn.classList.add("bg-red-900", "text-white", "shadow-sm");

        const category = btn.getAttribute("data-filter");
        const cards = fullContainer.querySelectorAll("[data-category]");

        cards.forEach(card => {
          if (category === "all" || card.getAttribute("data-category") === category) {
            card.style.display = "flex";
          } else {
            card.style.display = "none";
          }
        });
      });
    });
  }
}

document.addEventListener("DOMContentLoaded", initEventsPage);
