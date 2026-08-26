# SLSA-Korea Professional Website — Design & Development Specification

## 0. IMPORTANT — BUILD THIS WEBSITE WITH GOOGLE ANTIGRAVITY

This Markdown file is the **master implementation instruction for Google Antigravity**.

Antigravity should build the complete website directly from this specification and verify the result in its browser.

### Expert UI/UX design requirement

Act as a **senior UI/UX designer and frontend developer** while building this website.

The final website must feel like the official digital platform of a credible national student association. It should be elegant, modern, accessible, fast, visually balanced and easy to use for students, universities, Embassy representatives, partners and visitors.

Every design decision should prioritize:

- Clear information hierarchy
- Professional institutional credibility
- Simple navigation
- Mobile-first usability
- Strong visual consistency
- Accessibility
- Readability in both English and Korean
- Fast loading
- Responsive behaviour on all screen sizes
- Clean, contemporary interaction design

Do not create a generic template-looking website. Build a refined, custom-feeling interface with thoughtful spacing, typography, imagery, cards, hover states, navigation behaviour and responsive layouts.


## Required technology — do not change the stack

Build the website using only:

- **HTML5**
- **CSS3**
- **Vanilla JavaScript**
- **Tailwind CSS**

### Do not use

- React
- Next.js
- Vue
- Angular
- Svelte
- Astro
- Bootstrap
- WordPress
- PHP frameworks
- Node-based frontend frameworks
- Any unnecessary database or backend framework

The website must remain a lightweight, static, easy-to-host website.

Tailwind CSS should be used for the main UI styling and responsive layout. Custom CSS may be added where Tailwind alone is not appropriate. Use vanilla JavaScript only for interactive behaviour such as the mobile navigation, gallery lightbox, filters, sliders, animations and contact-form validation.

## Antigravity execution instructions

Antigravity must:

1. Read this entire specification before coding.
2. Inspect all project folders and available files before creating the final layout.
3. Use the supplied local images instead of generating unrelated stock imagery.
4. Use the browser to inspect the supplied official SLSA-Korea and Embassy links when current public information is required.
5. Create a clean, professional, responsive multi-page website.
6. Verify every page in the browser at desktop, tablet and mobile widths.
7. Check navigation, images, gallery, event cards, social links and responsive behaviour before completion.
8. Fix broken layouts, missing assets, console errors and obvious accessibility issues.
9. Do not invent factual information, names, dates or event descriptions when a source is available.
10. Keep the final project simple enough to deploy on GitHub Pages, Netlify, Cloudflare Pages or another static host.

## Recommended static project structure

```text
/
├── index.html
├── about.html
├── events.html
├── membership.html
├── achievements.html
├── gallery.html
├── contact.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── main.js
│   ├── gallery.js
│   └── events.js
│
└── assets/
    ├── brand/
    ├── home/
    ├── committee/
    ├── events/
    └── gallery/
```

Use shared styling and JavaScript consistently across all pages.

---

# 1. Project Overview

Build a modern, professional, responsive website for:

**Sri Lankan Students Association - Korea (SLSA-Korea)**  
**재한 스리랑카학생연합회**

The website should represent SLSA-Korea as the official community and representative organization supporting Sri Lankan students in the Republic of Korea, with a clear institutional connection to the **Embassy of Sri Lanka, Seoul, Republic of Korea**.

### Primary objective

Create a trustworthy, elegant and welcoming digital platform that:

- Introduces SLSA-Korea and its mission.
- Connects Sri Lankan students across the Republic of Korea.
- Promotes student welfare, academic development, cultural exchange and community engagement.
- Presents current and past activities professionally.
- Highlights student/community achievements.
- Provides clear membership information.
- Provides an attractive photo gallery.
- Links visitors to official SLSA-Korea social-media channels.
- Clearly acknowledges the Association's relationship with the Embassy of Sri Lanka in Seoul.

---

# 2. Website Identity

## Official Name

**Sri Lankan Students Association - Korea (SLSA-Korea)**

## Korean Name

**재한 스리랑카학생연합회**

## Suggested Short Tagline

**Connecting Sri Lankan Students in Korea for Growth, Support and Community**

Alternative short tagline for hero section:

**Together in Korea. Connected by Sri Lanka.**

---

# 3. Brand & Visual Direction

The full website should use a **clean white background** as the dominant visual style.

## Recommended visual style

- Professional
- Modern
- Institutional
- Friendly
- Youth-oriented but not playful
- Minimal
- Spacious
- Premium
- Mobile-first

## Suggested color palette

Use color sparingly.

- Background: `#FFFFFF`
- Soft section background: `#F8F9FA`
- Primary text: `#1F2937`
- Secondary text: `#667085`
- Sri Lanka-inspired maroon accent: `#7A1F2B`
- Gold accent: `#C9A227`
- Border: `#E5E7EB`

Avoid using too much maroon or gold. White must remain the main background.

## Typography

Recommended:

- English: **Inter**, **Manrope**, or **Plus Jakarta Sans**
- Korean: **Noto Sans KR**
- Sinhala compatibility: **Noto Sans Sinhala**

Use a clean system fallback stack if external fonts are not available.

## General UI rules

- Maximum content width: approximately `1200–1280px`
- Rounded cards: `12–18px`
- Subtle borders
- Very light shadows
- Generous white space
- Smooth hover states
- Minimal animation
- Avoid heavy gradients
- Avoid clutter
- Avoid oversized text
- Use consistent image aspect ratios

---


# 3A. RESPONSIVE DESIGN — ALL DEVICES

The website must be fully responsive and optimized for:

- Desktop PCs
- Laptop computers
- Tablets
- Large-screen tablets
- Mobile phones
- Small mobile phones
- Portrait orientation
- Landscape orientation

The website must work correctly across common modern browsers including:

- Google Chrome
- Microsoft Edge
- Safari
- Firefox
- Mobile Chrome
- Mobile Safari

## Responsive design principles

Use a **mobile-first responsive design approach**.

Antigravity must not build only a desktop layout and simply shrink it. Each major section must be intentionally adapted for smaller screens.

### Recommended Tailwind breakpoints

- Base / mobile: `< 640px`
- `sm`: `640px+`
- `md`: `768px+`
- `lg`: `1024px+`
- `xl`: `1280px+`
- `2xl`: `1536px+`

### Required responsive behaviour

- Navigation must collapse into an accessible mobile menu.
- Hero content must stack naturally on phones.
- Buttons and controls must remain easy to tap.
- Touch targets should be approximately `44 × 44px` or larger.
- Cards must change from multi-column to one-column layouts when appropriate.
- Event images must retain correct aspect ratios and must never stretch.
- Committee cards must resize cleanly.
- Gallery columns must adapt automatically by viewport width.
- Text must never overflow containers.
- Do not allow unwanted horizontal scrolling.
- Footer columns must stack cleanly on smaller devices.
- Forms must be comfortable to complete on phones.
- Lightboxes/modals must fit inside the visible viewport.
- Gallery controls must work with touch.
- Korean text must not cause clipping or layout overflow.
- The language selector must remain visible and usable on mobile.
- Large headings must use responsive font sizes.
- Images should use responsive sizing and lazy loading where appropriate.

## Required device testing

Before final completion, test the website at least at:

- **375px** mobile width
- **430px** mobile width
- **768px** tablet width
- **1024px** laptop/tablet width
- **1440px** desktop width

Fix all overlapping elements, clipped text, broken menus, poor spacing and horizontal scrolling.

---

# 3B. PROFESSIONAL UI/UX DESIGN SYSTEM

Treat the following as a consistent design system across the entire website.

## Visual hierarchy

Use a clear hierarchy:

1. Page/hero title
2. Section heading
3. Supporting paragraph
4. Card title
5. Metadata / secondary information
6. CTA / interaction

Avoid too many competing elements at the same visual weight.

## Spacing

Use consistent spacing throughout the website.

Recommended Tailwind rhythm:

- Small gaps: `gap-2`, `gap-3`, `gap-4`
- Card padding: `p-5`, `p-6`, `p-8`
- Mobile section spacing: approximately `py-14` to `py-16`
- Desktop section spacing: approximately `py-20` to `py-24`

Avoid cramped layouts.

## Cards

Cards should use:

- White or subtle neutral backgrounds
- Professional rounded corners
- Soft borders
- Very light shadows
- Subtle hover feedback
- Consistent image ratios

Avoid excessive gradients, glassmorphism, neon effects or decorative clutter.

## Buttons and controls

- Use clear labels.
- Maintain strong color contrast.
- Use comfortable padding.
- Keep button sizing consistent.
- Provide hover and visible keyboard-focus states.
- Ensure controls remain easy to use by touch.

## Navigation UX

- Sticky white header.
- Clear current-page state.
- Smooth, subtle transitions.
- Large enough click/tap targets.
- Mobile menu must open and close reliably.
- Close the mobile menu after the user selects a destination.
- Keep language selection easy to access at all screen sizes.

## Content width

- Main maximum width: approximately `1200–1280px`.
- Long text sections should use a narrower readable text width.
- Do not stretch long paragraphs across the full desktop viewport.

## Photography

Use authentic SLSA-Korea imagery as a major part of the visual identity.

- Use high-quality official images.
- Maintain consistent crops.
- Never distort images.
- Avoid unrelated stock imagery.
- Use overlays only when needed for text readability.

## Micro-interactions

Use only subtle professional interactions:

- Card hover lift
- Link transitions
- Button hover/focus states
- Smooth mobile menu
- Gallery fade/scale transitions

Avoid distracting or excessive animations.

## Accessibility UX

- Visible focus indicators
- Logical keyboard order
- Good contrast
- Readable line-height
- Useful image alt text
- Meaningful form labels
- Do not communicate status through color alone

---

# 4. Main Navigation

Create the following main tabs in exactly this order:

1. **Home**
2. **About Us**
3. **Events**
4. **Membership**
5. **Achievements**
6. **Gallery**
7. **Contact Us**

## Header

Create a sticky white header.

### Left side

- SLSA-Korea logo
- Text:
  - `Sri Lankan Students Association - Korea`
  - Small Korean subtitle: `재한 스리랑카학생연합회`

### Right side

Navigation links:

`Home | About Us | Events | Membership | Achievements | Gallery | Contact Us`

Add:

- Professional **English / 한국어** language selector
- Highlighted CTA button: **Join SLSA**

The language selector must be clearly visible on desktop and easily accessible on mobile.

On mobile, convert navigation into a clean accessible hamburger menu while keeping the language selector available in the header or within the expanded menu.

---


# 4A. BILINGUAL WEBSITE — ENGLISH / KOREAN

The complete website must support two languages:

1. **English**
2. **Korean (한국어)**

## Default language

For a first-time visitor, the website must open in **English by default**.

Use English as:

- Default visible website content
- Default navigation language
- Default `<html lang="en">`
- Default page metadata when only one default value is needed

## Language selector

Add a professional language-selection control in the header.

Recommended desktop presentation:

`EN | 한국어`

or a compact selector/dropdown:

**English ▾**

Options:

- English
- 한국어

Do not rely on national flags alone to represent language.

The language control must also be easy to access on mobile.

## Required switching behaviour

When the visitor selects **한국어**, translate **all visible English website content into Korean**, including:

- Navigation
- Hero headings and paragraphs
- Buttons and CTA text
- About Us content
- Vision and Mission
- Committee headings/position labels
- Event titles
- Event descriptions
- Event category labels
- Date/location labels
- Membership page
- Achievements page
- Gallery interface
- Contact page
- Form labels and placeholders
- Validation/success messages
- Footer
- Mobile-menu labels
- Accessibility labels where practical

When the visitor selects **English**, restore all English content.

Do not create a partially translated interface.

## Translation quality

Korean translations must be:

- Natural
- Professional
- Respectful
- Appropriate for an official organization
- Consistent in terminology
- Properly proofread
- Not awkward word-for-word translations

Official names may remain bilingual where appropriate:

**Sri Lankan Students Association - Korea (SLSA-Korea)**  
**재한 스리랑카학생연합회**

## Technical implementation — Vanilla JavaScript

Use a centralized translation dictionary and reusable translation keys.

Preferred approach:

- Add `data-i18n` attributes to translatable HTML elements.
- Keep English and Korean text in a centralized JavaScript translation object.
- Use one reusable `setLanguage()` function.
- Store the user selection with `localStorage`.
- If no saved preference exists, use English.
- Update the `<html lang>` attribute when language changes.
- Update page titles and important metadata where practical.

Example:

```javascript
const translations = {
  en: {
    navHome: "Home",
    navAbout: "About Us",
    navEvents: "Events"
  },
  ko: {
    navHome: "홈",
    navAbout: "소개",
    navEvents: "행사"
  }
};
```

Example HTML:

```html
<h1 data-i18n="home.hero.title">
  Connecting Sri Lankan Students Across Korea
</h1>
```

Suggested structure:

```text
js/
├── main.js
├── translations.js
├── gallery.js
└── events.js
```

## Language preference behaviour

For a new visitor:

`English`

After a user selects Korean:

```javascript
localStorage.setItem("slsa-language", "ko");
```

The website may remember the user's selection for future visits.

However, if there is no stored language preference, **English must be used by default**.

## Korean typography

Use a Korean-compatible font such as:

**Noto Sans KR**

Ensure Korean text renders correctly at all weights and on all devices.

Do not apply aggressive letter spacing to Korean text.

## SEO / accessibility language handling

When the language changes:

- Update `<html lang="en">` to `<html lang="ko">`.
- Update the page title when practical.
- Update relevant meta descriptions when practical.
- Update accessible labels when needed.

If the site uses the same URL for dynamic language switching, do not create incorrect `hreflang` links.

---

# 5. HOME PAGE

## 5.1 Hero Section

Use photographs available in the local **Home** folder.

Do not use random stock photographs if official SLSA photos are available.

### Recommended layout

Use a two-column hero on desktop:

**Left:** Text and CTA buttons  
**Right:** One large event/community image or elegant photo collage using images from the `Home` folder.

### Hero content

#### Eyebrow

**Sri Lankan Students Association - Korea**

#### Main heading

**Connecting Sri Lankan Students Across Korea**

#### Supporting paragraph

SLSA-Korea brings together Sri Lankan students, researchers and graduates across the Republic of Korea, creating a supportive community for academic growth, student welfare, cultural engagement and meaningful connections.

#### CTA buttons

Primary:

**Join SLSA**

Secondary:

**Explore Our Activities**

Optional third text link:

**Learn About SLSA →**

---

## 5.2 Embassy Recognition / Institutional Relationship

Create a professional horizontal institutional banner below the hero.

### Heading

**Established with the Guidance and Support of the Embassy of Sri Lanka in Seoul**

### Text

The Sri Lankan Students Association in Korea was initiated by Sri Lankan students in 2010 and established in 2011 with the support of the Embassy of Sri Lanka in the Republic of Korea. In accordance with the Association's Constitution, the Ambassador of Sri Lanka to the Republic of Korea serves as the Advisor to SLSA-Korea.

### Embassy button

**Visit the Embassy Website**

Link:

`https://www.emb-seoul.gov.lk/en`

### Important wording rule

Do **not** describe SLSA as a department of the Embassy.

Use wording such as:

- `Established with the support and guidance of the Embassy of Sri Lanka in Seoul`
- `Working in close collaboration with the Embassy of Sri Lanka`
- `The Ambassador of Sri Lanka to the Republic of Korea serves as Advisor to SLSA-Korea`

---

## 5.3 About SLSA Preview

### Heading

**A Community for Sri Lankan Students in Korea**

### Copy

SLSA-Korea works to unite and strengthen Sri Lankan students while contributing positively to Sri Lanka's reputation in the Republic of Korea. The Association supports educational, social, cultural and recreational activities, promotes student welfare, and encourages cooperation among students, Sri Lankan and Korean institutions, professionals and community partners.

Add button:

**Discover Our Story →**

Link to `/about`.

---

## 5.4 Core Focus Areas

Create four clean icon cards.

### Student Welfare

Supporting the wellbeing, integration and community needs of Sri Lankan students in Korea.

### Academic & Professional Growth

Sharing educational opportunities, scholarships, research resources, career information and professional networks.

### Culture & Community

Celebrating Sri Lankan heritage while encouraging friendship and cultural exchange in Korea.

### Representation & Collaboration

Connecting students with the Embassy, universities, professional communities and relevant organizations.

---

## 5.5 Featured Events

Show the latest 3 events from the Events page.

Each card should contain:

- Event image
- Event title
- Date
- Location
- Short description

Recommended current featured events:

1. Busan International Student Festival 2026
2. Mixed Reality Digital Mihinthalaya & Poson Bhakthi Gee
3. Volunteer Service at Pulse of Sri Lanka

Add:

**View All Events →**

---

## 5.6 Membership CTA

### Heading

**Be Part of the Sri Lankan Student Community in Korea**

### Text

Connect with fellow students, participate in SLSA activities, discover academic and scholarship opportunities, and contribute to the Sri Lankan community in the Republic of Korea.

Buttons:

- **Become a Member**
- **Membership Information**

---

## 5.7 Social Media Section

### Heading

**Stay Connected with SLSA-Korea**

Display icons/cards for:

- Facebook
- Instagram
- LinkedIn
- TikTok

Links:

- Facebook: `https://web.facebook.com/slsakorea`
- Instagram: `https://www.instagram.com/slsa_korea/`
- LinkedIn: `https://www.linkedin.com/company/slsa-korea/`
- TikTok: `https://www.tiktok.com/@slsakorea`

Open external social links in a new tab.

---

# 6. ABOUT US PAGE

## 6.1 Page Header

### Title

**About SLSA-Korea**

### Subtitle

**Uniting Sri Lankan students and strengthening community, education and cultural exchange in the Republic of Korea.**

---

## 6.2 Our Story

Use the following polished copy:

The establishment of the Sri Lankan Students Association - Korea was initiated in 2010 by Sri Lankan students living and studying in the Republic of Korea. The Association was formally established in 2011 with the support and guidance of the Embassy of Sri Lanka in Seoul.

SLSA-Korea was created to bring Sri Lankan students together and build a friendly, supportive environment away from home. Over the years, the Association has developed into a platform for student welfare, academic and professional development, cultural activities, community engagement and collaboration with Sri Lankan and Korean institutions.

Today, SLSA-Korea continues to connect students across Korea while representing Sri Lankan values, culture and academic excellence.

---

## 6.3 Vision

### Heading

**Our Vision**

### Content

To unite and strengthen Sri Lankan students while uplifting Sri Lanka's reputation in the Republic of Korea and contributing to society through cooperation, creativity and shared human values.

---

## 6.4 Mission

### Heading

**Our Mission**

SLSA-Korea works to:

- Encourage educational, social, recreational and community activities.
- Promote the general welfare of Sri Lankan students in Korea.
- Strengthen cooperation among SLSA members.
- Build constructive connections with Sri Lankan and Korean officials, universities, institutions and professional communities.
- Promote Sri Lankan culture and positive representation in the Republic of Korea.
- Support students in academic, professional and community development.

---

## 6.5 Embassy Relationship

### Heading

**Working in Partnership with the Embassy of Sri Lanka in Seoul**

### Content

SLSA-Korea maintains a close collaborative relationship with the Embassy of Sri Lanka in the Republic of Korea. The Association's Constitution identifies the Ambassador of Sri Lanka to the Republic of Korea as the Advisor to SLSA-Korea.

The partnership supports student representation, scholarship awareness, professional networking, cultural activities and engagement with institutions in both Sri Lanka and Korea.

Button:

**Embassy of Sri Lanka, Seoul →**

Link:

`https://www.emb-seoul.gov.lk/en`

---

# 7. 2025 EXECUTIVE COMMITTEE

## Important data instruction

Use the **committee member names and positions exactly as provided in the XLSX file located in the `About us` folder**.

Do not guess names.

Do not modify spelling.

Do not add academic titles unless they are present in the spreadsheet.

### Committee card design

Display committee members in a professional responsive grid.

Each card contains:

- Blank portrait placeholder
- Position
- Full name
- Optional university/institution if available in spreadsheet

### Image requirement

**Keep all committee-member photographs blank for now.**

Use a neutral placeholder such as:

`/assets/placeholders/profile-placeholder.svg`

Do not insert random profile photographs.

### Suggested display order

Use spreadsheet order if available. If no explicit order is provided, use:

1. President
2. Vice President
3. Secretary
4. Assistant/Vice Secretary
5. Treasurer
6. Executive Committee Members
7. Regional Representatives
8. Advisors, if listed

### Data placeholder until XLSX is supplied to the website project

```text
[COMMITTEE DATA SOURCE: About us/<committee-file>.xlsx]

President: [Import exact name]
Vice President: [Import exact name]
Secretary: [Import exact name]
Assistant/Vice Secretary: [Import exact name]
Treasurer: [Import exact name]
Executive Committee Member: [Import exact name]
Executive Committee Member: [Import exact name]
Executive Committee Member: [Import exact name]
Additional EC Members: [Import if present]
Regional Representative: [Import exact name]
Regional Representative: [Import exact name]
Advisor(s): [Import if present]
```

### Recommended technical implementation

During development, convert the XLSX committee sheet into a structured JSON file such as:

```json
[
  {
    "position": "President",
    "name": "Exact name from XLSX",
    "image": null
  }
]
```

Do not make the browser load or parse the XLSX at runtime unless necessary.

---

# 8. EVENTS PAGE

## Page header

### Title

**Events & Community Activities**

### Subtitle

Discover SLSA-Korea's cultural, academic, community and international engagement activities across the Republic of Korea.

## Event layout

Use large responsive cards.

Each event card should contain:

- Official event image or image gallery
- Category
- Event title
- Date, when verified
- Location, when verified
- A concise professional description based on the official post

### IMPORTANT — Event source workflow for Antigravity

For **every event listed below**, Antigravity must open the supplied official Facebook link in the browser and use that post as the content source.

For each link:

1. Open the official post.
2. Read the complete available post description/caption.
3. Verify the event title, date, venue and important details from the post.
4. Download the usable official event images from that post into the corresponding local folder under `assets/events/`.
5. Use those downloaded images in the website.
6. Rewrite the post description into concise, professional website copy while preserving the factual meaning.
7. Do not invent information that is not present in the post or another approved official source.
8. Do not hot-link Facebook image URLs in the final website.
9. Keep the original source URL only as an **internal development reference** if needed.
10. **Do not display the source URL anywhere on the public website.**
11. **Do not display Facebook links, source labels, citations, `View Original Post`, `Read More`, or external-source buttons anywhere in the Events section.**
12. The public Events page must use only the official event images, verified event details and professionally rewritten descriptions derived from those source posts.
13. Event cards must present the content directly on the SLSA-Korea website without requiring visitors to leave the website.

If a Facebook link requires authentication or prevents direct image download, use the publicly accessible version of the same official SLSA-Korea post where possible. If an asset still cannot be accessed, do not substitute an unrelated stock image; retain a clearly named local placeholder until an approved official image is available.

---

## Event 1 — Busan International Student Festival 2026

### Title

**SLSA-Korea at the Busan International Student Festival 2026**

### Date

**27 June 2026**

### Time

**10:00 AM – 3:00 PM**

### Location

**Busan Asiad Main Stadium (Supplementary Stadium), Busan, Republic of Korea**

### Booth

**B05 & B06**

### Category

**Culture & International Engagement**

### Description

SLSA-Korea proudly represented Sri Lanka at the Busan International Student Festival 2026, sharing the country's culture, traditions and hospitality with students and visitors from around the world.

Visitors to the SLSA booths experienced Sri Lankan traditional clothing such as the sarong and osariya, traditional drums and masks, cultural displays, Sinhala writing activities, flag-colouring activities and an AI-powered cultural game inspired by a traditional Sri Lankan game.

### Source

`https://web.facebook.com/share/p/1CBbgsCLsY/`

---

## Event 2 — Mixed Reality Digital Mihinthalaya & Poson Bhakthi Gee

### Title

**First-Ever Mixed Reality Digital Mihinthalaya Experience & Poson Bhakthi Gee**

### Date

**28 June 2026**

### Location

**Korea Sri Lanka Maha Viharaya, Asan, Republic of Korea**

### Category

**Culture, Technology & Heritage**

### Description

During the Poson Maha Pinkama, SLSA-Korea supported a meaningful programme combining Sri Lankan heritage, religious observance and emerging technology.

The event featured the first-ever Mixed Reality Digital Mihinthalaya experience together with a Poson Bhakthi Gee programme performed by SLSA members. SLSA-Korea also supported the official website launch of Korea Sri Lanka Maha Viharaya.

### Source

`https://web.facebook.com/share/p/1Hg9zhYYfX/`

---

## Event 3 — Volunteer Service at Pulse of Sri Lanka

### Title

**SLSA-Korea Volunteer Service at “Pulse of Sri Lanka”**

### Date

**5 June 2026**

### Location

**Kkumbit Theater, Seongbuk Media Culture Maru, Seoul**

### Category

**Volunteer Service & Cultural Promotion**

### Description

SLSA-Korea members contributed volunteer support to “Pulse of Sri Lanka – A Celebration of Dance and Heritage,” a cultural programme organized by the Embassy of Sri Lanka in the Republic of Korea.

The event showcased Sri Lanka's Kandyan and Low Country dance traditions to an international audience and contributed to strengthening cultural awareness and people-to-people connections between Sri Lanka and Korea.

### Source

`https://web.facebook.com/share/p/19Cs1uT8nG/`

---

## Event 4 — 41st Seoul International Travel Fair

### Title

**SLSA Represents Sri Lanka at the 41st Seoul International Travel Fair**

### Date

**4–7 June 2026**

### Location

**COEX Hall C, Seoul, Republic of Korea**

### Category

**International Representation & Tourism Promotion**

### Description

SLSA-Korea participated in activities supporting Sri Lanka's presence at the 41st Seoul International Travel Fair (SITF 2026), one of Korea's major international tourism events.

The Sri Lanka Pavilion promoted the country's tourism, cultural heritage and hospitality to an international audience. Sri Lanka's participation received significant recognition during SITF 2026, including awards for destination presentation and cultural performance.

### Source

`https://web.facebook.com/share/p/17uFapxuwg/`

---

## Event 5 — Sinhala & Tamil New Year Festival Media Recognition

### Title

**SLSA-Korea New Year Festival Featured in Sri Lankan Media**

### Category

**Culture & Media Recognition**

### Description

SLSA-Korea's Sinhala and Tamil New Year celebration brought together Sri Lankan students, community members and friends in Korea to celebrate traditional culture, friendship and community spirit.

The event also received media coverage in Sri Lanka, highlighting the Association's efforts to preserve and promote Sri Lankan cultural traditions overseas.

### Source

`https://web.facebook.com/share/p/1EsJeBc2Jb/`

### Developer note

Use the exact newspaper headline, publication date and media outlet wording from the supplied source image/post when available. Do not invent missing details.

---

## Event 6 — Official Discussion with Embassy of Sri Lanka

### Title

**Official Discussion with the Embassy of Sri Lanka in the Republic of Korea**

### Category

**Student Welfare & Institutional Collaboration**

### Description

SLSA-Korea held an official discussion with the Embassy of Sri Lanka in Seoul focusing on strengthening long-term Embassy–SLSA collaboration, student welfare and protection, academic and career support, professional engagement, and closer alignment of community activities with Sri Lanka's national and diplomatic initiatives in Korea.

### Source

`https://web.facebook.com/share/p/1DnDQjdxEW/`

---

# 9. MEMBERSHIP PAGE

## Page header

### Title

**Become a Member of SLSA-Korea**

### Subtitle

Join a nationwide community of Sri Lankan students, researchers and graduates in the Republic of Korea.

---

## 9.1 Why Join?

Create benefit cards:

### Community

Connect with Sri Lankan students and graduates across Korea.

### Student Support

Stay informed about student welfare, important notices and community resources.

### Scholarships & Opportunities

Receive information about scholarships, academic programmes and relevant opportunities shared through SLSA and institutional partners.

### Events & Networking

Participate in cultural programmes, academic sessions, social events and professional networking opportunities.

### Representation

Be part of an organized community representing Sri Lankan students in Korea.

---

## 9.2 Membership Categories

Based on the Association Constitution, display:

### Regular Membership

For Sri Lankan students studying at universities in the Republic of Korea at undergraduate, graduate or other academic levels, and eligible Sri Lankan graduates of Korean universities living or working in Korea.

### Affiliated Membership

For eligible Sri Lankans with Korean university qualifications living or working outside Korea, or Sri Lankans involved in research or teaching in Korean academic institutions under the criteria defined by SLSA.

### Junior Membership

For eligible Sri Lankan students studying at language institutes or equivalent levels, subject to the membership rules in the Constitution.

### Founder Membership

Recognizes individuals involved in initiating and establishing the Association.

---

## 9.3 Membership Fee

The historical Constitution states a **KRW 10,000 lifetime membership fee**.

### Important publishing rule

Before displaying the amount as current policy, verify it with the current Executive Committee.

Until verified, display:

**Life Membership Fee: Please confirm the current fee with the SLSA Executive Committee.**

---

## 9.4 Membership CTA

Add:

**Apply for Membership**

Link:

`[ADD CURRENT MEMBERSHIP FORM URL]`

Secondary CTA:

**Contact the Executive Committee**

---

# 10. ACHIEVEMENTS PAGE

## Page header

### Title

**Achievements & Recognition**

### Subtitle

Celebrating SLSA-Korea's contribution to student development, Sri Lankan culture and international engagement.

## Recommended structure

Create a vertical timeline or year-based card layout.

### 2026 highlights to include

- Representation of Sri Lanka at the Busan International Student Festival 2026.
- Support for the first-ever Mixed Reality Digital Mihinthalaya experience in Korea.
- Poson Bhakthi Gee programme by SLSA members.
- Volunteer contribution to “Pulse of Sri Lanka – A Celebration of Dance and Heritage.”
- Representation/support activities connected with the 41st Seoul International Travel Fair.
- Ongoing collaboration with the Embassy of Sri Lanka in Seoul.
- Scholarship and opportunity awareness for SLSA members.

### Media Recognition

Create a highlighted media card for:

**SLSA-Korea New Year Festival Featured in Sri Lankan Media**

Add the source image/logo only when obtained from the supplied post or approved source material.

### Future architecture

Make achievements data-driven so new items can easily be added by year.

Suggested fields:

```json
{
  "year": 2026,
  "title": "Achievement title",
  "description": "Short description",
  "image": "/assets/achievements/example.jpg",
  "sourceUrl": "https://..."
}
```

---

# 11. GALLERY PAGE

Use all approved images available in the local **Gallery** folder.

## Layout

Recommended:

- Responsive masonry/grid layout
- 4 columns on large screens
- 3 columns on tablets
- 2 columns on mobile
- Consistent spacing
- Rounded image corners

## Features

- Lightbox/full-screen image viewer
- Previous/next navigation
- Close button
- Keyboard navigation on desktop
- Swipe support on mobile
- Lazy loading
- Image optimization
- Optional category filters
- Optional year filters

Suggested categories:

- Cultural Events
- Academic & Professional
- Embassy Engagement
- Community Service
- International Events
- Student Activities

## Important

Do not distort images.

Use `object-fit: cover` only for thumbnails.  
The lightbox must show the full uncropped image.

---

# 12. CONTACT US PAGE

## Page header

### Title

**Contact SLSA-Korea**

### Subtitle

Have a question about membership, student support, collaboration or an upcoming activity? Get in touch with us.

---

## Contact information

### Email

**slsa_korea@hotmail.com**

### Social Media

Facebook  
`https://web.facebook.com/slsakorea`

Instagram  
`https://www.instagram.com/slsa_korea/`

LinkedIn  
`https://www.linkedin.com/company/slsa-korea/`

TikTok  
`https://www.tiktok.com/@slsakorea`

---

## Contact Form

Fields:

- Full Name
- Email Address
- University / Institution
- Subject
- Message

Button:

**Send Message**

### Form rules

- Required-field validation
- Valid email validation
- Friendly success message
- Spam protection
- Do not expose private API credentials in frontend code

---

## Embassy Link Card

### Heading

**Embassy of Sri Lanka, Seoul, Republic of Korea**

### Text

For official diplomatic, consular and government services, please visit the Embassy's official website.

Button:

**Visit Embassy Website**

Link:

`https://www.emb-seoul.gov.lk/en`

---

# 13. FOOTER

Use a clean white or very light grey footer.

## Column 1 — Identity

**Sri Lankan Students Association - Korea**  
**재한 스리랑카학생연합회**

Short text:

Connecting and supporting Sri Lankan students across the Republic of Korea.

## Column 2 — Quick Links

- Home
- About Us
- Events
- Membership
- Achievements
- Gallery
- Contact Us

## Column 3 — Connect

- Facebook
- Instagram
- LinkedIn
- TikTok

## Column 4 — Institutional Link

**Embassy of Sri Lanka, Seoul, Republic of Korea**

`https://www.emb-seoul.gov.lk/en`

## Bottom bar

Suggested:

`© 2026 Sri Lankan Students Association - Korea (SLSA-Korea). All rights reserved.`

Optional:

`Built to connect, support and represent Sri Lankan students in Korea.`

---

# 14. IMAGE & ASSET RULES

## Home images

Use the images from:

`Home/`

Recommended uses:

- Hero image
- Hero collage
- About preview
- Community highlight

## About Us

Use the XLSX file in:

`About us/`

for exact 2025 Executive Committee names and positions.

Keep member portraits blank.

## Gallery

Use images from:

`Gallery/`

## Events

For every supplied SLSA Facebook event URL, Antigravity must **visit the link, inspect the official post, obtain the event description/details, and download the available official event images for local website use**.

Do not merely place the Facebook link on the website.

Do not create event action buttons that redirect visitors to Facebook.

Use the supplied links as research/source locations during website development, then present the event information and approved imagery directly within the Events page.

Recommended local structure:

```text
public/
└── assets/
    ├── brand/
    │   └── slsa-logo.*
    ├── home/
    │   └── ...
    ├── committee/
    │   └── profile-placeholder.svg
    ├── events/
    │   ├── busan-international-student-festival-2026/
    │   ├── digital-mihinthalaya-poson-2026/
    │   ├── pulse-of-sri-lanka-2026/
    │   ├── sitf-2026/
    │   ├── new-year-media-feature/
    │   └── embassy-discussion/
    └── gallery/
        └── ...
```

### Image optimization

- Use WebP/AVIF where possible.
- Preserve original high-resolution images.
- Generate optimized display copies.
- Lazy-load non-critical images.
- Add descriptive `alt` text.
- Do not hotlink Facebook images in production if local authorized copies can be used.

---

# 15. WEBSITE FUNCTIONAL REQUIREMENTS

The site must be:

- Fully responsive across PC, laptop, tablet and phone
- Optimized for portrait and landscape orientations
- Fast-loading
- Accessible
- SEO-friendly
- Mobile-first
- Bilingual: English / Korean
- English by default
- Easy to update
- Secure
- Professional on all common screen sizes

## Required interactions

- Sticky navigation
- Active menu state
- Smooth section transitions
- Event card hover state
- Gallery lightbox
- Mobile menu
- Social-media links
- Membership CTA
- Contact form
- Back-to-top button
- English / Korean language switching
- Persistent language preference using `localStorage`
- External-link indicator where appropriate

Avoid excessive animation.

---

# 16. ACCESSIBILITY

Target WCAG-friendly implementation.

Requirements:

- Semantic HTML
- Logical heading hierarchy
- Keyboard-accessible navigation
- Visible focus indicators
- Sufficient contrast
- `alt` text for images
- Buttons must have clear labels
- Do not rely only on color to communicate meaning
- Gallery modal must be keyboard accessible
- Respect `prefers-reduced-motion`

---

# 17. SEO REQUIREMENTS

## Default page title

**Sri Lankan Students Association - Korea | SLSA-Korea**

## Suggested meta description

The official digital platform of the Sri Lankan Students Association - Korea, connecting Sri Lankan students across the Republic of Korea through student support, academic opportunities, cultural activities and community engagement.

## Individual titles

- Home — `SLSA-Korea | Sri Lankan Students Association in Korea`
- About — `About SLSA-Korea`
- Events — `Events | SLSA-Korea`
- Membership — `Membership | SLSA-Korea`
- Achievements — `Achievements | SLSA-Korea`
- Gallery — `Gallery | SLSA-Korea`
- Contact — `Contact SLSA-Korea`

## Other SEO

Add:

- Open Graph metadata
- Social preview image
- Favicon
- Sitemap
- Robots file
- Canonical URLs
- Structured organization data where appropriate

---

# 18. REQUIRED TECH STACK

This project will be created in **Google Antigravity**.

Antigravity must use:

- **HTML5** for semantic page structure
- **Tailwind CSS** for the primary design system, spacing, typography, responsive layout and components
- **Custom CSS** in `css/style.css` only where needed
- **Vanilla JavaScript** for all interactivity

## Architecture

Use a lightweight **static multi-page website**.

Recommended pages:

```text
index.html
about.html
events.html
membership.html
achievements.html
gallery.html
contact.html
```

Do not convert the project to React, Next.js or another JavaScript framework.

Do not add a backend unless a working contact-form delivery service is explicitly configured later.

The final output should be simple to deploy on static hosting.

---

# 19. RECOMMENDED COMPONENT / SECTION STRUCTURE

Create consistent reusable visual patterns across the HTML pages for:

- Header / desktop navigation
- Mobile navigation
- Footer
- Hero section
- Section headings
- Embassy relationship banner
- Focus cards
- Event cards
- Committee cards
- Membership cards
- Achievement timeline/cards
- Gallery grid
- Gallery lightbox
- Social-media links
- Contact form
- CTA sections

Since this is a static HTML project, reuse the same visual structure and class conventions consistently rather than introducing a frontend framework.

---

# 20. DATA STRUCTURE

## Events data

```json
{
  "id": "busan-international-student-festival-2026",
  "title": "SLSA-Korea at the Busan International Student Festival 2026",
  "date": "2026-06-27",
  "time": "10:00 AM – 3:00 PM",
  "location": "Busan Asiad Main Stadium (Supplementary Stadium), Busan",
  "category": "Culture & International Engagement",
  "description": "Short event description...",
  "images": [],
  "sourceUrl": "https://web.facebook.com/share/p/1CBbgsCLsY/"
}
```

## Committee data

```json
{
  "year": 2025,
  "members": [
    {
      "position": "President",
      "name": "[Exact name from XLSX]",
      "image": null
    }
  ]
}
```

## Gallery data

```json
{
  "src": "/assets/gallery/image-01.webp",
  "alt": "SLSA-Korea community event",
  "year": 2026,
  "category": "Community"
}
```

---

# 21. CONTENT ACCURACY RULES

1. Use the Constitution as the primary source for the Association's historical mission and membership structure.
2. Use the current Embassy website for the Association's Embassy relationship.
3. Use SLSA official social-media channels for current event details.
4. Do not invent committee-member names.
5. Use exact names from the supplied committee XLSX.
6. Keep committee photos blank until approved photographs are provided.
7. Do not claim SLSA is legally part of the Embassy; describe it as established with Embassy support/guidance and working in close collaboration with the Embassy.
8. Verify the current membership fee before publishing a fixed amount.
9. Keep event-source URLs only as internal development references for verification. **Never display them on the public website.**
10. Do not add `View Original Post`, `Read More on Facebook`, source citations, Facebook links or equivalent external buttons anywhere in the Events section. The Events page must contain only the relevant event content and locally stored official imagery.

---

# 22. INTERNAL DEVELOPMENT SOURCE LINKS — NEVER DISPLAY ON THE PUBLIC WEBSITE

These URLs are provided only so Antigravity can inspect official source information during development. **Do not render these source URLs, source labels, citations, or Facebook buttons anywhere on the public website.**


## SLSA-Korea

Facebook:  
`https://web.facebook.com/slsakorea`

Instagram:  
`https://www.instagram.com/slsa_korea/`

LinkedIn:  
`https://www.linkedin.com/company/slsa-korea/`

TikTok:  
`https://www.tiktok.com/@slsakorea`

## Embassy

Embassy of Sri Lanka, Seoul, Republic of Korea:  
`https://www.emb-seoul.gov.lk/en`

## Event sources

Busan International Student Festival 2026:  
`https://web.facebook.com/share/p/1CBbgsCLsY/`

Mixed Reality Digital Mihinthalaya / Poson:  
`https://web.facebook.com/share/p/1Hg9zhYYfX/`

Volunteer Service at Pulse of Sri Lanka:  
`https://web.facebook.com/share/p/19Cs1uT8nG/`

41st Seoul International Travel Fair:  
`https://web.facebook.com/share/p/17uFapxuwg/`

New Year Festival Media Feature:  
`https://web.facebook.com/share/p/1EsJeBc2Jb/`

Official Discussion with Embassy:  
`https://web.facebook.com/share/p/1DnDQjdxEW/`

---

# 23. VERIFIED BACKGROUND INFORMATION FOR WEBSITE COPY

The following information has been cross-checked against the SLSA Constitution and/or the current official Embassy website:

- The Association's establishment was initiated in 2010.
- It was established in 2011 with support from the Embassy of Sri Lanka in Korea.
- SLSA exists to bring Sri Lankan students in Korea together and provide a supportive environment.
- Its mission includes educational, social and recreational activities, student welfare and cooperation with relevant Sri Lankan and Korean institutions.
- The Ambassador of Sri Lanka to the Republic of Korea serves as Advisor to SLSA under the Constitution.
- The Embassy states that it maintains a collaborative relationship with SLSA and supports scholarship information, professional networking and cultural activities.

---

# 24. ITEMS TO COMPLETE BEFORE FINAL DEPLOYMENT

- [ ] Add official SLSA logo in high quality.
- [ ] Import all approved images from the `Home` folder.
- [ ] Import exact 2025 Executive Committee names from the XLSX in the `About us` folder.
- [ ] Keep all Executive Committee profile photos as placeholders.
- [ ] Import approved event images from the six official event posts.
- [ ] Import and optimize all images from the `Gallery` folder.
- [ ] Confirm the current SLSA life-membership fee.
- [ ] Add the current official membership application/form URL.
- [ ] Confirm whether a public SLSA phone/WhatsApp number should appear.
- [ ] Confirm the preferred contact-form recipient email.
- [ ] Confirm exact media publication/headline for the New Year Festival feature.
- [ ] Add privacy notice if the contact form stores user information.
- [ ] Test all external links.
- [ ] Test mobile layout.
- [ ] Test accessibility.
- [ ] Optimize SEO and social preview metadata.

---


# 24A. ANTIGRAVITY COMPLETION CHECK

Before considering the website finished, Antigravity must verify:

- [ ] The implementation uses HTML, Tailwind CSS, custom CSS only where needed, and vanilla JavaScript.
- [ ] The website has been tested at 375px, 430px, 768px, 1024px and 1440px viewport widths.
- [ ] There is no unwanted horizontal scrolling on standard screen sizes.
- [ ] English is the default language for first-time visitors.
- [ ] The English / 한국어 selector works on every page.
- [ ] Selecting Korean translates all visible interface and page content into Korean.
- [ ] Selecting English restores the complete English version.
- [ ] Language preference is remembered with `localStorage`.
- [ ] `<html lang>` changes correctly between `en` and `ko`.
- [ ] Korean text renders correctly without clipping, overflow or broken typography.
- [ ] Event source URLs are never visible anywhere on the public website.
- [ ] Event cards contain only official images, verified event details and website-ready descriptions.
- [ ] No React/Next.js/Vue/Angular or other frontend framework has been introduced.
- [ ] Every navigation item opens the correct page.
- [ ] The desktop and mobile navigation both work.
- [ ] Home-folder images are used on the Home page.
- [ ] Committee names are imported exactly from the supplied XLSX when available.
- [ ] Committee photographs remain blank/placeholders until official photos are supplied.
- [ ] Each event source URL has been inspected.
- [ ] Event descriptions are based on official source content.
- [ ] Official event images have been downloaded locally where technically accessible.
- [ ] No event card contains a Facebook/external `View Original Post` button.
- [ ] Gallery images come from the supplied `Gallery` folder.
- [ ] No unrelated stock images are used where official project assets exist.
- [ ] Social-media links work.
- [ ] Embassy link works.
- [ ] The website has no obvious console errors.
- [ ] The site is usable at common mobile, tablet and desktop widths.
- [ ] Images have useful alt text.
- [ ] Basic keyboard accessibility works.
- [ ] Page titles and meta descriptions are present.
- [ ] The final result has been visually checked in Antigravity's browser.

---

# 25. FINAL DESIGN DIRECTION

The final website should feel like the website of a **credible national student association**, not a casual student club.

The visual priority should be:

**White space → strong photography → clear typography → institutional credibility → Sri Lankan identity → easy navigation**

The home page should immediately communicate three things:

1. **Who SLSA-Korea represents**
2. **How it supports Sri Lankan students in Korea**
3. **Its established relationship and collaboration with the Embassy of Sri Lanka in Seoul**

The overall experience should be elegant, trustworthy, modern and welcoming on every device. The English and Korean versions must feel equally complete and professionally designed, with no untranslated interface fragments, broken layouts or inconsistent typography.
