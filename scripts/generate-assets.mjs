import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');

const dirs = [
  'public/images/products',
  'public/images/devices',
  'public/images/reels',
  'public/images/hero',
  'public/images/compare',
];

dirs.forEach(d => {
  const p = path.join(root, d);
  if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true });
});

// 1. Spiderman MacBook SVG
const spidermanMacbookSvg = `<svg width="800" height="600" viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="spiderBgGlow" cx="50%" cy="45%" r="60%">
      <stop offset="0%" stop-color="#FF1A24" stop-opacity="0.35"/>
      <stop offset="60%" stop-color="#550005" stop-opacity="0.1"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="laptopLid" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1F0406"/>
      <stop offset="50%" stop-color="#990B13"/>
      <stop offset="100%" stop-color="#140203"/>
    </linearGradient>
    <pattern id="hexGrid" width="16" height="28" patternUnits="userSpaceOnUse">
      <path d="M8 0 L16 4.6 L16 13.9 L8 18.5 L0 13.9 L0 4.6 Z" fill="none" stroke="#220002" stroke-width="1.2"/>
      <path d="M8 0 L16 4.6 L16 13.9 L8 18.5 L0 13.9 L0 4.6 Z" fill="#b30c14" fill-opacity="0.08"/>
      <path d="M0 18.5 L8 23.1 L8 32.4 L0 37 L-8 32.4 L-8 23.1 Z" fill="none" stroke="#220002" stroke-width="1.2"/>
      <path d="M16 18.5 L24 23.1 L24 32.4 L16 37 L8 32.4 L8 23.1 Z" fill="none" stroke="#220002" stroke-width="1.2"/>
    </pattern>
    <linearGradient id="webLines" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#111111" stop-opacity="0.9"/>
      <stop offset="50%" stop-color="#000000" stop-opacity="0.95"/>
      <stop offset="100%" stop-color="#1a0002" stop-opacity="0.9"/>
    </linearGradient>
    <filter id="shadowGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="15" stdDeviation="25" flood-color="#FF001E" flood-opacity="0.35"/>
    </filter>
  </defs>

  <!-- Laptop Base Shadow -->
  <ellipse cx="400" cy="540" rx="360" ry="25" fill="#000000" fill-opacity="0.8"/>
  <ellipse cx="400" cy="530" rx="280" ry="15" fill="#FF1A24" fill-opacity="0.15"/>

  <!-- Laptop Base Plate -->
  <path d="M 80 500 L 720 500 L 670 528 L 130 528 Z" fill="#1C1D24" stroke="#333" stroke-width="1.5"/>
  <path d="M 330 500 L 470 500 L 460 508 L 340 508 Z" fill="#111217"/>

  <!-- Laptop Screen/Lid (Open at Angle) -->
  <g filter="url(#shadowGlow)">
    <rect x="130" y="70" width="540" height="420" rx="20" fill="url(#laptopLid)" stroke="#440508" stroke-width="3"/>
    <rect x="130" y="70" width="540" height="420" rx="20" fill="url(#hexGrid)"/>
    <rect x="130" y="70" width="540" height="420" rx="20" fill="url(#spiderBgGlow)"/>

    <!-- 3D Web Lines Overlay -->
    <circle cx="400" cy="240" r="40" stroke="#0A0A0A" stroke-width="4" fill="none" opacity="0.8"/>
    <circle cx="400" cy="240" r="90" stroke="#0A0A0A" stroke-width="4" fill="none" opacity="0.8"/>
    <circle cx="400" cy="240" r="150" stroke="#0A0A0A" stroke-width="3.5" fill="none" opacity="0.75"/>
    <circle cx="400" cy="240" r="220" stroke="#0A0A0A" stroke-width="3" fill="none" opacity="0.65"/>
    
    <!-- Diagonal Spoke Lines -->
    <line x1="400" y1="240" x2="130" y2="70" stroke="#0A0A0A" stroke-width="3.5"/>
    <line x1="400" y1="240" x2="670" y2="70" stroke="#0A0A0A" stroke-width="3.5"/>
    <line x1="400" y1="240" x2="130" y2="490" stroke="#0A0A0A" stroke-width="3.5"/>
    <line x1="400" y1="240" x2="670" y2="490" stroke="#0A0A0A" stroke-width="3.5"/>
    <line x1="400" y1="240" x2="400" y2="70" stroke="#0A0A0A" stroke-width="3.5"/>
    <line x1="400" y1="240" x2="400" y2="490" stroke="#0A0A0A" stroke-width="3.5"/>
    <line x1="400" y1="240" x2="130" y2="240" stroke="#0A0A0A" stroke-width="3.5"/>
    <line x1="400" y1="240" x2="670" y2="240" stroke="#0A0A0A" stroke-width="3.5"/>

    <!-- Central Spider Emblem (Embossed Depth) -->
    <g transform="translate(400, 240) scale(1.15)">
      <!-- Spider Head & Body -->
      <ellipse cx="0" cy="-18" rx="14" ry="12" fill="#0A0A0E" stroke="#1F242F" stroke-width="1.5"/>
      <ellipse cx="0" cy="10" rx="19" ry="28" fill="#0A0A0E" stroke="#1F242F" stroke-width="1.5"/>
      
      <!-- Spider Legs (Upper & Lower) -->
      <!-- Top Left Legs -->
      <path d="M -10 -12 Q -35 -45 -65 -40 Q -45 -18 -15 -8" fill="#0D0E12" stroke="#000" stroke-width="2"/>
      <path d="M -12 -5 Q -55 -25 -80 -5 Q -50 8 -16 5" fill="#0D0E12" stroke="#000" stroke-width="2"/>
      <!-- Bottom Left Legs -->
      <path d="M -14 15 Q -65 30 -75 68 Q -45 42 -12 25" fill="#0D0E12" stroke="#000" stroke-width="2"/>
      <path d="M -10 25 Q -45 55 -48 95 Q -25 58 -5 32" fill="#0D0E12" stroke="#000" stroke-width="2"/>
      
      <!-- Top Right Legs -->
      <path d="M 10 -12 Q 35 -45 65 -40 Q 45 -18 15 -8" fill="#0D0E12" stroke="#000" stroke-width="2"/>
      <path d="M 12 -5 Q 55 -25 80 -5 Q 50 8 16 5" fill="#0D0E12" stroke="#000" stroke-width="2"/>
      <!-- Bottom Right Legs -->
      <path d="M 14 15 Q 65 30 75 68 Q 45 42 12 25" fill="#0D0E12" stroke="#000" stroke-width="2"/>
      <path d="M 10 25 Q 45 55 48 95 Q 25 58 5 32" fill="#0D0E12" stroke="#000" stroke-width="2"/>

      <!-- Inner Glow Highlights -->
      <circle cx="-4" cy="-20" r="2" fill="#FF3344" opacity="0.9"/>
      <circle cx="4" cy="-20" r="2" fill="#FF3344" opacity="0.9"/>
    </g>

    <!-- Glossy Highlight Rim -->
    <path d="M 130 90 Q 400 40 670 90" stroke="#FFFFFF" stroke-opacity="0.2" stroke-width="2" fill="none"/>
  </g>
</svg>`;

// 2. Superman Steel Armor SVG
const supermanMacbookSvg = `<svg width="800" height="600" viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="steelLid" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0B132B"/>
      <stop offset="50%" stop-color="#1C2541"/>
      <stop offset="100%" stop-color="#050811"/>
    </linearGradient>
    <radialGradient id="blueCoreGlow" cx="50%" cy="45%" r="60%">
      <stop offset="0%" stop-color="#0066FF" stop-opacity="0.35"/>
      <stop offset="70%" stop-color="#001F54" stop-opacity="0.1"/>
      <stop offset="100%" stop-color="#000" stop-opacity="0"/>
    </radialGradient>
    <pattern id="armorScales" width="20" height="20" patternUnits="userSpaceOnUse">
      <path d="M0 10 L10 0 L20 10 L10 20 Z" fill="none" stroke="#121D38" stroke-width="1.2"/>
    </pattern>
  </defs>
  <ellipse cx="400" cy="540" rx="360" ry="25" fill="#000000" fill-opacity="0.8"/>
  <rect x="130" y="70" width="540" height="420" rx="20" fill="url(#steelLid)" stroke="#1E2C52" stroke-width="3"/>
  <rect x="130" y="70" width="540" height="420" rx="20" fill="url(#armorScales)"/>
  <rect x="130" y="70" width="540" height="420" rx="20" fill="url(#blueCoreGlow)"/>

  <!-- Kryptonian Shield -->
  <g transform="translate(400, 260) scale(1.3)">
    <!-- Pentagonal Shield -->
    <path d="M 0 -75 L 65 -40 L 45 45 L 0 80 L -45 45 L -65 -40 Z" fill="#8B0000" stroke="#FFCC00" stroke-width="6"/>
    <path d="M 0 -68 L 56 -37 L 38 38 L 0 70 L -38 38 L -56 -37 Z" fill="#D51C24" stroke="#990000" stroke-width="2"/>
    
    <!-- Yellow Inset -->
    <path d="M 0 -58 L 46 -30 L 30 30 L 0 56 L -30 30 L -46 -30 Z" fill="#F8C102"/>
    
    <!-- Stylized Red 'S' -->
    <path d="M -30 -22 C -20 -40 20 -40 32 -25 C 40 -12 25 2 0 10 C -25 18 -32 30 -25 42 C -15 54 20 54 30 38 L 22 28 C 10 38 -10 38 -15 30 C -18 24 -10 18 10 12 C 35 4 45 -10 35 -28 C 22 -48 -20 -48 -38 -28 Z" fill="#B30006"/>
  </g>
</svg>`;

// 3. Sportscard Legend 23 SVG
const sportscardMacbookSvg = `<svg width="800" height="600" viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grungeBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1A1817"/>
      <stop offset="50%" stop-color="#2C2825"/>
      <stop offset="100%" stop-color="#12100F"/>
    </linearGradient>
  </defs>
  <ellipse cx="400" cy="540" rx="360" ry="25" fill="#000000" fill-opacity="0.8"/>
  <rect x="130" y="70" width="540" height="420" rx="20" fill="url(#grungeBg)" stroke="#3A332C" stroke-width="3"/>

  <!-- Vintage Cards Collage -->
  <g transform="translate(160, 100)">
    <rect x="20" y="30" width="140" height="200" rx="10" fill="#CE1141" opacity="0.85" transform="rotate(-8 90 130)"/>
    <text x="50" y="140" fill="#FFF" font-family="Impact, sans-serif" font-size="52" transform="rotate(-8 90 130)">23</text>
    
    <rect x="180" y="20" width="160" height="230" rx="10" fill="#111" stroke="#CE1141" stroke-width="3"/>
    <text x="210" y="110" fill="#FFF" font-family="sans-serif" font-weight="900" font-size="22">CHAMPION</text>
    <text x="210" y="180" fill="#CE1141" font-family="Impact, sans-serif" font-size="64">LEGEND</text>
    
    <rect x="330" y="60" width="130" height="190" rx="10" fill="#D97706" opacity="0.8" transform="rotate(10 395 155)"/>
    <text x="355" y="160" fill="#000" font-family="Impact, sans-serif" font-size="44" transform="rotate(10 395 155)">AIR</text>

    <!-- Halftone & Streetwear Stamps -->
    <rect x="50" y="260" width="380" height="80" rx="6" fill="#000" opacity="0.75"/>
    <text x="70" y="312" fill="#E2E8F0" font-family="monospace" font-size="20" letter-spacing="4">CASE&amp;WRAP STREETWEAR // 23</text>
  </g>
</svg>`;

// 4. Black Gold Marble Luxury SVG
const marblePhoneSvg = `<svg width="500" height="800" viewBox="0 0 500 800" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="marbleDark" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0D0D11"/>
      <stop offset="40%" stop-color="#161821"/>
      <stop offset="100%" stop-color="#08080B"/>
    </linearGradient>
    <linearGradient id="goldVein" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFD700"/>
      <stop offset="50%" stop-color="#D4AF37"/>
      <stop offset="100%" stop-color="#AA771C"/>
    </linearGradient>
  </defs>
  <!-- Phone Body -->
  <rect x="60" y="50" width="380" height="700" rx="55" fill="url(#marbleDark)" stroke="#272A35" stroke-width="4"/>
  
  <!-- Camera Island -->
  <rect x="90" y="80" width="140" height="145" rx="32" fill="#12131A" stroke="#333745" stroke-width="2"/>
  <circle cx="130" cy="120" r="24" fill="#0A0A0C" stroke="#D4AF37" stroke-width="2.5"/>
  <circle cx="190" cy="120" r="24" fill="#0A0A0C" stroke="#D4AF37" stroke-width="2.5"/>
  <circle cx="130" cy="180" r="24" fill="#0A0A0C" stroke="#D4AF37" stroke-width="2.5"/>

  <!-- Veins -->
  <path d="M 80 400 Q 180 320 260 450 T 420 380" stroke="url(#goldVein)" stroke-width="4" fill="none" opacity="0.9"/>
  <path d="M 120 620 Q 220 540 330 670 T 440 600" stroke="url(#goldVein)" stroke-width="3" fill="none" opacity="0.85"/>
  <path d="M 280 180 Q 340 300 420 220" stroke="url(#goldVein)" stroke-width="2.5" fill="none" opacity="0.75"/>
  <path d="M 60 220 Q 180 160 240 280" stroke="url(#goldVein)" stroke-width="2" fill="none" opacity="0.6"/>
</svg>`;

// 5. Hexa Armor Tactical SVG
const hexaLaptopSvg = `<svg width="800" height="600" viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="hexPattern3D" width="28" height="48" patternUnits="userSpaceOnUse">
      <path d="M14 0 L28 8.1 L28 24.2 L14 32.3 L0 24.2 L0 8.1 Z" fill="#14151B" stroke="#262936" stroke-width="2"/>
      <circle cx="14" cy="16" r="3" fill="#D4F828" opacity="0.6"/>
      <path d="M0 32.3 L14 40.4 L14 56.5 L0 64.6 L-14 56.5 L-14 40.4 Z" fill="#14151B" stroke="#262936" stroke-width="2"/>
      <path d="M28 32.3 L42 40.4 L42 56.5 L28 64.6 L14 56.5 L14 40.4 Z" fill="#14151B" stroke="#262936" stroke-width="2"/>
    </pattern>
    <radialGradient id="cyberGreenGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#D4F828" stop-opacity="0.2"/>
      <stop offset="100%" stop-color="#000" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <ellipse cx="400" cy="540" rx="360" ry="25" fill="#000000" fill-opacity="0.8"/>
  <rect x="130" y="70" width="540" height="420" rx="20" fill="#0C0D12" stroke="#2B303E" stroke-width="3"/>
  <rect x="130" y="70" width="540" height="420" rx="20" fill="url(#hexPattern3D)"/>
  <rect x="130" y="70" width="540" height="420" rx="20" fill="url(#cyberGreenGlow)"/>

  <!-- Cyber accents -->
  <line x1="160" y1="90" x2="260" y2="90" stroke="#D4F828" stroke-width="3"/>
  <line x1="540" y1="470" x2="640" y2="470" stroke="#D4F828" stroke-width="3"/>
</svg>`;

// 6. Before / After Comparison SVGs
const beforeLaptopSvg = `<svg width="600" height="450" viewBox="0 0 600 450" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="greyAluminum" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#555861"/>
      <stop offset="50%" stop-color="#3D3F47"/>
      <stop offset="100%" stop-color="#2B2D33"/>
    </linearGradient>
  </defs>
  <ellipse cx="300" cy="410" rx="260" ry="20" fill="#000" fill-opacity="0.6"/>
  <rect x="70" y="50" width="460" height="340" rx="16" fill="url(#greyAluminum)" stroke="#686C78" stroke-width="2"/>
  <circle cx="300" cy="220" r="32" fill="#202227" opacity="0.6"/>
  <!-- Scratches & smudges -->
  <path d="M 120 120 Q 150 140 180 130" stroke="#7E8391" stroke-width="1.2" opacity="0.4"/>
  <path d="M 380 290 Q 420 310 460 300" stroke="#7E8391" stroke-width="1.5" opacity="0.4"/>
  <ellipse cx="220" cy="280" rx="30" ry="15" fill="#303239" opacity="0.5"/>
</svg>`;

const afterLaptopSvg = `<svg width="600" height="450" viewBox="0 0 600 450" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="hexAfter" width="20" height="34" patternUnits="userSpaceOnUse">
      <path d="M10 0 L20 5.8 L20 17.3 L10 23.1 L0 17.3 L0 5.8 Z" fill="#14151B" stroke="#292D3B" stroke-width="1.5"/>
      <circle cx="10" cy="11.5" r="2" fill="#D4F828" opacity="0.7"/>
    </pattern>
    <radialGradient id="neonAura" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#D4F828" stop-opacity="0.25"/>
      <stop offset="100%" stop-color="#000" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <ellipse cx="300" cy="410" rx="260" ry="20" fill="#000" fill-opacity="0.8"/>
  <rect x="70" y="50" width="460" height="340" rx="16" fill="#0A0B0E" stroke="#D4F828" stroke-width="2.5"/>
  <rect x="70" y="50" width="460" height="340" rx="16" fill="url(#hexAfter)"/>
  <rect x="70" y="50" width="460" height="340" rx="16" fill="url(#neonAura)"/>
  <!-- Glowing logo cut -->
  <circle cx="300" cy="220" r="32" fill="#000" stroke="#D4F828" stroke-width="2.5"/>
  <circle cx="300" cy="220" r="16" fill="#D4F828" opacity="0.8"/>
</svg>`;

// Device Mockup SVGs
const deviceSvg = (title, iconType) => `<svg width="300" height="260" viewBox="0 0 300 260" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="devBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#171923"/>
      <stop offset="100%" stop-color="#0D0E15"/>
    </linearGradient>
  </defs>
  <rect x="10" y="10" width="280" height="240" rx="18" fill="url(#devBg)" stroke="#232736" stroke-width="1.5"/>
  <circle cx="150" cy="110" r="50" fill="#1F2333" stroke="#363C52" stroke-width="1.5"/>
  <text x="150" y="195" fill="#FFFFFF" font-family="sans-serif" font-weight="700" font-size="18" text-anchor="middle">${title}</text>
  <text x="150" y="220" fill="#94A3B8" font-family="sans-serif" font-size="12" text-anchor="middle">Precision Fit Skins</text>
  ${iconType === 'macbook' ? '<rect x="120" y="90" width="60" height="38" rx="4" fill="#64748B"/><rect x="110" y="128" width="80" height="6" rx="2" fill="#475569"/>' : ''}
  ${iconType === 'iphone' ? '<rect x="135" y="85" width="30" height="55" rx="6" fill="#64748B"/><circle cx="143" cy="95" r="4" fill="#0F172A"/>' : ''}
  ${iconType === 'gaming' ? '<path d="M125 125 L135 90 L165 90 L175 125 Z" fill="#D4F828" opacity="0.8"/><circle cx="150" cy="110" r="8" fill="#000"/>' : ''}
</svg>`;

// Write all assets
fs.writeFileSync(path.join(root, 'public/images/products/spiderman-macbook.webp'), spidermanMacbookSvg);
fs.writeFileSync(path.join(root, 'public/images/products/superman-macbook.webp'), supermanMacbookSvg);
fs.writeFileSync(path.join(root, 'public/images/products/sportscard-macbook.webp'), sportscardMacbookSvg);
fs.writeFileSync(path.join(root, 'public/images/products/marble-phone.webp'), marblePhoneSvg);
fs.writeFileSync(path.join(root, 'public/images/products/hexa-laptop.webp'), hexaLaptopSvg);
fs.writeFileSync(path.join(root, 'public/images/products/cyber-phone.webp'), marblePhoneSvg);
fs.writeFileSync(path.join(root, 'public/images/products/forged-carbon.webp'), hexaLaptopSvg);
fs.writeFileSync(path.join(root, 'public/images/products/samurai-phone.webp'), sportscardMacbookSvg);

fs.writeFileSync(path.join(root, 'public/images/compare/before-laptop.webp'), beforeLaptopSvg);
fs.writeFileSync(path.join(root, 'public/images/compare/after-laptop.webp'), afterLaptopSvg);

fs.writeFileSync(path.join(root, 'public/images/devices/macbook.webp'), deviceSvg('MacBook', 'macbook'));
fs.writeFileSync(path.join(root, 'public/images/devices/iphone.webp'), deviceSvg('iPhone', 'iphone'));
fs.writeFileSync(path.join(root, 'public/images/devices/android.webp'), deviceSvg('Android', 'iphone'));
fs.writeFileSync(path.join(root, 'public/images/devices/ipad.webp'), deviceSvg('iPad', 'macbook'));
fs.writeFileSync(path.join(root, 'public/images/devices/gaming-laptop.webp'), deviceSvg('Gaming Laptop', 'gaming'));
fs.writeFileSync(path.join(root, 'public/images/devices/console.webp'), deviceSvg('Gaming Console', 'gaming'));
fs.writeFileSync(path.join(root, 'public/images/devices/tablet.webp'), deviceSvg('Tablet', 'macbook'));

fs.writeFileSync(path.join(root, 'public/images/reels/reel-spiderman.webp'), spidermanMacbookSvg);
fs.writeFileSync(path.join(root, 'public/images/reels/reel-superman.webp'), supermanMacbookSvg);
fs.writeFileSync(path.join(root, 'public/images/reels/reel-sports.webp'), sportscardMacbookSvg);

console.log('✅ All assets generated successfully!');
