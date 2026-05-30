# Santhosh K Portfolio

Personal portfolio website for Santhosh K, a Software Engineer and MES Support Engineer.

The live site is built with plain HTML, CSS, and JavaScript. It includes a responsive portfolio layout, MES-focused skills, project and experience sections, a liquid-glass contact dock, and a resume download button with graceful error handling.

## Features

- Responsive desktop and mobile layouts
- Software engineering and MES support skills grid
- Project, experience, and education sections
- Contact form that opens the visitor's email client
- LinkedIn, GitHub, Outlook, Instagram, WhatsApp, and website links
- Liquid-glass contact dock with hover and focus effects
- Resume download with file availability validation
- Reduced-motion accessibility support
- React-ready UI components for a future migration

## Project Structure

```text
.
|-- index.html
|-- style.css
|-- script.js
|-- IMG_1676.png
|-- Santhosh_K_Resume.pdf
|-- public/
|   `-- Santhosh_K_Resume.pdf
`-- src/
    `-- components/
        |-- ContactSection.jsx
        |-- ResumeButton.jsx
        |-- SkillsSection.jsx
        `-- ui/
            |-- liquid-glass.tsx
            `-- liquid-glass-button.tsx
```

## Run Locally

The portfolio can be opened directly by launching `index.html`.

For the most accurate resume-download behavior, run a local web server from the project folder:

```powershell
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Resume Download

The download button uses:

```text
public/Santhosh_K_Resume.pdf
```

When clicked, the browser downloads:

```text
Santhosh_K_Resume.pdf
```

The JavaScript fallback checks whether the PDF exists and displays an accessible error message if the file is unavailable.

## Update Content

- Portfolio markup and text: `index.html`
- Styling and responsive behavior: `style.css`
- Interactions and resume download fallback: `script.js`
- Resume file: `public/Santhosh_K_Resume.pdf`

## React Migration Notes

The current live website does not use a React build pipeline. Reusable React components are staged under `src/components`.

For a future React, Tailwind CSS, and shadcn migration:

```powershell
npx shadcn@latest init
```

Keep reusable UI primitives under:

```text
src/components/ui
```

## Contact

- LinkedIn: [linkedin.com/in/santhoshkumar2024](https://linkedin.com/in/santhoshkumar2024)
- GitHub: [github.com/Sandy32513](https://github.com/Sandy32513)
- Email: [santhosh.k0104@outlook.com](mailto:santhosh.k0104@outlook.com)
- Instagram: [instagram.com/__darkness_healer__](https://www.instagram.com/__darkness_healer__/)
- WhatsApp: [wa.me/918428069874](https://wa.me/918428069874)

## License

Copyright (c) 2026 Santhosh K. All rights reserved.

