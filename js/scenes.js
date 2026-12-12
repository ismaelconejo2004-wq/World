// Paisajes ilustrados de cada idioma (capas planas, estilo papel recortado). viewBox 400×200.
const wrap = (id, defs, body) =>
  `<svg class="scene" viewBox="0 0 400 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
    <defs>${defs}</defs>${body}</svg>`;

const sky = (id, top, bottom) =>
  `<linearGradient id="sky-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient>`;

// Corea: montañas en capas, luna y un tejado hanok de aleros curvos.
const ko = () => wrap('ko', sky('ko', '#CFEDE5', '#F3FBF8'), `
  <rect width="400" height="200" fill="url(#sky-ko)"/>
  <circle cx="300" cy="52" r="22" fill="#F6E7BE"/>
  <path d="M0 120 Q60 70 120 105 T240 95 T400 100 V200 H0Z" fill="#A9D9CC"/>
  <path d="M0 145 Q70 100 150 132 T290 120 T400 135 V200 H0Z" fill="#5DB39E"/>
  <path d="M0 170 Q90 140 190 160 T400 158 V200 H0Z" fill="#0E9479"/>
  <g fill="#17203A">
    <path d="M238 150 Q252 147 262 136 L330 136 Q340 147 354 150 Q322 146 296 147 Q268 146 238 150Z"/>
    <rect x="262" y="149" width="68" height="16" rx="1"/>
    <rect x="256" y="164" width="80" height="4"/>
  </g>
  <g fill="#F3FBF8" opacity=".9"><rect x="272" y="152" width="10" height="11"/><rect x="291" y="152" width="10" height="11"/><rect x="310" y="152" width="10" height="11"/></g>
  <path d="M70 175 l10 -24 l10 24Z M66 168 l14 -30 l14 30Z" fill="#0B6E5A"/>`);

// China: picos kársticos sobre el agua, sol grande y una barca.
const zh = () => wrap('zh', sky('zh', '#FBDCD4', '#FFF5F1'), `
  <rect width="400" height="200" fill="url(#sky-zh)"/>
  <circle cx="110" cy="70" r="34" fill="#EE8C75"/>
  <path d="M0 140 Q15 70 35 95 Q50 40 70 100 Q85 120 100 80 Q120 30 140 110 L160 140Z M180 140 Q200 60 225 90 Q240 50 260 105 Q280 70 300 120 Q320 40 345 100 Q365 75 400 120 V140Z" fill="#F2B6A8"/>
  <path d="M-10 150 Q20 90 45 120 Q60 80 85 135 L110 150Z M230 150 Q255 85 280 115 Q300 70 330 130 Q350 100 380 125 Q395 110 410 130 V150Z" fill="#D9705E"/>
  <path d="M120 155 Q140 95 165 118 Q182 70 205 130 Q215 110 228 140 L240 155Z" fill="#C1392B"/>
  <rect y="150" width="400" height="50" fill="#F6CFC5"/>
  <g stroke="#E9A799" stroke-width="2" stroke-linecap="round"><path d="M40 168h30M150 176h46M260 166h24M320 184h40M80 190h22"/></g>
  <path d="M250 178 Q275 188 300 178 Z" fill="#17203A"/><path d="M274 178 V160" stroke="#17203A" stroke-width="2"/><path d="M262 166 Q274 158 286 166 Z" fill="#17203A"/>`);

// Suecia: lago entre pinos, sol bajo y cabaña roja falu.
const pine = (x, y, h, c) => `<path d="M${x} ${y} l${h * 0.32} ${h} h${-h * 0.64}Z" fill="${c}"/>`;
const sv = () => wrap('sv', sky('sv', '#D6E5F7', '#F4F8FE'), `
  <rect width="400" height="200" fill="url(#sky-sv)"/>
  <circle cx="320" cy="96" r="26" fill="#F2C230"/>
  <path d="M0 125 Q100 105 200 118 T400 112 V200 H0Z" fill="#B9CFEE"/>
  ${[[20, 80, 52], [48, 90, 44], [78, 72, 60], [110, 88, 46], [350, 84, 48], [378, 74, 58]].map(([x, y, h]) => pine(x, y, h, '#2D63B5')).join('')}
  ${[[0, 100, 40], [130, 96, 36], [390, 98, 40]].map(([x, y, h]) => pine(x, y, h, '#1E3F75')).join('')}
  <rect y="138" width="400" height="62" fill="#8FB1E3"/>
  <g stroke="#C9DBF4" stroke-width="2" stroke-linecap="round"><path d="M30 160h40M250 156h60M120 176h36M300 182h50M190 192h30"/></g>
  <g>
    <rect x="196" y="112" width="48" height="27" fill="#B8312F"/>
    <path d="M190 113 L220 92 L250 113Z" fill="#17203A"/>
    <rect x="203" y="119" width="10" height="9" fill="#fff"/><rect x="226" y="119" width="10" height="20" fill="#fff"/>
    <rect x="228" y="121" width="6" height="18" fill="#B8312F"/>
  </g>
  <path d="M196 139 h48 v3 h-48z" fill="#1E3F75" opacity=".35"/>`);

export const scene = { ko, zh, sv };
