// SVG Asset Pack for Indian Matrimonial Biodata Generator (MVP Replica Edition)
// Contains exact vector shapes for the 5 selected templates.

export const backgrounds = {
  bg_mvp_01: (primary, secondary) => {
    // Tanvi Bansal Style: Soft pink, dangling stars (top-left), sunflower (top-right), bansuri/peacock feather (bottom-right)
    let stars = '';
    const starOffsets = [
      { x: 30, y: 80, length: 70 },
      { x: 55, y: 110, length: 100 },
      { x: 80, y: 90, length: 80 },
      { x: 105, y: 60, length: 50 }
    ];
    starOffsets.forEach(star => {
      stars += `
        <line x1="${star.x}" y1="0" x2="${star.x}" y2="${star.length}" stroke="#4f759c" stroke-width="1" stroke-dasharray="2,2"/>
        <path d="M${star.x},${star.length} L${star.x + 2.5},${star.length + 5} L${star.x + 8},${star.length + 5} L${star.x + 3.5},${star.length + 8} L${star.x + 5.5},${star.length + 13} L${star.x},${star.length + 9.5} L${star.x - 5.5},${star.length + 13} L${star.x - 3.5},${star.length + 8} L${star.x - 8},${star.length + 5} L${star.x - 2.5},${star.length + 5} Z" fill="#4f759c" opacity="0.8"/>
      `;
    });

    // Scattering of small stars in top left background
    let bgStars = '';
    const bgStarPositions = [
      { cx: 140, cy: 30, r: 3 },
      { cx: 170, cy: 50, r: 2 },
      { cx: 200, cy: 20, r: 4 },
      { cx: 230, cy: 60, r: 2.5 }
    ];
    bgStarPositions.forEach(p => {
      bgStars += `<path d="M${p.cx},${p.cy - p.r} L${p.cx + p.r/3},${p.cy - p.r/3} L${p.cx + p.r},${p.cy} L${p.cx + p.r/3},${p.cy + p.r/3} L${p.cx},${p.cy + p.r} L${p.cx - p.r/3},${p.cy + p.r/3} L${p.cx - p.r},${p.cy} L${p.cx - p.r/3},${p.cy - p.r/3} Z" fill="#4f759c" opacity="0.5"/>`;
    });

    // Sunflower petals (top-right)
    let sunflowerPetals = '';
    for (let i = 0; i < 24; i++) {
      const angle = i * 15;
      sunflowerPetals += `<path d="M0,0 C12,-30 22,-30 0,-60 C-22,-30 -12,-30 0,0" transform="translate(734, 60) rotate(${angle})" fill="#FFA500" stroke="#FF8C00" stroke-width="0.5"/>`;
    }

    // Peacock feather and flute at bottom right
    const peacockFeather = `
      <g transform="translate(720, 1050) rotate(-45)">
        <path d="M0,100 Q-15,30 -40,-80" stroke="#8B5A2B" stroke-width="2.5" fill="none"/>
        <path d="M-40,-80 Q-60,-60 -15,20 Q-25,-20 -40,-80 Z" fill="#008080" opacity="0.6"/>
        <circle cx="-40" cy="-80" r="20" fill="#008080"/>
        <circle cx="-40" cy="-80" r="13" fill="#D4AF37"/>
        <circle cx="-40" cy="-80" r="7" fill="#000080"/>
      </g>
    `;

    const flute = `
      <g transform="translate(560, 1080) rotate(-5)">
        <rect x="0" y="0" width="180" height="10" rx="3" fill="#E5C158" stroke="#8B5A2B" stroke-width="1.5"/>
        <circle cx="30" cy="5" r="2" fill="#1C1C1C"/>
        <circle cx="50" cy="5" r="2" fill="#1C1C1C"/>
        <circle cx="70" cy="5" r="2" fill="#1C1C1C"/>
        <circle cx="90" cy="5" r="2" fill="#1C1C1C"/>
        <circle cx="110" cy="5" r="2" fill="#1C1C1C"/>
        <circle cx="130" cy="5" r="2" fill="#1C1C1C"/>
        <path d="M175,5 C185,10 185,20 190,30 M175,5 C170,10 165,20 160,30" stroke="#FF0000" stroke-width="1.5" fill="none"/>
      </g>
    `;

    return `
      <svg xmlns="http://www.w3.org/2000/svg" width="794" height="1123" viewBox="0 0 794 1123" fill="none">
        <defs>
          <pattern id="faint_mandala" width="80" height="80" patternUnits="userSpaceOnUse">
            <circle cx="40" cy="40" r="30" fill="none" stroke="#E08FA9" stroke-width="0.5" opacity="0.04"/>
            <path d="M40 0 L40 80 M0 40 L80 40" stroke="#E08FA9" stroke-width="0.25" opacity="0.03"/>
          </pattern>
        </defs>
        <!-- Pink Background -->
        <rect width="794" height="1123" fill="#FFF2F6"/>
        <rect width="794" height="1123" fill="url(#faint_mandala)"/>
        
        <!-- Hanging Stars -->
        ${stars}
        ${bgStars}
        
        <!-- Sunflower -->
        ${sunflowerPetals}
        <circle cx="734" cy="60" r="25" fill="#4B2C1B" stroke="#FFA500" stroke-width="2"/>
        <circle cx="734" cy="60" r="15" fill="#2E1B10"/>
        
        <!-- Peacock Feather & Flute -->
        ${peacockFeather}
        ${flute}
      </svg>
    `;
  },
  bg_mvp_02: (primary, secondary) => `
    <!-- Cream Background for Golden Corner Scroll -->
    <svg xmlns="http://www.w3.org/2000/svg" width="794" height="1123" viewBox="0 0 794 1123" fill="none">
      <rect width="794" height="1123" fill="#FAF6F0"/>
    </svg>
  `,
  bg_mvp_03: (primary, secondary) => `
    <!-- Cream Background for Gold Ribbon -->
    <svg xmlns="http://www.w3.org/2000/svg" width="794" height="1123" viewBox="0 0 794 1123" fill="none">
      <rect width="794" height="1123" fill="#FFFDF9"/>
    </svg>
  `,
  bg_mvp_04: (primary, secondary) => `
    <!-- White Background for Purple-Orange Wave -->
    <svg xmlns="http://www.w3.org/2000/svg" width="794" height="1123" viewBox="0 0 794 1123" fill="none">
      <rect width="794" height="1123" fill="#FFFFFF"/>
    </svg>
  `,
  bg_mvp_05: (primary, secondary) => `
    <!-- Warm Ivory Background for Ornate Hindi Card -->
    <svg xmlns="http://www.w3.org/2000/svg" width="794" height="1123" viewBox="0 0 794 1123" fill="none">
      <rect width="794" height="1123" fill="#FFFDF2"/>
    </svg>
  `
};

export const borders = {
  border_mvp_01: (primary, secondary) => `
    <!-- Soft frame outline for Tanvi Bansal style -->
    <svg xmlns="http://www.w3.org/2000/svg" width="794" height="1123" viewBox="0 0 794 1123" fill="none">
      <rect x="15" y="15" width="764" height="1093" rx="4" stroke="#E08FA9" stroke-width="1.5" opacity="0.4"/>
    </svg>
  `,
  border_mvp_02: (primary, secondary) => `
    <!-- Ornate Golden Corner Scroll Border -->
    <svg xmlns="http://www.w3.org/2000/svg" width="794" height="1123" viewBox="0 0 794 1123" fill="none">
      <!-- Inset Gold Frame -->
      <rect x="25" y="25" width="744" height="1073" stroke="#C5A880" stroke-width="2"/>
      <rect x="31" y="31" width="732" height="1061" stroke="#C5A880" stroke-width="0.75" opacity="0.6"/>
      
      <!-- Ornate Gold Corner Scrolls -->
      <g stroke="#C5A880" stroke-width="1.5" fill="none">
        <!-- Top Left -->
        <path d="M25 80 C40 80, 80 40, 80 25 M25 70 C35 70, 70 35, 70 25 M35 35 C45 45, 55 55, 65 65 M25 50 Q50 50 50 25" />
        <circle cx="45" cy="45" r="3" fill="#C5A880"/>
        
        <!-- Top Right -->
        <path d="M769 80 C754 80, 714 40, 714 25 M769 70 C759 70, 724 35, 724 25 M759 35 C749 45, 739 55, 729 65 M769 50 Q744 50 744 25" />
        <circle cx="749" cy="45" r="3" fill="#C5A880"/>
        
        <!-- Bottom Left -->
        <path d="M25 1043 C40 1043, 80 1083, 80 1098 M25 1053 C35 1053, 70 1088, 70 1098 M35 1088 C45 1078, 55 1068, 65 1058 M25 1073 Q50 1073 50 1098" />
        <circle cx="45" cy="1078" r="3" fill="#C5A880"/>
        
        <!-- Bottom Right -->
        <path d="M769 1043 C754 1043, 714 1083, 714 1098 M769 1053 C759 1053, 724 1088, 724 1098 M759 1088 C749 1078, 739 1068, 729 1058 M769 1073 Q744 1073 744 1098" />
        <circle cx="749" cy="1078" r="3" fill="#C5A880"/>
      </g>
    </svg>
  `,
  border_mvp_03: (primary, secondary) => `
    <!-- Simple Gold Bracket Corners -->
    <svg xmlns="http://www.w3.org/2000/svg" width="794" height="1123" viewBox="0 0 794 1123" fill="none">
      <rect x="35" y="35" width="724" height="1053" stroke="#C5A880" stroke-width="1.25" opacity="0.7"/>
      <g stroke="#C5A880" stroke-width="3.5" stroke-linecap="round" fill="none">
        <!-- Top Left Bracket -->
        <path d="M 50 80 L 50 50 L 80 50" />
        <!-- Top Right Bracket -->
        <path d="M 744 80 L 744 50 L 714 50" />
        <!-- Bottom Left Bracket -->
        <path d="M 50 1043 L 50 1073 L 80 1073" />
        <!-- Bottom Right Bracket -->
        <path d="M 744 1043 L 744 1073 L 714 1073" />
      </g>
    </svg>
  `,
  border_mvp_04: (primary, secondary) => `
    <!-- Purple-Orange Wave Border -->
    <svg xmlns="http://www.w3.org/2000/svg" width="794" height="1123" viewBox="0 0 794 1123" fill="none">
      <!-- Outer Purple Wavy Frame -->
      <rect x="30" y="30" width="734" height="1063" stroke="#51256E" stroke-width="2.5" rx="8"/>
      <!-- Inner Orange Frame -->
      <rect x="36" y="36" width="722" height="1051" stroke="#FF8C00" stroke-width="1.25" rx="6"/>
      
      <!-- Purple scroll flourishes in corners -->
      <g fill="none" stroke="#51256E" stroke-width="1.5">
        <!-- Top Left -->
        <path d="M36 60 C46 60, 60 46, 60 36 M36 48 Q48 48 48 36" />
        <!-- Top Right -->
        <path d="M758 60 C748 60, 734 46, 734 36 M758 48 Q748 48 748 36" />
        <!-- Bottom Left -->
        <path d="M36 1063 C46 1063, 60 1077, 60 1087 M36 1075 Q46 1075 46 1087" />
        <!-- Bottom Right -->
        <path d="M758 1063 C748 1063, 734 1077, 734 1087 M758 1075 Q748 1075 748 1087" />
      </g>
    </svg>
  `,
  border_mvp_05: (primary, secondary) => `
    <!-- Heavy Crimson and Gold Subcontinental Border -->
    <svg xmlns="http://www.w3.org/2000/svg" width="794" height="1123" viewBox="0 0 794 1123" fill="none">
      <!-- Heavy Crimson Frame -->
      <rect x="20" y="20" width="754" height="1083" stroke="#7A0016" stroke-width="8"/>
      <!-- Inner Gold Frame -->
      <rect x="28" y="28" width="738" height="1067" stroke="#D4AF37" stroke-width="2"/>
      <!-- Inset Thin Crimson Frame -->
      <rect x="33" y="33" width="728" height="1057" stroke="#7A0016" stroke-width="1"/>
      
      <!-- Gold Corner Flourishes -->
      <g stroke="#D4AF37" stroke-width="1.5" fill="none">
        <path d="M34 65 C45 65, 65 45, 65 34 M34 50 Q50 50 50 34" />
        <path d="M760 65 C749 65, 729 45, 729 34 M760 50 Q744 50 744 34" />
        <path d="M34 1058 C45 1058, 65 1078, 65 1089 M34 1073 Q50 1073 50 1089" />
        <path d="M760 1058 C749 1058, 729 1078, 729 1089 M760 1073 Q744 1073 744 1089" />
      </g>
    </svg>
  `
};

export const headers = {
  // Ganesha header for Template 05
  header_ganesha: (primary, secondary) => `
    <div class="header-container" style="text-align: center; margin-top: 15px; margin-bottom: 15px; color: #7A0016;">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="60" height="60" fill="none" stroke="#7A0016" stroke-width="3" stroke-linecap="round" style="display: block; margin: 0 auto 5px auto;">
        <path d="M45 15 L50 5 L55 15 Z" fill="#7A0016" opacity="0.2"/>
        <path d="M42 15 Q50 17 58 15 M44 19 Q50 21 56 19" />
        <path d="M35 25 Q20 25 25 35 Q30 45 40 40" />
        <path d="M65 25 Q80 25 75 35 Q70 45 60 40" />
        <path d="M40 22 C40 22, 50 18, 60 22" />
        <path d="M47 28 Q50 35 45 45 Q40 55 45 65 Q50 72 55 60 Q57 52 53 45 Q50 38 53 28" fill="#7A0016" opacity="0.15"/>
        <path d="M50 22 L50 28" stroke-width="4" stroke="#7A0016"/>
        <circle cx="50" cy="18" r="2" fill="#7A0016"/>
      </svg>
      <div style="font-size: 20px; font-weight: bold; font-family: 'Rozha One', serif; letter-spacing: 1px;">।। श्री गणेशाय नमः ।।</div>
    </div>
  `,
  header_by_religion: (religion, primary, secondary, compact = false) => {
    if (!religion || religion === 'none') return '';
    
    const size = compact ? 40 : 60;
    const fontSize = compact ? '15px' : '20px';
    const subFontSize = compact ? '12px' : '16px';
    const margin = compact ? '5px auto' : '15px auto';
    const gap = compact ? '2px' : '5px';
    
    if (religion === 'hindu') {
      return `
        <div class="religious-header-container" style="text-align: center; margin: ${margin}; color: ${primary};">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${size}" height="${size}" fill="none" stroke="${primary}" stroke-width="3" stroke-linecap="round" style="display: block; margin: 0 auto ${gap} auto;">
            <path d="M45 15 L50 5 L55 15 Z" fill="${primary}" opacity="0.2"/>
            <path d="M42 15 Q50 17 58 15 M44 19 Q50 21 56 19" />
            <path d="M35 25 Q20 25 25 35 Q30 45 40 40" />
            <path d="M65 25 Q80 25 75 35 Q70 45 60 40" />
            <path d="M40 22 C40 22, 50 18, 60 22" />
            <path d="M47 28 Q50 35 45 45 Q40 55 45 65 Q50 72 55 60 Q57 52 53 45 Q50 38 53 28" fill="${primary}" opacity="0.15"/>
            <path d="M50 22 L50 28" stroke-width="4" stroke="${primary}"/>
            <circle cx="50" cy="18" r="2" fill="${primary}"/>
          </svg>
          <div style="font-size: ${fontSize}; font-weight: bold; font-family: 'Rozha One', 'Mukta', serif; letter-spacing: 1px;">।। श्री गणेशाय नमः ।।</div>
        </div>
      `;
    }
    
    if (religion === 'muslim') {
      return `
        <div class="religious-header-container" style="text-align: center; margin: ${margin}; color: ${primary};">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${size}" height="${size}" fill="none" stroke="${primary}" stroke-width="3" stroke-linecap="round" style="display: block; margin: 0 auto ${gap} auto;">
            <path d="M60 20 C40 20 25 35 25 55 C25 75 40 90 60 90 C45 85 37 72 37 55 C37 38 45 25 60 20 Z" fill="${primary}" opacity="0.15"/>
            <path d="M60 20 C40 20 25 35 25 55 C25 75 40 90 60 90 C45 85 37 72 37 55 C37 38 45 25 60 20 Z" />
            <path d="M65 40 L67 45 L72 45 L68 48 L70 53 L65 50 L60 53 L62 48 L58 45 L63 45 Z" fill="${primary}" />
          </svg>
          <div style="font-size: ${compact ? '18px' : '22px'}; font-weight: bold; font-family: 'Amiri', 'Lora', serif; direction: rtl; letter-spacing: 0.5px;">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ</div>
        </div>
      `;
    }
    
    if (religion === 'sikh') {
      return `
        <div class="religious-header-container" style="text-align: center; margin: ${margin}; color: ${primary};">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${size}" height="${size}" fill="none" stroke="${primary}" stroke-width="3.2" stroke-linecap="round" style="display: block; margin: 0 auto ${gap} auto;">
            <line x1="50" y1="20" x2="50" y2="80" stroke-width="4.5"/>
            <path d="M50 40 L55 45 L50 80 L45 45 Z" fill="${primary}"/>
            <circle cx="50" cy="53" r="18" stroke-width="3"/>
            <path d="M28 72 Q35 48 50 35 M28 72 Q42 58 50 50" />
            <path d="M72 72 Q65 48 50 35 M72 72 Q58 58 50 50" />
          </svg>
          <div style="font-size: ${fontSize}; font-weight: bold; font-family: 'Noto Sans Gurmukhi', sans-serif;">ੴ ਵਾਹਿਗੁਰੂ</div>
        </div>
      `;
    }
    
    if (religion === 'christian') {
      return `
        <div class="religious-header-container" style="text-align: center; margin: ${margin}; color: ${primary};">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${compact ? 35 : 50}" height="${compact ? 35 : 50}" fill="none" stroke="${primary}" stroke-width="3.5" stroke-linecap="round" style="display: block; margin: 0 auto ${gap} auto;">
            <line x1="50" y1="12" x2="50" y2="88" stroke-width="5"/>
            <line x1="26" y1="36" x2="74" y2="36" stroke-width="5"/>
            <circle cx="50" cy="36" r="8" opacity="0.15" fill="${primary}"/>
          </svg>
          <div style="font-size: ${subFontSize}; font-weight: bold; font-family: 'Cinzel', 'Playfair Display', serif; letter-spacing: 2px; text-transform: uppercase;">In Loving Union</div>
        </div>
      `;
    }
    
    if (religion === 'secular') {
      return `
        <div class="religious-header-container" style="text-align: center; margin: ${margin}; color: ${primary};">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${compact ? 35 : 45}" height="${compact ? 35 : 45}" fill="none" stroke="${primary}" stroke-width="2.5" stroke-linecap="round" style="display: block; margin: 0 auto ${gap} auto;">
            <path d="M50 25 C50 25, 42 38, 50 50 C58 38, 50 25, 50 25 Z" fill="${primary}" opacity="0.15"/>
            <path d="M50 25 C50 25, 42 38, 50 50 C58 38, 50 25, 50 25 Z" />
            <path d="M50 50 C50 50, 42 62, 50 75 C58 62, 50 50, 50 50 Z" fill="${primary}" opacity="0.15"/>
            <path d="M50 50 C50 50, 42 62, 50 75 C58 62, 50 50, 50 50 Z" />
            <path d="M25 50 C25 50, 38 42, 50 50 C38 58, 25 50, 25 50 Z" fill="${primary}" opacity="0.15"/>
            <path d="M25 50 C25 50, 38 42, 50 50 C38 58, 25 50, 25 50 Z" />
            <path d="M50 50 C50 50, 62 42, 75 50 C62 58, 50 50, 50 50 Z" fill="${primary}" opacity="0.15"/>
            <path d="M50 50 C50 50, 62 42, 75 50 C62 58, 50 50, 50 50 Z" />
            <circle cx="50" cy="50" r="3" fill="${primary}"/>
          </svg>
          <div style="font-size: ${subFontSize}; font-weight: bold; font-family: 'Rozha One', 'Mukta', serif; letter-spacing: 2px;">शुभ विवाह</div>
        </div>
      `;
    }
    
    return '';
  }
};

export const ornaments = {
  divider: (primary, secondary) => `
    <svg width="100%" height="16" viewBox="0 0 300 16" fill="none" style="display: block; margin: 10px auto;" preserveAspectRatio="xMidYMid meet">
      <line x1="0" y1="8" x2="135" y2="8" stroke="${secondary}" stroke-width="0.75" opacity="0.6"/>
      <line x1="165" y1="8" x2="300" y2="8" stroke="${secondary}" stroke-width="0.75" opacity="0.6"/>
      <circle cx="150" cy="8" r="4" fill="${primary}"/>
    </svg>
  `,
  sectionDivider: (primary, secondary) => `
    <svg width="100%" height="8" viewBox="0 0 400 8" fill="none" style="display: block; margin: 6px 0;" preserveAspectRatio="none">
      <line x1="0" y1="4" x2="400" y2="4" stroke="${primary}" stroke-width="1.5" opacity="0.8"/>
    </svg>
  `,
  goldBranch: (color) => `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="180" height="180" fill="none" stroke="${color || '#C5A880'}" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">
      <path d="M190 190 C 130 180, 80 120, 70 50 M190 190 C 180 130, 120 80, 50 70" opacity="0.4"/>
      <path d="M140 155 Q 115 145 110 125 Q 135 135 140 155 Z" fill="${color || '#C5A880'}" opacity="0.1"/>
      <path d="M155 140 Q 145 115 125 110 Q 135 135 155 140 Z" fill="${color || '#C5A880'}" opacity="0.1"/>
      <circle cx="180" cy="180" r="2" fill="${color || '#C5A880'}"/>
    </svg>
  `
};

export const icons = {
  phone: (color) => `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" style="vertical-align: middle; margin-right: 4px;"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>`,
  email: (color) => `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" style="vertical-align: middle; margin-right: 4px;"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`,
  address: (color) => `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" style="vertical-align: middle; margin-right: 4px;"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`
};
