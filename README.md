# Ruhi Kumari — Frontend Developer Portfolio

Personal portfolio of Ruhi Kumari, a Frontend Developer based in Bengaluru, India, with 2.8+ years of experience designing, building, and scaling enterprise Angular and React.js applications. The site is a single-page, production-ready website written with HTML, CSS, and vanilla JavaScript. It is meant to be read quickly by recruiters and hiring managers: clear sections, real project outcomes, and a downloadable resume, without a framework or a build step.

## About

I design and ship frontend systems for large SaaS products. Recent work includes leading the frontend of Karolium, an enterprise supply chain platform on Angular 21, and building WildCraft, a high-frequency Angular 16 dashboard. Highlights from that work include a 30% reduction in application load time, a 60% reduction in manual QA effort through Playwright, and a reusable component library that cut duplication by about 40%.

The portfolio content is taken from my resume. Skills, roles, dates, and metrics match that document.

- **Role:** Frontend Developer | Angular & React.js | TypeScript & JavaScript
- **Location:** Bengaluru, India
- **Email:** [ruhik8789@gmail.com](mailto:ruhik8789@gmail.com)
- **LinkedIn:** [linkedin.com/in/ruhi-k-2aa81226b](https://linkedin.com/in/ruhi-k-2aa81226b)
- **GitHub:** [github.com/ruhik8789](https://github.com/ruhik8789)

## What the site includes

**Hero.** Name, title, a short introduction, profile photo, and calls to action for contact, work, and the resume download.

**About.** Professional summary, the path from an MCA at CMR Institute of Technology (CGPA 9.4/10) into ITOrizon, and the direction of the work: enterprise Angular and React, performance, automated quality, and mentoring.

**Skills.** Frontend, backend and APIs, state management, and tools, shown as filterable chips with progress indicators for the primary stack: Angular, TypeScript, React.js, Jest, and Playwright.

**Experience.** A timeline for ITOrizon India Pvt. Ltd. (March 2024–present), covering Karolium (formerly UCBOS) and WildCraft, with responsibilities and measurable results.

**Projects.** Cards for those two products: technologies, key features, problems solved, and a link to the GitHub profile. Public demo URLs are not listed because they are internal enterprise products.

**Education.** Master of Computer Applications, CMR Institute of Technology, Bengaluru, August 2022–August 2024.

**Certifications.** Angular Performance Optimization Techniques and Behavior Driven Development (LinkedIn Learning), and CI/CD for Beginners (Simplilearn).

**Achievements.** The same impact numbers from the resume: load time, QA effort, code duplication, and re-renders.

**Contact.** Email, phone, LinkedIn, GitHub, and a button to download the resume PDF.

## How it is built

The interface uses a card layout with a light glass effect, a sticky navigation bar, smooth section scrolling, hover states, a scroll-to-top control, and a dark/light theme that is saved in the browser. Layouts adapt from phone to desktop. The markup is semantic, with a skip link, labeled controls, and structured data so the page is readable by both people and search engines.

There is no React, Angular, or CSS framework in this repository. The page is static, so it loads quickly and can be hosted on any static host.

| Area | Files | Responsibility |
| --- | --- | --- |
| Markup | `index.html` | Page structure, sections, SEO metadata |
| Design tokens | `css/variables.css` | Colors, type, spacing, light and dark themes |
| Base styles | `css/base.css` | Reset, typography, accessibility helpers |
| UI pieces | `css/components.css` | Buttons, navigation, cards, skill bars |
| Sections | `css/sections.css` | Hero, timeline, projects, contact |
| Layout | `css/responsive.css` | Mobile, tablet, and desktop breakpoints |
| Theme | `js/theme.js` | Dark/light toggle and saved preference |
| Navigation | `js/navigation.js` | Mobile menu, sticky header, active section |
| Motion | `js/animations.js` | Scroll reveal, counters, scroll-to-top |
| Behavior | `js/main.js` | Skill tabs, skill filter, profile image, footer year |
| Assets | `assets/` | Profile image and resume PDF |

## Run it locally

Clone the repository, then open `index.html` in a browser. For a local server:

```bash
npx serve .
```

The profile photo is `assets/images/r.jpg`. The resume download points at `assets/resume/Ruhi_K_Frontend_Angular_Developer.pdf`.

## Deploy

No install and no build command are required. On Vercel, import this repository, set the framework preset to **Other**, leave the output as the repository root, and deploy. Every push to the production branch can publish a new version. If a release needs to be undone, use Instant Rollback on the previous production deployment.
