/* SLSA-Korea 2026 Executive Committee Data & Renderer */
const committeeData = [
  {
    positionEn: "President",
    positionKo: "회장",
    name: "Tharindu Arumapperuma",
    university: "Changshin University - Changwon",
    image: "assets/committee/profile-placeholder.svg"
  },
  {
    positionEn: "Vice President",
    positionKo: "부회장",
    name: "Sandun Dilshan",
    university: "Changshin University - Changwon",
    image: "assets/committee/profile-placeholder.svg"
  },
  {
    positionEn: "Secretary",
    positionKo: "총무 (Secretary)",
    name: "Randika Subashini",
    university: "Hankuk University of Foreign Studies - Seoul",
    image: "assets/committee/profile-placeholder.svg"
  },
  {
    positionEn: "Treasurer",
    positionKo: "재무 (Treasurer)",
    name: "Champika Sampath Bandara",
    university: "Changshin University - Changwon",
    image: "assets/committee/profile-placeholder.svg"
  },
  {
    positionEn: "Assistant Secretary",
    positionKo: "부총무 (Assistant Secretary)",
    name: "Thathsara Nanayakkara",
    university: "Pukyong National University - Busan",
    image: "assets/committee/profile-placeholder.svg"
  },
  {
    positionEn: "Executive Committee Member",
    positionKo: "집행위원 (Executive Member)",
    name: "R. S. Deshan",
    university: "Silla University - Busan",
    image: "assets/committee/profile-placeholder.svg"
  },
  {
    positionEn: "Executive Committee Member",
    positionKo: "집행위원 (Executive Member)",
    name: "Sathya Balasooriya",
    university: "Seoul National University - Seoul",
    image: "assets/committee/profile-placeholder.svg"
  },
  {
    positionEn: "Executive Committee Member",
    positionKo: "집행위원 (Executive Member)",
    name: "Ruuth Goonawardana",
    university: "Chonnam National University - Yeosu",
    image: "assets/committee/profile-placeholder.svg"
  },
  {
    positionEn: "Regional Representative",
    positionKo: "지역 대표 (Regional Rep)",
    name: "Chamishka Dilshani",
    university: "Dongshin University - Naju",
    image: "assets/committee/profile-placeholder.svg"
  }
];

function renderCommitteeGrid() {
  const container = document.getElementById("committee-grid");
  if (!container) return;

  const currentLang = localStorage.getItem("slsa-language") || "en";

  container.innerHTML = committeeData.map(member => {
    const positionText = currentLang === "ko" ? member.positionKo : member.positionEn;
    return `
      <div class="bg-white rounded-xl border border-gray-200 p-6 text-center card-hover flex flex-col items-center">
        <div class="w-24 h-24 rounded-full overflow-hidden mb-4 border-2 border-gray-100 bg-gray-100 shadow-inner flex items-center justify-center">
          <img src="${member.image}" alt="${member.name}" class="w-full h-full object-cover opacity-80" loading="lazy">
        </div>
        <span class="inline-block px-3 py-1 text-xs font-semibold rounded-full badge-maroon mb-2">${positionText}</span>
        <h3 class="text-lg font-bold text-gray-900 mb-1">${member.name}</h3>
        <p class="text-xs text-gray-500 font-medium">${member.university}</p>
      </div>
    `;
  }).join("");
}

document.addEventListener("DOMContentLoaded", renderCommitteeGrid);
