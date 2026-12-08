const makeSvgDataUri = (svg: string) => `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`;

const maleSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" width="100%" height="100%">
  <defs>
    <linearGradient id="maleBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#08090d"/>
      <stop offset="50%" stop-color="#121520"/>
      <stop offset="100%" stop-color="#050609"/>
    </linearGradient>
    <radialGradient id="maleGlow" cx="50%" cy="30%" r="65%">
      <stop offset="0%" stop-color="#ff7d5e" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#ff7d5e" stop-opacity="0.04"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="maleSil" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#1d2232"/>
      <stop offset="100%" stop-color="#0c0e17"/>
    </linearGradient>
    <linearGradient id="rimGlow" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ff7d5e"/>
      <stop offset="100%" stop-color="#ffb347"/>
    </linearGradient>
    <pattern id="techGridMale" width="30" height="30" patternUnits="userSpaceOnUse">
      <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#ffffff" stroke-opacity="0.03" stroke-width="1"/>
    </pattern>
  </defs>

  <rect width="600" height="800" fill="url(#maleBg)"/>
  <rect width="600" height="800" fill="url(#techGridMale)"/>
  <circle cx="300" cy="280" r="260" fill="url(#maleGlow)"/>

  <!-- Tech corner indicators -->
  <path d="M 35 55 L 35 35 L 55 35" stroke="#ff7d5e" stroke-opacity="0.5" stroke-width="2" fill="none"/>
  <path d="M 565 55 L 565 35 L 545 35" stroke="#ff7d5e" stroke-opacity="0.5" stroke-width="2" fill="none"/>
  <path d="M 35 745 L 35 765 L 55 765" stroke="#ff7d5e" stroke-opacity="0.3" stroke-width="2" fill="none"/>
  <path d="M 565 745 L 565 765 L 545 765" stroke="#ff7d5e" stroke-opacity="0.3" stroke-width="2" fill="none"/>

  <!-- Male Silhouette -->
  <g transform="translate(0, 40)">
    <!-- Neck & Broad Shoulders -->
    <path d="M 262 365
             L 256 440
             C 215 465, 115 500, 65 560
             L 65 760
             L 535 760
             L 535 560
             C 485 500, 385 465, 344 440
             L 338 365
             Z" 
          fill="url(#maleSil)"/>

    <!-- Head & Hair Contour (Short Hair Male Silhouette) -->
    <path d="M 226 260
             C 220 200, 235 140, 280 130
             C 310 123, 350 135, 370 160
             C 382 180, 380 220, 374 260
             C 368 300, 352 340, 336 360
             C 318 380, 282 380, 264 360
             C 248 340, 230 300, 226 260 Z" 
          fill="url(#maleSil)"/>
    
    <!-- Hair Volume Outline -->
    <path d="M 230 230
             C 222 185, 236 132, 282 122
             C 320 115, 358 132, 374 165
             C 382 185, 376 215, 372 235
             C 362 180, 335 142, 288 142
             C 250 142, 234 182, 230 230 Z" 
          fill="#2b3248"/>

    <!-- Accent Rim Light Edge Contour -->
    <path d="M 230 180 C 222 220 225 280 234 340 M 256 440 C 205 470 105 505 70 565" 
          stroke="url(#rimGlow)" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.85"/>
  </g>
</svg>`;

const femaleSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" width="100%" height="100%">
  <defs>
    <linearGradient id="femBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#08090d"/>
      <stop offset="50%" stop-color="#121520"/>
      <stop offset="100%" stop-color="#050609"/>
    </linearGradient>
    <radialGradient id="femGlow" cx="50%" cy="30%" r="65%">
      <stop offset="0%" stop-color="#ff7d5e" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#ff7d5e" stop-opacity="0.04"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="femSil" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#1d2232"/>
      <stop offset="100%" stop-color="#0c0e17"/>
    </linearGradient>
    <linearGradient id="rimGlow" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ff7d5e"/>
      <stop offset="100%" stop-color="#ffb347"/>
    </linearGradient>
    <pattern id="techGridFem" width="30" height="30" patternUnits="userSpaceOnUse">
      <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#ffffff" stroke-opacity="0.03" stroke-width="1"/>
    </pattern>
  </defs>

  <rect width="600" height="800" fill="url(#femBg)"/>
  <rect width="600" height="800" fill="url(#techGridFem)"/>
  <circle cx="300" cy="280" r="260" fill="url(#femGlow)"/>

  <!-- Tech corner indicators -->
  <path d="M 35 55 L 35 35 L 55 35" stroke="#ff7d5e" stroke-opacity="0.5" stroke-width="2" fill="none"/>
  <path d="M 565 55 L 565 35 L 545 35" stroke="#ff7d5e" stroke-opacity="0.5" stroke-width="2" fill="none"/>
  <path d="M 35 745 L 35 765 L 55 765" stroke="#ff7d5e" stroke-opacity="0.3" stroke-width="2" fill="none"/>
  <path d="M 565 745 L 565 765 L 545 765" stroke="#ff7d5e" stroke-opacity="0.3" stroke-width="2" fill="none"/>

  <!-- Female Silhouette -->
  <g transform="translate(0, 40)">
    <!-- Hair Silhouette (Sleek shoulder-length hairstyle) -->
    <path d="M 300 115
             C 230 115, 202 170, 202 260
             C 202 340, 218 410, 222 475
             L 252 475
             C 246 410, 240 345, 245 300
             C 255 340, 272 365, 300 365
             C 328 365, 345 340, 355 300
             C 360 345, 354 410, 348 475
             L 378 475
             C 382 410, 398 340, 398 260
             C 398 170, 370 115, 300 115 Z"
          fill="#2b3248"/>

    <!-- Head & Chin -->
    <path d="M 236 260 
             C 232 210, 258 150, 300 150 
             C 342 150, 368 210, 364 260 
             C 360 300, 346 340, 330 358
             C 314 372, 286 372, 270 358
             C 254 340, 240 300, 236 260 Z" 
          fill="url(#femSil)"/>

    <!-- Neck & Slender Shoulders -->
    <path d="M 270 360
             L 265 435
             C 225 460, 135 505, 90 560
             L 90 760
             L 510 760
             L 510 560
             C 465 505, 375 460, 335 435
             L 330 360
             Z" 
          fill="url(#femSil)"/>

    <!-- Accent Rim Light Edge Contour -->
    <path d="M 210 215 C 205 275 210 355 220 445 M 265 435 C 220 465 125 510 95 565" 
          stroke="url(#rimGlow)" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.85"/>
  </g>
</svg>`;

export const MALE_AVATAR_SILHOUETTE = makeSvgDataUri(maleSvg);
export const FEMALE_AVATAR_SILHOUETTE = makeSvgDataUri(femaleSvg);
