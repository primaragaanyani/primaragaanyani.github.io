# Prima Raga Anyani — Professional Portfolio

A personal portfolio and interactive curriculum vitae for **Prima Raga Anyani**, presenting professional experience, education, selected projects, technical competencies, working methods, and contact information in one responsive website.

**Live website:** https://primaragaanyani.github.io/

## Overview

This repository contains the source code for a single-page portfolio built to help recruiters, collaborators, and prospective clients understand the breadth of work across several connected disciplines:

- **Web development:** application development, front-end interfaces, databases, APIs, deployment, and maintenance.
- **Administration & data operations:** office administration, education data, document control, spreadsheet workflows, validation, and reporting.
- **Digital marketing & creative production:** content planning, copywriting, social media assets, short-form video, and campaign support.
- **AI-assisted media production:** structured prompting, visual development, shot continuity, post-production, and quality review.
- **Project coordination & learning:** requirement gathering, planning, stakeholder communication, instructional design, and user support.

The portfolio emphasizes practical context: what a task involved, how it was approached, which tools were used, and what the work produced. Skill levels are presented as indicative descriptions of experience, not as formal certifications.

## Website sections

| Section | What it contains |
| --- | --- |
| Home | Professional introduction, primary areas of work, and contact shortcuts |
| About | Profile summary, core competencies, availability, and quick facts |
| Experience | Professional responsibilities and detailed role descriptions |
| Projects | Selected software, education, creative, and personal projects |
| Case studies | Context, approach, responsibilities, and documented outcomes |
| Product lab | Interactive demonstration using clearly identified synthetic sample data |
| Skills | Searchable, grouped competency cards with expandable details |
| Methodology | Workflows for documentation, data quality, marketing, and AI video |
| Career journey | Timeline, education, training, and involvement |
| Biography | Short, professional, and extended profile versions |
| Contact | Direct contact links and CV export options |

## Key features

- Responsive layout for desktop, tablet, and mobile screens.
- Grouped skill cards to make a broad skill set easier to scan without excessive scrolling.
- Search and category filters for competencies and projects.
- Expandable experience and project details.
- Interactive product demonstration with synthetic sample records; it does not display real student information.
- Biography copy and text export.
- AI & Creative Showreel preview modal linked to a public Google Drive folder, with a direct-link fallback.
- Prima Assist, a local portfolio-grounded question helper (keyword/intent matching; not a generative AI service).
- Client-side CV generation in PDF format, with screen and print-friendly variants.
- Recruiter view, reading mode, reduced-motion support, and quick navigation.
- Search-engine and social sharing metadata.

## Technology & design architecture

The site uses a lightweight static architecture and does not require a front-end build step.

- HTML5 semantic markup
- CSS3 design tokens, responsive Grid/Flexbox, motion preferences, and a dedicated visual redesign stylesheet
- Vanilla JavaScript for portfolio data, navigation, filters, dialogs, PDF export, product demonstrations, and local assistant search
- jsPDF 2.5.1 for client-side PDF generation
- Fontsource CDN for typography
- GitHub Pages for static hosting
- GitHub Actions for lightweight repository and inline JavaScript validation

### Visual system

The current design direction uses a restrained charcoal and forest-sage palette, warm high-contrast typography, consistent card surfaces, subtle borders, and responsive spacing. The design layer is maintained separately from the existing content and interaction logic so visual updates can be made without rewriting portfolio data.

## Repository structure

```text
.
├── index.html                 # Semantic page structure, content data, and interactions
├── assets/
│   └── css/
│       └── redesign.css       # Central responsive design system and visual overrides
├── README.md                  # Project documentation
├── manifest.webmanifest      # Browser/app presentation metadata
├── robots.txt                 # Crawler access policy
├── sitemap.xml                # Canonical page discovery
├── .github/workflows/
│   └── quality.yml            # Automated repository and JS syntax checks
└── favicon.svg                # Browser tab icon
```

Portfolio content and the `CFG` configuration (contact details and date labels) remain centralized in `index.html`. The dedicated stylesheet controls the site-wide visual language. The existing JavaScript remains framework-free; a Web Worker is not currently necessary for the workload.

## Run locally

No package installation or compilation is required.

1. Clone the repository.
2. Open `index.html` in a modern browser, or serve the folder with any static HTTP server.
3. For example, with Python installed:

   ```bash
   python -m http.server 8000
   ```

4. Visit `http://localhost:8000`.

The PDF export uses the jsPDF library loaded from a CDN, so an internet connection is required for that feature. The rest of the static page can be inspected locally.

## Deployment & quality checks

The website is published with GitHub Pages from the repository's `main` branch. Changes pushed to the configured publishing branch are deployed by GitHub Pages. A GitHub Actions workflow checks required files, verifies the redesign stylesheet is linked, checks inline JavaScript syntax, and performs a basic stylesheet delimiter check on pushes and pull requests.

Repository: https://github.com/primaragaanyani/primaragaanyani.github.io

## Content and accuracy notes

- Experience periods and education details should be kept consistent across the timeline, experience section, biography, and CV export.
- The SMP Negeri 2 Gambiran experience is presented as **three years (2022–2024)**, covering four concurrent areas of responsibility: administration, Dapodik, curriculum coordination, and teaching.
- Interactive product-lab records are illustrative synthetic data, not actual student records.
- Descriptions of tools and skill levels are intended as a professional overview; they should not be interpreted as vendor certification or a claim of proficiency beyond the documented experience.

## Maintenance

When updating the portfolio:

1. Update the relevant content in the data objects in `index.html`.
2. Keep repeated dates and contact details synchronized through `CFG`.
3. Check the page at desktop and mobile widths.
4. Test navigation, filters, expandable cards, biography actions, and both PDF export options.
5. Review the education and employment timeline for date consistency before publishing.

---

© Prima Raga Anyani. Personal portfolio and professional profile.


## Professional gallery

A responsive documentation gallery appears after the Projects section. It uses a Bento-style grid, category filters (Teaching, School, Training & Presentation), and an accessible lightbox with keyboard navigation.

The gallery references ten optimized images under `assets/images/gallery/`. Add the contents of the supplied `portfolio-gallery-assets.zip` archive to the repository root so the images resolve at those paths.
