// Rendering Engine (MVP Replica Edition)
// Combines templates, user data, and dynamic assets to produce high-fidelity PDF and PNG preview outputs.

import fs from 'fs';
import path from 'path';
import puppeteer from 'puppeteer';
import { backgrounds, borders, headers, ornaments, icons } from './assets/svg-assets.js';
import { validateLayout } from './validation-layer.js';

// Load color system
const colorSystemPath = path.resolve('backend/assets/color-system.json');
const colorSystem = JSON.parse(fs.readFileSync(colorSystemPath, 'utf8'));

// Helper to load template manifest
function loadManifest(templateId) {
  const manifestPath = path.resolve(`backend/template-manifest/${templateId}.json`);
  if (!fs.existsSync(manifestPath)) {
    throw new Error(`Template manifest for ${templateId} not found.`);
  }
  return JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
}

// Generate self-contained HTML string for a biodata
export function compileHtml(userData, templateId, variation = 'default', overrides = {}) {
  const manifest = loadManifest(templateId);
  
  // Resolve colors based on template and variation
  let colors = { ...colorSystem[templateId] };
  if (variation === 'premium-gold') {
    colors.secondary = '#D4AF37'; // Gold
    colors.primary = '#1C1C1C'; // Charcoal Black
    colors.accent = '#D4AF37';
    colors.border = '#D4AF37';
  } else if (variation === 'royal-accent') {
    colors.primary = '#A30000'; // Deep Ceremonial Red
    colors.secondary = '#C5A880'; // Creamy Gold
  }

  // Apply custom color overrides if provided
  if (overrides.colorTheme) {
    colors.primary = overrides.colorTheme.primary || colors.primary;
    colors.secondary = overrides.colorTheme.secondary || colors.secondary;
    colors.accent = overrides.colorTheme.accent || colors.accent;
    colors.border = overrides.colorTheme.border || colors.border;
  }

  // Resolve SVG elements
  const bgSvg = backgrounds[manifest.assets.background](colors.primary, colors.secondary);
  const borderSvg = borders[manifest.assets.border](colors.primary, colors.secondary);
  
  // Google Fonts imports matching font-spec
  const fontSpecLink = `<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=Great+Vibes&family=Inter:wght@300;400;500;600;700&family=Lora:ital,wght@0,400;0,500;1,400&family=Mukta:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=Rozha+One&family=Amiri:ital,wght@0,400;0,700;1,400&family=Noto+Sans+Gurmukhi:wght@400;700&display=swap" rel="stylesheet">`;

  // Font scaling override
  const fontScaleVal = overrides.fontScale ? `${overrides.fontScale}px` : '13px';

  // --- RENDER PATH 1: TEMPLATE 01 (TANVI BANSAL STYLE) ---
  if (templateId === 'template_01') {
    const religion = overrides.religion || 'hindu';
    let leftSymbol = 'ॐ';
    let rightSymbol = '卐';
    if (religion === 'muslim') {
      leftSymbol = '✦';
      rightSymbol = '✦';
    } else if (religion === 'sikh') {
      leftSymbol = 'ੴ';
      rightSymbol = '☬';
    } else if (religion === 'christian') {
      leftSymbol = '✝';
      rightSymbol = '✝';
    } else if (religion === 'secular' || religion === 'none') {
      leftSymbol = '✦';
      rightSymbol = '✦';
    }

    let leftOverviewFieldsHtml = '';
    let leftBeliefsFieldsHtml = '';
    let expectationsText = '';
    let rightBasicFieldsHtml = '';
    let rightFamilyFieldsHtml = '';

    const overviewKeys = ['degree', 'education', 'profession', 'job', 'diet', 'body', 'siblings', 'living', 'occupation'];
    const beliefsKeys = ['religion', 'caste', 'gotra', 'rashi', 'mangalik', 'star', 'belief'];
    const expectationsKeys = ['expectation', 'partner', 'hobbi', 'hobbies'];
    const familyKeys = ['father', 'mother', 'brother', 'sister', 'family'];

    let nameValue = userData.name || 'Candidate Name';

    userData.sections.forEach(sec => {
      sec.fields.forEach(f => {
        const keyLower = f.key.toLowerCase();
        if (keyLower === 'name') {
          nameValue = f.value;
          return;
        }

        if (expectationsKeys.some(k => keyLower.includes(k))) {
          expectationsText = f.value;
        } else if (overviewKeys.some(k => keyLower.includes(k))) {
          leftOverviewFieldsHtml += `
            <div class="tanvi-detail-item">
              <span class="tanvi-bullet">•</span>
              <span class="tanvi-label">${f.key}:</span>
              <span class="tanvi-value">${f.value}</span>
            </div>
          `;
        } else if (beliefsKeys.some(k => keyLower.includes(k))) {
          leftBeliefsFieldsHtml += `
            <div class="tanvi-detail-item">
              <span class="tanvi-bullet">•</span>
              <span class="tanvi-label">${f.key}:</span>
              <span class="tanvi-value">${f.value}</span>
            </div>
          `;
        } else if (familyKeys.some(k => keyLower.includes(k)) || sec.id === 'family') {
          rightFamilyFieldsHtml += `
            <div class="tanvi-right-detail-item">
              <span class="tanvi-bullet">•</span>
              <span class="tanvi-label">${f.key}:</span>
              <span class="tanvi-value">${f.value}</span>
            </div>
          `;
        } else {
          rightBasicFieldsHtml += `
            <div class="tanvi-right-basic-item">
              <span class="tanvi-basic-label">${f.key}:</span>
              <span class="tanvi-basic-value">${f.value}</span>
            </div>
          `;
        }
      });
    });

    // Fallbacks if lists are empty to keep layout balanced
    if (!leftOverviewFieldsHtml) {
      leftOverviewFieldsHtml = `
        <div class="tanvi-detail-item"><span class="tanvi-bullet">•</span><span class="tanvi-label">Education:</span><span class="tanvi-value">B.Tech</span></div>
        <div class="tanvi-detail-item"><span class="tanvi-bullet">•</span><span class="tanvi-label">Diet:</span><span class="tanvi-value">Vegetarian</span></div>
      `;
    }
    if (!leftBeliefsFieldsHtml) {
      leftBeliefsFieldsHtml = `
        <div class="tanvi-detail-item"><span class="tanvi-bullet">•</span><span class="tanvi-label">Gotra:</span><span class="tanvi-value">Kashyap</span></div>
        <div class="tanvi-detail-item"><span class="tanvi-bullet">•</span><span class="tanvi-label">Mangalik:</span><span class="tanvi-value">No</span></div>
      `;
    }
    if (!expectationsText) {
      expectationsText = 'Looking for a well-educated, respectful, and understanding partner who values family relationships and shares modern yet traditional outlooks.';
    }

    const photoHtml = userData.photo ? `
      <div class="tanvi-photo-container">
        <img class="tanvi-photo-img" src="${userData.photo}" alt="Profile Image" />
      </div>
    ` : '';

    return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  ${fontSpecLink}
  <style>
    * { box-sizing: border-box; }
    body, html {
      margin: 0; padding: 0;
      width: 794px; height: 1123px;
      background: #FFFFFF; overflow: hidden;
      font-size: ${fontScaleVal};
    }
    .tanvi-page-wrapper {
      position: relative;
      width: 794px; height: 1123px;
      padding: 30px 40px;
      display: flex; flex-direction: column;
      justify-content: flex-start; overflow: hidden;
    }
    .tanvi-svg-background, .tanvi-svg-border {
      position: absolute; top: 0; left: 0;
      width: 794px; height: 1123px; pointer-events: none;
    }
    .tanvi-svg-background { z-index: -2; }
    .tanvi-svg-border { z-index: -1; }
    .tanvi-svg-background svg, .tanvi-svg-border svg { display: block; }
    
    .tanvi-photo-container {
      width: 145px; height: 145px;
      border-radius: 50%; border: 5px solid #FFFFFF;
      outline: 1.5px solid #E08FA9;
      box-shadow: 0 4px 12px rgba(224, 143, 169, 0.35);
      margin: 0 auto 12px auto; overflow: hidden;
      z-index: 10; flex-shrink: 0;
    }
    .tanvi-photo-img { width: 100%; height: 100%; object-fit: cover; }
    
    .tanvi-main-layout { display: flex; flex: 1; width: 100%; gap: 24px; z-index: 5; }
    
    .tanvi-left-panel {
      width: 235px; background: rgba(245, 218, 226, 0.55);
      border-radius: 12px; border: 1.5px solid rgba(224, 143, 169, 0.35);
      padding: 16px 14px; display: flex; flex-direction: column; gap: 16px;
    }
    .tanvi-left-section { display: flex; flex-direction: column; }
    .tanvi-left-title {
      font-family: 'Playfair Display', serif; font-size: 13px; font-weight: 700;
      color: #FFFFFF; background: #E08FA9;
      padding: 5px 8px; border-radius: 4px;
      margin: 0 0 10px 0; letter-spacing: 1.5px;
    }
    .tanvi-left-fields { display: flex; flex-direction: column; gap: 6px; }
    .tanvi-detail-item { display: flex; align-items: flex-start; font-size: 11px; line-height: 1.4; color: #4A2C35; }
    .tanvi-bullet { color: #A34864; margin-right: 6px; font-weight: bold; }
    .tanvi-label { font-weight: bold; margin-right: 4px; flex-shrink: 0; }
    .tanvi-value { word-break: break-word; }
    .tanvi-expectations-text { font-size: 11px; line-height: 1.5; color: #4A2C35; font-style: italic; margin: 0; }
    
    .tanvi-right-panel { flex: 1; display: flex; flex-direction: column; justify-content: flex-start; }
    .tanvi-name-title {
      font-family: 'Great Vibes', cursive; font-size: 38px; color: #A34864;
      margin: 0 0 14px 0; text-align: center; font-weight: 500;
    }
    .tanvi-right-basic-grid { display: grid; grid-template-columns: 1fr; gap: 8px; margin-bottom: 20px; }
    .tanvi-right-basic-item { display: flex; font-size: 12px; border-bottom: 1.25px dotted #E5C5D0; padding-bottom: 5px; }
    .tanvi-basic-label { font-weight: bold; color: #734252; margin-right: 6px; width: 130px; flex-shrink: 0; }
    .tanvi-basic-value { color: #1F2327; word-break: break-word; }
    
    .tanvi-family-section { display: flex; flex-direction: column; }
    .tanvi-right-section-title {
      font-family: 'Playfair Display', serif; font-size: 14px; font-weight: 700;
      color: #A34864; border-bottom: 2px solid #E08FA9;
      padding-bottom: 5px; margin: 0 0 10px 0; letter-spacing: 1.5px;
    }
    .tanvi-right-fields { display: flex; flex-direction: column; gap: 7px; }
    .tanvi-right-detail-item { display: flex; align-items: flex-start; font-size: 11px; color: #1F2327; }
  </style>
</head>
<body>
  <div class="tanvi-page-wrapper">
    <div class="tanvi-svg-background">${bgSvg}</div>
    <div class="tanvi-svg-border">${borderSvg}</div>
    
    ${photoHtml}
    
    <div class="tanvi-main-layout">
      <!-- Left Panel -->
      <div class="tanvi-left-panel">
        <div class="tanvi-left-section">
          <h3 class="tanvi-left-title">${leftSymbol} OVERVIEW</h3>
          <div class="tanvi-left-fields">${leftOverviewFieldsHtml}</div>
        </div>
        
        <div class="tanvi-left-section">
          <h3 class="tanvi-left-title">${leftSymbol} BELIEFS</h3>
          <div class="tanvi-left-fields">${leftBeliefsFieldsHtml}</div>
        </div>
        
        <div class="tanvi-left-section">
          <h3 class="tanvi-left-title">${leftSymbol} EXPECTATIONS</h3>
          <p class="tanvi-expectations-text">${expectationsText}</p>
        </div>
      </div>
      
      <!-- Right Panel -->
      <div class="tanvi-right-panel">
        <h1 class="tanvi-name-title">${nameValue}</h1>
        <div class="tanvi-right-basic-grid">${rightBasicFieldsHtml}</div>
        
        <div class="tanvi-family-section">
          <h3 class="tanvi-right-section-title">${rightSymbol} FAMILY DETAILS</h3>
          <div class="tanvi-right-fields">${rightFamilyFieldsHtml}</div>
        </div>
      </div>
    </div>
  </div>
</body>
</html>
    `;
  }

  // --- RENDER PATH 2, 3, 4, 5 (STANDARD DOUBLE COLUMN WITH ADAPTING THEMES) ---
  let nameValue = userData.name || 'Candidate Name';
  let subtitleValue = userData.subtitle || 'Biodata';

  let rightPhotoHtml = '';
  if (userData.photo) {
    let photoClass = 'mvp-photo-rect';
    if (templateId === 'template_05') {
      photoClass = 'mvp-photo-gold-frame';
    }
    rightPhotoHtml = `
      <div class="${photoClass}">
        <img class="mvp-photo-img" src="${userData.photo}" alt="Profile Image" />
      </div>
    `;
  }

  // Split personal details (first section) next to photo
  let firstSection = userData.sections[0];
  let firstSectionHtml = '';
  if (firstSection) {
    let fieldsHtml = '';
    firstSection.fields.forEach(f => {
      if (f.key.toLowerCase() === 'name') {
        nameValue = f.value;
        return;
      }
      fieldsHtml += `
        <div class="mvp-detail-item">
          <span class="mvp-detail-label">${f.key}</span>
          <span class="mvp-detail-separator">:</span>
          <span class="mvp-detail-value">${f.value}</span>
        </div>
      `;
    });
    
    firstSectionHtml = `
      <div class="mvp-section-container">
        <div class="mvp-section-header">
          <h3 class="mvp-section-title">${firstSection.title}</h3>
        </div>
        <div class="mvp-first-section-flex">
          <div class="mvp-first-section-left">
            ${fieldsHtml}
          </div>
          <div class="mvp-first-section-right">
            ${rightPhotoHtml}
          </div>
        </div>
      </div>
    `;
  }

  // Remaining sections flow full-width
  let restSectionsHtml = '';
  userData.sections.slice(1).forEach(sec => {
    if (!sec.fields || sec.fields.length === 0) return;
    
    let fieldsHtml = '';
    const isTwoColGrid = sec.fields.length > 4;
    sec.fields.forEach(f => {
      fieldsHtml += `
        <div class="mvp-detail-item">
          <span class="mvp-detail-label">${f.key}</span>
          <span class="mvp-detail-separator">:</span>
          <span class="mvp-detail-value">${f.value}</span>
        </div>
      `;
    });
    
    restSectionsHtml += `
      <div class="mvp-section-container">
        <div class="mvp-section-header">
          <h3 class="mvp-section-title">${sec.title}</h3>
        </div>
        <div class="mvp-section-grid ${isTwoColGrid ? 'grid-2-col' : ''}">
          ${fieldsHtml}
        </div>
      </div>
    `;
  });

  // Dynamic header based on religion
  const religion = overrides.religion || 'hindu';
  const religiousHeaderHtml = headers.header_by_religion(religion, colors.primary, colors.secondary, templateId !== 'template_05');

  // Watermark for Template 05
  let template05Watermark = '';
  if (templateId === 'template_05') {
    template05Watermark = `
      <div class="gold-branch-watermark">
        ${ornaments.goldBranch('#C5A880')}
      </div>
    `;
  }

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  ${fontSpecLink}
  <style>
    * { box-sizing: border-box; }
    body, html {
      margin: 0; padding: 0;
      width: 794px; height: 1123px;
      background: #FFFFFF; overflow: hidden;
      font-size: ${fontScaleVal};
    }
    .mvp-page-container {
      position: relative;
      width: 794px; height: 1123px;
      padding: ${manifest.spacing.padding};
      display: flex; flex-direction: column;
      justify-content: flex-start; z-index: 1;
    }
    .svg-background, .svg-border {
      position: absolute; top: 0; left: 0;
      width: 794px; height: 1123px; pointer-events: none;
    }
    .svg-background { z-index: -2; }
    .svg-border { z-index: -1; }
    .svg-background svg, .svg-border svg { display: block; }
    
    .gold-branch-watermark {
      position: absolute; bottom: 35px; right: 35px;
      width: 180px; height: 180px; z-index: 0; opacity: 0.14; pointer-events: none;
    }

    /* --- TYPOGRAPHY PRESETS BY TEMPLATE --- */
    
    /* Template 02: Golden Corner Scroll */
    .template-02-header {
      text-align: center; margin-bottom: 25px;
    }
    .template-02-name {
      font-family: 'Cinzel', serif; font-size: 26px; font-weight: 700;
      color: #A37F55; margin: 0; letter-spacing: 2px;
    }
    .template-02-subtitle {
      font-family: 'Cinzel', serif; font-size: 11px; font-weight: 600;
      color: #A37F55; opacity: 0.8; margin-top: 4px; letter-spacing: 3px; text-transform: uppercase;
    }

    /* Template 03: Gold Ribbon Cream */
    .template-03-header {
      text-align: center; margin-bottom: 25px;
    }
    .template-03-name {
      font-family: 'Cinzel', serif; font-size: 26px; font-weight: 700;
      color: #8C6F4B; margin: 0; letter-spacing: 1.5px;
    }
    .template-03-subtitle {
      font-family: 'Cinzel', serif; font-size: 11px; font-weight: 600;
      color: #8C6F4B; opacity: 0.75; margin-top: 4px; letter-spacing: 3px; text-transform: uppercase;
    }

    /* Template 04: Purple-Orange Wave */
    .template-04-header {
      text-align: center; margin-bottom: 25px;
    }
    .template-04-name {
      font-family: 'Playfair Display', serif; font-size: 28px; font-weight: 700;
      color: #51256E; margin: 0; letter-spacing: 0.5px;
    }
    .template-04-subtitle {
      font-family: 'Inter', sans-serif; font-size: 11px; font-weight: 700;
      color: #FF8C00; margin-top: 5px; letter-spacing: 3px; text-transform: uppercase;
    }

    /* Template 05: Ornate Hindi Ganesha */
    .template-05-header {
      text-align: center; margin-bottom: 10px;
    }
    .template-05-name {
      font-family: 'Rozha One', serif; font-size: 34px; font-weight: bold;
      color: #7A0016; margin: 0 0 8px 0; letter-spacing: 1px;
    }
    .template-05-title {
      font-family: 'Rozha One', serif; font-size: 28px; font-weight: bold;
      color: #7A0016; margin: 0 0 5px 0; letter-spacing: 2px;
    }

    /* --- SECTION HEADERS PRESETS BY TEMPLATE --- */
    
    /* Template 02: Simple Gold Line Title */
    .template_02 .mvp-section-header {
      border-bottom: 1.5px solid #C5A880; padding-bottom: 5px; margin-bottom: 12px;
    }
    .template_02 .mvp-section-title {
      font-family: 'Cinzel', serif; font-size: 14px; font-weight: 700;
      color: #A37F55; margin: 0; letter-spacing: 1px; text-transform: uppercase;
    }

    /* Template 03: Solid Gold Ribbon */
    .template_03 .mvp-section-header {
      background: #C5A880; border-radius: 4px; padding: 6px 12px; margin-bottom: 12px; text-align: center;
    }
    .template_03 .mvp-section-title {
      font-family: 'Cinzel', serif; font-size: 13px; font-weight: 700;
      color: #FFFFFF; margin: 0; letter-spacing: 1.5px; text-transform: uppercase;
    }

    /* Template 04: Purple-Orange Horizontal Ribbon */
    .template_04 .mvp-section-header {
      background: #51256E; border-left: 5px solid #FF8C00; border-radius: 2px; padding: 6px 12px; margin-bottom: 12px;
    }
    .template_04 .mvp-section-title {
      font-family: 'Inter', sans-serif; font-size: 12px; font-weight: 700;
      color: #FFFFFF; margin: 0; letter-spacing: 1.5px; text-transform: uppercase;
    }

    /* Template 05: Crimson pointed banner with gold ends */
    .template_05 .mvp-section-header {
      background: #7A0016; border-left: 4px solid #D4AF37; border-right: 4px solid #D4AF37;
      border-radius: 4px; padding: 6px 12px; margin-bottom: 12px; text-align: center;
    }
    .template_05 .mvp-section-title {
      font-family: 'Rozha One', serif; font-size: 13px; font-weight: 500;
      color: #FFFFFF; margin: 0; letter-spacing: 1px;
    }

    /* --- FLEX SPLIT AND PHOTO FRAMES --- */
    .mvp-section-container {
      margin-bottom: ${manifest.spacing.sectionGap}; z-index: 2; width: 100%;
    }
    .mvp-section-container:last-of-type { margin-bottom: 0; }

    .mvp-first-section-flex { display: flex; width: 100%; gap: 20px; align-items: flex-start; }
    .mvp-first-section-left { flex: 1; display: flex; flex-direction: column; gap: ${manifest.spacing.itemGap}; }
    .mvp-first-section-right { width: 190px; flex-shrink: 0; display: flex; justify-content: center; }

    .mvp-section-grid { display: flex; flex-direction: column; gap: ${manifest.spacing.itemGap}; width: 100%; }
    .mvp-section-grid.grid-2-col { display: grid; grid-template-columns: 1fr 1fr; row-gap: ${manifest.spacing.itemGap}; column-gap: 24px; }

    .mvp-detail-item { display: flex; align-items: flex-start; font-size: 12px; line-height: 1.4; }
    .mvp-detail-label { width: 130px; font-weight: 700; color: #555555; flex-shrink: 0; }
    .grid-2-col .mvp-detail-label { width: 90px; }
    
    /* Customize labels by theme */
    .template_02 .mvp-detail-label { color: #5C5549; font-family: 'Lora', serif; }
    .template_02 .mvp-detail-value { color: #2C2924; font-family: 'Lora', serif; }
    
    .template_03 .mvp-detail-label { color: #524F4A; font-family: 'Lora', serif; }
    .template_03 .mvp-detail-value { color: #242220; font-family: 'Lora', serif; }
    
    .template_04 .mvp-detail-label { color: #4A4A4A; font-family: 'Inter', sans-serif; font-size: 11px; }
    .template_04 .mvp-detail-value { color: #1A1A1A; font-family: 'Inter', sans-serif; font-size: 11px; }
    
    .template_05 .mvp-detail-label { color: #7A0016; font-family: 'Mukta', sans-serif; font-weight: bold; width: 110px; }
    .template_05 .mvp-detail-value { color: #2B1619; font-family: 'Mukta', sans-serif; }

    .mvp-detail-separator { width: 15px; color: #999; flex-shrink: 0; text-align: center; }
    .mvp-detail-value { flex: 1; word-break: break-word; color: #2C2C2C; }

    /* Photo Treatment Styles */
    .mvp-photo-rect {
      width: 170px; height: 215px;
      border: 1.5px solid #C5A880; border-radius: 8px;
      overflow: hidden; background: #FFFFFF;
      box-shadow: 0 4px 10px rgba(0,0,0,0.06); padding: 4px;
    }
    .mvp-photo-gold-frame {
      width: 180px; height: 230px;
      border: 3.5px double #D4AF37; border-radius: 12px;
      outline: 2px solid #7A0016; outline-offset: -7px;
      overflow: hidden; background: #FFFFFF;
      box-shadow: 0 4px 12px rgba(122,0,22,0.12); padding: 7px;
    }
    .mvp-photo-img { width: 100%; height: 100%; object-fit: cover; border-radius: 4px; }
  </style>
</head>
<body>
  <div class="mvp-page-container template_${templateId}">
    <div class="svg-background">${bgSvg}</div>
    <div class="svg-border">${borderSvg}</div>
    
    ${template05Watermark}

    <!-- Header Block -->
    <div class="template-${templateId.replace('_', '-')}-header">
      ${religiousHeaderHtml}
      ${templateId === 'template_05' ? `
        <h1 class="template-05-title">BIODATA</h1>
      ` : `
        <h1 class="template-${templateId.replace('_', '-')}-name">${nameValue}</h1>
        <div class="template-${templateId.replace('_', '-')}-subtitle">${subtitleValue}</div>
      `}
    </div>

    <!-- Info Layout -->
    ${firstSectionHtml}
    ${restSectionsHtml}

  </div>
</body>
</html>
  `;
}

// Render PDF or PNG using Puppeteer
export async function renderBiodata(userData, templateId, format = 'pdf', variation = 'default', overrides = {}) {
  const htmlContent = compileHtml(userData, templateId, variation, overrides);
  
  // Launch Puppeteer headless browser
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  try {
    const page = await browser.newPage();
    
    // Set viewport to match A4 resolution
    await page.setViewport({
      width: 794,
      height: 1123,
      deviceScaleFactor: 2
    });

    // Load HTML content
    await page.setContent(htmlContent, { waitUntil: 'networkidle0' });

    // Run Validation Layer
    const validation = await validateLayout(page);
    if (!validation.isValid) {
      console.warn("Layout validation warnings:", validation.errors);
    }

    let buffer;
    if (format === 'pdf') {
      // Print to A4 PDF
      buffer = await page.pdf({
        width: '794px',
        height: '1123px',
        printBackground: true,
        margin: { top: 0, right: 0, bottom: 0, left: 0 }
      });
    } else {
      // Capture PNG screenshot
      buffer = await page.screenshot({
        type: 'png',
        fullPage: false,
        clip: { x: 0, y: 0, width: 794, height: 1123 }
      });
    }

    return {
      buffer,
      validation
    };

  } finally {
    await browser.close();
  }
}
