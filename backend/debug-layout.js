// Layout Diagnostics Script
import puppeteer from 'puppeteer';
import { compileHtml } from './rendering-engine.js';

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

async function debug() {
  const html = compileHtml(testData, 'template_01');
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setContent(html);

  const report = await page.evaluate(() => {
    const elReport = [];
    const elements = Array.from(document.querySelectorAll('.biodata-page-container *'));
    
    elements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        elReport.push({
          tag: el.tagName,
          id: el.id,
          class: el.className,
          top: rect.top,
          bottom: rect.bottom,
          height: rect.height,
          text: el.innerText ? el.innerText.substring(0, 30) : ''
        });
      }
    });

    const bodyHeight = document.body.scrollHeight;
    const container = document.querySelector('.biodata-page-container');
    const containerHeight = container.scrollHeight;

    return {
      bodyHeight,
      containerHeight,
      elReport
    };
  });

  console.log("=== LAYOUT REPORT ===");
  console.log("Body ScrollHeight:", report.bodyHeight);
  console.log("Container ScrollHeight:", report.containerHeight);
  console.log("\nElements sorted by bottom coordinate:");
  
  report.elReport
    .sort((a, b) => b.bottom - a.bottom)
    .slice(0, 15)
    .forEach(el => {
      console.log(`[${el.tag}] ${el.class} (${el.id}) | top: ${el.top.toFixed(1)}, bottom: ${el.bottom.toFixed(1)}, height: ${el.height.toFixed(1)} | "${el.text.trim()}"`);
    });

  await browser.close();
}

debug();
