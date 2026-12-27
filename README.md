# Ponnarasi P — Portfolio

Clean student portfolio with a smooth Three.js 3D background animation.  
All personal information is stored in **`src/data/portfolio.ts`**.

## Folder Structure

```text
portfolio/
├── public/
│   ├── profile.jpg                  ← Profile photo (already added!)
│   ├── resume.pdf                   ← Resume PDF (already added!)
│   ├── favicon.svg                  ← Browser tab icon
│   └── certificates/                ← Optional: add certificate PDFs/images here
├── src/
│   ├── data/
│   │   └── portfolio.ts             ← Edit all details in this single file
│   ├── components/
│   │   ├── BrandIcons.tsx           ← GitHub & LinkedIn SVG icons
│   │   ├── Hero3DBackground.tsx     ← 3D wave + rotating geometry animation
│   │   ├── Navbar.tsx               ← Top navigation bar
│   │   ├── Hero.tsx                 ← Rounded profile photo (top-right) + bio + links
│   │   ├── Skills.tsx               ← Programming, Design Tools & Soft Skills
│   │   ├── Projects.tsx             ← Clean text project cards (no links/images)
│   │   ├── Education.tsx            ← College CGPA + 12th & 10th marks
│   │   ├── Certifications.tsx       ← Certifications & achievements
│   │   ├── Contact.tsx              ← Phone, Email, LinkedIn, GitHub, Resume & form
│   │   └── Footer.tsx               ← Minimal footer
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
└── package.json
```

## Commands

```bash
npm run dev      # Start local preview server
npm run build    # Build production bundle in dist/
npm run preview  # Preview the production build
```
