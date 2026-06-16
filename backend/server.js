// Express.js API Server for Matrimonial Biodata Generator
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { selectTemplates } from './template-selection-engine.js';
import { renderBiodata } from './rendering-engine.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS and JSON body parser (increased size limit to handle base64 photos)
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// API Endpoint 1: Score & select templates based on user data
app.post('/api/select-templates', (req, res) => {
  try {
    const userData = req.body;
    if (!userData) {
      return res.status(400).json({ error: 'User data is required.' });
    }
    const selected = selectTemplates(userData);
    res.json(selected);
  } catch (error) {
    console.error('Error selecting templates:', error);
    res.status(500).json({ error: error.message });
  }
});

// API Endpoint 2: Render Template Preview (PNG)
app.post('/api/render-preview', async (req, res) => {
  try {
    const { userData, templateId, variation, overrides } = req.body;
    if (!userData || !templateId) {
      return res.status(400).json({ error: 'userData and templateId are required.' });
    }

    const { buffer, validation } = await renderBiodata(userData, templateId, 'png', variation || 'default', overrides || {});

    res.setHeader('Content-Type', 'image/png');
    res.setHeader('X-Validation-Status', validation.isValid ? 'VALID' : 'INVALID');
    res.send(buffer);
  } catch (error) {
    console.error('Error rendering preview:', error);
    res.status(500).json({ error: error.message });
  }
});

// API Endpoint 3: Generate and Download PDF
app.post('/api/generate-pdf', async (req, res) => {
  try {
    const { userData, templateId, variation, overrides } = req.body;
    if (!userData || !templateId) {
      return res.status(400).json({ error: 'userData and templateId are required.' });
    }

    const { buffer } = await renderBiodata(userData, templateId, 'pdf', variation || 'default', overrides || {});

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${(userData.name || 'biodata').replace(/\s+/g, '_')}_biodata.pdf"`);
    res.send(buffer);
  } catch (error) {
    console.error('Error generating PDF:', error);
    res.status(500).json({ error: error.message });
  }
});

// Serve frontend static files in production
const distPath = path.join(__dirname, '../dist');
app.use(express.static(distPath));

// Fallback all other GET requests to frontend app in production
app.get('*', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Backend server running on port http://localhost:${PORT}`);
});
