// Template Selection Engine (Strict 5-Layout MVP Edition)
// Analyzes user data and returns the 5 approved template variations in ranked order.

export function selectTemplates(userData) {
  // Check if Hindi/Devanagari characters exist in any field
  const textToScan = JSON.stringify(userData);
  const isHindi = /[\u0900-\u097F]/.test(textToScan);
  
  // Base 5 templates in default order
  const baseTemplates = [
    { templateId: 'template_01', variation: 'default', label: 'Tanvi Bansal Style', category: 'Premium' },
    { templateId: 'template_02', variation: 'default', label: 'Golden Corner Scroll', category: 'Elegant' },
    { templateId: 'template_03', variation: 'default', label: 'Gold Ribbon Cream', category: 'Classic' },
    { templateId: 'template_04', variation: 'default', label: 'Purple-Orange Wave', category: 'Modern' },
    { templateId: 'template_05', variation: 'default', label: 'Ornate Hindi Ganesha', category: 'Traditional' }
  ];
  
  if (isHindi) {
    // Put Ornate Hindi Ganesha (template_05) at the top, followed by the rest
    return [
      { templateId: 'template_05', variation: 'default', label: 'Ornate Hindi Ganesha', category: 'Traditional' },
      { templateId: 'template_01', variation: 'default', label: 'Tanvi Bansal Style', category: 'Premium' },
      { templateId: 'template_02', variation: 'default', label: 'Golden Corner Scroll', category: 'Elegant' },
      { templateId: 'template_03', variation: 'default', label: 'Gold Ribbon Cream', category: 'Classic' },
      { templateId: 'template_04', variation: 'default', label: 'Purple-Orange Wave', category: 'Modern' }
    ];
  }
  
  // Return the default sequence
  return baseTemplates;
}
