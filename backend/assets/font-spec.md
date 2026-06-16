# Font Specifications

This document outlines the typography system for the 8 matrimonial biodata templates.
Google Fonts are embedded dynamically in the HTML during the rendering process.

| Template ID & Name | Heading Font | Body Font | Hindi Font | Weights & Styles |
|---|---|---|---|---|
| **template_01** Traditional Heritage | Cinzel | Lora | Mukta | Headings: 600, 700; Body: 400, 500 |
| **template_02** Warm Premium | Playfair Display | Lora | Mukta | Headings: 700; Body: 400, 500 |
| **template_03** Classic Family | Federo | Lora | Mukta | Headings: 400 (Design default); Body: 400, 500 |
| **template_04** Hindi First | Rozha One | Lora | Mukta | Headings: 400 (Heavy); Body: 400, 500 |
| **template_05** Minimal Elegant | Outfit | Inter | Mukta | Headings: 500, 600; Body: 300, 400 |
| **template_06** Formal Structured | Roboto Serif | Roboto | Mukta | Headings: 600; Body: 400, 500 |
| **template_07** Photo Focused | Playfair Display | Lora | Mukta | Headings: 600 italic; Body: 400 |
| **template_08** Balanced Modern | Outfit | Outfit | Mukta | Headings: 700; Body: 400, 500 |

## Google Fonts CSS Import URL

To load these fonts dynamically, include the following tag in the rendered page's `<head>`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=Federo&family=Inter:wght@300;400;500&family=Lora:ital,wght@0,400;0,500;1,400&family=Mukta:wght@400;500;600;700&family=Outfit:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=Roboto+Serif:wght@600&family=Roboto:wght@400;500&family=Rozha+One&display=swap" rel="stylesheet">
```

## CSS Styling Guidelines

Ensure the following default styles are applied according to the active template:

- **Cinzel**: Used for majestic, traditional Roman titles. Set `text-transform: uppercase` and `letter-spacing: 1px`.
- **Federo**: A balanced sans-serif with classical proportions, excellent for headers.
- **Rozha One**: A heavy bilingual display font. Excellent for Sanskrit/Hindi traditional headers.
- **Mukta / Poppins**: Clean, legible, and professional representation of Devanagari Hindi script.
