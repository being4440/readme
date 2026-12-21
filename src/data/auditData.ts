export interface SvgAssetPair {
  id: string;
  label: string;
  role: string;
  dimensions: string;
  lightPath: string;
  darkPath: string;
}

export interface LinkAuditRow {
  label: string;
  url: string;
  status: string;
  notes: string;
}

export interface AuditCheck {
  group: string;
  item: string;
  result: 'pass' | 'note';
  detail: string;
}

export const SVG_ASSET_PAIRS: SvgAssetPair[] = [
  {
    id: 'hero',
    label: '01. Oversized Hero — SHRUTI AWASTHI',
    role: 'Dominant 118px serif masthead with complementary orbital sketch on a transparent canvas',
    dimensions: '1200 × 400',
    lightPath: './assets/hero-light.svg',
    darkPath: './assets/hero-dark.svg',
  },
  {
    id: 'chess-queen',
    label: '02. Chess Queen Geometry',
    role: 'Hand-crafted geometric crown + tactical vector arrow accompanying Who am I?',
    dimensions: '1200 × 156',
    lightPath: './assets/chess-queen-light.svg',
    darkPath: './assets/chess-queen-dark.svg',
  },
  {
    id: 'project-divider',
    label: '03. Field Log Divider',
    role: 'Hand-inked double rule with 4-point compass stars introducing projects 01–06',
    dimensions: '1200 × 68',
    lightPath: './assets/project-divider-light.svg',
    darkPath: './assets/project-divider-dark.svg',
  },
  {
    id: 'project-01-chikitsa',
    label: '04. Project 01 — Chikitsa Pravah',
    role: 'Left-weighted giant 01 numeral + hospital surge waveform and peak bottleneck node',
    dimensions: '1200 × 118',
    lightPath: './assets/project-01-chikitsa-light.svg',
    darkPath: './assets/project-01-chikitsa-dark.svg',
  },
  {
    id: 'project-02-aura',
    label: '05. Project 02 — AURA',
    role: 'Right-weighted asymmetric header + layered MERN API/DB/UI prism motif',
    dimensions: '1200 × 118',
    lightPath: './assets/project-02-aura-light.svg',
    darkPath: './assets/project-02-aura-dark.svg',
  },
  {
    id: 'project-03-mytravway',
    label: '06. Project 03 — MyTravWay',
    role: 'Left-weighted header + Sahyadri mountain ridge and 360° horizon ring',
    dimensions: '1200 × 118',
    lightPath: './assets/project-03-mytravway-light.svg',
    darkPath: './assets/project-03-mytravway-dark.svg',
  },
  {
    id: 'orbital-sketch',
    label: '07. Orbital Sketch Break',
    role: 'Mid-page breathing illustration between MyTravWay (#03) and PATTERN-PRESS (#04)',
    dimensions: '1200 × 110',
    lightPath: './assets/orbital-sketch-light.svg',
    darkPath: './assets/orbital-sketch-dark.svg',
  },
  {
    id: 'project-04-patternpress',
    label: '08. Project 04 — PATTERN-PRESS',
    role: 'Right-weighted header + origami repeating diamond crease tiles',
    dimensions: '1200 × 118',
    lightPath: './assets/project-04-patternpress-light.svg',
    darkPath: './assets/project-04-patternpress-dark.svg',
  },
  {
    id: 'project-05-imposia',
    label: '09. Project 05 — Imposia Doc',
    role: 'Left-weighted header + 4-up A4 sheet imposition with dashed cut lines',
    dimensions: '1200 × 118',
    lightPath: './assets/project-05-imposia-light.svg',
    darkPath: './assets/project-05-imposia-dark.svg',
  },
  {
    id: 'project-06-upcycle',
    label: '10. Project 06 — UpCycle Connect',
    role: 'Right-weighted header + circular surplus-to-reuse arrow loop',
    dimensions: '1200 × 118',
    lightPath: './assets/project-06-upcycle-light.svg',
    darkPath: './assets/project-06-upcycle-dark.svg',
  },
  {
    id: 'origami-geometry',
    label: '11. Origami Geometry Header',
    role: 'Bold Technology Stack section title paired with mountain/valley crease diamond',
    dimensions: '1200 × 114',
    lightPath: './assets/origami-geometry-light.svg',
    darkPath: './assets/origami-geometry-dark.svg',
  },
  {
    id: 'engineering-sketch',
    label: '12. Engineering Sketch Header',
    role: 'Right-weighted Field Notes title paired with compass arc and θ=32° vector',
    dimensions: '1200 × 106',
    lightPath: './assets/engineering-sketch-light.svg',
    darkPath: './assets/engineering-sketch-dark.svg',
  },
  {
    id: 'footer-illustration',
    label: '13. Footer Signature',
    role: 'Open-canvas closing arc with folded diamond, star, and italic tagline',
    dimensions: '1200 × 160',
    lightPath: './assets/footer-illustration-light.svg',
    darkPath: './assets/footer-illustration-dark.svg',
  },
];

export const LINK_AUDIT_ROWS: LinkAuditRow[] = [
  {
    label: 'Portfolio (confirmed)',
    url: 'https://shrutiawasthi.vercel.app/',
    status: '200 OK',
    notes: 'Title verified: "Shruti Awasthi — Beyond the Expected"',
  },
  {
    label: 'GitHub profile',
    url: 'https://github.com/being4440',
    status: '200 OK',
    notes: 'Public profile verified live',
  },
  {
    label: 'LinkedIn profile',
    url: 'https://www.linkedin.com/in/shruti-awasthi-b6180835a/',
    status: '301 / 429 Auth Wall',
    notes: 'Automated client blocked by LinkedIn; slug matches portfolio profile.ts',
  },
  {
    label: '01. Chikitsa Pravah (frontend)',
    url: 'https://github.com/being4440/Chikitsa-frontend',
    status: '200 OK',
    notes: 'Public React/TS prototype with mockData.ts; ML backend kept private',
  },
  {
    label: '02. AURA (repo)',
    url: 'https://github.com/being4440/Aura-E-COMMERCE',
    status: '200 OK',
    notes: '17 Express routes, 8 Mongoose models, React 19 + Redux frontend',
  },
  {
    label: '02. AURA (live demo)',
    url: 'https://aura-e-commerce-vt3c.onrender.com/',
    status: '200 OK',
    notes: 'Hosted on Render',
  },
  {
    label: '03. MyTravWay (production)',
    url: 'https://mytravway.com/',
    status: '200 OK',
    notes: 'Thane/Mumbai treks platform; separate from TravWay 360 prototype',
  },
  {
    label: '03. MyTravWay preview image',
    url: 'https://mytravway.com/images/og.png',
    status: '200 OK',
    notes: 'image/png (557 KB), verified OG card inside collapsible preview',
  },
  {
    label: '03b. TravWay 360 (prototype repo)',
    url: 'https://github.com/being4440/travway_360-',
    status: '200 OK',
    notes: 'Separate Three.js 360° viewer prototype built for MyTravWay',
  },
  {
    label: '03b. TravWay 360 (live demo)',
    url: 'https://travway360.vercel.app/',
    status: '200 OK',
    notes: 'Hosted on Vercel',
  },
  {
    label: '03b. TravWay 360 hero visual',
    url: 'https://raw.githubusercontent.com/being4440/travway_360-/main/src/assets/images/hero_sahyadri_sunrise_1795532417756.jpg',
    status: '200 OK',
    notes: 'image/jpeg (828 KB), rendered inside collapsible preview',
  },
  {
    label: '04. PATTERN-PRESS (repo)',
    url: 'https://github.com/being4440/PATTERN-PRESS',
    status: '200 OK',
    notes: 'Two-workspace client-side SVG/PDF paper studio',
  },
  {
    label: '04. PATTERN-PRESS (live demo)',
    url: 'https://patternpressshruti.vercel.app/',
    status: '200 OK',
    notes: 'Hosted on Vercel',
  },
  {
    label: '05. Imposia Doc (repo)',
    url: 'https://github.com/being4440/Imposia_doc',
    status: '200 OK',
    notes: 'PDF imposition engine + 9 test files + FastAPI reference backend',
  },
  {
    label: '05. Imposia Doc (live demo)',
    url: 'https://imposiadoc.vercel.app/',
    status: '200 OK',
    notes: 'Hosted on Vercel',
  },
  {
    label: '06. UpCycle Connect (repo)',
    url: 'https://github.com/being4440/Arcane_2026',
    status: '200 OK',
    notes: 'FastAPI/SQLAlchemy backend (partial hackathon implementation)',
  },
  {
    label: '06. UpCycle Connect diagram',
    url: 'https://github.com/being4440/Arcane_2026/blob/main/upcycle-workflow.svg',
    status: '200 OK',
    notes: 'Repo-hosted workflow SVG (linked rather than embedded inline)',
  },
];

export const AUDIT_CHECKS: AuditCheck[] = [
  {
    group: 'Visual Language',
    item: 'Oversized hero & transparent open canvas',
    result: 'pass',
    detail: 'SHRUTI AWASTHI renders at 118px serif without any surrounding card border; all 26 SVGs use transparent backgrounds and bold 3–5px strokes.',
  },
  {
    group: 'Visual Language',
    item: 'Asymmetry without fragile tables or floats',
    result: 'pass',
    detail: 'Zero HTML layout tables and zero align="left/right" floats on <picture> blocks; alternating left/right composition is built directly inside each 1200px SVG so mobile stacks cleanly.',
  },
  {
    group: 'Content & Accuracy',
    item: 'Exact 6-project order & unique motifs',
    result: 'pass',
    detail: '01 Chikitsa Pravah (pulse waveform) → 02 AURA (layered prism) → 03 MyTravWay (ridge & 360° arc) → 04 PATTERN-PRESS (origami tile) → 05 Imposia Doc (4-up sheet) → 06 UpCycle Connect (reuse loop).',
  },
  {
    group: 'Content & Accuracy',
    item: 'Main Languages = strictly 3 (Python, JavaScript, Java)',
    result: 'pass',
    detail: 'No C, SQL, or TypeScript in Main Languages. Verified skillicons.dev URL i=py,js,java.',
  },
  {
    group: 'Content & Accuracy',
    item: 'All 7 required README questions answered',
    result: 'pass',
    detail: 'Who am I, interests, currently exploring, collaboration, contact, pronouns (She/Her), and beyond-code fun fact.',
  },
  {
    group: 'SVG Safety',
    item: 'Static adaptive SVGs (no scripts/animations/webfonts)',
    result: 'pass',
    detail: 'All 13 pairs (26 files) pass XML check with zero <script>, zero <animate>/CSS animation, and safe system font stacks.',
  },
  {
    group: 'Limitations',
    item: 'Missing repo screenshots',
    result: 'note',
    detail: 'Chikitsa-frontend, PATTERN-PRESS, and Imposia_doc contain 0 screenshot files in GitHub; Aura has product photos only. Only verified assets (MyTravWay OG card, TravWay 360 hero JPEG, UpCycle workflow SVG) are referenced.',
  },
  {
    group: 'Limitations',
    item: 'Live GitHub server rendering',
    result: 'note',
    detail: 'This workspace previews the exact README.md and SVGs in simulated GitHub light/dark themes. Actual GitHub Camo proxy rendering and LinkedIn profile page loading (auth-walled) can only be visually confirmed after pushing to being4440/being4440.',
  },
];
