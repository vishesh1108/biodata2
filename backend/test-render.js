// Backend Layout and Compilation Test Script
import fs from 'fs';
import path from 'path';
import { renderBiodata } from './rendering-engine.js';

// Setup sample data (Normal Profile)
const testData = {
  name: "Ananya Kumari",
  subtitle: "Personal & Family Details",
  photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300&h=380",
  sections: [
    {
      id: "basic",
      title: "Personal Details",
      fields: [
        { key: "Date of Birth", value: "14 May 2000" },
        { key: "Age", value: "26 Years" },
        { key: "Height", value: "5'4\"" },
        { key: "Complexion", value: "Fair" },
        { key: "Rashi", value: "Kanya" },
        { key: "Gotra", value: "Bharadwaj" },
        { key: "Education", value: "B.Tech in Computer Science" },
        { key: "Profession", value: "Software Engineer at TechCorp" }
      ]
    },
    {
      id: "family",
      title: "Family Details",
      fields: [
        { key: "Father's Name", value: "Rajesh Kumar" },
        { key: "Father's Profession", value: "Business Owner (Retail)" },
        { key: "Mother's Name", value: "Sunita Devi" },
        { key: "Mother's Profession", value: "Homemaker" }
      ]
    },
    {
      id: "contact",
      title: "Contact Details",
      fields: [
        { key: "Address", value: "Patna, Bihar" },
        { key: "Phone", value: "9876543210" },
        { key: "Email", value: "ananya@example.com" }
      ]
    }
  ]
};

async function runTest() {
  console.log("Starting backend rendering compilation diagnostics...");
  const outputDir = path.resolve('test-output');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir);
  }

  const templates = ['template_01', 'template_02', 'template_03', 'template_04', 'template_05'];
  const religions = ['hindu', 'muslim', 'sikh', 'christian', 'secular'];

  try {
    for (let i = 0; i < templates.length; i++) {
      const templateId = templates[i];
      const religion = religions[i];
      
      console.log(`\n--- Testing ${templateId} with religion overrides [${religion}] ---`);
      
      // Render PDF
      console.log(`Rendering ${templateId} to PDF...`);
      const pdfResult = await renderBiodata(testData, templateId, 'pdf', 'default', { religion });
      fs.writeFileSync(path.join(outputDir, `test_${templateId}.pdf`), pdfResult.buffer);
      console.log(`PDF successfully generated: test-output/test_${templateId}.pdf`);
      console.log(`Layout Validation status: ${pdfResult.validation.isValid ? 'PASSED' : 'FAILED'}`);
      if (!pdfResult.validation.isValid) {
        console.warn("Validation Warnings:", pdfResult.validation.warnings);
        console.warn("Validation Errors:", pdfResult.validation.errors);
      }

      // Render PNG
      console.log(`Rendering ${templateId} to PNG...`);
      const pngResult = await renderBiodata(testData, templateId, 'png', 'default', { religion });
      fs.writeFileSync(path.join(outputDir, `test_${templateId}.png`), pngResult.buffer);
      console.log(`PNG successfully generated: test-output/test_${templateId}.png`);
    }

    console.log("\nAll 5 replica rendering test modules completed successfully!");
  } catch (error) {
    console.error("Test execution failed:", error);
    process.exit(1);
  }
}

runTest();
