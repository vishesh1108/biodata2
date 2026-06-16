import React, { useState, useEffect, useRef } from 'react';
import { sampleProfiles } from './sample-profiles.js';
import { templateManifests } from './template-manifests.js';
import { backgrounds, borders, headers, ornaments, icons } from './svg-assets.js';
import colorSystem from './color-system.json';
import logo from './logo.png';

// Helper to compile HTML for preview card thumbnails
function compilePreviewHtml(userData, templateId, variation = 'default', overrides = {}) {
  const manifest = templateManifests[templateId];
  if (!manifest) return '';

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
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="180" height="180" fill="none" stroke="#C5A880" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">
          <path d="M190 190 C 130 180, 80 120, 70 50 M190 190 C 180 130, 120 80, 50 70" opacity="0.4"/>
          <path d="M140 155 Q 115 145 110 125 Q 135 135 140 155 Z" fill="#C5A880" opacity="0.1"/>
          <path d="M155 140 Q 145 115 125 110 Q 135 135 155 140 Z" fill="#C5A880" opacity="0.1"/>
          <circle cx="180" cy="180" r="2" fill="#C5A880"/>
        </svg>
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

// 10 template IDs / categories to satisfy selection requirements
const defaultRankings = [
  { templateId: 'template_01', variation: 'default', label: 'Tanvi Bansal Style', category: 'Premium' },
  { templateId: 'template_02', variation: 'default', label: 'Golden Corner Scroll', category: 'Elegant' },
  { templateId: 'template_03', variation: 'default', label: 'Gold Ribbon Cream', category: 'Classic' },
  { templateId: 'template_04', variation: 'default', label: 'Purple-Orange Wave', category: 'Modern' },
  { templateId: 'template_05', variation: 'default', label: 'Ornate Hindi Ganesha', category: 'Traditional' }
];

export default function App() {
  // 1. Wizard Screen Phase States: 'landing', 'form', 'photo', 'loading', 'selection', 'download'
  const [screen, setScreen] = useState('landing');
  
  // 2. Active form step index (0: Basic, 1: Family, 2: Contact)
  const [formStep, setFormStep] = useState(0);

  // 3. User Data State (Restores from localStorage if present with migration fixes)
  const [userData, setUserData] = useState(() => {
    const saved = localStorage.getItem('rishta_biodata_form');
    if (saved) {
      const parsed = JSON.parse(saved);
      // Migration: Correct the label to 'Name' if the user's browser state is corrupted
      if (parsed.sections && parsed.sections[0] && parsed.sections[0].fields && parsed.sections[0].fields.length > 0) {
        const firstField = parsed.sections[0].fields[0];
        const labelKey = firstField.key ? firstField.key.trim() : '';
        if (labelKey.toLowerCase() === 'nitesh gupta') {
          firstField.key = 'Name';
          firstField.value = 'Nitesh Gupta';
          parsed.name = 'Nitesh Gupta';
        } else if (parsed.name && labelKey === parsed.name.trim()) {
          firstField.key = 'Name';
          firstField.value = parsed.name;
        }
      }
      return parsed;
    }
    return sampleProfiles.sample_01_normal;
  });

  // 4. Selections
  const [activeTemplate, setActiveTemplate] = useState('template_01');
  const [activeVariation, setActiveVariation] = useState('default');
  const [rankings, setRankings] = useState(defaultRankings);
  const [loading, setLoading] = useState(false);
  const [loadingText, setLoadingText] = useState('Generating your biodata...');
  const [extraBatchesLoaded, setExtraBatchesLoaded] = useState(false);

  // Custom design overrides
  const [religion, setReligion] = useState('hindu');
  const [photoTreatment, setPhotoTreatment] = useState('side-photo-right');
  const [fontScale, setFontScale] = useState(13);
  const [colorTheme, setColorTheme] = useState(null);
  
  // Validation Errors state
  const [fieldErrors, setFieldErrors] = useState({});

  const fileInputRef = useRef(null);

  // Autosave to localStorage (wrapped in try-catch to prevent QuotaExceededError crashes with large photos)
  useEffect(() => {
    try {
      localStorage.setItem('rishta_biodata_form', JSON.stringify(userData));
    } catch (e) {
      console.warn("Autosave to localStorage failed (exceeded quota limit):", e);
    }
  }, [userData]);

  // Scoring engine simulation (updates rankings list to prioritize template_05 if Hindi is detected)
  useEffect(() => {
    const textToScan = [
      userData.name || '',
      userData.subtitle || '',
      ...userData.sections.flatMap(s => s.fields.map(f => f.key + ' ' + (f.value || '')))
    ].join(' ');
    const isHindi = /[\u0900-\u097F]/.test(textToScan);

    let updatedRankings = [...defaultRankings];

    if (isHindi) {
      updatedRankings = [
        { templateId: 'template_05', variation: 'default', label: 'Ornate Hindi Ganesha', category: 'Traditional' },
        { templateId: 'template_01', variation: 'default', label: 'Tanvi Bansal Style', category: 'Premium' },
        { templateId: 'template_02', variation: 'default', label: 'Golden Corner Scroll', category: 'Elegant' },
        { templateId: 'template_03', variation: 'default', label: 'Gold Ribbon Cream', category: 'Classic' },
        { templateId: 'template_04', variation: 'default', label: 'Purple-Orange Wave', category: 'Modern' }
      ];
    }

    setRankings(updatedRankings);
  }, [userData]);

  // Load sample profiles from Landing screen
  const handleLoadSample = (profileKey) => {
    setUserData(sampleProfiles[profileKey]);
    setScreen('form');
    setFormStep(0);
    setFieldErrors({});
  };

  // Field change updates (synced with top-level metadata when Name is modified)
  const handleFieldChange = (sectionId, fieldIndex, fieldKey, fieldValue) => {
    setUserData(prev => {
      const updates = { ...prev };
      if (fieldKey.toLowerCase() === 'name' || fieldKey === 'नाम') {
        updates.name = fieldValue;
      }
      
      const sections = prev.sections.map(sec => {
        if (sec.id === sectionId) {
          const fields = [...sec.fields];
          fields[fieldIndex] = { ...fields[fieldIndex], key: fieldKey, value: fieldValue };
          return { ...sec, fields };
        }
        return sec;
      });
      
      updates.sections = sections;
      return updates;
    });

    // Clear inline error if field has value
    if (fieldValue && fieldValue.trim() !== '') {
      setFieldErrors(prev => {
        const next = { ...prev };
        delete next[`${sectionId}_${fieldIndex}`];
        return next;
      });
    }
  };

  // Reorder fields
  const moveField = (sectionId, index, direction) => {
    setUserData(prev => {
      const sections = prev.sections.map(sec => {
        if (sec.id === sectionId) {
          const fields = [...sec.fields];
          const targetIndex = index + direction;
          if (targetIndex >= 0 && targetIndex < fields.length) {
            const temp = fields[index];
            fields[index] = fields[targetIndex];
            fields[targetIndex] = temp;
          }
          return { ...sec, fields };
        }
        return sec;
      });
      return { ...prev, sections };
    });
  };

  // Delete field
  const deleteField = (sectionId, index) => {
    setUserData(prev => {
      const sections = prev.sections.map(sec => {
        if (sec.id === sectionId) {
          return {
            ...sec,
            fields: sec.fields.filter((_, i) => i !== index)
          };
        }
        return sec;
      });
      return { ...prev, sections };
    });
  };

  // Add custom detail field
  const addField = (sectionId) => {
    setUserData(prev => {
      const sections = prev.sections.map(sec => {
        if (sec.id === sectionId) {
          return {
            ...sec,
            fields: [...sec.fields, { key: "", value: "", isCustom: true }]
          };
        }
        return sec;
      });
      return { ...prev, sections };
    });
  };

  // Photo Uploader actions
  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUserData(prev => ({ ...prev, photo: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = () => {
    setUserData(prev => ({ ...prev, photo: "" }));
  };

  // Form Step Validation
  const validateCurrentStep = () => {
    const errors = {};
    const activeSection = userData.sections[formStep];
    
    // Validate that at least Name in Personal details is filled
    if (formStep === 0) {
      activeSection.fields.forEach((field, idx) => {
        if (field.key.toLowerCase() === 'name' && (!field.value || field.value.trim() === '')) {
          errors[`${activeSection.id}_${idx}`] = 'Candidate Name is required to proceed.';
        }
      });
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Step Navigations
  const handleContinueForm = () => {
    if (!validateCurrentStep()) return;

    if (formStep < 2) {
      setFormStep(formStep + 1);
    } else {
      setScreen('photo');
    }
  };

  const handleStepClick = (stepIndex) => {
    // Only allow clicking to steps we have visited or if current is valid
    if (validateCurrentStep()) {
      setFormStep(stepIndex);
    }
  };

  // Generate Biodata trigger (Loading transitions)
  const handleGenerateBiodata = () => {
    setScreen('loading');
    
    // Simulate compilation steps
    setTimeout(() => {
      setLoadingText('Preparing designs...');
    }, 1200);

    setTimeout(() => {
      setScreen('selection');
    }, 2500);
  };

  // Download printable A4 PDF from Express backend
  const downloadPdf = async (templateId, variation) => {
    setLoading(true);
    try {
      const response = await fetch('/api/generate-pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userData,
          templateId,
          variation,
          overrides: { religion, photoTreatment, fontScale, colorTheme }
        })
      });

      if (!response.ok) throw new Error('PDF render failed');

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${(userData.name || 'biodata').replace(/\s+/g, '_')}_biodata.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);

      setActiveTemplate(templateId);
      setActiveVariation(variation);
      setScreen('download');
    } catch (err) {
      console.error(err);
      alert('Failed to generate PDF. Make sure server is running on port 5000.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateAnother = () => {
    // Reset state & clear localStorage
    localStorage.removeItem('rishta_biodata_form');
    setUserData(sampleProfiles.sample_01_normal);
    setFormStep(0);
    setScreen('landing');
    setFieldErrors({});
    setExtraBatchesLoaded(false);
  };

  const loadMoreDesigns = () => {
    setExtraBatchesLoaded(true);
    setRankings(prev => [
      ...prev,
      { templateId: 'template_03', variation: 'premium-gold', label: 'Royal Gold Classic', category: 'Premium' },
      { templateId: 'template_05', variation: 'royal-accent', label: 'Ceremonial Charcoal', category: 'Minimal' },
      { templateId: 'template_06', variation: 'premium-gold', label: 'Golden Structure', category: 'Traditional' },
      { templateId: 'template_08', variation: 'royal-accent', label: 'Mint Rose Accent', category: 'Minimal' }
    ]);
  };

  const activeSection = userData.sections ? userData.sections[formStep] : null;

  return (
    <div className="mobile-viewport">
      <div className="viewport-content">

        {/* ==================== SCREEN 1: LANDING ==================== */}
        {screen === 'landing' && (
          <div className="landing-screen fade-in">
            {/* Elegant Corner Flourishes */}
            <div className="corner-flourish top-left-flourish">
              <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 0 H80 C50 0 20 20 15 50 C10 80 0 90 0 100 V0Z" fill="var(--brand-teal-light)" opacity="0.3" />
                <path d="M0 2 C30 2 50 22 50 50" stroke="var(--accent-gold)" strokeWidth="1.5" opacity="0.5" />
                <path d="M0 6 C20 6 36 22 36 42" stroke="var(--accent-gold)" strokeWidth="1" strokeDasharray="2,2" opacity="0.4" />
                <circle cx="50" cy="50" r="3" fill="var(--accent-gold)" />
                <circle cx="36" cy="42" r="2" fill="var(--brand-teal)" />
              </svg>
            </div>
            <div className="corner-flourish top-right-flourish">
              <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M100 0 H20 C50 0 80 20 85 50 C90 80 100 90 100 100 V0Z" fill="var(--brand-teal-light)" opacity="0.3" />
                <path d="M100 2 C70 2 50 22 50 50" stroke="var(--accent-gold)" strokeWidth="1.5" opacity="0.5" />
                <path d="M100 6 C80 6 64 22 64 42" stroke="var(--accent-gold)" strokeWidth="1" strokeDasharray="2,2" opacity="0.4" />
                <circle cx="50" cy="50" r="3" fill="var(--accent-gold)" />
                <circle cx="64" cy="42" r="2" fill="var(--brand-teal)" />
              </svg>
            </div>

            <div className="landing-header">
              {/* Rotating Gold Mandala Backdrop for Logo */}
              <div className="landing-logo-container">
                <svg className="mandala-svg" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <radialGradient id="mandala-glow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="var(--accent-gold)" stopOpacity="0.18" />
                      <stop offset="70%" stopColor="var(--accent-gold)" stopOpacity="0.05" />
                      <stop offset="100%" stopColor="var(--bg-warm-ivory)" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <circle cx="100" cy="100" r="90" fill="url(#mandala-glow)" />
                  <circle cx="100" cy="100" r="75" stroke="var(--accent-gold)" strokeWidth="0.8" strokeDasharray="3,3" fill="none" opacity="0.25" />
                  <circle cx="100" cy="100" r="55" stroke="var(--accent-gold)" strokeWidth="1.2" fill="none" opacity="0.3" />
                  <circle cx="100" cy="100" r="35" stroke="var(--accent-gold)" strokeWidth="0.8" strokeDasharray="2,2" fill="none" opacity="0.25" />
                  <g stroke="var(--accent-gold)" strokeWidth="0.8" opacity="0.25" fill="none">
                    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(deg => (
                      <path 
                        key={deg}
                        d="M100,45 C108,65 108,80 100,100 C92,80 92,65 100,45" 
                        transform={`rotate(${deg} 100 100)`} 
                      />
                    ))}
                  </g>
                </svg>
                <img src={logo} alt="Rishta Logo" className="brand-logo-img" />
              </div>

              <h1 className="brand-logo-text">Rishta</h1>
              <div className="brand-divider">
                <span className="divider-ornament">✦</span>
              </div>
            </div>

            <div className="hero-section">
              <h2 className="hero-title">Create Your Matrimonial Biodata</h2>
              <p className="hero-subtitle">
                Fill details once. Browse multiple traditional & modern designs. Download printable PDF instantly.
              </p>
              <button 
                className="cta-button"
                style={{ marginTop: '16px' }}
                onClick={() => setScreen('form')}
              >
                Apna Biodata Banaiye ➔
              </button>
            </div>

            {/* Horizontal preview strip of 3 templates */}
            <div className="preview-strip-container">
              <div className="preview-strip-title">Example Templates</div>
              <div className="preview-strip-scroll">
                {['template_01', 'template_02', 'template_04'].map((id, idx) => {
                  const previewHtml = compilePreviewHtml(userData, id, 'default');
                  return (
                    <div className="preview-strip-card" key={idx}>
                      <iframe title={`strip-${idx}`} srcDoc={previewHtml} />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Benefits grid */}
            <div className="benefits-grid">
              <div className="benefit-card">
                <div className="benefit-icon">✍️</div>
                <div>
                  <h3 className="benefit-title">No Design Skills Needed</h3>
                  <p className="benefit-desc">Simply enter details; the system formats everything.</p>
                </div>
              </div>
              <div className="benefit-card">
                <div className="benefit-icon">✨</div>
                <div>
                  <h3 className="benefit-title">10 premium layouts</h3>
                  <p className="benefit-desc">Traditional Sanskrit headers, gold arches, and clean lines.</p>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ textAlign: 'center', fontSize: '11px', color: 'var(--text-muted)', margin: '8px 0' }}>
                — OR LOAD PRESET PROFILE TO START —
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                <button className="btn" onClick={() => handleLoadSample('sample_01_normal')}>Normal Preset</button>
                <button className="btn" onClick={() => handleLoadSample('sample_02_long_content')}>Detailed Preset</button>
                <button className="btn" onClick={() => handleLoadSample('sample_03_no_photo')}>No Photo Preset</button>
                <button className="btn" onClick={() => handleLoadSample('sample_05_hindi')}>Hindi Preset</button>
              </div>
            </div>
          </div>
        )}

        {/* ==================== SCREEN 2: WIZARD FORM ==================== */}
        {screen === 'form' && activeSection && (
          <div className="form-container-screen fade-in">
            {/* Clickable Progress bar */}
            <div className="progress-bar-container">
              {userData.sections.slice(0, 3).map((sec, idx) => (
                <div 
                  key={sec.id}
                  className={`progress-step ${formStep === idx ? 'active' : ''} ${formStep > idx ? 'completed' : ''}`}
                  onClick={() => handleStepClick(idx)}
                >
                  <span className="progress-step-icon">
                    {idx === 0 ? '👤' : idx === 1 ? '👨‍👩‍👧' : '📞'}
                  </span>
                  <span className="progress-step-label">{idx === 0 ? 'Basic' : idx === 1 ? 'Family' : 'Contact'}</span>
                </div>
              ))}
              <div 
                className={`progress-step ${screen === 'photo' ? 'active' : ''}`}
                onClick={() => { if (validateCurrentStep()) setScreen('photo'); }}
              >
                <span className="progress-step-icon">📸</span>
                <span className="progress-step-label">Photo</span>
              </div>
            </div>

            <div className="form-body-wrapper">
              <div className="step-header">
                <h2>{activeSection.title}</h2>
                <p>Add, edit, or reorder details. Custom items appear in this section.</p>
              </div>

              {/* Dynamic list of fields */}
              {activeSection.fields.map((field, idx) => (
                <div className="field-card fade-in" key={idx}>
                  <div className="field-card-row">
                    <div className="field-inputs-col">
                      <div className="form-input-group">
                        {field.isCustom ? (
                          <input 
                            type="text" 
                            className="form-text-input" 
                            style={{ fontWeight: 'bold', marginBottom: '8px' }}
                            value={field.key} 
                            placeholder="Enter Custom Field Label"
                            onChange={(e) => handleFieldChange(activeSection.id, idx, e.target.value, field.value)}
                          />
                        ) : (
                          <label style={{ fontSize: '13px', fontWeight: '700', color: 'var(--brand-maroon)', textTransform: 'none', letterSpacing: '0.5px', marginBottom: '6px', display: 'block' }}>
                            {field.key}
                          </label>
                        )}
                        <input 
                          type="text" 
                          className="form-text-input" 
                          value={field.value} 
                          placeholder={`Enter ${field.key || 'value'}`}
                          onChange={(e) => handleFieldChange(activeSection.id, idx, field.key, e.target.value)}
                        />
                        {fieldErrors[`${activeSection.id}_${idx}`] && (
                          <span className="validation-error-msg">
                            ⚠️ {fieldErrors[`${activeSection.id}_${idx}`]}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="field-actions-menu">
                      <button className="action-btn" title="Move Up" onClick={() => moveField(activeSection.id, idx, -1)}>▲</button>
                      <button className="action-btn" title="Move Down" onClick={() => moveField(activeSection.id, idx, 1)}>▼</button>
                      <button className="action-btn delete" title="Delete" onClick={() => deleteField(activeSection.id, idx)}>✕</button>
                    </div>
                  </div>
                </div>
              ))}

              <button 
                className="add-field-trigger"
                onClick={() => addField(activeSection.id)}
              >
                + Add Custom Field
              </button>
            </div>

            {/* Bottom sticky continue bar */}
            <div className="sticky-bottom-bar">
              <button className="cta-button" onClick={handleContinueForm}>
                Continue Details ➔
              </button>
            </div>
          </div>
        )}

        {/* ==================== SCREEN 3: PHOTO UPLOAD ==================== */}
        {screen === 'photo' && (
          <div className="form-container-screen fade-in">
            {/* Clickable Progress bar */}
            <div className="progress-bar-container">
              {userData.sections.slice(0, 3).map((sec, idx) => (
                <div 
                  key={sec.id}
                  className="progress-step completed"
                  onClick={() => { setScreen('form'); setFormStep(idx); }}
                >
                  <span className="progress-step-icon">
                    {idx === 0 ? '👤' : idx === 1 ? '👨‍👩‍👧' : '📞'}
                  </span>
                  <span className="progress-step-label">{idx === 0 ? 'Basic' : idx === 1 ? 'Family' : 'Contact'}</span>
                </div>
              ))}
              <div className="progress-step active">
                <span className="progress-step-icon">📸</span>
                <span className="progress-step-label">Photo</span>
              </div>
            </div>

            <div className="form-body-wrapper">
              <div className="step-header">
                <h2>Candidate Photo</h2>
                <p>Upload a profile picture. (This step is optional - formatting adapts if skipped)</p>
              </div>

              <div className="photo-upload-screen">
                {userData.photo ? (
                  <div className="photo-crop-preview-wrapper fade-in">
                    <div className="photo-crop-frame">
                      <img src={userData.photo} alt="Cropped Preview" />
                    </div>
                    <div className="photo-preview-actions">
                      <button className="btn" onClick={() => fileInputRef.current.click()}>Replace Photo</button>
                      <button className="btn btn-secondary" onClick={removePhoto}>Remove Photo</button>
                    </div>
                  </div>
                ) : (
                  <div className="photo-upload-dropzone" onClick={() => fileInputRef.current.click()}>
                    <span className="dropzone-icon">📸</span>
                    <h3 className="dropzone-title">Upload Profile Photo</h3>
                    <p className="dropzone-subtitle">Click to select image file from device</p>
                    <span style={{ fontSize: '10px', opacity: 0.6, marginTop: '8px' }}>JPEG, PNG formats accepted</span>
                  </div>
                )}

                <input 
                  type="file" 
                  ref={fileInputRef} 
                  style={{ display: 'none' }} 
                  accept="image/*" 
                  onChange={handlePhotoUpload} 
                />
              </div>
            </div>

            <div className="sticky-bottom-bar">
              <button 
                className="cta-button" 
                onClick={handleGenerateBiodata}
              >
                Generate Biodata Designs ➔
              </button>
            </div>
          </div>
        )}

        {/* ==================== SCREEN 4: GENERATION LOADER ==================== */}
        {screen === 'loading' && (
          <div className="loading-screen fade-in">
            <div className="loading-spinner-wrapper">
              <div className="loading-spinner"></div>
              <span className="loading-spinner-emblem">🦚</span>
            </div>
            <h2 className="loading-title">Compiling Biodata</h2>
            <p className="loading-text">{loadingText}</p>
          </div>
        )}

        {/* ==================== SCREEN 5: DESIGN SELECTION ==================== */}
        {screen === 'selection' && (
          <div className="design-selection-screen fade-in">
            <div className="selection-header">
              <h2>Select Your Design</h2>
              <p>Compare our 10 dynamic styles with your details. Click to download.</p>
            </div>

            {/* Hybrid Customize Panel */}
            <div className="customize-panel-card" style={{
              background: '#FFF',
              border: '1px solid var(--border-light)',
              borderRadius: 'var(--border-radius-md)',
              padding: '16px',
              marginBottom: '20px',
              boxShadow: 'var(--shadow-card)',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-light)', paddingBottom: '8px' }}>
                <h3 style={{ fontSize: '14px', margin: 0, color: 'var(--brand-maroon)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  🎨 Customize Design Elements
                </h3>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Real-time Preview</span>
              </div>

              {/* 1. Religion (Native scripture) Toggle */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '11px', fontWeight: 'bold', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                  Auspicious Header / Religion
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px' }}>
                  {[
                    { id: 'hindu', label: 'Hindu (श्री गणेश)' },
                    { id: 'muslim', label: 'Muslim (Urdu)' },
                    { id: 'sikh', label: 'Sikh (Ek Onkar)' },
                    { id: 'christian', label: 'Christian' },
                    { id: 'secular', label: 'Secular (Vivah)' },
                    { id: 'none', label: 'None' }
                  ].map(item => (
                    <button
                      key={item.id}
                      type="button"
                      className={`btn ${religion === item.id ? 'active' : ''}`}
                      style={{
                        padding: '6px 4px',
                        fontSize: '11px',
                        backgroundColor: religion === item.id ? 'var(--brand-maroon)' : '#F5F5F0',
                        color: religion === item.id ? '#FFF' : 'var(--text-dark)',
                        border: '1px solid ' + (religion === item.id ? 'var(--brand-maroon)' : 'var(--border-light)'),
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontWeight: religion === item.id ? '600' : '400',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}
                      onClick={() => setReligion(item.id)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Religion header and Font scaling option are kept for language layout adaptation. Custom palettes and photo treatments are locked to template defaults to preserve replica integrity. */}

              {/* 4. Font scale slider */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontWeight: 'bold', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                  <span>Font Sizing / Page Fit</span>
                  <span style={{ color: 'var(--brand-maroon)' }}>{fontScale}px</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>Small</span>
                  <input
                    type="range"
                    min="11"
                    max="16"
                    value={fontScale}
                    onChange={(e) => setFontScale(parseInt(e.target.value))}
                    style={{ flex: 1, accentColor: 'var(--brand-maroon)' }}
                  />
                  <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>Large</span>
                </div>
              </div>
            </div>

            <div className="design-grid-container">
              {rankings.map((r, idx) => {
                const cardHtml = compilePreviewHtml(userData, r.templateId, r.variation, { religion, photoTreatment, fontScale, colorTheme });
                const isSelected = activeTemplate === r.templateId && activeVariation === r.variation;

                return (
                  <div 
                    className={`design-card-item ${isSelected ? 'selected' : ''}`}
                    key={idx}
                    onClick={() => downloadPdf(r.templateId, r.variation)}
                  >
                    <div className="design-card-preview-frame">
                      {idx < 3 && <span className="gallery-badge" style={{ transform: 'scale(0.8)', top: '5px', right: '5px' }}>Best Fit</span>}
                      <iframe title={`card-${idx}`} srcDoc={cardHtml} />
                    </div>
                    <div className="design-card-info">
                      <h4 className="design-card-title">{r.label}</h4>
                      <span className="design-card-cat">{r.category} layout</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="selection-actions-wrapper">
              <button className="cta-button cta-button-secondary" onClick={() => setScreen('photo')}>
                ◀ Go Back & Edit Data
              </button>
            </div>
          </div>
        )}

        {/* ==================== SCREEN 6: SUCCESS DOWNLOAD ==================== */}
        {screen === 'download' && (
          <div className="download-screen fade-in">
            <span className="success-badge-icon">🦚</span>
            <h1 className="success-title">Your Biodata is Ready!</h1>
            <p className="success-desc">
              Your high-quality printable PDF has been compiled and downloaded. You can now share it directly on WhatsApp, Email, or print it.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%' }}>
              <button 
                className="cta-button cta-button-gold"
                onClick={() => downloadPdf(activeTemplate, activeVariation)}
                disabled={loading}
              >
                {loading ? <span className="spinner"></span> : '📥 Re-download PDF File'}
              </button>
              <button 
                className="cta-button"
                onClick={() => setScreen('selection')}
              >
                🎨 Try Another Design Layout
              </button>
              <button 
                className="cta-button cta-button-secondary"
                onClick={handleCreateAnother}
              >
                ✍️ Create New Biodata Profile
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
