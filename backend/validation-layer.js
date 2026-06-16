// Validation Layer
// Runs layout diagnostics in Puppeteer to ensure no overlap, clipping, or A4 height violations.

export async function validateLayout(page, maxPageHeight = 1123) {
  const result = await page.evaluate((maxHeight) => {
    const errors = [];
    const warnings = [];

    // 1. Check height overflow
    const body = document.body;
    const container = document.querySelector('.biodata-page-container') || body;
    const actualHeight = container.scrollHeight;
    
    if (actualHeight > maxHeight) {
      errors.push(`Content height (${actualHeight}px) exceeds the A4 page limit (${maxHeight}px) by ${actualHeight - maxHeight}px.`);
    }

    // 2. Check for overlapping elements
    const checkElements = Array.from(document.querySelectorAll('.section-title, .detail-item, .header-container, .photo-wrapper, .divider-wrapper'));
    
    for (let i = 0; i < checkElements.length; i++) {
      const rectA = checkElements[i].getBoundingClientRect();
      if (rectA.width === 0 || rectA.height === 0) continue;
      
      for (let j = i + 1; j < checkElements.length; j++) {
        const rectB = checkElements[j].getBoundingClientRect();
        if (rectB.width === 0 || rectB.height === 0) continue;

        // Check if A and B overlap
        const intersects = !(
          rectA.right < rectB.left ||
          rectA.left > rectB.right ||
          rectA.bottom < rectB.top ||
          rectA.top > rectB.bottom
        );

        if (intersects) {
          // Exclude parent-child nestings
          const isNested = checkElements[i].contains(checkElements[j]) || checkElements[j].contains(checkElements[i]);
          if (!isNested) {
            warnings.push(`Overlap detected between "${checkElements[i].innerText || checkElements[i].className}" and "${checkElements[j].innerText || checkElements[j].className}".`);
          }
        }
      }
    }

    // 3. Check photo and header placement
    const photo = document.querySelector('.photo-wrapper');
    if (photo) {
      const photoRect = photo.getBoundingClientRect();
      if (photoRect.top < 0 || photoRect.bottom > maxHeight) {
        errors.push("Photo is clipped outside the A4 bounds.");
      }
    }

    return {
      isValid: errors.length === 0,
      errors,
      warnings,
      metrics: {
        actualHeight,
        maxHeight,
        elementCount: checkElements.length
      }
    };
  }, maxPageHeight);

  return result;
}
