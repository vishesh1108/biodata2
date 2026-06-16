import fs from 'fs';
import path from 'path';

const backendDir = 'backend/template-manifest';
const frontendManifestFile = 'frontend/src/template-manifests.js';

// Configuration for tight, elegant, A4-safe spacing
const updatedSpacings = {
  template_01: { padding: '30px 40px', itemGap: '8px', sectionGap: '16px' },
  template_02: { padding: '30px 45px', itemGap: '8px', sectionGap: '18px' },
  template_03: { padding: '30px 40px', itemGap: '8px', sectionGap: '16px' },
  template_04: { padding: '30px 40px', itemGap: '8px', sectionGap: '16px' },
  template_05: { padding: '35px 48px', itemGap: '6px', sectionGap: '14px' },
  template_06: { padding: '30px 35px', itemGap: '6px', sectionGap: '12px' },
  template_07: { padding: '30px 40px', itemGap: '8px', sectionGap: '16px' },
  template_08: { padding: '30px 40px', itemGap: '8px', sectionGap: '16px' }
};

// 1. Update backend JSON files
console.log("Updating backend template manifests...");
Object.entries(updatedSpacings).forEach(([id, spacing]) => {
  const filePath = path.resolve(backendDir, `${id}.json`);
  if (fs.existsSync(filePath)) {
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    data.spacing = spacing;
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
    console.log(`Updated backend spacing for ${id}`);
  }
});

// 2. Re-generate frontend/src/template-manifests.js to match
console.log("\nRe-generating frontend template-manifests.js...");
const manifests = {};
Object.keys(updatedSpacings).forEach(id => {
  const filePath = path.resolve(backendDir, `${id}.json`);
  if (fs.existsSync(filePath)) {
    manifests[id] = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  }
});

const fileContent = `// Front-end Registry of Template Manifests
// Synchronized with backend template manifests.

export const templateManifests = ${JSON.stringify(manifests, null, 2)};
`;

fs.writeFileSync(path.resolve(frontendManifestFile), fileContent, 'utf8');
console.log("Updated frontend/src/template-manifests.js successfully.");
